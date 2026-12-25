/**
 * Finds what the card shows of a printer: its own entities, its AMS units and its external spools. An entity is known by
 * its translation key, as its ID follows the user's language and names. An AMS unit and an external spool are devices of
 * their own, tied to the printer's.
 */
import type { DeviceEntry, EntityEntry, HomeAssistant } from "./hass";
import type { Part, Picture } from "./types";

const PLATFORM = "bambu_lab";

/** Each entity's domain and translation keys, the first key found being the one used. */
const SLOTS = {
    status: ["sensor.print_status"],
    stage: ["sensor.stage"],
    progress: ["sensor.print_progress"],
    remaining: ["sensor.remaining_time"],
    end: ["sensor.end_time"],
    layer: ["sensor.current_layer"],
    layers: ["sensor.total_layers"],
    job: ["sensor.subtask_name"],
    weight: ["sensor.print_weight"],
    name: ["sensor.printer_name"],
    nozzle: ["sensor.nozzle_temp"],
    nozzle_target: ["sensor.target_nozzle_temp"],
    left_nozzle: ["sensor.left_nozzle_temp"],
    left_nozzle_target: ["sensor.left_target_nozzle_temp"],
    right_nozzle: ["sensor.right_nozzle_temp"],
    right_nozzle_target: ["sensor.right_target_nozzle_temp"],
    bed: ["sensor.bed_temp"],
    bed_target: ["sensor.target_bed_temp"],
    chamber: ["sensor.chamber_temp"],
    chamber_target: ["sensor.target_chamber_temp"],
    profile: ["sensor.speed_profile"],
    online: ["binary_sensor.online"],
    hms: ["binary_sensor.hms_errors"],
    error: ["binary_sensor.print_error"],
    pause: ["button.pause"],
    resume: ["button.resume"],
    stop: ["button.stop"],
    speed: ["select.printing_speed"],
    light: ["light.chamber_light", "light.camera_light"],
    model: ["image.cover_image"],
    // The integration can be set to give the camera as an image instead.
    camera: ["camera.camera", "image.p1p_camera"],
} as const;

export type Slot = keyof typeof SLOTS;

export interface Tray {
    entity: string;
    /** Its name in the attributes of the job's weight. */
    weight: string;
    /** Its number in the unit, or none for an external spool and a unit of one spool. */
    slot?: number;
}

/** An AMS unit. */
export interface Unit {
    name: string;
    trays: Tray[];
    temperature?: string;
    humidity?: string;
}

export interface Printer {
    device: DeviceEntry;
    slots: Partial<Record<Slot, string>>;
    units: Unit[];
    spools: Tray[];
}

/** One temperature of the printer, by the slot of its sensor. */
export type Heater = "nozzle" | "left_nozzle" | "right_nozzle" | "bed" | "chamber";

const keyOf = (entry: EntityEntry) => `${entry.entity_id.split(".")[0]}.${entry.translation_key}`;

const byNumbers = new Intl.Collator("en", { numeric: true }).compare;

/** The first AMS HT is number 128. */
const FIRST_HT = 128;

/** A unit's name as the integration has it in the job's weights, read from its device's name, such as "X1C_EXAMPLE_AMS_2". */
function unitName(device: DeviceEntry, index: number): string {
    const id = /_AMS_(\w+)$/.exec(device.name ?? "")?.[1] ?? String(index + 1);
    const number = Number(id);
    return number >= FIRST_HT ? `AMS HT ${number - FIRST_HT + 1}` : `AMS ${id}`;
}

/** Each entity registry's entities of this integration by their device, so the registry is gone through only once. */
const onDevices = new WeakMap<NonNullable<HomeAssistant["entities"]>, Map<string, EntityEntry[]>>();

function entriesByDevice(entities: NonNullable<HomeAssistant["entities"]>): Map<string, EntityEntry[]> {
    const known = onDevices.get(entities);
    if (known) return known;
    const byDevice = new Map<string, EntityEntry[]>();
    for (const entry of Object.values(entities)) {
        if (!entry?.device_id || entry.platform !== PLATFORM) continue;
        const entries = byDevice.get(entry.device_id);
        if (entries) entries.push(entry);
        else byDevice.set(entry.device_id, [entry]);
    }
    onDevices.set(entities, byDevice);
    return byDevice;
}

