/** Times and numbers in the user's language, time format and time zone. */
import type { HomeAssistant } from "./hass";

const DAY_MS = 86_400_000;

function languageOf(hass: HomeAssistant): string | undefined {
    return hass.locale?.language ?? hass.language;
}

export function timeZoneOf(hass: HomeAssistant): string | undefined {
    return hass.locale?.time_zone === "server" ? hass.config?.time_zone : undefined;
}

export function percent(hass: HomeAssistant, value: number): string {
    return new Intl.NumberFormat(languageOf(hass), { style: "percent", maximumFractionDigits: 0 }).format(value / 100);
}

/** A number in whole, or one under ten with a decimal when `fine`. */
export function whole(hass: HomeAssistant, value: number, fine = false): string {
    return new Intl.NumberFormat(languageOf(hass), { maximumFractionDigits: fine && value < 10 ? 1 : 0 }).format(value);
}

export function clock(hass: HomeAssistant, time: Date): string {
    const format = hass.locale?.time_format;
    const cycle = format === "12" ? { hour12: true } : format === "24" ? { hourCycle: "h23" as const } : {};
    return new Intl.DateTimeFormat(format === "system" ? undefined : languageOf(hass), {
        hour: "numeric",
        minute: "2-digit",
        timeZone: timeZoneOf(hass),
        ...cycle,
    }).format(time);
}

/** The number of a time's calendar day, so that two can be told apart across a change to summer time. */
function dayNumber(hass: HomeAssistant, time: Date): number {
    const day = new Intl.DateTimeFormat("en-CA", { timeZone: timeZoneOf(hass), dateStyle: "short" }).format(time);
    return Math.round(Date.parse(`${day}T00:00:00Z`) / DAY_MS);
}

/** A time's clock with its day before it when it isn't today: "tomorrow 4:54", "Fri 4:54" within a week and a date past it. */
export function moment(hass: HomeAssistant, time: Date, now: Date): string {
    const days = dayNumber(hass, time) - dayNumber(hass, now);
    if (days === 0) return clock(hass, time);
    const language = languageOf(hass);
    const timeZone = timeZoneOf(hass);
    const day =
        Math.abs(days) === 1
            ? new Intl.RelativeTimeFormat(language, { numeric: "auto" }).format(days, "day")
            : new Intl.DateTimeFormat(
                  language,
                  Math.abs(days) < 7 ? { weekday: "short", timeZone } : { day: "numeric", month: "numeric", timeZone },
              ).format(time);
    return `${day} ${clock(hass, time)}`;
}
