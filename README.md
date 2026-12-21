# Bambu printer card

Home Assistant dashboard card for a Bambu Lab 3D printer, with its job, a picture of it, the controls, the temperatures
and the filaments.

[![GitHub Release][releases-shield]][releases] [![GitHub Release Date][release-date-shield]][releases] [![Downloads][downloads-shield]][releases] [![Marketplace][marketplace-shield]][marketplace] [![License][license-shield]](LICENSE)

<p>
<img src="https://raw.githubusercontent.com/jesmak/bambu-printer-card/main/docs/images/printing-light.png#gh-light-mode-only" width="400" alt="A printer 43 percent into a phone stand, with a picture of the model, the controls, the temperatures, the speed and five filaments">
<img src="https://raw.githubusercontent.com/jesmak/bambu-printer-card/main/docs/images/printing-dark.png#gh-dark-mode-only" width="400" alt="A printer 43 percent into a phone stand, with a picture of the model, the controls, the temperatures, the speed and five filaments">
<img src="https://raw.githubusercontent.com/jesmak/bambu-printer-card/main/docs/images/paused-light.png#gh-light-mode-only" width="400" alt="A printer with two nozzles, paused because its filament ran out, with the camera's picture and the spool that ran out marked">
<img src="https://raw.githubusercontent.com/jesmak/bambu-printer-card/main/docs/images/paused-dark.png#gh-dark-mode-only" width="400" alt="A printer with two nozzles, paused because its filament ran out, with the camera's picture and the spool that ran out marked">
</p>

## What is it?

A custom card that puts a Bambu Lab printer in one place. What is being printed and when it is done come first, beside a
picture of the model or from the camera. Under them are the controls, the temperatures, the printing speed and what is in
each slot of the AMS.

