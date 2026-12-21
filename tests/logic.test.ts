import { describe, expect, it } from "vitest";

import { moment } from "../src/format";
import { filamentOf, gramsOf, jobName, minutesLeft, phaseOf, problemsOf, stageOf } from "../src/job";
import { filamentGroups, heatersOf, printerOf } from "../src/printer";
import { heightOf, sizeOf } from "../src/size";
import type { Parts } from "../src/size";
import { PRINTER, hassWith } from "./printer";
import type { Setup } from "./printer";

const read = (setup?: Setup) => {
    const hass = hassWith(setup);
    return { hass, printer: printerOf(hass, PRINTER)! };
};

describe("the printer", () => {
    it("is found from its own device and from those of its AMS units and spools", () => {
        const hass = hassWith();
        for (const device of [PRINTER, "ams_1", "spool_0"]) expect(printerOf(hass, device)?.device.id).toBe(PRINTER);
        expect(printerOf(hass, "nowhere")).toBeUndefined();
        expect(printerOf(hass, undefined)).toBeUndefined();
    });

    it("isn't one of another integration with the same keys", () => {
        const hass = hassWith();
        for (const entry of Object.values(hass.entities!)) entry!.platform = "other";
        expect(printerOf(hass, PRINTER)).toBeUndefined();
    });

    it("has its slots in order, named as the job's weights name them", () => {
        const { printer } = read({ units: ["2", "1", "128"], spools: 2 });
        expect(printer.units.map(({ name }) => name)).toEqual(["AMS 1", "AMS 2", "AMS HT 1"]);
        expect(printer.units[1]!.trays.map(({ slot, weight }) => [slot, weight])).toEqual([
            [1, "AMS 2 Tray 1"],
            [2, "AMS 2 Tray 2"],
            [3, "AMS 2 Tray 3"],
            [4, "AMS 2 Tray 4"],
        ]);
        expect(printer.units[2]!.trays.map(({ slot, weight }) => [slot, weight])).toEqual([[undefined, "AMS HT 1"]]);
    });

    it("has the job's weights of two external spools the right way round", () => {
        const weights = (spools: number) => {
            const { printer } = read({ spools });
            return printer.spools.map(({ entity, weight }) => [entity.split("_").slice(1).join("_"), weight]);
        };
        expect(weights(1)).toEqual([["spool_0", "External Spool"]]);
        // spool_1 is the device named ExternalSpool2, the main one.
        expect(weights(2)).toEqual([
            ["spool_0", "External Spool 2"],
            ["spool_1", "External Spool"],
        ]);
    });

    it("shows both nozzles in place of the one in use", () => {
        expect(heatersOf(read().printer)).toEqual(["nozzle", "bed"]);
        const two = { "sensor.left_nozzle_temp": "220", "sensor.right_nozzle_temp": "30", "sensor.chamber_temp": "40" };
        expect(heatersOf(read({ states: two }).printer)).toEqual(["left_nozzle", "right_nozzle", "bed", "chamber"]);
    });

    it("has its filaments in one group with one AMS or none, and otherwise in one for each unit and one for the spools", () => {
        const sizes = (setup: Setup, external: boolean) => filamentGroups(read(setup).printer, external).map(({ trays }) => trays.length);
        expect(sizes({}, true)).toEqual([5]);
        expect(sizes({}, false)).toEqual([4]);
        expect(sizes({ units: [] }, true)).toEqual([1]);
        expect(sizes({ units: [] }, false)).toEqual([]);
        expect(sizes({ units: ["1", "2"] }, true)).toEqual([4, 4, 1]);
        expect(sizes({ units: ["1", "2"] }, false)).toEqual([4, 4]);
    });
});

describe("the job", () => {
    const phase = (status: string, online = "on") => {
        const { hass, printer } = read({ states: { "sensor.print_status": status, "binary_sensor.online": online } });
        return phaseOf(hass, printer);
    };

    it("has a phase, and a printer that can't be reached has none of its own", () => {
        expect(["init", "slicing", "running", "failed"].map((status) => phase(status))).toEqual(["idle", "prepare", "running", "failed"]);
        expect([phase("unavailable"), phase("unknown"), phase("offline"), phase("running", "off")]).toEqual(Array(4).fill("offline"));
    });

    it("tells its stage only when that says more than printing", () => {
        const stage = (state: string) => {
            const { hass, printer } = read({ states: { "sensor.stage": state } });
            return stageOf(hass, printer);
        };
        expect([stage("printing"), stage("idle"), stage("unknown"), stage("changing_filament")]).toEqual([
            undefined,
            undefined,
            undefined,
            "changing_filament",
        ]);
    });

    it("counts the time left from any unit", () => {
        const left = (state: string, unit_of_measurement: string) => {
            const { hass, printer } = read({
                states: { "sensor.remaining_time": state },
                attributes: { "sensor.remaining_time": { unit_of_measurement } },
            });
            return minutesLeft(hass, printer);
        };
        expect([left("0.8166667", "h"), left("49", "min"), left("2940", "s"), left("unknown", "h")]).toEqual([49, 49, 49, undefined]);
    });

    it("is named without the endings of its file", () => {
        const name = (state: string) => {
            const { hass, printer } = read({ states: { "sensor.subtask_name": state } });
            return jobName(hass, printer);
        };
        expect(["Stand.stl", "Stand v1.2.gcode.3mf", "Stand v1.2", "unknown"].map(name)).toEqual(["Stand", "Stand v1.2", "Stand v1.2", ""]);
    });

    it("tells what it takes of a filament only while it is on or just done", () => {
        const grams = (status: string) => {
            const { hass, printer } = read({ states: { "sensor.print_status": status } });
            return printer.units[0]!.trays.map((tray) => gramsOf(hass, printer, tray));
        };
        expect(grams("running")).toEqual([undefined, undefined, undefined, 42.21]);
        expect(grams("finish")[3]).toBe(42.21);
        expect(grams("failed")[3]).toBeUndefined();
    });
});

