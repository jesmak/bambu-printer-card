/** What the printer is doing, worked out of its entities. */
import type { HassEntity, HomeAssistant } from "./hass";
import type { Printer, Slot, Tray } from "./printer";

/** `idle` is also a printer that is starting up, and `prepare` one that is slicing. */
export type Phase = "offline" | "idle" | "prepare" | "running" | "pause" | "finish" | "failed";

const PHASES: Record<string, Phase> = {
    init: "idle",
    idle: "idle",
    slicing: "prepare",
    prepare: "prepare",
    running: "running",
    pause: "pause",
    finish: "finish",
    failed: "failed",
};

export interface Problem {
    text: string;
    /** Bambu's own page about it. */
    wiki?: string;
    tone: "error" | "warning" | "info";
}

export interface Filament {
    /** Its colours, more than one for a filament that has several. */
    colors: string[];
    /** The material, or nothing when the printer doesn't know it. */
    type: string;
    name: string;
    empty: boolean;
    active: boolean;
    /** What is left of it in per cent, known only for a spool with the maker's tag. */
    left?: number;
}

export function stateOf(hass: HomeAssistant, printer: Printer, slot: Slot): HassEntity | undefined {
    return hass.states[printer.slots[slot] ?? ""];
}

export const usable = (entity: HassEntity | undefined): entity is HassEntity =>
    !!entity && entity.state !== "unavailable" && entity.state !== "unknown";

export function numberOf(value: unknown): number | undefined {
    if (value === null || value === undefined || value === "") return undefined;
    const number = Number(value);
    return Number.isFinite(number) ? number : undefined;
}

export function phaseOf(hass: HomeAssistant, printer: Printer): Phase {
    if (stateOf(hass, printer, "online")?.state === "off") return "offline";
    return PHASES[stateOf(hass, printer, "status")?.state ?? ""] ?? "offline";
}

/** A job is on. */
export const busy = (phase: Phase): boolean => phase === "prepare" || phase === "running" || phase === "pause";

/** What the printer is doing at the moment, or nothing while it only prints or does nothing. */
export function stageOf(hass: HomeAssistant, printer: Printer): string | undefined {
    const stage = stateOf(hass, printer, "stage");
    return usable(stage) && !["printing", "idle", "offline"].includes(stage.state) ? stage.state : undefined;
}

const TONES: Record<string, Problem["tone"]> = { fatal: "error", serious: "error", info: "info" };

/**
 * The printer's own errors, the worst first. A job's error is told only while the job is on, as it stays for some seconds
 * after a job that was cancelled.
 */
export function problemsOf(hass: HomeAssistant, printer: Printer): Problem[] {
    const phase = phaseOf(hass, printer);
    if (phase === "offline") return [];
    const problems: Problem[] = [];
    const error = stateOf(hass, printer, "error");
    if (error?.state === "on" && busy(phase) && error.attributes.error) {
        problems.push({ text: String(error.attributes.error), tone: "error" });
    }
    const hms = stateOf(hass, printer, "hms");
    if (hms?.state === "on") {
        for (let index = 1; hms.attributes[`${index}-Error`]; index++) {
            const wiki = String(hms.attributes[`${index}-Wiki`] ?? "");
            problems.push({
                text: String(hms.attributes[`${index}-Error`]),
                tone: TONES[String(hms.attributes[`${index}-Severity`])] ?? "warning",
                ...(wiki.startsWith("https://") ? { wiki } : {}),
            });
        }
    }
    const order = ["error", "warning", "info"];
    return problems.sort((a, b) => order.indexOf(a.tone) - order.indexOf(b.tone));
}

const MINUTES: Record<string, number> = { s: 1 / 60, min: 1, h: 60, d: 1440 };

/** The minutes left of the job, whatever unit the user has the sensor in. */
export function minutesLeft(hass: HomeAssistant, printer: Printer): number | undefined {
    const left = stateOf(hass, printer, "remaining");
    const value = numberOf(left?.state);
    return value === undefined ? undefined : Math.round(value * (MINUTES[String(left!.attributes.unit_of_measurement)] ?? 1));
}

export function endOf(hass: HomeAssistant, printer: Printer): Date | undefined {
    const time = Date.parse(stateOf(hass, printer, "end")?.state ?? "");
    return Number.isNaN(time) ? undefined : new Date(time);
}

/** The job's name without the ending of the file it came from. */
export function jobName(hass: HomeAssistant, printer: Printer): string {
    const job = stateOf(hass, printer, "job");
    return usable(job) ? job.state.replace(/(\.(gcode|3mf|stl|step|stp|obj))+$/i, "") : "";
}

/** The grams the job takes of a filament, while there is a job to tell of. */
export function gramsOf(hass: HomeAssistant, printer: Printer, tray: Tray): number | undefined {
    const phase = phaseOf(hass, printer);
    return busy(phase) || phase === "finish" ? numberOf(stateOf(hass, printer, "weight")?.attributes[tray.weight]) : undefined;
}

const COLOR = /^#([0-9a-f]{6}|[0-9a-f]{8})$/i;

export function filamentOf(entity: HassEntity | undefined): Filament | undefined {
    if (!usable(entity)) return undefined;
    const { color, cols, type, name, empty, unknown, active, remain, remain_enabled } = entity.attributes;
    const colors = (Array.isArray(cols) && cols.length > 1 ? cols : [color]).map(String).filter((one) => COLOR.test(one));
    const left = numberOf(remain);
    return {
        colors,
        type: unknown || !type || type === "unknown" ? "" : String(type),
        name: unknown ? "" : String(name ?? ""),
        empty: empty === true,
        active: active === true,
        ...(remain_enabled && left !== undefined && left >= 0 ? { left } : {}),
    };
}