/** The printer behind a device, which may be one of its AMS units or spools. None when it isn't a printer of this integration. */
export function printerOf(hass: HomeAssistant, deviceId: string | undefined): Printer | undefined {
    if (!hass.entities) return undefined;
    const byDevice = entriesByDevice(hass.entities);
    const isPrinter = (id: string) => byDevice.get(id)?.some((entry) => keyOf(entry) === "sensor.print_status") ?? false;
    const id = [deviceId, hass.devices?.[deviceId ?? ""]?.via_device_id].find((one) => one && isPrinter(one));
    const device = id ? hass.devices?.[id] : undefined;
    if (!device) return undefined;

    const own = new Map(byDevice.get(device.id)!.map((entry) => [keyOf(entry), entry.entity_id]));
    const slots: Printer["slots"] = {};
    for (const [slot, keys] of Object.entries(SLOTS) as [Slot, readonly string[]][]) {
        const key = keys.find((one) => own.has(one));
        if (key) slots[slot] = own.get(key);
    }

    const parts = Object.values(hass.devices ?? {})
        .filter((one): one is DeviceEntry => one?.via_device_id === device.id)
        .sort((a, b) => byNumbers(a.name ?? "", b.name ?? ""))
        .map((one) => ({ device: one, entries: byDevice.get(one.id) ?? [] }));
    const all = (entries: EntityEntry[], key: string) => entries.filter((entry) => keyOf(entry) === key).map((entry) => entry.entity_id);
    const slotOf = (entity: string, index: number) => Number(hass.states[entity]?.attributes.slot ?? index + 1);

    const units = parts
        .filter(({ entries }) => all(entries, "sensor.tray").length > 0)
        .map(({ device: unit, entries }, index): Unit => {
            const name = unitName(unit, index);
            const trays = all(entries, "sensor.tray").sort(byNumbers);
            const single = name.startsWith("AMS HT");
            return {
                name,
                trays: trays
                    .map((entity, at) => ({ entity, slot: slotOf(entity, at) }))
                    .sort((a, b) => a.slot - b.slot)
                    .map(({ entity, slot }) => (single ? { entity, weight: name } : { entity, slot, weight: `${name} Tray ${slot}` })),
                temperature: all(entries, "sensor.ams_temp")[0],
                humidity: all(entries, "sensor.humidity")[0],
            };
        });
    // With two spools, the one whose device ends in 2 is the main one, which the job's weights call only "External Spool".
    const isMain = ({ name }: DeviceEntry) => /_ExternalSpool2$/.test(name ?? "");
    const two = parts.some(({ device: one }) => isMain(one));
    const spools = parts.flatMap(({ device: one, entries }) =>
        all(entries, "sensor.external_spool").map((entity): Tray => ({
            entity,
            weight: two && !isMain(one) ? "External Spool 2" : "External Spool",
        })),
    );
    return { device, slots, units, spools };
}

/** The pictures the printer has, in the order they are offered. */
export function picturesOf({ slots }: Printer): Picture[] {
    return (["model", "camera"] as const).filter((picture) => slots[picture]);
}

/** The temperatures the printer has. With two nozzles, each is shown instead of the one in use. */
export function heatersOf({ slots }: Printer): Heater[] {
    const nozzles: Heater[] = slots.left_nozzle && slots.right_nozzle ? ["left_nozzle", "right_nozzle"] : ["nozzle"];
    return [...nozzles, "bed" as const, "chamber" as const].filter((heater) => slots[heater]);
}

/** One group of filaments: the unit it is, or none for one that holds them all or the external spools of several units. */
export interface FilamentGroup {
    unit?: Unit;
    trays: Tray[];
    /** Only the external spools, beside units that have groups of their own. */
    external: boolean;
}

/** One group for a printer with one AMS or none, and otherwise one for each AMS and one for the external spools. */
export function filamentGroups({ units, spools }: Printer, external: boolean): FilamentGroup[] {
    const outside = external ? spools : [];
    const groups =
        units.length > 1
            ? [...units.map((unit) => ({ unit, trays: unit.trays, external: false })), { trays: outside, external: true }]
            : [{ unit: units[0], trays: [...(units[0]?.trays ?? []), ...outside], external: false }];
    return groups.filter(({ trays }) => trays.length > 0);
}

/** Whether the printer has anything for a part to show. */
export function hasPart(printer: Printer, part: Part): boolean {
    const { slots, units, spools } = printer;
    switch (part) {
        case "light":
            return !!slots.light;
        case "picture":
            return !!(slots.model || slots.camera);
        case "controls":
            return !!(slots.pause || slots.resume || slots.stop);
        case "temperatures":
            return heatersOf(printer).length > 0;
        case "speed":
            return !!slots.speed;
        case "filaments":
            return units.length + spools.length > 0;
        case "external_spool":
            return spools.length > 0;
        case "ams_climate":
            return units.some((unit) => unit.temperature || unit.humidity);
        default:
            return true;
    }
}
