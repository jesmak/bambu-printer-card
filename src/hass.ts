/** The little of Home Assistant a card needs, so the unmaintained custom-card-helpers isn't a dependency. */

export interface HassEntity {
    entity_id: string;
    state: string;
    attributes: Record<string, unknown>;
}

export interface EntityEntry {
    entity_id: string;
    device_id?: string | null;
    /** The integration. */
    platform?: string;
    translation_key?: string | null;
}

export interface DeviceEntry {
    id: string;
    /** The integration's own name, which a name the user gives doesn't change. */
    name?: string | null;
    name_by_user?: string | null;
    model?: string | null;
    via_device_id?: string | null;
}

export interface HomeAssistant {
    states: Record<string, HassEntity | undefined>;
    entities?: Record<string, EntityEntry | undefined>;
    devices?: Record<string, DeviceEntry | undefined>;
    config?: { time_zone?: string };
    language?: string;
    /** `time_zone` is the user's choice between the browser's zone and the server's. */
    locale?: { language?: string; time_format?: "language" | "system" | "12" | "24"; time_zone?: "local" | "server" };
    callService(domain: string, service: string, data?: Record<string, unknown>): Promise<unknown>;
    formatEntityState?(state: HassEntity, value?: string): string;
    hassUrl?(path: string): string;
}

export interface LovelaceCardConfig {
    type: string;
    [key: string]: unknown;
}
