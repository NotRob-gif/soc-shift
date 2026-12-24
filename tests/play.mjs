// Browser acceptance test. Run against a local HTTP server from the repo root.
// Only user-facing inputs advance the story. Read localStorage for assertions.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { questions } from '../src/questions.js';
import { tasks } from '../src/case.js';
const { chromium } = createRequire(import.meta.url)('playwright');
const start = Number(process.argv[2] || 0),
  mobile = start === 2;
const browser = await chromium.launch({
  executablePath: process.env.CHROME || undefined,
  args: process.env.CHROME ? ['--no-sandbox'] : [],
});
const page = await browser.newPage({
  viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
  hasTouch: mobile,
  isMobile: mobile,
});
const errors = [];
page.on('pageerror', (e) => {
  console.error(e);
  errors.push(e.message);
});
page.on('console', (m) => {
  if (m.type() === 'error') {
    console.log(m.text());
    errors.push(m.text());
  }
});
page.setDefaultTimeout(6500);
const wait = (ms) => page.waitForTimeout(ms);
const data = () =>
  page.evaluate(() => JSON.parse(localStorage.getItem('soc-shift-v1')));
const get = (s) => page.locator(s).first();
const visible = (s) => get(s).isVisible();
const click = async (s) => {
  const el = typeof s === 'string' ? get(s) : s;
  if (mobile) await el.tap();
  else await el.click();
};
const shot = async (name) => {
  if (!process.env.CAPTURE) return;
  await wait(420);
  await page.screenshot({
    path: process.env.CAPTURE + '/' + start + '-' + name + '.png',
  });
};
const label = (text) =>
  page.getByRole('button', { name: text, exact: true }).first();
async function reload() {
  await page.reload();
  await click(label('Continue'));
  await get('#world canvas').waitFor();
}
const primary = () => click('#screen .primary');
async function guideTo(target) {
  for (let n = 0; n < 3; n++) {
    const before = (await data()).room;
    await click('#quest');
    await page.waitForFunction(
      (room) =>
        !document.querySelector('#screen').hidden ||
        JSON.parse(localStorage.getItem('soc-shift-v1')).room !== room,
      before,
    );
    if (await visible('#screen')) return;
    await wait(380);
    const current = (await data()).room;
    console.log('Entered', current);
    await shot(current);
  }
  throw new Error('Unreachable ' + target);
}
async function battle(id) {
  let losing = start === 1 && id === 0,
    missOnce = start === 0 && id === 1,
    first = true,
    turns = 0;
  while (true) {
    assert(++turns < 200);
    const { battle: b } = await data();
    if (!b) break;
    assert.equal(b.id, id);
    if (b.phase === 'ask') {
      if (first) {
        await shot('fight' + id);
        if (id === 2) {
          await reload();
          await get('.answer').waitFor();
          assert.deepEqual((await data()).battle, b);
        }
        first = false;
      }
      const q = questions[b.q];
      const pick = losing || missOnce ? 1 : 0;
      const n = b.order.indexOf(pick);
      assert(
        (await page.locator('.answer').nth(n).textContent()).includes(
          q.choices[pick],
        ),
      );
      if (start === 1) await page.keyboard.press(String(n + 1));
      else await click(page.locator('.answer').nth(n));
      if (missOnce) {
        assert((await get('.why').textContent()) === q.explanation);
        await shot('feedback');
        missOnce = false;
      }
    } else {
      if (b.phase === 'foe') {
        const a = (await data()).answers.slice(-2);
        assert(!a.some((x) => x.q === b.q));
      }
      if (!b.hp) {
        assert(losing);
        losing = false;
        await shot('retry');
      }
      await primary();
    }
  }
  assert(!losing);
  await primary();
}
try {
  await page.goto(process.env.BASE || 'http://127.0.0.1:4173/');
  await shot('title');
  await click(label('Controls'));
  await primary();
  await click(label('About'));
  await primary();
  await click('#sound');
  await click('#sound');
  if (start === 1) await page.keyboard.press('Enter');
  else await click(label('New Game'));
  await get('#hud:not([hidden])').waitFor();
  await shot('opening');
  for (let n = 0; n < 3; n++) await primary();
  await shot('partners');
  await click(page.locator('.pet').nth(start));
  await shot('confirm');
  if (start === 1) await page.fill('input', 'Ember');
  await primary();
  await primary();
  assert.equal((await data()).pet, start);
  if (start === 1) assert.equal((await data()).name, 'Ember');
  await shot('field');
  if (start === 0) {
    await page.keyboard.down('ArrowDown');
    await wait(1500);
    await page.keyboard.up('ArrowDown');
    await page.keyboard.press('Escape');
    const moved = await data();
    assert(moved.y > 365 && moved.y <= 433);
    await primary();
    await click(label('Pat'));
    await get('.dialogue').waitFor();
    await primary();
    await click('#pause');
    await click(label('Case notes'));
    await primary();
    await primary();
  }
  for (let stage = 1; stage <= 12; stage++) {
    assert.equal((await data()).stage, stage);
    console.log('Stage', stage);
    await guideTo(stage);
    if (stage === 1) {
      await primary();
      await primary();
    }
    if ([1, 3, 7, 11].includes(stage)) {
      await battle([1, 3, 7, 11].indexOf(stage));
    } else if (tasks[stage]) {
      await shot('work' + stage);
      for (const [i, [, , , choices]] of tasks[stage].entries()) {
        if (i === 0) {
          await click(label(choices[1]));
          await primary();
          assert.equal((await data()).step, 0);
        }
        await click(label(choices[0]));
        await primary();
        if (stage === 8 && i === 0) {
          await reload();
          await get('#quest').waitFor();
          await guideTo(stage);
          assert.equal((await data()).step, 1);
        }
      }
      await primary();
    } else if (stage === 4 || stage === 5) {
      for (let n = 0; n < 2; n++) {
        await click('.interview button');
        await primary();
      }
      await primary();
    } else {
      await primary();
      await primary();
    }
  }
  assert.equal((await data()).stage, 13);
  await shot('end');
  const result = await data();
  assert.equal(result.answers.filter((a) => a.pick === 0).length, 28);
  const counts = await page.locator('.stats>div').allTextContents();
  assert(counts[0].startsWith(Math.round(2800 / result.answers.length) + '%'));
  assert(counts[1].startsWith(String(result.answers.length)));
  assert(counts[2].startsWith(String(result.answers.length - 28)));
  for (let i = 1; i <= 5; i++) {
    const answers = result.answers.filter(
      (a) => Number(questions[a.q].objective[0]) === i,
    );
    const correct = answers.filter((a) => a.pick === 0).length;
    assert(
      (
        await page
          .locator('.domain')
          .nth(i - 1)
          .textContent()
      ).includes(correct + '/' + answers.length),
    );
  }
  assert.equal(await page.locator('.domain').count(), 5);
  if (start !== 2) {
    await click(label('Review misses'));
    await shot('review');
    const misses = result.answers.length - 28;
    for (let n = 1; n < misses; n++) await click(label('Next'));
    await click(label('Done'));
    await get('.ending').waitFor();
  }
  await click(label('Title'));
  await click(label('Continue'));
  await get('.ending').waitFor();
  await click(label('Replay demo'));
  await primary();
  await get('.dialogue').waitFor();
  assert.equal((await data()).answers.length, 0);
  assert.deepEqual(errors, []);
  console.log('PASS', start, result.answers.length);
} catch (e) {
  console.error(await data(), await page.locator('body').innerText());
  await shot('fail');
  throw e;
} finally {
  await browser.close();
}
