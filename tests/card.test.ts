import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import "../src/bambu-printer-card";
import type { BambuPrinterCard } from "../src/bambu-printer-card";
import { partsOffered, tidyConfig } from "../src/editor";
import type { HassEntity, HomeAssistant } from "../src/hass";
import { printerOf } from "../src/printer";
import { PARTS } from "../src/types";
import type { BambuPrinterCardConfig, Part } from "../src/types";
import { PRINTER, changed, entityOf, hassWith, replaced } from "./printer";
import type { Setup } from "./printer";

const callService = vi.fn<HomeAssistant["callService"]>();

async function cardWith(setup: Setup = {}, config: Partial<BambuPrinterCardConfig> = {}): Promise<BambuPrinterCard> {
    const card = document.createElement("bambu-printer-card");
    card.setConfig({ type: "custom:bambu-printer-card", device: PRINTER, ...config });
    card.hass = { ...hassWith(setup), callService };
    document.body.append(card);
    await card.updateComplete;
    return card;
}

async function change(card: BambuPrinterCard, key: string, state: string): Promise<void> {
    card.hass = changed(card.hass!, key, state);
    await card.updateComplete;
}

const find = <T extends HTMLElement>(card: BambuPrinterCard, selector: string) => card.shadowRoot!.querySelector<T>(selector);
const click = async (card: BambuPrinterCard, selector: string) => {
    find(card, selector)!.click();
    await card.updateComplete;
};
const words = (card: BambuPrinterCard, selector: string) => find(card, selector)?.textContent?.replace(/\s+/g, " ").trim();

const paused = {
    "sensor.print_status": "pause",
    "button.pause": "unavailable",
    "button.resume": "unknown",
    "select.printing_speed": "unavailable",
};
const idle = {
    "sensor.print_status": "idle",
    "sensor.stage": "idle",
    "button.pause": "unavailable",
    "button.stop": "unavailable",
    "select.printing_speed": "unavailable",
};

beforeEach(() => {
    vi.useFakeTimers({ now: new Date("2030-01-15T18:00:00Z") });
    callService.mockReset().mockResolvedValue(undefined);
});

afterEach(() => {
    document.body.replaceChildren();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
});

describe("the job", () => {
    it("shows its progress, its layers and when it is done", async () => {
        const card = await cardWith();
        expect(words(card, ".job .text")).toBe("Phone stand 43% Layer 126 / 292 Done 8:49 PM (49 min)");
        expect(words(card, ".look-title")).toBe("Workshop");
    });

    it("tells the day it is done only when the time left doesn't", async () => {
        const card = await cardWith({ states: { "sensor.remaining_time": "5", "sensor.end_time": "2030-01-15T23:00:00+00:00" } });
        expect(words(card, ".job .text")).toContain("Done 1:00 AM (5 h 0 min)");
        await change(card, "sensor.end_time", "2030-01-16T20:00:00+00:00");
        await change(card, "sensor.remaining_time", "26");
        expect(words(card, ".job .text")).toContain("Done tomorrow 10:00 PM (26 h 0 min)");
    });

    it("leaves out the layers while a job is prepared, as they are still the last job's", async () => {
        const last = { "sensor.stage": "idle", "sensor.print_progress": "0", "sensor.remaining_time": "0", "sensor.current_layer": "292" };
        const card = await cardWith({ states: { ...last, "sensor.print_status": "prepare" } });
        expect(words(card, ".job .text")).toBe("Phone stand 0%");
        await change(card, "sensor.current_layer", "0");
        await change(card, "sensor.print_status", "running");
        expect(words(card, ".job .text")).toBe("Phone stand 0% Layer 0 / 292");
    });

    it("tells only the time left when the end has passed and the job still runs", async () => {
        const card = await cardWith({ states: { "sensor.end_time": "2030-01-15T17:59:00+00:00", "sensor.remaining_time": "0.05" } });
        expect(words(card, ".job .text")).toBe("Phone stand 43% Layer 126 / 292 3 min left");
    });

    it("doesn't tell the end of a paused job, which moves, and tells why it is paused", async () => {
        const card = await cardWith({ states: { ...paused, "sensor.stage": "paused_user" } });
        expect(words(card, ".job .text")).toBe("Phone stand 43% Layer 126 / 292 49 min left");
        await change(card, "sensor.stage", "paused_filament_runout");
        expect(words(card, ".notice")).toBe("The filament ran out");
        expect(words(card, ".tag")).toBe("run out");
    });

    it("shows an error before the reason of a pause, that before a warning, and what is only told in the dialog", async () => {
        const hms = (severity: string): Setup => ({
            states: { ...paused, "sensor.stage": "paused_front_cover_falling", "binary_sensor.hms_errors": "on" },
            attributes: { "binary_sensor.hms_errors": { "1-Error": "The lid is open.", "1-Severity": severity } },
        });
        const reason = "The toolhead's front cover came off";
        for (const [severity, texts] of [
            ["serious", ["The lid is open.", reason]],
            ["common", [reason, "The lid is open."]],
            ["info", [reason, "The lid is open."]],
        ] as const) {
            const card = await cardWith(hms(severity));
            expect(words(card, ".notice")).toBe(texts[0]);
            await click(card, ".notice");
            expect([...card.shadowRoot!.querySelectorAll(".problem")].map((one) => one.textContent!.trim())).toEqual(texts);
        }
        const running = await cardWith({ ...hms("info"), states: { "binary_sensor.hms_errors": "on" } });
        expect(find(running, ".notice")).toBeNull();
        expect(words(running, ".job .text")).toContain("Layer 126 / 292");
    });

    it("says the state in place of the progress once it is over, without the times a cancelled job leaves behind", async () => {
        const card = await cardWith({ states: { ...idle, "sensor.print_status": "failed" } });
        expect(words(card, ".job .text")).toBe("Phone stand Stopped");
        await change(card, "sensor.end_time", "2030-01-15T17:30:00+00:00");
        await change(card, "sensor.print_status", "finish");
        expect(words(card, ".job .text")).toBe("Phone stand Finished Finished 7:30 PM");
    });

    it("shows a stage the card has no name for by the integration's own", async () => {
        const card = await cardWith({ states: { "sensor.stage": "polishing" } });
        card.hass = { ...card.hass!, formatEntityState: (_entity, value) => `Name of ${value}` };
        await card.updateComplete;
        expect(words(card, ".job .small")).toBe("Name of polishing");
    });
});

