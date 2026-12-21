declare const __CARD_VERSION__: string;

export const CARD_VERSION = __CARD_VERSION__;

/** How long a change is shown as made while the printer hasn't confirmed it. */
export const PENDING_MS = 10_000;

/** How often the camera's picture on the card is fetched, as often as Home Assistant's own cards do. */
export const CAMERA_MS = 10_000;
