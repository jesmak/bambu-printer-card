import { css } from "lit";
import type { CSSResultGroup } from "lit";

import { lookDialog, lookHeader, lookMessage, lookScroll, lookSegments } from "./look";

/** The heights here are the ones size.ts counts the card's rows from. */
export const styles: CSSResultGroup = [
    lookHeader,
    lookMessage,
    lookScroll,
    lookSegments,
    lookDialog,
    css`
        :host {
            display: block;
            height: 100%;
            --tint: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
            --lit: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
            --error: var(--error-color, #db4437);
            --warning: var(--warning-color, #ffa600);
            --info: var(--info-color, #039be5);
        }

        ha-card {
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            padding: 16px;
            transition: none;
            --look-pad: 16px;
        }

        :host(.narrow) ha-card {
            padding-inline: 12px;
            --look-pad: 12px;
        }

        button {
            font: inherit;
            color: inherit;
            border: 0;
            background: none;
            padding: 0;
            cursor: pointer;
        }

        button:disabled {
            cursor: default;
        }

        ha-icon {
            flex: none;
            display: flex;
            line-height: 0;
        }

        :is(button, a):focus-visible {
            outline: 2px solid var(--primary-color);
            outline-offset: 1px;
        }

        .cut {
            min-width: 0;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        .small {
            font-size: 12px;
            line-height: 16px;
            color: var(--secondary-text-color);
        }

        /* What whole rows leave over is in the gaps, which size.ts gives, and the rest above and below the parts. */
        .body {
            flex: 1 1 0;
            min-height: 0;
            display: flex;
            flex-direction: column;
            justify-content: center;
            gap: var(--gap);
        }

        .look-header + .body {
            padding-top: var(--gap);
        }

        .body > * {
            flex: none;
        }

        /* The header */

        .name {
            flex: 1 1 auto;
            min-width: 0;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .pill {
            flex: none;
            max-width: 50%;
            box-sizing: border-box;
            padding: 0 8px;
            border-radius: 999px;
            font-size: 12px;
            line-height: 18px;
            color: var(--tone);
            background: color-mix(in srgb, var(--tone) 15%, transparent);
        }

        .round {
            flex: none;
            width: 32px;
            height: 32px;
            display: grid;
            place-items: center;
            border-radius: 50%;
            color: var(--secondary-text-color);
            --mdc-icon-size: 20px;
        }

        .round.on {
            color: var(--state-light-active-color, #ffc107);
        }

        .round:disabled {
            opacity: 0.4;
        }

        /* The job and its picture */

        .job {
            height: 104px;
            display: flex;
            align-items: center;
            gap: 14px;
        }

        .job .text {
            flex: 1 1 0;
            min-width: 0;
        }

        .job .title {
            font-size: 14px;
            line-height: 20px;
        }

        .job .percent {
            font-size: 40px;
            line-height: 44px;
            letter-spacing: -0.02em;
        }

        :host(.narrow) .job .percent {
            font-size: 32px;
        }

        .job .word.percent {
            font-size: 24px;
            letter-spacing: 0;
        }

        :host(.narrow) .job .word.percent {
            font-size: 22px;
        }

        .job .small {
            height: 16px;
        }

        .notice {
            width: 100%;
            height: 32px;
            display: flex;
            align-items: flex-start;
            gap: 6px;
            text-align: start;
            font-size: 12px;
            line-height: 16px;
            --mdc-icon-size: 16px;
        }

        .notice ha-icon {
            color: var(--tone);
        }

        .notice span {
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
            overflow: hidden;
            overflow-wrap: anywhere;
        }

        .picture {
            position: relative;
            flex: none;
            width: 104px;
            height: 104px;
        }

        .picture.wide {
            width: 100%;
            height: 200px;
        }

        .view {
            width: 100%;
            height: 100%;
            display: grid;
            place-items: center;
            border-radius: 12px;
            overflow: hidden;
            background: var(--lit);
            color: var(--secondary-text-color);
            --mdc-icon-size: 32px;
        }

        .view img {
            display: block;
            width: 100%;
            height: 100%;
            min-height: 0;
            object-fit: contain;
        }

        .picture .view img.camera {
            object-fit: cover;
        }

        .picture .view:has(+ .pick) :is(img.model, ha-icon) {
            box-sizing: border-box;
            padding: 6px 6px 30px;
        }

        .view img.failed,
        .view img:not(.failed) + ha-icon {
            display: none;
        }

        .picture .view {
            position: relative;
        }

        /* The hover's ring lies over the picture, which covers the ground. */
        .picture .view::after {
            content: "";
            position: absolute;
            inset: 0;
            border-radius: 12px;
        }

        .picture .view:focus-visible {
            outline-offset: -2px;
        }

        .pick {
            position: absolute;
            bottom: 5px;
            left: 50%;
            transform: translateX(-50%);
            display: flex;
            box-sizing: border-box;
            height: 26px;
            border: 1px solid var(--divider-color);
            border-radius: 999px;
            background: color-mix(in srgb, var(--primary-background-color, #fff) 85%, transparent);
            --mdc-icon-size: 16px;
        }

        .pick button {
            width: 34px;
            display: grid;
            place-items: center;
            border-radius: 999px;
            color: var(--secondary-text-color);
        }

        .pick .on {
            color: var(--primary-color);
            background: color-mix(in srgb, var(--primary-color) 14%, transparent);
        }

        .progress {
            height: 4px;
            border-radius: 2px;
            overflow: hidden;
            background: color-mix(in srgb, var(--secondary-text-color) 14%, transparent);
        }

        .progress div {
            height: 100%;
            border-radius: 2px;
            background-color: var(--tone);
            transition:
                width 0.6s ease-out,
                background-color 0.6s ease-out;
        }

        /* The controls */

        .controls {
            height: 32px;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .controls .cut {
            flex: 1 1 0;
        }

        .action {
            position: relative;
            flex: none;
            height: 32px;
            display: flex;
            align-items: center;
            gap: 6px;
            padding: 0 14px 0 10px;
            border-radius: 999px;
            font-size: 13px;
            white-space: nowrap;
            background: var(--lit);
            --mdc-icon-size: 18px;
        }

        /* A press just outside a button counts too, to the middle of the gap. */
        .action::after {
            content: "";
            position: absolute;
            inset: -4px;
        }

        .action.plain {
            padding-inline: 14px;
        }

        .action.main {
            font-weight: 500;
            color: var(--text-primary-color, #fff);
            background: var(--primary-color);
        }

        .action.stop {
            background: color-mix(in srgb, var(--error) 15%, transparent);
        }

        .action:disabled,
        .tray button:disabled {
            opacity: 0.45;
        }

        /* The temperatures */

        .tiles {
            display: grid;
            gap: 8px;
        }

        .tile {
            box-sizing: border-box;
            height: 62px;
            min-width: 0;
            padding: 8px 10px;
            border-radius: 12px;
            text-align: start;
            background: var(--tint);
        }

        .tile .small {
            display: flex;
            justify-content: space-between;
            gap: 6px;
        }

        .target {
            flex: none;
            display: flex;
            align-items: center;
            gap: 3px;
        }

        /* An arrow of 0.8em: the icon's drawing is two thirds of its box, whose empty sides are clipped. */
        .arrow {
            display: flex;
            justify-content: center;
            width: 10px;
            height: 14px;
            overflow: hidden;
            --mdc-icon-size: 14px;
        }

        .tile .value {
            font-size: 24px;
            line-height: 30px;
        }

        :host(.narrow) .tiles.many .tile {
            padding-inline: 8px;
        }

        :host(.narrow) .tiles.many .small {
            gap: 3px;
            font-size: 11px;
        }

        :host(.narrow) .tiles.many .target {
            gap: 1px;
        }

        :host(.narrow) .tiles.many .value {
            font-size: 20px;
        }

        /* The speed */

        .tray {
            box-sizing: border-box;
            height: 42px;
            display: grid;
            grid-auto-flow: column;
            grid-auto-columns: minmax(0, 1fr);
            gap: 3px;
            padding: 3px;
            border-radius: 10px;
            background: var(--tint);
        }

        .tray button {
            min-width: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 5px;
            padding: 0 4px;
            border-radius: 8px;
            font-size: 12px;
            color: var(--secondary-text-color);
            --mdc-icon-size: 18px;
        }

        :host(.narrow) .tray ha-icon {
            display: none;
        }

        .tray .on {
            font-weight: 500;
            color: var(--primary-color);
            background: color-mix(in srgb, var(--primary-color) 14%, transparent);
        }

        /* The filaments */

        .group {
            padding: 8px 8px 2px;
            border-radius: 10px;
            background: var(--tint);
        }

        .group-head {
            display: flex;
            align-items: baseline;
            justify-content: space-between;
            gap: 12px;
            height: 20px;
            margin-bottom: 5px;
            font-size: 14px;
            line-height: 20px;
        }

        .group-head b {
            flex: none;
            font-weight: 600;
        }

        /* The row reaches 6 px past its text, for the lit area's 4 and the focus ring's 2. */
        .filament {
            position: relative;
            box-sizing: border-box;
            width: calc(100% + 12px);
            height: 32px;
            margin-inline: -6px;
            padding: 1px 6px 0;
            border-radius: 10px;
            display: flex;
            align-items: center;
            gap: 10px;
            text-align: start;
            font-size: 14px;
            line-height: 20px;
        }

        .filament + .filament::after {
            content: "";
            position: absolute;
            inset: 0 6px auto;
            height: 1px;
            background: var(--divider-color);
        }

        .filament::before {
            content: "";
            position: absolute;
            inset: 3px 2px 2px;
            border-radius: 8px;
        }

        .filament > * {
            position: relative;
        }

        .filament .what {
            flex: 1 1 0;
        }

        .filament:focus-visible {
            outline-offset: -2px;
        }

        .grams {
            flex: none;
            font-size: 13px;
        }

        .spool {
            flex: none;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            -webkit-mask: radial-gradient(circle, transparent 0 26%, #000 calc(26% + 0.5px));
            mask: radial-gradient(circle, transparent 0 26%, #000 calc(26% + 0.5px));
            box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--primary-text-color) 28%, transparent);
        }

        /* The hole's edge, so a white spool shows on a white card. */
        .spool::after {
            content: "";
            display: block;
            height: 100%;
            background: radial-gradient(
                circle,
                color-mix(in srgb, var(--primary-text-color) 28%, transparent) 0 calc(26% + 1px),
                transparent calc(26% + 1.5px)
            );
        }

        .tag {
            flex: none;
            padding: 0 8px;
            border-radius: 999px;
            font-size: 12px;
            line-height: 18px;
            color: var(--tone);
            background: color-mix(in srgb, var(--tone) 15%, transparent);
        }

        .off {
            opacity: 0.45;
        }

        /* The dialog */

        .look-dialog {
            padding: 0;
        }

        .dialog-head {
            flex: none;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
            height: 40px;
            padding: 8px 8px 0 16px;
            font-size: 14px;
            font-weight: 500;
        }

        .dialog-head .look-segments {
            flex: 0 1 240px;
        }

        .close {
            flex: none;
            width: 40px;
            height: 40px;
            display: grid;
            place-items: center;
            border-radius: 50%;
            color: var(--secondary-text-color);
            --mdc-icon-size: 20px;
        }

        .large {
            flex: 0 1 auto;
            min-height: 0;
            box-sizing: border-box;
            padding: 8px 16px 16px;
        }

        .large .view {
            aspect-ratio: 16 / 9;
            height: auto;
        }

        .large hui-image {
            width: 100%;
        }

        .problems {
            --look-pad: 16px;
            margin: 4px 0 16px 16px;
            margin-inline-end: calc(16px - var(--look-before-bar) - var(--look-bar, 0px));
            display: flex;
            flex-direction: column;
            gap: 12px;
            font-size: 13px;
            line-height: 18px;
        }

        .problem {
            flex: none;
            display: flex;
            gap: 10px;
            overflow-wrap: anywhere;
            --mdc-icon-size: 18px;
        }

        .problem ha-icon {
            color: var(--tone);
        }

        .problem a {
            display: inline-block;
            margin-top: 2px;
            color: var(--primary-color);
            text-decoration: none;
        }

        @media (hover: hover) {
            .round:not(:disabled):hover,
            .close:hover {
                background: var(--lit);
            }

            .round:not(:disabled, .on):hover,
            .close:hover,
            .pick button:not(.on):hover,
            .tray button:not(.on, :disabled):hover {
                color: var(--primary-text-color);
            }

            .picture .view:hover::after {
                box-shadow: inset 0 0 0 2px var(--primary-text-color);
            }

            .action:not(:disabled, .main, .stop):hover {
                background: color-mix(in srgb, var(--secondary-text-color) 24%, transparent);
            }

            .action.main:hover {
                filter: brightness(1.1);
            }

            .action.stop:not(:disabled):hover {
                background: color-mix(in srgb, var(--error) 26%, transparent);
            }

            .tile:hover,
            .filament:hover::before {
                background: var(--lit);
            }

            .notice:hover span,
            .problem a:hover {
                text-decoration: underline;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .progress div {
                transition: none;
            }
        }
    `,
];