describe("the picture", () => {
    const shown = (card: BambuPrinterCard) => find(card, ".picture img")!.className;

    it("is the camera during a job and the model otherwise, until the user picks one for that job", async () => {
        const card = await cardWith();
        expect(shown(card)).toBe("camera");
        await click(card, ".pick button:first-child");
        expect(shown(card)).toBe("model");
        await change(card, "sensor.print_status", "pause");
        expect(shown(card)).toBe("model");
        await change(card, "sensor.print_status", "finish");
        expect(shown(card)).toBe("model");
        await change(card, "sensor.print_status", "prepare");
        expect(shown(card)).toBe("camera");
        await change(card, "sensor.print_status", "finish");
        expect(shown(card)).toBe("model");
    });

    it("stays the one picked when the connection is lost for a moment", async () => {
        const card = await cardWith();
        await click(card, ".pick button:first-child");
        await change(card, "binary_sensor.online", "off");
        await change(card, "binary_sensor.online", "on");
        expect(shown(card)).toBe("model");
    });

    it("starts with the one set, and is the only one there is", async () => {
        expect(shown(await cardWith({}, { first_picture: "model" }))).toBe("model");
        const card = await cardWith({ states: { "image.cover_image": undefined } }, { first_picture: "model" });
        expect(shown(card)).toBe("camera");
        expect(find(card, ".pick")).toBeNull();
    });

    it("fetches the camera's anew every ten seconds, and not the model's", async () => {
        const card = await cardWith();
        const src = () => find<HTMLImageElement>(card, ".picture img")!.src;
        const first = src();
        await vi.advanceTimersByTimeAsync(10_000);
        expect(src()).not.toBe(first);
        await click(card, ".pick button:first-child");
        const model = src();
        await vi.advanceTimersByTimeAsync(20_000);
        expect(src()).toBe(model);
    });

    it("isn't fetched while the card is out of view, and is at once when it comes back", async () => {
        let seen: (inView: boolean) => void = () => undefined;
        vi.stubGlobal(
            "IntersectionObserver",
            class {
                constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
                    seen = (isIntersecting) => callback([{ isIntersecting }]);
                }
                observe() {}
                disconnect() {}
            },
        );
        const card = await cardWith();
        const src = () => find<HTMLImageElement>(card, ".picture img")!.src;
        const first = src();
        seen(false);
        await vi.advanceTimersByTimeAsync(20_000);
        expect(src()).toBe(first);
        seen(true);
        await card.updateComplete;
        expect(src()).not.toBe(first);
    });

    it("has names in the dialog's chooser from the first opening, as it is measured once the dialog has its width", async () => {
        const placed = (element: Element) => !!element.closest("dialog")?.style.width;
        vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockImplementation(function (this: Element) {
            return placed(this) ? 240 : 60;
        });
        vi.spyOn(HTMLElement.prototype, "scrollWidth", "get").mockReturnValue(43);
        const card = await cardWith();
        await click(card, ".picture .view");
        expect(find(card, ".look-segments")!.className.trim()).toBe("look-segments");
    });

    it("is an icon while the printer can't be reached", async () => {
        const card = await cardWith({ states: { "binary_sensor.online": "off" } });
        expect(find(card, ".picture img")).toBeNull();
        expect(find(card, ".picture .view ha-icon")).not.toBeNull();
    });
});

