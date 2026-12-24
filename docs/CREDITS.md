# Credits and attribution

## Project-specific work

The design brief specified an original campus RPG, companion concepts and a Security+ learning focus. Codex implemented the demo from that brief. No previous game files were available for reuse.

* The university is fictional, with architectural inspiration from San Antonio. No campus logos or maps were imported.
* Sunset, courtyard and three interior scenes, plus the companion and threat sheets in `assets/`, were generated for this project with OpenAI image tools.
* The procedural player and student sprites, letter grid, icons and movement logic are implemented in [people.js](../src/people.js), [art.js](../src/art.js) and [world.js](../src/world.js). The shield and cursor are original SVGs.
* The optional instrumental campus loop was generated for this project with OpenAI Sound and encoded as MP3. Music starts only when enabled.
* The question bank, simulated records and dialogue are AI-assisted original writing. The objective numbers refer to [CompTIA Security+](https://www.comptia.org/en-us/certifications/security/) SY0-701. No official exam items, test dumps or textbook excerpts are bundled.
* Screenshots were captured from Chromium with Playwright. Playwright is a development tool and is not distributed with the game.

## Bundled third-party software

| Component | Use | License |
| --- | --- | --- |
| [Phaser 3.90.0](https://phaser.io/) | Game runtime | [MIT](../vendor/Phaser-LICENSE.md) |
| [Pixelify Sans](https://fontsource.org/fonts/pixelify-sans) | Headings and controls | [SIL OFL 1.1](../vendor/pixelify-sans-LICENSE.txt) |
| [Silkscreen](https://fontsource.org/fonts/silkscreen) | Labels | [SIL OFL 1.1](../vendor/silkscreen-LICENSE.txt) |
| [Nunito Sans](https://fontsource.org/fonts/nunito-sans) | Dialogue and study text | [SIL OFL 1.1](../vendor/nunito-sans-LICENSE.txt) |

Fonts are locally bundled Latin 700 WOFF2 files from Fontsource. Third-party terms apply to their respective components.
