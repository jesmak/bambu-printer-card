/**
 * A card for a Bambu Lab printer: the job with a picture of it, the controls, the temperatures, the speed and the
 * filaments. The user picks the printer, and the card finds its entities by itself (src/printer.ts). Every part can be
 * left out, so two cards can share a printer. The card's height follows from its config and from what the printer has
 * (src/size.ts), never from what the printer is doing.
 */
import { LitElement, html, nothing } from "lit";
import type { CSSResultGroup, PropertyValues, TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { CAMERA_MS, CARD_VERSION, PENDING_MS } from "./const";
import "./editor";
import { clock, moment, percent, whole } from "./format";
import type { HassEntity, HomeAssistant } from "./hass";
import { busy, endOf, filamentOf, gramsOf, jobName, minutesLeft, numberOf, phaseOf, problemsOf, stageOf, stateOf, usable } from "./job";
import type { Phase, Problem } from "./job";
import { browserLanguage, translate } from "./localize/localize";
import { closeBeside, fitSegments, markBar, placeDialog, problem, segments } from "./look";
import { filamentGroups, hasPart, heatersOf, picturesOf, printerOf } from "./printer";
import type { FilamentGroup, Heater, Printer, Slot, Tray, Unit } from "./printer";
import { heightOf, sizeOf, tilesInLine } from "./size";
import { styles } from "./styles";
import { DEFAULT_ICON, FIRST_PICTURES } from "./types";
import type { BambuPrinterCardConfig, Part, Picture } from "./types";

console.info(
    `%c  BAMBU-PRINTER-CARD \n%c  ${CARD_VERSION}     `,
    "color: orange; font-weight: bold; background: black",
    "color: white; font-weight: bold; background: dimgray",
);

interface CardRegistration {
    type: string;
    name: string;
    description: string;
    documentationURL?: string;
    preview?: boolean;
}

const registry = window as unknown as { customCards?: CardRegistration[] };
registry.customCards = registry.customCards ?? [];
registry.customCards.push({
    type: "bambu-printer-card",
    name: translate(browserLanguage(), "common.name"),
    description: translate(browserLanguage(), "common.description"),
    documentationURL: "https://github.com/jesmak/bambu-printer-card",
    preview: true,
});

/** Home Assistant's own card makers, which also load its picture element. */
interface CardHelpers {
    createCardElement(config: Record<string, unknown>): HTMLElement;
}

const TONES: Record<Phase, string> = {
    offline: "var(--secondary-text-color)",
    idle: "var(--state-icon-color, var(--secondary-text-color))",
    failed: "var(--state-icon-color, var(--secondary-text-color))",
    prepare: "var(--info)",
    running: "var(--info)",
    pause: "var(--warning)",
    finish: "var(--success-color, #43a047)",
};

const PROBLEM_LOOKS: Record<Problem["tone"], { icon: string; color: string }> = {
    error: { icon: "mdi:alert-circle", color: "var(--error)" },
    warning: { icon: "mdi:alert", color: "var(--warning)" },
    info: { icon: "mdi:information", color: "var(--info)" },
};

const PICTURE_ICONS: Record<Picture, string> = { model: "mdi:cube-outline", camera: "mdi:cctv" };

const SPEED_ICONS: Record<string, string> = {
    silent: "mdi:volume-low",
    standard: "mdi:speedometer-medium",
    sport: "mdi:speedometer",
    ludicrous: "mdi:rocket-launch",
};

/** A pause the user asked for needs no reason. */
const OWN_PAUSE = "paused_user";
const RUNOUT = "paused_filament_runout";

/** What a printer that isn't known yet is taken to have: a nozzle and a bed, and an AMS with an external spool. */
const GUESS = { temperatures: 2, trays: 4 };

/** With less than a day left, the clock beside the time left tells the day too. */
const DAY_MIN = 1440;

/** Under this width the card's padding is 12 px and some parts are tighter. */
const NARROW_PX = 400;

interface Pending {
    value: string;
    /** The entity's state when the change was made. Any other state is the printer's answer. */
    before: string;
    timer: number;
}

@customElement("bambu-printer-card")
export class BambuPrinterCard extends LitElement {
    static styles: CSSResultGroup = styles;

    @property({ attribute: false }) public hass?: HomeAssistant;
    @state() private config?: BambuPrinterCardConfig;
    @state() private printer?: Printer;
    /** The picture the user has picked, until a job starts or ends. */
    @state() private picked?: Picture;
    @state() private dialogShows?: "picture" | "problems";
    /** Stopping has been asked for and waits for a yes. */
    @state() private asking = false;
    /** The time the camera's picture was last asked for, which makes its address a new one. */
    @state() private frame = Date.now();
    /** Home Assistant's own picture element, which plays a camera live, has loaded. */
    @state() private live = false;
    /** Changes shown as made until the printer reports them, by entity. */
    private readonly pending = new Map<string, Pending>();
    private frames?: number;
    private jobIsOn?: boolean;
    private readonly resizes = new ResizeObserver(() => this.fit());
    private inView = true;
    private readonly views = new IntersectionObserver((entries) => {
        const before = this.inView;
        // The newest is last.
        this.inView = entries[entries.length - 1].isIntersecting;
        if (this.inView && !before) this.nextFrame();
    });

    public static getStubConfig(hass?: HomeAssistant): Record<string, unknown> {
        const ids = Object.keys(hass?.devices ?? {});
        return { device: (hass && ids.find((id) => printerOf(hass, id)?.device.id === id)) ?? "" };
    }

    public static getConfigElement(): HTMLElement {
        return document.createElement("bambu-printer-card-editor");
    }

    public setConfig(config: BambuPrinterCardConfig): void {
        if (config.hide && !Array.isArray(config.hide)) throw new Error(this.text("card.wrong_hide"));
        if (config.first_picture && !FIRST_PICTURES.includes(config.first_picture)) {
            throw new Error(this.text("card.wrong_picture", { value: String(config.first_picture) }));
        }
        // YAML reads a title of only digits as a number.
        this.config = typeof config.title === "number" ? { ...config, title: String(config.title) } : config;
        this.picked = undefined;
        this.asking = false;
        this.dialogShows = undefined;
    }

    public getCardSize(): number {
        return this.size().rows;
    }

    public getGridOptions(): Record<string, number> {
        const { rows } = this.size();
        return { columns: 12, min_columns: 12, max_columns: 12, rows, min_rows: rows, max_rows: rows };
    }

    public connectedCallback(): void {
        super.connectedCallback();
        this.resizes.observe(this);
        this.views.observe(this);
        this.frames = window.setInterval(() => this.nextFrame(), CAMERA_MS);
    }

    public disconnectedCallback(): void {
        super.disconnectedCallback();
        this.resizes.disconnect();
        this.views.disconnect();
        window.clearInterval(this.frames);
        this.stopFollowing();
        this.dialog()?.close();
        this.asking = false;
    }

    /* What is shown */

    private text(key: string, values: Record<string, string> = {}): string {
        const text = translate(this.hass?.locale?.language ?? this.hass?.language ?? browserLanguage(), key);
        return Object.entries(values).reduce((all, [name, value]) => all.replace(`{${name}}`, () => value), text);
    }

    private findPrinter(): Printer | undefined {
        return this.hass ? printerOf(this.hass, this.config?.device) : undefined;
    }

    /** A part the config shows and the printer has. A printer not known yet has them all. */
    private shows(part: Part, printer = this.printer): boolean {
        return !this.config?.hide?.includes(part) && (!printer || hasPart(printer, part));
    }

    private heading(): string {
        const own = this.config?.title;
        if (typeof own === "string") return own.trim();
        const device = this.printer?.device;
        const name = this.printer && this.hass ? stateOf(this.hass, this.printer, "name") : undefined;
        return device?.name_by_user || (usable(name) && name.state) || device?.name || "";
    }

    private icon(): string {
        return this.config?.icon ?? DEFAULT_ICON;
    }

    private groups(printer: Printer): FilamentGroup[] {
        return this.shows("filaments", printer) ? filamentGroups(printer, this.shows("external_spool", printer)) : [];
    }

    private size(): { rows: number; gap: number } {
        // Home Assistant asks for the size before the card's first render.
        const printer = this.printer ?? this.findPrinter();
        const titled = typeof this.config?.title !== "string" || this.config.title.trim() !== "";
        return sizeOf({
            header: titled || !!this.icon() || this.shows("state", printer) || this.shows("light", printer),
            picture: this.shows("picture", printer),
            job: this.shows("job", printer),
            controls: this.shows("controls", printer),
            temperatures: !this.shows("temperatures", printer) ? 0 : printer ? heatersOf(printer).length : GUESS.temperatures,
            speed: this.shows("speed", printer),
            groups: printer
                ? this.groups(printer).map(({ trays }) => trays.length)
                : this.shows("filaments")
                  ? [GUESS.trays + (this.shows("external_spool") ? 1 : 0)]
                  : [],
        });
    }

    private entity(slot: Slot): HassEntity | undefined {
        return this.hass && this.printer ? stateOf(this.hass, this.printer, slot) : undefined;
    }

    private phase(): Phase {
        return this.hass && this.printer ? phaseOf(this.hass, this.printer) : "offline";
    }

    /** The pictures the printer has, in the order they are offered. */
    private pictures(): Picture[] {
        return this.printer ? picturesOf(this.printer) : [];
    }

    /** Fetches the camera's picture anew, while it is on the card and the card is seen. */
    private nextFrame(): void {
        if (!this.inView || document.visibilityState !== "visible") return;
        if (this.shows("picture") && this.picture() === "camera") this.frame = Date.now();
    }

    /** The picture shown: the one picked, or the one the config starts with, or the only one there is. */
    private picture(): Picture | undefined {
        const has = this.pictures();
        const first = this.config?.first_picture ?? "auto";
        const wanted = this.picked ?? (first === "auto" ? (busy(this.phase()) ? "camera" : "model") : first);
        return has.includes(wanted) ? wanted : has[0];
    }

    /** The reason the job is paused, when it isn't the user. */
    private pauseReason(): string | undefined {
        const stage = this.hass && this.printer && this.phase() === "pause" ? stageOf(this.hass, this.printer) : undefined;
        return stage && stage !== OWN_PAUSE && (stage.startsWith("paused_") || stage === "m400_pause") ? stage : undefined;
    }

    /** The errors, the reason of the pause and the warnings, in that order, and last what is only told in the dialog. */
    private problems(): Problem[] {
        const problems = this.hass && this.printer ? problemsOf(this.hass, this.printer) : [];
        const reason = this.pauseReason();
        if (!reason) return problems;
        const isError = ({ tone }: Problem) => tone === "error";
        return [
            ...problems.filter(isError),
            { text: this.stageName(reason), tone: "warning" },
            ...problems.filter((problem) => !isError(problem)),
        ];
    }

    private stageName(stage: string): string {
        const key = `stage.${stage}`;
        const name = this.text(key);
        const entity = this.entity("stage");
        return name !== key ? name : ((entity && this.hass?.formatEntityState?.(entity, stage)) ?? stage);
    }

    /* Changing things */

    private shownState(entity: HassEntity | undefined): string | undefined {
        return entity && (this.pending.get(entity.entity_id)?.value ?? entity.state);
    }

    /** Shows a change as made until its entity says anything new, the call fails or the time runs out. */
    private hold(entity: HassEntity, value: string): void {
        this.drop(entity.entity_id);
        const timer = window.setTimeout(() => this.drop(entity.entity_id), PENDING_MS);
        this.pending.set(entity.entity_id, { value, before: entity.state, timer });
        this.requestUpdate();
    }

    private drop(id: string): void {
        window.clearTimeout(this.pending.get(id)?.timer);
        if (this.pending.delete(id)) this.requestUpdate();
    }

    /** Home Assistant tells the user itself when a call fails. The card only takes back what it showed. */
    private call(domain: string, service: string, data: Record<string, unknown>, held: HassEntity): void {
        this.hass!.callService(domain, service, data).catch(() => this.drop(held.entity_id));
    }

    private toggleLight(light: HassEntity): void {
        const value = this.shownState(light) === "on" ? "off" : "on";
        this.hold(light, value);
        this.call("light", `turn_${value}`, { entity_id: light.entity_id }, light);
    }

    private setSpeed(speed: HassEntity, option: string): void {
        if (this.shownState(speed) === option) return;
        this.hold(speed, option);
        this.call("select", "select_option", { entity_id: speed.entity_id, option }, speed);
    }

    /** Pauses, resumes or stops the job. The controls wait until the printer's status changes. */
    private control(action: "pause" | "resume" | "stop"): void {
        const status = this.entity("status");
        const button = this.printer?.slots[action];
        this.asking = false;
        if (!status || !button) return;
        this.hold(status, action);
        this.call("button", "press", { entity_id: button }, status);
    }

    private async ask(asking: boolean): Promise<void> {
        this.asking = asking;
        await this.updateComplete;
        this.renderRoot.querySelector<HTMLElement>(asking ? ".controls .plain:not(.stop)" : ".controls .stop")?.focus();
    }

    private moreInfo(entityId: string): void {
        this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId } }));
    }

    /* The dialog */

    private dialog(): HTMLDialogElement | null {
        return this.renderRoot?.querySelector<HTMLDialogElement>("dialog") ?? null;
    }

    private readonly closed = (): void => {
        this.stopFollowing();
        this.dialogShows = undefined;
    };

    private readonly place = (): void => {
        const dialog = this.dialog();
        const card = this.renderRoot.querySelector<HTMLElement>("ha-card");
        if (!dialog?.open || !card) return;
        placeDialog(dialog, card);
        // The dialog has its width only once it is placed.
        fitSegments(dialog);
    };

    private readonly dialogResizes = new ResizeObserver(this.place);

    private follow(dialog: HTMLDialogElement): void {
        this.dialogResizes.observe(dialog);
        window.addEventListener("resize", this.place);
        window.addEventListener("scroll", this.place, true);
    }

    private stopFollowing(): void {
        this.dialogResizes.disconnect();
        window.removeEventListener("resize", this.place);
        window.removeEventListener("scroll", this.place, true);
    }

    /**
     * Loads Home Assistant's picture element, which plays every kind of camera. It comes with the picture cards, which are
     * loaded once one is made.
     */
    private async loadLive(): Promise<void> {
        if (!customElements.get("hui-image")) {
            const load = (window as unknown as { loadCardHelpers?: () => Promise<CardHelpers> }).loadCardHelpers;
            if (!load) return;
            (await load()).createCardElement({ type: "picture-entity", entity: this.printer?.slots.camera });
            await customElements.whenDefined("hui-image");
        }
        this.live = true;
    }

    /* Updating */

    protected shouldUpdate(changed: PropertyValues): boolean {
        if (changed.size !== 1 || !changed.has("hass") || !this.printer) return true;
        const before = changed.get("hass") as HomeAssistant | undefined;
        if (!before || before.locale !== this.hass?.locale || before.formatEntityState !== this.hass?.formatEntityState) return true;
        if (before.entities !== this.hass?.entities || before.devices !== this.hass?.devices) return true;
        return this.watched(this.printer).some((id) => before.states[id] !== this.hass?.states[id]);
    }

    private watched({ slots, units, spools }: Printer): string[] {
        const ofUnits = units.flatMap(({ trays, temperature, humidity }) => [...trays.map(({ entity }) => entity), temperature, humidity]);
        return [...Object.values(slots), ...ofUnits, ...spools.map(({ entity }) => entity)].filter((id): id is string => !!id);
    }

    protected willUpdate(changed: PropertyValues): void {
        const before = changed.get("hass") as HomeAssistant | undefined;
        const registries = before?.entities !== this.hass?.entities || before?.devices !== this.hass?.devices;
        if (changed.has("config") || (changed.has("hass") && registries)) {
            this.printer = this.findPrinter();
        }
        for (const [id, { before: state }] of this.pending) {
            if (this.hass?.states[id]?.state !== state) this.drop(id);
        }
        // A lost connection tells nothing of the job, which goes on without it.
        const jobIsOn = this.phase() === "offline" ? this.jobIsOn : busy(this.phase());
        if (jobIsOn !== this.jobIsOn) {
            this.jobIsOn = jobIsOn;
            this.picked = undefined;
        }
        if (this.asking && !this.canPress("stop")) this.asking = false;
        if (this.dialogShows === "problems" && !this.problems().length) this.dialogShows = undefined;
    }

    protected updated(): void {
        const dialog = this.dialog();
        if (dialog && this.dialogShows && !dialog.open) {
            dialog.showModal();
            this.follow(dialog);
        } else if (dialog?.open && !this.dialogShows) {
            dialog.close();
        }
        if (dialog?.open) {
            markBar(this, dialog.querySelector<HTMLElement>(".look-scroll"));
            this.place();
        }
        this.fit();
    }

    private fit(): void {
        this.classList.toggle("narrow", this.offsetWidth > 0 && this.offsetWidth < NARROW_PX);
    }

    /* Drawing */

    protected render(): TemplateResult | typeof nothing {
        const { config, hass, printer } = this;
        if (!config || !hass) return nothing;
        const { rows, gap } = this.size();
        const style = `height: ${heightOf(rows)}px; --gap: ${gap}px; --tone: ${TONES[this.phase()]}`;
        const header = this.header();
        if (!printer) {
            const known = config.device && hass.devices?.[config.device];
            const [kind, key] = !config.device ? (["setup", "choose"] as const) : (["missing", known ? "wrong_kind" : "missing"] as const);
            return html`<ha-card style=${style}>${header} ${problem(kind, this.text(`card.${key}`))}</ha-card>`;
        }
        const parts = [
            this.shows("job") ? this.job(hass, printer) : this.shows("picture") ? this.pictureView(true) : nothing,
            this.shows("job") ? this.progress() : nothing,
            this.shows("controls") ? this.controls() : nothing,
            this.shows("temperatures") ? this.temperatures(hass, printer) : nothing,
            this.shows("speed") ? this.speeds() : nothing,
            ...this.groups(printer).map((group) => this.filaments(hass, printer, group)),
        ].filter((part) => part !== nothing);
        return html`<ha-card class="look-dims" style=${style}>
            ${header}
            ${
                parts.length
                    ? html`<div class="body">${parts}</div>`
                    : header === nothing
                      ? problem("setup", this.text("card.nothing_shown"))
                      : nothing
            }
            <dialog
                class="look-dialog"
                aria-label=${this.dialogTitle()}
                @close=${this.closed}
                @pointerdown=${closeBeside}
                @click=${closeBeside}
            >
                ${this.dialogShows === "picture" ? this.largePicture(hass) : this.dialogShows ? this.problemList() : nothing}
            </dialog>
        </ha-card>`;
    }

    private phaseName(): string {
        return this.text(`phase.${this.phase()}`);
    }

    private header(): TemplateResult | typeof nothing {
        const title = this.heading();
        const icon = this.icon();
        const known = !!this.printer;
        const light = known && this.shows("light") ? this.entity("light") : undefined;
        const pill = known && this.shows("state");
        if (!title && !icon && !light && !pill) return nothing;
        const on = this.shownState(light) === "on";
        const lightName = this.text(on ? "card.light_off" : "card.light_on");
        const color = known && this.config?.icon_color !== false ? "--look-state: var(--tone)" : "";
        return html`<div class="look-header">
            <div class="name">
                ${icon ? html`<span class="look-disc" style=${color}><ha-icon icon=${icon}></ha-icon></span>` : nothing}
                ${title ? html`<span class="look-title" title=${title}>${title}</span>` : nothing}
            </div>
            ${pill ? html`<span class="pill cut" title=${this.phaseName()}>${this.phaseName()}</span>` : nothing}
            ${
                light
                    ? html`<button
                          class="round light ${on ? "on" : ""}"
                          title=${lightName}
                          aria-label=${lightName}
                          ?disabled=${this.phase() === "offline" || !usable(light)}
                          @click=${() => this.toggleLight(light)}
                      >
                          <ha-icon icon=${on ? "mdi:lightbulb" : "mdi:lightbulb-outline"}></ha-icon>
                      </button>`
                    : nothing
            }
        </div>`;
    }

    /* The job and its picture */

    private job(hass: HomeAssistant, printer: Printer): TemplateResult {
        const phase = this.phase();
        const on = busy(phase);
        const name = phase === "offline" ? "" : jobName(hass, printer) || this.text("card.no_job");
        const progress = numberOf(this.entity("progress")?.state) ?? 0;
        const first = this.problems().find(({ tone }) => tone !== "info");
        const [line, time] = first ? ["", ""] : this.jobLines(hass, printer);
        return html`<div class="job">
            ${this.shows("picture") ? this.pictureView(false) : nothing}
            <div class="text">
                <div class="title cut" title=${name || nothing}>${name}</div>
                <div class="percent cut ${on ? "" : "word"}">${on ? percent(hass, progress) : this.phaseName()}</div>
                ${
                    first
                        ? html`<button
                              class="notice"
                              style="--tone: ${PROBLEM_LOOKS[first.tone].color}"
                              aria-haspopup="dialog"
                              title=${first.text}
                              @click=${() => (this.dialogShows = "problems")}
                          >
                              <ha-icon icon=${PROBLEM_LOOKS[first.tone].icon}></ha-icon><span>${first.text}</span>
                          </button>`
                        : html`<div class="small cut" title=${line || nothing}>${line}</div>
                              <div class="small cut" title=${time || nothing}>${time}</div>`
                }
            </div>
        </div>`;
    }

    /** The two lines under the percentage: where the job is, and when it is done. */
    private jobLines(hass: HomeAssistant, printer: Printer): [string, string] {
        const phase = this.phase();
        const now = new Date();
        const end = endOf(hass, printer);
        if (phase === "offline") return [this.text("card.no_connection"), ""];
        if (phase === "finish") return [end && end <= now ? this.text("card.finished", { time: moment(hass, end, now) }) : "", ""];
        if (!busy(phase)) return ["", ""];

        const stage = stageOf(hass, printer);
        const layers = [this.entity("layer"), this.entity("layers")].map((entity) => numberOf(entity?.state));
        // Until the job runs, the layers are still the last job's.
        const line =
            stage && stage !== OWN_PAUSE
                ? this.stageName(stage)
                : layers[1] && phase !== "prepare"
                  ? this.text("card.layer", { layer: String(layers[0] ?? 0), layers: String(layers[1]) })
                  : "";
        const minutes = minutesLeft(hass, printer);
        if (!minutes) return [line, ""];
        const left = this.text(minutes < 60 ? "card.minutes" : "card.hours", {
            hours: String(Math.floor(minutes / 60)),
            minutes: String(minutes % 60),
        });
        // While paused the end keeps moving, and the printer doesn't tell it anew.
        return [
            line,
            phase === "pause" || !end || end < now
                ? this.text("card.left", { left })
                : this.text("card.ready", { time: minutes < DAY_MIN ? clock(hass, end) : moment(hass, end, now), left }),
        ];
    }

    private progress(): TemplateResult {
        const phase = this.phase();
        const value = phase === "finish" ? 100 : busy(phase) ? (numberOf(this.entity("progress")?.state) ?? 0) : 0;
        return html`<div
            class="progress"
            role="progressbar"
            aria-label=${this.text("card.progress")}
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow=${value}
        >
            <div style="width: ${Math.min(Math.max(value, 0), 100)}%"></div>
        </div>`;
    }

    private pictureName(picture: Picture): string {
        return this.text(`card.${picture}`);
    }

    /** A picture as an image, over the icon shown in its place when there is none. */
    private image(picture: Picture | undefined): TemplateResult {
        const entity = picture && this.entity(picture);
        const path = usable(entity) && this.phase() !== "offline" ? String(entity.attributes.entity_picture ?? "") : "";
        const icon = picture === "camera" ? "mdi:video-off-outline" : "mdi:cube-outline";
        if (!path || !entity) return html`<ha-icon icon=${icon}></ha-icon>`;
        // An image's state is the time it last changed.
        const stamp = picture === "camera" ? this.frame : entity.state;
        const url = `${path}${path.includes("?") ? "&" : "?"}state=${encodeURIComponent(stamp)}`;
        const failed = (event: Event, value: boolean) => (event.currentTarget as HTMLElement).classList.toggle("failed", value);
        return html`<img
                class=${picture}
                src=${this.hass?.hassUrl?.(url) ?? url}
                alt=${this.pictureName(picture)}
                @load=${(event: Event) => failed(event, false)}
                @error=${(event: Event) => failed(event, true)}
            /><ha-icon icon=${icon}></ha-icon>`;
    }

    /** The picture on the card, with its two buttons, beside the job or alone as wide as the card. */
    private pictureView(wide: boolean): TemplateResult {
        const shown = this.picture();
        const has = this.pictures();
        const name = this.text("card.enlarge");
        return html`<div class="picture ${wide ? "wide" : ""}">
            <button class="view" aria-haspopup="dialog" title=${name} aria-label=${name} @click=${this.enlarge}>
                ${this.image(shown)}
            </button>
            ${
                has.length > 1
                    ? html`<div class="pick" role="group">
                          ${has.map(
                              (picture) =>
                                  html`<button
                                      class=${picture === shown ? "on" : ""}
                                      title=${this.pictureName(picture)}
                                      aria-label=${this.pictureName(picture)}
                                      aria-pressed=${picture === shown ? "true" : "false"}
                                      @click=${() => this.pick(picture)}
                                  >
                                      <ha-icon icon=${PICTURE_ICONS[picture]}></ha-icon>
                                  </button>`,
                          )}
                      </div>`
                    : nothing
            }
        </div>`;
    }

    private pick(picture: Picture): void {
        this.picked = picture;
        if (picture === "camera") this.frame = Date.now();
    }

    private readonly enlarge = (): void => {
        this.dialogShows = "picture";
        if (this.printer?.slots.camera?.startsWith("camera.")) void this.loadLive();
    };

    private dialogTitle(): string {
        return this.dialogShows === "problems" ? this.phaseName() : this.pictureName(this.picture() ?? "model");
    }

    private closeButton(): TemplateResult {
        const name = this.text("card.close");
        return html`<button class="close" title=${name} aria-label=${name} @click=${() => (this.dialogShows = undefined)}>
            <ha-icon icon="mdi:close"></ha-icon>
        </button>`;
    }

    private largePicture(hass: HomeAssistant): TemplateResult {
        const shown = this.picture();
        const has = this.pictures();
        const camera = this.entity("camera");
        const live = shown === "camera" && this.live && usable(camera) && camera.entity_id.startsWith("camera.");
        return html`<div class="dialog-head">
                ${
                    has.length > 1
                        ? segments(
                              has.map((value) => ({ value, name: this.pictureName(value), icon: PICTURE_ICONS[value] })),
                              shown,
                              (picture) => this.pick(picture),
                          )
                        : html`<span class="cut">${this.dialogTitle()}</span>`
                }
                ${this.closeButton()}
            </div>
            <div class="large">
                <div class="view">
                    ${
                        live
                            ? html`<hui-image .hass=${hass} .cameraImage=${camera.entity_id} .cameraView=${"live"}></hui-image>`
                            : this.image(shown)
                    }
                </div>
            </div>`;
    }

    private problemList(): TemplateResult {
        return html`<div class="dialog-head"><span class="cut">${this.dialogTitle()}</span>${this.closeButton()}</div>
            <div class="problems look-scroll">
                ${this.problems().map(
                    ({ text, tone, wiki }) =>
                        html`<div class="problem" style="--tone: ${PROBLEM_LOOKS[tone].color}">
                            <ha-icon icon=${PROBLEM_LOOKS[tone].icon}></ha-icon>
                            <div>
                                <div>${text}</div>
                                ${
                                    wiki
                                        ? html`<a href=${wiki} target="_blank" rel="noreferrer">${this.text("card.open_guide")}</a>`
                                        : nothing
                                }
                            </div>
                        </div>`,
                )}
            </div>`;
    }

    /* The controls */

    /** The integration keeps its buttons available when the connection is lost, and a press then does nothing. */
    private canPress(slot: "pause" | "resume" | "stop"): boolean {
        return this.phase() !== "offline" && usableButton(this.entity(slot));
    }

    private controls(): TemplateResult {
        if (this.asking) {
            return html`<div class="controls">
                <span class="cut" title=${this.text("card.stop_ask")}>${this.text("card.stop_ask")}</span>
                <button class="action stop plain" @click=${() => this.control("stop")}>${this.text("card.stop")}</button>
                <button class="action plain" @click=${() => void this.ask(false)}>${this.text("card.cancel")}</button>
            </div>`;
        }
        const status = this.entity("status");
        const waits = !!status && this.pending.has(status.entity_id);
        const paused = this.phase() === "pause";
        const action = paused ? "resume" : "pause";
        return html`<div class="controls">
            <button
                class="action ${paused ? "main" : ""}"
                ?disabled=${waits || !this.canPress(action)}
                @click=${() => this.control(action)}
            >
                <ha-icon icon=${paused ? "mdi:play" : "mdi:pause"}></ha-icon>${this.text(`card.${action}`)}
            </button>
            <button class="action stop" ?disabled=${waits || !this.canPress("stop")} @click=${() => void this.ask(true)}>
                <ha-icon icon="mdi:stop"></ha-icon>${this.text("card.stop")}
            </button>
        </div>`;
    }

    /* The temperatures */

    private temperatures(hass: HomeAssistant, printer: Printer): TemplateResult {
        const heaters = heatersOf(printer);
        const columns = tilesInLine(heaters.length);
        return html`<div class="tiles ${columns > 2 ? "many" : ""}" style="grid-template-columns: repeat(${columns}, minmax(0, 1fr))">
            ${heaters.map((heater) => this.temperature(hass, printer, heater))}
        </div>`;
    }

    private temperature(hass: HomeAssistant, printer: Printer, heater: Heater): TemplateResult {
        const entity = this.entity(heater);
        const degrees = (one: HassEntity | undefined) => (this.phase() === "offline" || !usable(one) ? undefined : numberOf(one.state));
        const now = degrees(entity);
        const target = degrees(this.entity(`${heater}_target`));
        const unit = String(entity?.attributes.unit_of_measurement ?? "°C");
        const name = this.text(`heater.${heater}`);
        const aim = target ? this.text("card.target", { target: `${whole(hass, target)} ${unit}` }) : "";
        return html`<button class="tile" title=${aim ? `${name}, ${aim}` : name} @click=${() => this.moreInfo(printer.slots[heater]!)}>
            <span class="small"
                ><span class="cut">${name}</span>${
                    target
                        ? html`<span class="target" aria-label=${aim}
                              ><span class="arrow"><ha-icon icon="mdi:arrow-right"></ha-icon></span>${whole(hass, target)}</span
                          >`
                        : nothing
                }</span
            >
            <div class="value cut">${now === undefined ? "–" : `${whole(hass, now)} ${unit}`}</div>
        </button>`;
    }

    /* The speed */

    private speeds(): TemplateResult {
        const speed = this.entity("speed");
        const has = speed?.attributes.options;
        const options = Array.isArray(has) && has.length ? has.map(String) : Object.keys(SPEED_ICONS);
        // The choice has no state while nothing prints, but the sensor of the speed still does.
        const now = usable(speed) ? this.shownState(speed) : this.entity("profile")?.state;
        return html`<div class="tray" role="group" aria-label=${this.text("card.speed")}>
            ${options.map((option) => {
                const key = `speed.${option}`;
                const text = this.text(key);
                const name = text === key ? option : text;
                return html`<button
                    class=${option === now ? "on" : ""}
                    title=${name}
                    aria-pressed=${option === now ? "true" : "false"}
                    ?disabled=${this.phase() === "offline" || !usable(speed)}
                    @click=${() => this.setSpeed(speed!, option)}
                >
                    <ha-icon icon=${SPEED_ICONS[option] ?? "mdi:speedometer"}></ha-icon><span class="cut">${name}</span>
                </button>`;
            })}
        </div>`;
    }

    /* The filaments */

    private filaments(hass: HomeAssistant, printer: Printer, { unit, trays, external }: FilamentGroup): TemplateResult {
        const several = printer.units.length > 1;
        const heading = external ? this.text("card.external") : several && unit ? unit.name : this.text("card.filaments");
        const climate = unit && this.shows("ams_climate") ? this.climate(hass, unit, !several) : "";
        const off = this.phase() === "offline";
        return html`<div class="group ${off ? "off" : ""}">
            <div class="group-head"><b>${heading}</b><span class="small cut" title=${climate || nothing}>${climate}</span></div>
            ${trays.map((tray) => this.filament(hass, printer, tray, external ? "" : this.placeOf(printer, tray)))}
        </div>`;
    }

    /** Where a spool is: its slot or outside, or nothing in a unit of one spool. */
    private placeOf({ spools }: Printer, tray: Tray): string {
        if (spools.includes(tray)) return this.text("card.external_spool");
        return tray.slot === undefined ? "" : this.text("card.slot", { slot: String(tray.slot) });
    }

    private climate(hass: HomeAssistant, unit: Unit, named: boolean): string {
        const [temperature, humidity] = [unit.temperature, unit.humidity].map((id) => hass.states[id ?? ""]);
        const parts = [
            usable(temperature)
                ? `${named ? `${unit.name.startsWith("AMS HT") ? unit.name : "AMS"} ` : ""}${whole(hass, Number(temperature.state))} ${temperature.attributes.unit_of_measurement ?? "°C"}`
                : "",
            usable(humidity) ? this.text("card.humidity", { humidity: percent(hass, Number(humidity.state)) }) : "",
        ];
        return parts.filter(Boolean).join(", ");
    }

    private filament(hass: HomeAssistant, printer: Printer, tray: Tray, place: string): TemplateResult {
        const filament = filamentOf(hass.states[tray.entity]);
        const grams = gramsOf(hass, printer, tray);
        const type = !filament ? "–" : filament.empty ? this.text("card.empty") : filament.type || this.text("card.unknown_filament");
        const left =
            filament?.left === undefined || filament.empty ? "" : this.text("card.spool_left", { left: percent(hass, filament.left) });
        const about = [place, left].filter(Boolean).join(", ");
        const colors = filament && !filament.empty ? filament.colors : [];
        const share = 100 / Math.max(colors.length, 1);
        const ground = colors.length
            ? `background: conic-gradient(${colors.map((color, at) => `${color} ${at * share}% ${(at + 1) * share}%`).join(", ")})`
            : "";
        const used = filament?.active && busy(this.phase());
        const out = used && this.pauseReason() === RUNOUT;
        return html`<button
            class="filament"
            title=${[filament?.name || type, about].filter(Boolean).join(", ")}
            @click=${() => this.moreInfo(tray.entity)}
        >
            <span class="spool" style=${ground}></span>
            <span class="what cut">${type} <span class="small">${about}</span></span>
            ${
                used
                    ? html`<span class="tag" style="--tone: ${out ? "var(--warning)" : "var(--info)"}"
                          >${this.text(out ? "card.run_out" : "card.in_use")}</span
                      >`
                    : nothing
            }
            ${grams ? html`<span class="grams">${whole(hass, grams, true)} g</span>` : nothing}
        </button>`;
    }
}

/** A button's state is the time it was last pressed, and unknown before that. */
function usableButton(entity: HassEntity | undefined): boolean {
    return !!entity && entity.state !== "unavailable";
}

declare global {
    interface HTMLElementTagNameMap {
        "bambu-printer-card": BambuPrinterCard;
    }
}