describe("the controls", () => {
    it("stop the job only after a yes", async () => {
        const card = await cardWith();
        await click(card, ".action.stop");
        expect(callService).not.toHaveBeenCalled();
        await click(card, ".action.plain:not(.stop)");
        expect(words(card, ".controls")).toBe("Pause Stop");
        await click(card, ".action.stop");
        await click(card, ".action.stop");
        expect(callService.mock.calls).toEqual([["button", "press", { entity_id: entityOf(card.hass!, "button.stop").entity_id }]]);
    });

    it("take the question back when the job ends by itself", async () => {
        const card = await cardWith();
        await click(card, ".action.stop");
        await change(card, "button.stop", "unavailable");
        expect(words(card, ".controls")).toBe("Pause Stop");
    });

    it("wait for the printer after a press, and come back if it never answers", async () => {
        const card = await cardWith();
        const pause = () => find<HTMLButtonElement>(card, ".action")!;
        pause().click();
        await card.updateComplete;
        expect(pause().disabled).toBe(true);
        await vi.advanceTimersByTimeAsync(10_000);
        expect(pause().disabled).toBe(false);
        pause().click();
        card.hass = changed(changed(card.hass!, "sensor.print_status", "pause"), "button.resume", "unknown");
        await card.updateComplete;
        expect(words(card, ".action")).toBe("Resume");
        expect(pause().disabled).toBe(false);
    });

    it("show the light and the speed as set at once, and take them back when the call fails", async () => {
        const card = await cardWith();
        const lit = () => find(card, ".round.light")!.classList.contains("on");
        let fail: () => void = () => undefined;
        callService.mockImplementation(() => new Promise((_resolve, reject) => (fail = () => reject(new Error("no")))));
        await click(card, ".round.light");
        expect(lit()).toBe(true);
        fail();
        await vi.advanceTimersByTimeAsync(0);
        expect(lit()).toBe(false);
        await click(card, ".tray button:last-child");
        expect(words(card, ".tray .on")).toBe("Ludicrous");
        fail();
        await vi.advanceTimersByTimeAsync(0);
        expect(words(card, ".tray .on")).toBe("Standard");
        expect(callService.mock.calls.map(([, service]) => service)).toEqual(["turn_on", "select_option"]);
    });

    it("are all disabled without a connection, though the entities stay available, and take the question back", async () => {
        const card = await cardWith();
        await click(card, ".action.stop");
        await change(card, "binary_sensor.online", "off");
        const buttons = [...card.shadowRoot!.querySelectorAll<HTMLButtonElement>(".controls button, .tray button, .round.light")];
        expect(words(card, ".controls")).toBe("Pause Stop");
        expect(buttons.map(({ disabled }) => disabled)).toEqual(Array(7).fill(true));
    });

    it("are drawn but disabled while nothing prints, with the speed still told", async () => {
        const card = await cardWith({ states: idle });
        const buttons = [...card.shadowRoot!.querySelectorAll<HTMLButtonElement>(".controls button, .tray button")];
        expect(buttons.length).toBe(6);
        expect(buttons.every(({ disabled }) => disabled)).toBe(true);
        expect(words(card, ".tray .on")).toBe("Standard");
    });
});

