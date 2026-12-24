# Contributing to SOC Shift

Thanks for wanting to help. You don't need to know how to code. Questions, story ideas, bug reports and art are all welcome.

## Without coding

[Open an issue](https://github.com/NotRob-gif/soc-shift/issues/new) and describe your idea or what went wrong. For a bug, include what you were doing, what happened, and your browser and device.

To suggest a question, include:

- The question
- One right answer and three wrong ones that sound believable
- Why the right answer is right
- The SY0-701 objective it covers, such as 2.4

## With code

1. Fork the repo and make your change in a new branch.
2. Start a local server from the main folder, then open <http://127.0.0.1:4173/>:

   ```sh
   python3 -m http.server 4173 --bind 127.0.0.1
   ```

3. Run `npm test` with Node.js 22.12 or newer. Nothing needs to be installed.
4. Open a pull request and say what you changed and why.

Questions are in [`src/questions.js`](src/questions.js). **Put the right answer first.** The game shuffles the choices for players. Each question needs four different choices and an explanation longer than 60 characters, or the test will fail.

```js
{
  objective: '2.4',
  prompt: 'Your question here?',
  choices: ['Right answer', 'Wrong answer', 'Wrong answer', 'Wrong answer'],
  explanation: 'Why the right answer is right, and why a tempting wrong one is not.',
},
```

Leave `SOC-Shift-V1-Offline.html` alone. It gets rebuilt from the source after changes are merged.

## Rules

- **Write your own questions.** Never copy from a real exam, an exam dump, a textbook or paid study material. Sharing real exam questions breaks CompTIA's rules.
- **Keep it fictional.** Don't use real people, companies, passwords or malware. Use made-up addresses that end in `.example`.
- **Only add art or sound you made or have the right to share.** Say where it came from.
- **Say so if you used AI**, and check the facts yourself first.
- **Be kind.** People here are learning.

I review every change before it goes into the game. By contributing, you agree to share your work under the [MIT License](LICENSE).
