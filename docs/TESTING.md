# Verification

## Release preparation

The Node.js content check passed for 45 questions. A separate local simulation exercised the existing JavaScript with rendering and browser storage replaced by test doubles. All three companions reached Campus Defender through four battles and four guided activities. Checks included route planning, interviews, deliberate mistakes, retry, ticket and battle restoration, and replay. This checks logic only. It does not verify browser rendering, physical input or persistent storage on a device.

## Browser results recorded in the original V1 archive

The demo was served over HTTP and played from New Game through the Campus Defender badge in headless Chromium 156 on Linux using Playwright 1.62.1. The tests use real browser input. They read localStorage for assertions and use the answer key for repeatable choices. They don't inject a save or skip mission stages.

| Run | Viewport and input | Checks |
| --- | --- | --- |
| Sentinel | 1440 × 900, mouse and keyboard | Walk into the lab boundary, optional conversation, case notes, one deliberate miss, review |
| Cipher | 1440 × 900, keyboard and mouse | Nickname, numeric answer keys, deliberate defeat, retry and retained mistakes |
| Specter | 390 × 844, emulated touch | Tap-through completion, perfect score, mobile menus and replay |

All routes visit the courtyard and each interior, interview both students, try a wrong decision in each guided activity, finish all four encounters and verify the results. They reload in the third battle and during ticket entry, restore via Continue, reopen the ending and confirm a fresh replay. Console errors and unhandled page exceptions fail the run.

Additional Chromium layout checks covered 320 × 568, 390 × 844, 768 × 1024, 844 × 390, 1024 × 768 and 1366 × 768. Short screens can scroll within panels. Captures were inspected for readability, sprite clipping and misplaced controls. The five screenshots in this directory are from gameplay, not mockups.

## Repeat

Run the following from the repository root. The structure check needs only Node.js 22.12+.

```sh
npm test
```

This checks 45 distinct prompts, four distinct nonempty choices each, explanations, at least nine items per domain and coverage of all 28 objective codes. Answer keys and explanations were also reviewed for consistency with their scenarios. These checks do not establish official exam equivalence or independent expert validation.

For the optional browser suite, install Playwright locally and start the server.

```sh
npm install --no-save --no-package-lock playwright
npx playwright install chromium
python3 -m http.server 4173 --bind 127.0.0.1
```

In a second terminal at the repository root, run

```sh
npm run playtest -- 0
npm run playtest -- 1
npm run playtest -- 2
```

Each run uses a fresh browser context. The default origin is http://127.0.0.1:4173/. Set `BASE` to change it or `CAPTURE` to an existing output directory for screenshots. Use the Playwright browser by default. The optional `CHROME` environment variable selects a system Chromium binary and the test runner's container flags for isolated CI.

## Additional manual checks

1. Open Controls and About, turn music on and off, then select a companion and try the Back button before confirming.
2. Walk against furniture, NPCs and the fountain. Tap across the fountain and check that the path goes around it. Walk to a doorway and interact.
3. Try both answers to an investigation decision over two attempts. Check that feedback appears and progress advances only after the appropriate answer.
4. Pause a battle, return to the title, then use Continue. Verify health, question, answer order and current turn.
5. Compare a missed choice with the explanation in the final review. Confirm that opponent answers did not increment the player count.

## Limits

Mobile testing used Chromium touch emulation. Native iOS Safari, Android hardware and a live GitHub Pages deployment were not tested. The 60 FPS setting is a target, not a device benchmark. Estimated duration assumes reading the scenario, decisions and feedback. The automated route runs faster than a study session.