describe("the parts", () => {
    const PLACES: Record<Part, string> = {
        state: ".pill",
        light: ".round.light",
        picture: ".picture",
        job: ".job .text",
        controls: ".controls",
        temperatures: ".tiles",
        speed: ".tray",
        filaments: ".group",
        external_spool: ".filament:nth-of-type(5)",
        ams_climate: ".group-head .small[title]",
    };

    it("can each be left out, the job and the state too", async () => {
        const drawn = async (hide: Part[]) => {
            const card = await cardWith({}, { hide });
            return PARTS.filter((part) => find(card, PLACES[part]));
        };
        expect(await drawn([])).toEqual([...PARTS]);
        for (const part of PARTS) {
            const gone = part === "filaments" ? ["filaments", "external_spool", "ams_climate"] : [part];
            expect(await drawn([part])).toEqual(PARTS.filter((one) => !gone.includes(one)));
        }
    });

    it("leave no header when the title and the icon are gone too, and say so when nothing is left", async () => {
        const bare = { title: " ", icon: "" };
        expect(find(await cardWith({}, { ...bare, hide: ["state", "light"] }), ".look-header")).toBeNull();
        expect(words(await cardWith({}, { ...bare, hide: [...PARTS] }), "ha-card")).toBe("Select the details shown in the card's settings");
    });

    it("keep the card's height whatever the printer does", async () => {
        const rows = async (states: Setup["states"]) => (await cardWith({ states })).getGridOptions().rows;
        const all = [{}, paused, idle, { "binary_sensor.online": "off" }, { "sensor.print_status": "unavailable" }];
        expect(await Promise.all(all.map(rows))).toEqual(all.map(() => 9));
    });
});

describe("the filaments", () => {
    const rowOf = (card: BambuPrinterCard, text: string) =>
        [...card.shadowRoot!.querySelectorAll(".filament")].find((row) => row.textContent!.includes(text));

    it("follow each spool, and the temperature and the humidity of their unit", async () => {
        const card = await cardWith();
        const update = async (key: string, change: (entity: HassEntity) => Partial<HassEntity>) => {
            const { entity_id } = Object.values(card.hass!.entities!).find((one) => one!.translation_key === key)!;
            const entity = card.hass!.states[entity_id]!;
            card.hass = replaced(card.hass!, { ...entity, ...change(entity) });
            await card.updateComplete;
        };
        for (const [key, type] of [
            ["tray", "ASA"],
            ["external_spool", "PVA"],
        ] as const) {
            expect(rowOf(card, type)).toBeUndefined();
            await update(key, ({ attributes }) => ({ attributes: { ...attributes, type } }));
            expect(rowOf(card, type)).toBeDefined();
        }
        await update("ams_temp", () => ({ state: "31" }));
        await update("humidity", () => ({ state: "17" }));
        expect(words(card, ".group-head .small")).toBe("AMS 31 °C, humidity 17%");
    });

    it("name an AMS HT beside its temperature, and no unit whose name is the heading", async () => {
        const heads = async (units: string[]) =>
            [...(await cardWith({ units })).shadowRoot!.querySelectorAll(".group-head")].map((head) =>
                [...head.children].map((part) => part.textContent!.trim()),
            );
        expect(await heads(["128"])).toEqual([["Filaments", "AMS HT 1 26 °C, humidity 29%"]]);
        expect(await heads(["1", "2"])).toEqual([
            ["AMS 1", "26 °C, humidity 29%"],
            ["AMS 2", "26 °C, humidity 29%"],
            ["External spool", ""],
        ]);
    });
});

describe("a card with no printer to show", () => {
    it("says what is wrong", async () => {
        expect(words(await cardWith({}, { device: "" }), ".look-message")).toBe("Select a printer in the card's settings");
        expect(words(await cardWith({}, { device: "gone" }), ".look-message")).toBe("Printer not found");
        const card = await cardWith();
        const devices = { ...card.hass!.devices, lamp: { id: "lamp", name: "Lamp" } };
        card.setConfig({ type: "custom:bambu-printer-card", device: "lamp" });
        card.hass = { ...card.hass!, devices };
        await card.updateComplete;
        expect(words(card, ".look-message")).toBe("The selected device is not a Bambu Lab printer");
    });
});

describe("the editor", () => {
    it("leaves the defaults out of the config, and keeps an icon taken away", () => {
        const type = "custom:bambu-printer-card";
        const form = { type, device: PRINTER, icon: "mdi:printer-3d-nozzle", icon_color: true, first_picture: "auto" as const, hide: [] };
        expect(tidyConfig(form)).toEqual({ type, device: PRINTER });
        expect(tidyConfig({ ...form, icon: undefined }).icon).toBe("");
        expect(tidyConfig({ ...form, title: " " }).title).toBe(" ");
    });

    it("offers the parts the printer has, and the filaments' own only with them", () => {
        const setup = { units: [], spools: 0, states: { "light.chamber_light": undefined, "select.printing_speed": undefined } };
        expect(partsOffered(printerOf(hassWith(setup), PRINTER), undefined)).toEqual([
            "state",
            "picture",
            "job",
            "controls",
            "temperatures",
        ]);
        expect(partsOffered(undefined, undefined)).toEqual([...PARTS]);
        expect(partsOffered(undefined, ["filaments"])).not.toContain("external_spool");
    });
});