You choose the printer, and the card finds everything else by itself, its AMS units and external spools included. It works
with the printers of the [Bambu Lab integration](https://github.com/greghesp/ha-bambulab), which has to be installed
first. Every part can be left out, so the printer can also be split between two cards.

## Installation

### With the Marketplace

1. Open Settings › Marketplace, choose Add from link and paste `https://github.com/jesmak/bambu-printer-card`
2. Open Bambu printer card in the Marketplace and choose Install
3. Refresh your browser

### Manual

1. Take `dist/bambu-printer-card.js` from the source code of the [latest release][releases] and copy it to the
   `config/www` folder of your Home Assistant installation
2. In Home Assistant settings, open dashboards, click the three dots at the top right and open resources
3. Add a new resource with the path `/local/bambu-printer-card.js` and type JavaScript
4. Refresh your browser

## Options

| Name            | Type    | Description                                                                                             | Default                 |
| --------------- | ------- | ------------------------------------------------------------------------------------------------------- | ----------------------- |
| `type`          | string  | `custom:bambu-printer-card`                                                                             | required                |
| `device`        | string  | The printer's device ID, which the visual editor fills in                                               | required                |
| `title`         | string  | Replaces the title. An empty one or only spaces hides it                                                | the printer's name      |
| `icon`          | string  | Replaces the icon. An empty one hides it                                                                | `mdi:printer-3d-nozzle` |
| `icon_color`    | boolean | Colours the icon by the printer's state                                                                 | `true`                  |
| `hide`          | list    | The parts to leave out. See [parts](#parts)                                                             |                         |
| `first_picture` | string  | The picture shown first. `auto` is the camera during a job and the model otherwise. `model` or `camera` | `auto`                  |

Every option can be set in the card's visual editor.

### Parts

| Name             | What it is                                                                           |
| ---------------- | ------------------------------------------------------------------------------------ |
| `state`          | The printer's state in the header                                                    |
| `light`          | The button of the chamber light                                                      |
| `picture`        | The picture of the model or from the camera. Without `job` it is as wide as the card |
| `job`            | The job's name, progress, layers and time                                            |
| `controls`       | Pause, resume and stop                                                               |
| `temperatures`   | The nozzle, the bed and the chamber                                                  |
| `speed`          | The printing speed                                                                   |
| `filaments`      | What is in the AMS units and on the external spools                                  |
| `external_spool` | The external spools among the filaments                                              |
| `ams_climate`    | The temperature and the humidity of the AMS units                                    |

The header is left out when it has nothing to show, that is, with the title and the icon hidden as well as `state` and
`light`.

## What it shows

- **The header:** the printer's name, its state and a button for the chamber light.
- **The job:** its name, how much of it is done, the layer and when it will be ready. While the printer prepares, what it
  is doing takes the layer's place. An error, the reason the printer paused by itself or a warning takes the place of
  both lines, and a tap opens all of them in full, with a link to Bambu's guide when there is one. What the printer
  only wants to tell is listed there too, but doesn't take the lines' place.
- **The picture:** the model or the camera, switched with the two buttons on it. A tap opens it larger, with the camera
  live. On the card the camera's picture changes every ten seconds, as it does in the larger one when the integration is
  set to give the camera as an image.
- **The controls:** pause or resume, and stop, which asks first. They are always drawn, and disabled when the printer
  can't take them.
- **The temperatures,** with the target beside each one that has a target. A printer with two nozzles has both.
- **The speed.** The printer lets it be changed only while it prints.
- **The filaments,** with the spool's colours, its slot, how much is left when the printer knows it, how many grams the
  job takes, and which one is in use. With several AMS units, each has a list of its own.

Tap a temperature or a filament to open its details. A part the printer doesn't have, such as a camera or a chamber
temperature, isn't shown or offered in the editor. Some printers take only signed commands. The integration then has no
buttons and no choice of speed, so the card leaves those parts out.

The integration says the same of a job that failed and of one that was cancelled, so the card says "Stopped" of both.

### Size

The card's height follows from the parts shown and from what the printer has, and ends on a whole row of a sections view.
It never changes with the printer's state or the card's width. Texts that don't fit are cut short, with the whole text as
a tooltip. The colours come from the theme.

## Examples

### Everything, with the model shown first

```yaml
type: custom:bambu-printer-card
device: 0123456789abcdef0123456789abcdef
first_picture: model
```

### The printer on two cards

The job on one card, and the temperatures and the filaments on another with no header.

<img src="https://raw.githubusercontent.com/jesmak/bambu-printer-card/main/docs/images/job-only-light.png#gh-light-mode-only" width="410" alt="A card with only the job, its picture and its controls">
<img src="https://raw.githubusercontent.com/jesmak/bambu-printer-card/main/docs/images/job-only-dark.png#gh-dark-mode-only" width="410" alt="A card with only the job, its picture and its controls">

```yaml
type: custom:bambu-printer-card
device: 0123456789abcdef0123456789abcdef
hide:
  - light
  - temperatures
  - speed
  - filaments
```

<img src="https://raw.githubusercontent.com/jesmak/bambu-printer-card/main/docs/images/filaments-only-light.png#gh-light-mode-only" width="410" alt="A card with only the temperatures and the filaments, without a header">
<img src="https://raw.githubusercontent.com/jesmak/bambu-printer-card/main/docs/images/filaments-only-dark.png#gh-dark-mode-only" width="410" alt="A card with only the temperatures and the filaments, without a header">

```yaml
type: custom:bambu-printer-card
device: 0123456789abcdef0123456789abcdef
title: " "
icon: ""
hide:
  - state
  - light
  - picture
  - job
  - controls
  - speed
```

## Data

Everything on the card comes from the entities of the [Bambu Lab integration](https://github.com/greghesp/ha-bambulab).
The card finds them by what they are, so renaming them changes nothing. An entity that is disabled is left out. The texts
of errors come from the integration, in the language it has them.

This card is not affiliated with or endorsed by Bambu Lab.

## Translating

The card's texts are in `src/localize/languages/`, one JSON file per language, named by its language code, such as
`en.json` and `fi.json`. To add a language, copy `en.json` to the new language's code, such as `sv.json`, and translate
the values. A file may name a region, such as `pt-br.json`. It is used for `pt-BR`, falling back to a file for the
language alone (`pt.json`), and then to English. Nothing else needs changing. The card finds the file by itself and uses
it when Home Assistant is set to that language. A text left out falls back to English.

| Language | State      |
| -------- | ---------- |
| English  | Up to date |
| Finnish  | Up to date |

## Development

Requires Node 22.13 or newer.

```
npm install
npm run check
```

`npm run check` typechecks, lints, checks formatting, runs the tests and builds `dist/bambu-printer-card.js`, which is
the file the Marketplace installs and is committed to the repository.

| Path                           | What it contains                                             |
| ------------------------------ | ------------------------------------------------------------ |
| `src/bambu-printer-card.ts`    | The card itself                                              |
| `src/styles.ts`, `src/size.ts` | Its styles, and its height in rows from the same measures    |
| `src/editor.ts`                | The visual editor                                            |
| `src/printer.ts`               | Finding the printer's entities, its AMS units and its spools |
| `src/job.ts`                   | What the printer is doing, its errors and its filaments      |
| `src/format.ts`                | Numbers and times in the user's language                     |
| `src/localize/languages/`      | The card's texts, one JSON file per language                 |
| `docs/screenshots.json`        | The made-up data the README's screenshots are taken from     |
| `tests/`                       | Tests, run with vitest                                       |

## Support

Hey dude! Help me out for a couple of :beers: or a :coffee:!

<a href="https://www.buymeacoffee.com/jesmak"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-black.png" height="40" alt="Buy me a coffee"></a>

## License

MIT, see [LICENSE](LICENSE).

[releases-shield]: https://img.shields.io/github/release/jesmak/bambu-printer-card.svg?style=for-the-badge
[release-date-shield]: https://img.shields.io/github/release-date/jesmak/bambu-printer-card?style=for-the-badge
[releases]: https://github.com/jesmak/bambu-printer-card/releases
[downloads-shield]: https://img.shields.io/github/downloads/jesmak/bambu-printer-card/total.svg?style=for-the-badge
[marketplace-shield]: https://img.shields.io/badge/Marketplace-Custom-orange.svg?style=for-the-badge
[marketplace]: https://my.home-assistant.io/redirect/marketplace_repository/?owner=jesmak&repository=bambu-printer-card&category=plugin
[license-shield]: https://img.shields.io/github/license/jesmak/bambu-printer-card.svg?style=for-the-badge
