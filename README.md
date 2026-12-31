# SOC Shift

## [▶ Play from your browser](https://notrob-gif.github.io/soc-shift/)

Nothing to install. Click the link and the game starts.

**A Security+ practice RPG set on a university campus** · Browser demo · One incident · About 15–25 minutes

[Contribute](CONTRIBUTING.md) · [Testing](docs/TESTING.md) · [Credits](docs/CREDITS.md) · [License](LICENSE)

[![SOC Shift title screen with the campus and three companions at sunset](docs/title.png)](https://notrob-gif.github.io/soc-shift/)

A student preparing for a help desk internship joins Mesa Vista University's security operations center. A grant offer appears in student inboxes. Minutes later, a library notice points to the same unfamiliar domain. Can you connect the reports and help the response team contain the incident?

## What players learn

* **Triage phishing reports.** Compare the sender and sign-in domains in two messages. Distinguish a reported lure from a likely account compromise.
* **Reconstruct a timeline.** Compare student interviews with a new device sign-in, an MFA approval and an external forwarding rule. Identify which conclusions the evidence supports.
* **Escalate the incident.** Choose evidence for ticket MV-104, protect sensitive information and prioritize containment. Recommend preventive controls and alerts for future incidents.

## Play the shift

Choose Sentinel, Cipher or Specter. Walk the campus, inspect messages, interview students, compare sign-in and mailbox events, file a help desk ticket and recommend controls. The gold objective takes you to the next interaction. The field menu keeps case notes.

| Campus exploration | Training simulator |
| --- | --- |
| ![Campus courtyard with Maya marked as the next interview](docs/courtyard.png) | ![A companion facing a threat with a four-choice practice question](docs/battle.png) |
| ![Email triage with a simulated grant phishing message](docs/inbox.png) | ![Campus Defender badge and study recommendations](docs/results.png) |

Each round gives you two practice questions unless you finish the encounter first. A correct answer deals one damage. The opponent then attempts a separate question and can miss. Read the explanation before moving on. Defeated players can retry at full health.

The tutorial, two encounters and final boss require **28 correct answers** in total. A deck draws from all five domains before starting the next group of five. The 45 questions have randomized choices, objective codes and explanations. Player attempts, including retries, count toward the summary. Opponent turns and guided investigation decisions are excluded. Missed questions are available for review after the badge ceremony.

| Action | Keyboard | Mouse or touch |
| --- | --- | --- |
| Explore | Arrow keys or WASD | Select a destination |
| Talk or inspect | E, Space or Enter nearby | Select a person, label or objective |
| Choose | Arrows or Tab, then Enter | Select a button |
| Battle | 1–4 | Select an answer |
| Help | H | Help me button |
| Field or battle menu | Esc | Menu button |

Progress saves automatically in this browser under `soc-shift-v1`. Continue restores the last checkpoint. A new game replaces the single save after confirmation. Clearing site data removes it. Music is opt-in.

## Practice exam and study guide

Choose **Practice Exam** on the main menu. Full exam progress, short practice and the campaign save separately. Existing SY0-701 and SY0-801 attempts remain available for review or completion.

* **[Practice Exam](https://notrob-gif.github.io/soc-shift/exam.html).** One fixed SY0-801 exam covers all 27 objectives. Five interactive cases include 105 decisions across governance, incident triage, cloud architecture, device operations and certificate management. The remaining 85 questions have four options and one correct answer each. Choose 90 minutes or no time limit. Retakes keep the same question order and shuffle the multiple-choice options.
* **[Study Guide](https://notrob-gif.github.io/soc-shift/study.html).** Open the guide from the exam page to review 17 lessons, test yourself with flashcards and look up topics in ten reference tables.

Stuck? Choose **Help me**. On campus it says what to do next and can walk you there. In a battle it crosses out two wrong answers. In untimed practice it reveals the solution for zero credit. **Check answer** locks and grades your response. Timed mode holds feedback until grading. After grading, review individual answers and results by objective.

## CompTIA Security+ SY0-701 alignment

The bank includes nine questions per domain and references 28 numbered objectives. Equal practice counts differ from exam weighting. The demo samples each domain without covering every subtopic.

| SY0-701 domain | Examples from the practice bank |
| --- | --- |
| 1. General Security Concepts | Integrity, authorization, zero trust, change control, signatures |
| 2. Threats, Vulnerabilities and Mitigations | Phishing, business email compromise, indicators, segmentation |
| 3. Security Architecture | Shared responsibility, data protection, recovery and resilience |
| 4. Security Operations | Log correlation, mail authentication, incident response and MFA |
| 5. Security Program Management and Oversight | Policy, risk treatment, vendor oversight and training metrics |

The incident is fictional. All email and log exhibits are local text with reserved example domains. No credentials, email accounts or live systems are involved. No telemetry, remote AI, or external services run in the game. Scores are practice feedback, not a prediction of exam results.

## Play offline

Download [SOC-Shift-V1-Offline.html](SOC-Shift-V1-Offline.html) by selecting **Download raw file** (down arrow) on its page, since GitHub cannot preview a file this large. Then open it in a desktop browser. This single file contains the game, Phaser, art, fonts and music. After you have the file, you can disconnect from the internet and double-click it. No server or installation is needed to play. Keep the file in the same location and use the same browser for Continue. Browser settings can limit local file saves. The online version keeps separate progress.

To generate the standalone file from this repository, run the following once with Node.js 22.12 or newer. The packager uses only built-in modules and refuses to overwrite an existing file.

~~~sh
node tools/offline.mjs SOC-Shift-Local.html
~~~

## Run the source version over HTTP

Serve the directory containing `index.html` with a static server. For example, with Python 3 installed, run

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open [localhost:4173](http://127.0.0.1:4173/). ES modules and Phaser's asset loader require HTTP. No build, package installation, API key or database is needed to play.

## Testing

Run **npm test** with Node.js 22.12 or later to check the question bank. The [browser test guide](docs/TESTING.md) covers desktop and touch playthroughs, deliberate errors, retries, saved progress and the ending.

## Implementation

* **Phaser 3.90** renders the campus. Keyboard motion and click-to-walk routes share collision tests. The companion follows a short trail of player positions.
* **HTML, CSS and JavaScript modules** provide the interface, battle state, incident progression, responsive layouts and local persistence. The world loop sleeps during quizzes and menus.
* [World](src/world.js) and [characters](src/people.js) handle exploration. [Game flow](src/main.js), [case evidence](src/case.js) and [questions](src/questions.js) keep authored data separate from rendering.
* The [Practice Exam](src/exam.js) and [Study Guide](src/study.js) run on separate pages. Neither reads or changes the campaign save. The [study notes](src/study-notes.js) contain lessons, flashcards and reference tables.
* [Browser tests](tests/play.mjs) play through the UI using Playwright. [Content checks](tests/content.mjs) validate bank structure and objective coverage.

## Contributing

Questions, story ideas, bug reports and art are welcome, and you don't need to code. Start with the [contributing guide](CONTRIBUTING.md). SOC Shift is shared under the [MIT License](LICENSE). Phaser and the fonts keep [their own licenses](docs/CREDITS.md#bundled-third-party-software).

## Development disclosure

The project creator supplied the game vision, scope, learning goals and requirements. OpenAI Codex implemented the demo from that brief and assisted with dialogue, practice questions, testing and documentation. OpenAI image and audio generation tools produced the location artwork, battle sprites and instrumental loop. The included screenshots show the running demo. See [asset credits and licenses](docs/CREDITS.md).

Independent educational project. CompTIA and Security+ are trademarks of CompTIA. This project is unaffiliated with CompTIA and contains original practice material.
