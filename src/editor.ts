/** The card's visual editor: its title and icon, the printer, the parts shown and which picture comes first. */
import { LitElement, html, nothing } from "lit";
import type { TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import { Typing, dropdown, helperOf, hiddenOf, shownField, shownOf, typedOnly } from "./editor-parts";
import type { HomeAssistant } from "./hass";
import { browserLanguage, translate } from "./localize/localize";
import { hasPart, picturesOf, printerOf } from "./printer";
import type { Printer } from "./printer";
import { DEFAULT_ICON, FIRST_PICTURES, PARTS } from "./types";
import type { BambuPrinterCardConfig, Part } from "./types";

/** What the form edits: the config with its defaults, and the parts to tick in place of those to hide. */
type Form = BambuPrinterCardConfig & { shown?: string[] };

const OF_FILAMENTS: Part[] = ["external_spool", "ams_climate"];

/** The parts to offer: those the printer has, and the filaments' own only while the filaments are shown. */
export function partsOffered(printer: Printer | undefined, hide: readonly Part[] | undefined): Part[] {
    return PARTS.filter((part) => (!printer || hasPart(printer, part)) && !(OF_FILAMENTS.includes(part) && hide?.includes("filaments")));
}

/** The config without the defaults and the empty fields the form fills in. */
export function tidyConfig(value: BambuPrinterCardConfig): BambuPrinterCardConfig {
    const config = { ...value };
    // The picker reports a cleared icon as unset, and an icon left out is the default.
    if (config.icon === DEFAULT_ICON) delete config.icon;
    else config.icon ??= "";
    if (config.icon_color !== false) delete config.icon_color;
    if (config.first_picture === FIRST_PICTURES[0]) delete config.first_picture;
    if (!config.hide?.length) delete config.hide;
    if (!config.device) delete config.device;
    // An empty title, which only YAML can have, is no title. The field reports a cleared one as unset.
    if (config.title === undefined || config.title === null) delete config.title;
    return config;
}

@customElement("bambu-printer-card-editor")
export class BambuPrinterCardEditor extends LitElement {
    @property({ attribute: false }) public hass?: HomeAssistant;
    @state() private config: BambuPrinterCardConfig = { type: "custom:bambu-printer-card" };
    private readonly typing = new Typing(this, () => this.send());

    public setConfig(config: BambuPrinterCardConfig): void {
        this.config = { ...config };
    }

    private readonly text = (key: string): string =>
        translate(this.hass?.locale?.language ?? this.hass?.language ?? browserLanguage(), key);

    protected render(): TemplateResult | typeof nothing {
        if (!this.hass) return nothing;
        const { config } = this;
        const printer = printerOf(this.hass, config.device);
        const offered = partsOffered(printer, config.hide);
        const choosesPicture = !printer || picturesOf(printer).length > 1;
        const shown = shownOf(offered, config.hide);
        const icon = config.icon ?? DEFAULT_ICON;
        const schema = [
            { name: "title", selector: { text: {} } },
            { name: "icon", selector: { icon: {} } },
            ...(icon ? [{ name: "icon_color", selector: { boolean: {} } }] : []),
            {
                name: "device",
                required: true,
                // Every printer has its cover image, and its AMS units and spools have no image. The buttons are missing from
                // a printer that takes only signed commands.
                selector: { device: { filter: { integration: "bambu_lab" }, entity: { domain: "image" } } },
            },
            shownField(offered, (part) => this.text(`editor.part_${part}`)),
            ...(shown.includes("picture") && choosesPicture ? [dropdown("first_picture", FIRST_PICTURES, this.text)] : []),
        ];
        return html`<ha-form
            .hass=${this.hass}
            .data=${{
                ...config,
                icon,
                icon_color: config.icon_color ?? true,
                first_picture: config.first_picture ?? FIRST_PICTURES[0],
                shown,
            }}
            .schema=${schema}
            .computeLabel=${(entry: { name: string }) => this.text(`editor.${entry.name}`)}
            .computeHelper=${(entry: { name: string }) => helperOf(this.text, entry.name)}
            @value-changed=${(event: CustomEvent<{ value: Form }>) => {
                event.stopPropagation();
                this.changed(event.detail.value, offered);
            }}
        ></ha-form>`;
    }

    private changed(value: Form, offered: Part[]): void {
        const { shown, ...rest } = value;
        const next = tidyConfig({ ...rest, hide: hiddenOf(PARTS, offered, shown ?? offered, this.config.hide) as Part[] });
        const typed = typedOnly(next, this.config, ["title"]);
        this.config = next;
        this.typing.changed(typed);
    }

    private send(): void {
        this.dispatchEvent(new CustomEvent("config-changed", { bubbles: true, composed: true, detail: { config: this.config } }));
    }
}