describe("the printer's errors", () => {
    const hms = {
        states: { "binary_sensor.hms_errors": "on", "binary_sensor.print_error": "on" },
        attributes: {
            "binary_sensor.hms_errors": {
                Count: 2,
                "1-Error": "The lid is open.",
                "1-Severity": "common",
                "1-Wiki": "javascript:alert(1)",
                "2-Error": "The nozzle is cold.",
                "2-Severity": "serious",
                "2-Wiki": "https://wiki.example.com/2",
            },
            "binary_sensor.print_error": { code: "0300_400C", error: "The task was canceled." },
        },
    };

    it("are the worst first, with a link only to a web page", () => {
        const { hass, printer } = read(hms);
        expect(problemsOf(hass, printer)).toEqual([
            { text: "The task was canceled.", tone: "error" },
            { text: "The nozzle is cold.", tone: "error", wiki: "https://wiki.example.com/2" },
            { text: "The lid is open.", tone: "warning" },
        ]);
    });

    it("leave out the job's own once the job is over", () => {
        const { hass, printer } = read({ ...hms, states: { ...hms.states, "sensor.print_status": "failed" } });
        expect(problemsOf(hass, printer).map(({ text }) => text)).toEqual(["The nozzle is cold.", "The lid is open."]);
    });
});

describe("a filament", () => {
    const filament = (attributes: Record<string, unknown>, state = "Generic PLA") =>
        filamentOf({
            entity_id: "sensor.tray",
            state,
            attributes: { color: "#112233FF", type: "PLA", name: "Generic PLA", ...attributes },
        });

    it("has every colour it has, and nothing that isn't one", () => {
        expect(filament({ cols: ["#112233FF"] })?.colors).toEqual(["#112233FF"]);
        expect(filament({ cols: ["#112233FF", "#445566FF"] })?.colors).toEqual(["#112233FF", "#445566FF"]);
        expect(filament({ cols: [], color: "red; } body {" })?.colors).toEqual([]);
    });

    it("tells what is left only when the printer knows it", () => {
        expect(filament({ remain: 73, remain_enabled: true })?.left).toBe(73);
        expect(filament({ remain: 0, remain_enabled: true })?.left).toBe(0);
        expect(filament({ remain: -1, remain_enabled: true })?.left).toBeUndefined();
        expect(filament({ remain: 100, remain_enabled: false })?.left).toBeUndefined();
        expect(filament({}, "unavailable")).toBeUndefined();
    });
});

describe("a time", () => {
    const at = (time: string, now: string, locale = {}) =>
        moment({ ...hassWith(), locale: { language: "en-GB", ...locale } }, new Date(time), new Date(now));

    it("has its day before it when it isn't today", () => {
        // The tests run in Helsinki's time, two hours ahead of these in winter.
        expect(at("2030-01-15T18:49:00Z", "2030-01-15T18:00:00Z")).toBe("20:49");
        expect(at("2030-01-15T22:30:00Z", "2030-01-15T21:30:00Z")).toBe("tomorrow 0:30");
        expect(at("2030-01-15T21:30:00Z", "2030-01-15T22:30:00Z")).toBe("yesterday 23:30");
        expect(at("2030-01-18T10:00:00Z", "2030-01-15T10:00:00Z")).toBe("Fri 12:00");
        expect(at("2030-01-05T10:00:00Z", "2030-01-15T10:00:00Z")).toBe("05/01 12:00");
    });

    it("is in the language, the format and the zone the user has chosen", () => {
        expect(at("2030-01-15T18:49:00Z", "2030-01-15T18:00:00Z", { language: "fi" })).toBe("20.49");
        expect(at("2030-01-15T18:49:00Z", "2030-01-15T18:00:00Z", { time_format: "12" })).toMatch(/^8:49\spm$/);
        const server = { ...hassWith(), config: { time_zone: "UTC" }, locale: { language: "en-GB", time_zone: "server" as const } };
        expect(moment(server, new Date("2030-01-15T18:49:00Z"), new Date("2030-01-15T18:00:00Z"))).toBe("18:49");
    });
});

describe("the size", () => {
    const none: Parts = { header: false, picture: false, job: false, controls: false, temperatures: 0, speed: false, groups: [] };
    const all: Parts = { header: true, picture: true, job: true, controls: true, temperatures: 2, speed: true, groups: [5] };

    it("is nine rows with everything a P1S and one AMS have", () => {
        expect(sizeOf(all).rows).toBe(9);
        expect(heightOf(9)).toBe(568);
    });

    it("always has room for the parts and at least their least gaps", () => {
        const flags = ["header", "picture", "job", "controls", "speed"] as const;
        for (let bits = 0; bits < 2 ** flags.length; bits++) {
            for (const temperatures of [0, 2, 3, 4]) {
                for (const groups of [[], [1], [4], [5], [4, 4, 1], [4, 4, 4, 4, 2]]) {
                    const parts = {
                        ...none,
                        ...Object.fromEntries(flags.map((flag, bit) => [flag, !!(bits & (1 << bit))])),
                        temperatures,
                        groups,
                    };
                    const { rows, gap } = sizeOf(parts);
                    const several = [parts.header, parts.picture || parts.job, parts.controls, parts.speed, temperatures, ...groups].filter(
                        Boolean,
                    );
                    expect(rows).toBeGreaterThanOrEqual(2);
                    if (several.length > 1) expect(gap).toBeGreaterThanOrEqual(10);
                    expect(gap).toBeLessThanOrEqual(22);
                }
            }
        }
    });
});
