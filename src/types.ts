import type { LovelaceCardConfig } from "./hass";

/** The parts that can be left out, in the order the card shows them. */
export const PARTS = [
    "state",
    "light",
    "picture",
    "job",
    "controls",
    "temperatures",
    "speed",
    "filaments",
    "external_spool",
    "ams_climate",
] as const;
export type Part = (typeof PARTS)[number];

export type Picture = "model" | "camera";
/** What the picture starts with. The first is the default: the camera while a job is on, the model otherwise. */
export const FIRST_PICTURES = ["auto", "model", "camera"] as const;

export const DEFAULT_ICON = "mdi:printer-3d-nozzle";

export interface BambuPrinterCardConfig extends LovelaceCardConfig {
    /** The printer's device. */
    device?: string;
    /** Replaces the printer's name. An empty one or only spaces is none. */
    title?: string;
    /** Replaces the icon. An empty one is none. */
    icon?: string;
    /** Whether the icon takes the state's colour, true by default. */
    icon_color?: boolean;
    hide?: Part[];
    first_picture?: (typeof FIRST_PICTURES)[number];
}
