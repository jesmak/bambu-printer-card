// The card's height in a sections view's rows, and the gap between its parts. Both follow from the config and from what
// the printer has, never from the card's width or from any state.

/** A sections view's row and the gap between two, in pixels. */
const ROW_PX = 56;
const ROW_GAP_PX = 8;

/** The card's border and its padding, above and below. */
const FRAME_PX = 2 * (1 + 16);

/** Every height below is the one styles.ts gives the part. */
const HEADER_PX = 32;
const JOB_PX = 104;
const PICTURE_PX = 200;
const PROGRESS_PX = 4;
const CONTROLS_PX = 32;
const SPEED_PX = 42;
const TILE = { height: 62, gap: 8, inLine: 3 };
const GROUP = { frame: 36, row: 32 };

/** The gap between two parts grows from the first to the second by what whole rows leave over. */
const GAP_PX = { least: 10, most: 22 };

export interface Parts {
    header: boolean;
    picture: boolean;
    job: boolean;
    controls: boolean;
    /** How many temperatures there are. */
    temperatures: number;
    speed: boolean;
    /** How many filaments each group has. */
    groups: number[];
}

/** The height of that many rows in pixels, the gaps between them included. */
export function heightOf(rows: number): number {
    return rows * (ROW_PX + ROW_GAP_PX) - ROW_GAP_PX;
}

/** How many temperatures are side by side. Four are two and two. */
export function tilesInLine(count: number): number {
    return count > TILE.inLine ? 2 : count;
}

function heights(parts: Parts): number[] {
    const lines = parts.temperatures ? Math.ceil(parts.temperatures / tilesInLine(parts.temperatures)) : 0;
    return [
        parts.header ? HEADER_PX : 0,
        // The picture is beside the job, or alone as wide as the card.
        parts.job ? JOB_PX : parts.picture ? PICTURE_PX : 0,
        parts.job ? PROGRESS_PX : 0,
        parts.controls ? CONTROLS_PX : 0,
        lines ? lines * TILE.height + (lines - 1) * TILE.gap : 0,
        parts.speed ? SPEED_PX : 0,
        ...parts.groups.map((rows) => GROUP.frame + rows * GROUP.row),
    ].filter((height) => height > 0);
}

export function sizeOf(parts: Parts): { rows: number; gap: number } {
    const all = heights(parts);
    const gaps = Math.max(all.length - 1, 0);
    const content = FRAME_PX + all.reduce((sum, height) => sum + height, 0);
    const rows = Math.max(2, Math.ceil((content + gaps * GAP_PX.least + ROW_GAP_PX) / (ROW_PX + ROW_GAP_PX)));
    const gap = gaps ? Math.min(GAP_PX.most, (heightOf(rows) - content) / gaps) : 0;
    return { rows, gap };
}
