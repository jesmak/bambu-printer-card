/** A made-up printer with its AMS units and external spools, as the bambu_lab integration gives them. */
import type { DeviceEntry, EntityEntry, HassEntity, HomeAssistant } from "../src/hass";

export const PRINTER = "printer";

export interface Setup {
    /** The names of the AMS units' devices end in these. */
    units?: string[];
    spools?: number;
    /** States by the domain and translation key of the printer's own entities, over the ones below. An undefined one isn't there. */
    states?: Record<string, string | undefined>;
    attributes?: Record<string, Record<string, unknown>>;
    trays?: Record<string, unknown>;
}

const RUNNING: Record<string, string | undefined> = {
    "sensor.print_status": "running",
    "sensor.stage": "printing",
    "sensor.print_progress": "43",
    "sensor.remaining_time": "0.8166667",
    "sensor.end_time": "2030-01-15T18:49:00+00:00",
    "sensor.current_layer": "126",
    "sensor.total_layers": "292",
    "sensor.subtask_name": "Phone stand.stl",
    "sensor.print_weight": "42.21",
    "sensor.printer_name": "Workshop",
    "sensor.nozzle_temp": "250",
    "sensor.target_nozzle_temp": "250",
    "sensor.bed_temp": "68",
    "sensor.target_bed_temp": "70",
    "sensor.speed_profile": "standard",
    "binary_sensor.online": "on",
    "binary_sensor.hms_errors": "off",
    "binary_sensor.print_error": "off",
    "button.pause": "unknown",
    "button.resume": "unavailable",
    "button.stop": "unknown",
    "select.printing_speed": "standard",
    "light.chamber_light": "off",
    "image.cover_image": "2030-01-15T16:00:00+00:00",
    "camera.camera": "streaming",
};

export function hassWith({ units = ["1"], spools = 1, states = {}, attributes = {}, trays = {} }: Setup = {}): HomeAssistant {
    const devices: Record<string, DeviceEntry> = { [PRINTER]: { id: PRINTER, name: "P1S_EXAMPLE", model: "P1S" } };
    const entities: Record<string, EntityEntry> = {};
    const all: Record<string, HassEntity> = {};
    // The IDs tell nothing of what the entities are, as in other languages.
    const add = (device: string, key: string, state: string, own: Record<string, unknown> = {}) => {
        const [domain, translation_key] = key.split(".") as [string, string];
        const entity_id = `${domain}.e${Object.keys(entities).length}_${device}`;
        entities[entity_id] = { entity_id, device_id: device, platform: "bambu_lab", translation_key };
        all[entity_id] = { entity_id, state, attributes: own };
    };
    const units_of: Record<string, Record<string, unknown>> = {
        "sensor.remaining_time": { unit_of_measurement: "h" },
        "sensor.print_weight": { "AMS 1 Tray 4": 42.21 },
        "select.printing_speed": { options: ["silent", "standard", "sport", "ludicrous"] },
        "image.cover_image": { entity_picture: "/api/image_proxy/image.cover?token=t" },
        "camera.camera": { entity_picture: "/api/camera_proxy/camera.printer?token=t" },
    };
    for (const [key, state] of Object.entries({ ...RUNNING, ...states })) {
        if (state !== undefined) add(PRINTER, key, state, { ...units_of[key], ...attributes[key] });
    }
    const spool = { color: "#F5F5F5FF", cols: ["#F5F5F5FF"], type: "PETG", name: "Generic PETG", remain: -1, remain_enabled: false };
    for (const unit of units) {
        const id = `ams_${unit}`;
        devices[id] = { id, name: `P1S_EXAMPLE_AMS_${unit}`, via_device_id: PRINTER };
        for (const slot of Number(unit) >= 128 ? [1] : [4, 1, 3, 2]) {
            const own = unit === units[0] && slot === 4 ? trays : {};
            add(id, "sensor.tray", "Generic PETG", { ...spool, slot, active: unit === units[0] && slot === 4, ...own });
        }
        add(id, "sensor.ams_temp", "26.4", { unit_of_measurement: "°C" });
        add(id, "sensor.humidity", "29", { unit_of_measurement: "%" });
    }
    for (let index = 0; index < spools; index++) {
        const id = `spool_${index}`;
        devices[id] = { id, name: `P1S_EXAMPLE_ExternalSpool${index ? index + 1 : ""}`, via_device_id: PRINTER };
        add(id, "sensor.external_spool", "Generic TPU", { ...spool, type: "TPU", name: "Generic TPU", active: false });
    }
    return { states: all, entities, devices, language: "en", callService: async () => undefined };
}

/** The state of one of the printer's own entities, by its domain and translation key. */
export function entityOf(hass: HomeAssistant, key: string): HassEntity {
    const entry = Object.values(hass.entities!).find(
        (one) => one!.device_id === PRINTER && `${one!.entity_id.split(".")[0]}.${one!.translation_key}` === key,
    );
    return hass.states[entry!.entity_id]!;
}

/** The same Home Assistant with one of the printer's entities in another state. */
export function changed(hass: HomeAssistant, key: string, state: string): HomeAssistant {
    const entity = entityOf(hass, key);
    return replaced(hass, { ...entity, state });
}

export function replaced(hass: HomeAssistant, entity: HassEntity): HomeAssistant {
    return { ...hass, states: { ...hass.states, [entity.entity_id]: entity } };
}
