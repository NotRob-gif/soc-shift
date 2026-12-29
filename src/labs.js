// Practice Labs page. Campaign and exam saves are never read or changed here.
const version = new URL(import.meta.url).search;
const load = (name) => import(`./${name}.js${version}`);
const [ui, model, study, ...sets] = await Promise.all(
  [
    'lab-kit',
    'lab-model',
    'lab-lessons',
    'labs-network',
    'labs-systems',
    'labs-detect',
    'labs-govern',
  ].map(load),
);
const { btn, tools, table, verdict, pixel } = ui;
const { areas, arrange, grade, step, valid } = model;
const { help, lessons, sheets, plan } = study;
const labs = arrange(sets.map((set) => set.default(ui)));

const $ = (id) => document.getElementById(id);
const app = document.querySelector('main');
const session = new URLSearchParams(location.search).has('session');
const saveKey = 'soc-shift-labs-v2',
  firstKey = 'soc-shift-labs-v1';
const book = { guided: true, labs: {} };
let blocked = false;
let lab = null,
  s,
  page = 'home',
  reading = false,
  report = false,
  helping = false,
  exact = false,
  area = 0,
  past = [],
  typing = '';

// A saved lab is used only if its screens and checks can be built from it.
function opens(item, state) {
  try {
    item.view(state);
    item.guide.forEach(([, done]) => done(state));
    return grade(item, state).length > 0;
  } catch {
    return false;
  }
}
function readSave() {
  try {
    const store = session ? sessionStorage : localStorage;
    const data = JSON.parse(store.getItem(saveKey) || 'null');
    if (data) {
      book.guided = data.guided !== false;
      for (const item of labs) {
        const saved = data.labs?.[item.slug];
        if (!saved) continue;
        const ok =
          valid(item, saved.state) &&
          (item.check?.(saved.state) ?? true) &&
          opens(item, saved.state);
        book.labs[item.slug] = {
          passed: saved.passed === true,
          ...(ok ? { state: saved.state } : {}),
        };
      }
      return;
    }
    // Badges from the first release carry over. Its save is left as it was.
    const old = JSON.parse(store.getItem(firstKey) || 'null');
    labs.slice(0, 7).forEach((item, i) => {
      if (old?.[i]?.passed === true) book.labs[item.slug] = { passed: true };
    });
  } catch {
    blocked = true;
  }
}
function save(passed = false) {
  if (lab)
    book.labs[lab.slug] = {
      state: s,
      passed: passed || Boolean(book.labs[lab.slug]?.passed),
    };
  try {
    (session ? sessionStorage : localStorage).setItem(
      saveKey,
      JSON.stringify(book),
    );
  } catch {
    blocked = true;
  }
}

const pad = (i) => String(i + 1).padStart(2, '0');
let quiet;
const say = (message) => {
  $('live').textContent = message;
  clearTimeout(quiet);
  quiet = setTimeout(
    () => ($('live').textContent = ''),
    2600 + message.length * 55,
  );
};
const codes = (item) =>
  [item.v7 && 'SY0-701 ' + item.v7, item.v8 && 'SY0-801 ' + item.v8]
    .filter(Boolean)
    .map((text) => `<span>${text}</span>`)
    .join('');
const where = session ? 'Saved in this tab only.' : 'Saved in this browser.';

function home() {
  const passed = labs.filter((item) => book.labs[item.slug]?.passed).length;
  const shown = labs.filter((item) => !area || item.domain === area);
  const tiles = shown
    .map((item) => {
      const saved = book.labs[item.slug];
      const state = saved?.passed
        ? ['Passed', 'good']
        : saved?.state
          ? ['Resume', '']
          : ['Start', ''];
      return `<a class="tile" href="#${item.slug}">${pixel(item.icon)}
        <div><div class="between"><span class="tiny">Lab ${pad(labs.indexOf(item))} / ${item.time}</span><span class="tag ${state[1]}">${state[0]} \u203a</span></div>
        <h2>${item.title}</h2><p>${item.tool}</p><p class="codes">${codes(item)}</p></div></a>`;
    })
    .join('');
  const filter = ['All labs', ...areas]
    .map(
      (name, i) =>
        `<button type="button" aria-pressed="${i === area}" data-act="area" data-arg="${i}">${i ? i + ' ' : ''}${name}</button>`,
    )
    .join('');
  app.innerHTML = `<section class="hero"><span class="tiny">Mesa Vista University</span><h1 tabindex="-1">Practice Labs</h1>
    <p>Learn a Security+ topic, then practice it on a simulated campus system. Everything is fictional and stays in your browser.</p>
    <div class="between"><strong>${passed} of ${labs.length} passed</strong><progress max="${labs.length}" value="${passed}" aria-label="Labs passed"></progress></div>
    <div class="tools"><a class="button gold" href="#study">Open study guide</a></div></section>
    <div class="homebar"><b>Choose a lab</b><div class="tools">${btn(book.guided ? 'Guided mode' : 'Challenge mode', 'guide')}<a href="${session ? 'labs.html' : 'labs.html?session=1'}">${session ? 'Use device saves' : 'Use this tab only'}</a></div>
    <div class="tabs filter" role="group" aria-label="Exam domain" data-group>${filter}</div></div>
    <div class="tiles">${tiles}</div>
    <p class="footnote">${book.guided ? 'Guided mode starts with a short lesson and coaches each step.' : 'Challenge mode hides the coaching. Try it once you have passed a lab.'} ${where}</p>`;
}

function lessonBody(item) {
  const { idea, terms, exam, cards } = lessons[item.slug];
  return `<div class="lesson"><section>${idea.map((text) => `<p>${text}</p>`).join('')}</section>
    <section><h3>Terms to know</h3><dl class="terms">${terms.map(([word, text]) => `<div><dt>${word}</dt><dd>${text}</dd></div>`).join('')}</dl></section>
    <section class="tips"><h3>On the exam</h3><ul>${exam.map((text) => `<li>${text}</li>`).join('')}</ul></section>
    <section><h3>Check yourself</h3><div class="cards">${cards.map(([ask, answer]) => `<details><summary>${ask}</summary><p>${answer}</p></details>`).join('')}</div></section></div>`;
}

function guidePage() {
  const groups = areas
    .map((name, i) => {
      const mine = labs.filter((item) => item.domain === i + 1);
      return `<h2 class="group">${i + 1}. ${name}</h2>${mine
        .map(
          (item) =>
            `<details class="paper" id="lesson-${item.slug}"><summary>${pixel(item.icon)}<span>${lessons[item.slug].topic}<small>${codes(item)}</small></span></summary>${lessonBody(item)}<div class="tools"><a class="button gold" href="#${item.slug}">Practice this lab \u203a</a></div></details>`,
        )
        .join('')}`;
    })
    .join('');
  app.innerHTML = `<div class="reader"><a class="button" href="#">\u2039 All labs</a>
    <section class="hero small"><span class="tiny">SY0-701 and SY0-801</span><h1 tabindex="-1">Study Guide</h1><p>Short lessons for every lab and quick tables to review before the exam.</p></section>
    <section class="paper open"><h2>How to study with this</h2><ol>${plan.map((text) => `<li>${text}</li>`).join('')}</ol></section>
    <div class="homebar"><b>Lessons</b></div>${groups}
    <div class="homebar"><b>Quick reference</b></div>
    ${sheets.map((sheet) => `<details class="paper"><summary><span>${sheet.title}<small>${sheet.about}</small></span></summary>${table(sheet.head, sheet.rows)}</details>`).join('')}
    <p class="footnote">Original study notes, independent of CompTIA. Check the official objectives for the full list of topics.</p></div>`;
}

function results(marks) {
  const hits = marks.filter((mark) => mark.ok).length,
    pass = hits === marks.length,
    next = labs[labs.indexOf(lab) + 1];
  const lines = marks
    .map((mark) => {
      const help = mark.ok
        ? `<p>${mark.why}</p>`
        : book.guided
          ? `<p>${mark.fix}</p>`
          : `<details><summary>Show hint</summary><p>${mark.fix}</p></details>`;
      return `<div class="finding">${verdict(mark.ok)}<div><b>${mark.title}</b>${help}</div></div>`;
    })
    .join('');
  return `<section id="grade" class="win result ${pass ? 'complete' : ''}" tabindex="-1"><header><h3>${pass ? 'Lab passed' : 'Check your work'}</h3><span>${hits} of ${marks.length} checks</span></header><div class="pane">${lines}
    ${pass ? `<div class="recap"><b>What to remember</b><p>${lab.learn}</p><b>On the job</b><p>${lab.job}</p></div>` : ''}
    <div class="tools">${pass ? `<a class="button gold" href="${next ? '#' + next.slug : '#'}">${next ? 'Next lab' : 'All labs'} \u203a</a><a class="button" href="./exam.html${session ? '?session=1' : ''}">Practice exam</a>` : btn('Keep working', 'edit', '', 'gold')}</div></div></section>`;
}

// Help always points at the first step that is not finished yet.
function helper() {
  const next = lab.guide.findIndex(([, done]) => !done(s));
  const close = btn('Close help', 'help', '', 'mini');
  if (next < 0) {
    const left = grade(lab, s).find((mark) => !mark.ok);
    return `<div class="helper" role="region" aria-label="Help"><div class="between"><b>${left ? 'Almost there' : 'All steps done'}</b>${close}</div><p>${left ? left.fix : `Press <strong>${lab.submit || 'Check work'}</strong> to get your score.`}</p></div>`;
  }
  return `<div class="helper" role="region" aria-label="Help"><div class="between"><b>Step ${next + 1} of ${lab.guide.length}. Do this next:</b>${close}</div><p>${lab.guide[next][0]}</p>
    ${exact ? `<p class="exact"><b>Exactly:</b> ${help[lab.slug][next][1]}</p>` : ''}
    <div class="tools">${btn('Show me where', 'where', next, 'mini')}${exact ? '' : btn('Tell me exactly', 'exact', '', 'mini')}</div></div>`;
}
function point(next) {
  const target = app.querySelectorAll('.console > .win')[help[lab.slug][next][0]];
  if (!target) return;
  target.scrollIntoView({ block: 'start' });
  target.classList.add('spot');
  setTimeout(() => target.classList.remove('spot'), 3200);
}

function labPage() {
  const steps = lab.guide
    .map(([text, done]) => {
      const ok = !reading && done(s);
      return `<li class="${ok ? 'done' : ''}">${text}${ok ? '<span class="sr"> Done.</span>' : ''}</li>`;
    })
    .join('');
  const dock = reading
    ? btn('Start the lab \u203a', 'open', 'lab', 'gold')
    : btn('Reset', 'reset') +
      btn('Undo', 'undo') +
      btn('<span aria-hidden="true">?</span> Help me', 'help', '', 'ask') +
      btn(lab.submit || 'Check work', 'grade', '', 'gold');
  app.innerHTML = `<div class="workspace ${book.guided ? '' : 'challenge'}"><aside>
    <a class="crumb" href="#">\u2039 All labs</a>
    <div class="tiny">Lab ${pad(labs.indexOf(lab))} / ${areas[lab.domain - 1]}</div>
    <h1 tabindex="-1">${lab.title}</h1><p>${lab.brief}</p>
    <div class="between"><b>${book.guided ? 'Guided mode' : 'Challenge mode'}</b>${btn(book.guided ? 'Hide coaching' : 'Show coaching', 'guide')}</div>
    ${book.guided ? `<ol class="path">${steps}</ol>` : ''}
    <p class="codes">${codes(lab)}</p>
    <p class="note">${where} All actions are simulated.</p></aside>
    <div class="console"><div class="titlebar">${pixel(lab.icon)}${reading ? 'Lesson' : lab.tool}<span class="tiny">MVU / ${pad(labs.indexOf(lab))}</span></div>
    <div class="switch" role="group" aria-label="Lesson or lab" data-group>
      <button type="button" aria-pressed="${reading}" data-act="open" data-arg="lesson">1 Lesson</button>
      <button type="button" aria-pressed="${!reading}" data-act="open" data-arg="lab">2 Lab</button></div>
    ${reading ? `<section class="win"><header><h3>${lessons[lab.slug].topic}</h3><span>3 minute read</span></header><div class="pane">${lessonBody(lab)}</div></section>` : lab.view(s) + (report ? results(grade(lab, s)) : '')}
    <div class="dock">${helping && !reading ? helper() : ''}<div class="tools">${dock}</div></div></div></div>`;
  const undo = app.querySelector('[data-act="undo"]');
  if (undo) undo.disabled = !past.length;
  const feed = app.querySelector('.term');
  if (feed) feed.scrollTop = feed.scrollHeight;
}

function draw() {
  $('warning').hidden = !blocked;
  if (page === 'home') home();
  else if (page === 'study') guidePage();
  else labPage();
}

function route() {
  const slug = location.hash.slice(1);
  lab = labs.find((item) => item.slug === slug) ?? null;
  page = lab ? 'lab' : slug === 'study' ? 'study' : 'home';
  past = [];
  report = helping = exact = false;
  typing = '';
  if (lab) {
    const saved = book.labs[slug];
    s = saved?.state ?? structuredClone(lab.start);
    reading = book.guided && !saved;
  }
  document.title = `${lab ? lab.title : page === 'study' ? 'Study Guide' : 'Practice Labs'} \u2022 SOC Shift`;
  say('');
  draw();
  app.querySelector('h1')?.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

// Moving around a screen is not a change that needs undo or a new check.
function changed(a, b) {
  const skip = lab.nav || [];
  return Object.keys(a).some(
    (key) =>
      !skip.includes(key) && JSON.stringify(a[key]) !== JSON.stringify(b[key]),
  );
}
function remember() {
  past.push(s);
  if (past.length > 60) past.shift();
  report = false;
}

function check() {
  report = true;
  const marks = grade(lab, s),
    pass = marks.every((mark) => mark.ok);
  save(pass);
  draw();
  say(
    pass
      ? 'Lab passed.'
      : `${marks.filter((mark) => mark.ok).length} of ${marks.length} checks passed.`,
  );
  $('grade').focus({ preventScroll: true });
  $('grade').scrollIntoView({ block: 'start' });
}
function undo() {
  if (!past.length) return;
  s = past.pop();
  report = false;
  typing = '';
  save();
  draw();
  say('Last change undone.');
}

function perform(act, arg, value) {
  const result = step(lab, s, act, arg, value);
  if (!result) return false;
  const before = lab.guide.findIndex(([, done]) => !done(s));
  if (changed(s, result.next)) remember();
  s = result.next;
  if (before !== lab.guide.findIndex(([, done]) => !done(s))) exact = false;
  typing = '';
  save();
  say(result.message);
  return true;
}

// Redraw, then put focus and scroll position back where they were.
function redraw(source) {
  const top = source.getBoundingClientRect().top;
  const { act, arg, field, bit, text } = source.dataset;
  const same = text
    ? `[data-text="${text}"]`
    : field
      ? `[data-field="${field}"]${bit ? `[data-bit="${bit}"]` : ''}`
      : `[data-act="${act}"][data-arg="${CSS.escape(arg ?? '')}"]`;
  const kept = app.querySelector('.term')?.scrollTop;
  draw();
  const target = app.querySelector(same);
  if (!target) {
    app.querySelector('.console, .tiles')?.scrollIntoView({ block: 'nearest' });
    return;
  }
  target.focus({ preventScroll: true });
  window.scrollBy(0, target.getBoundingClientRect().top - top);
  const feed = app.querySelector('.term');
  if (feed && text === undefined) feed.scrollTop = kept;
}

function onClick(event) {
  const source = event.target.closest('[data-act],[data-fill]');
  if (!source || source.disabled) return;
  if (source.dataset.fill) {
    const line = app.querySelector('[data-text="line"]');
    line.value = source.dataset.fill;
    line.dispatchEvent(new Event('input', { bubbles: true }));
    line.focus();
    return;
  }
  const { act, arg = '' } = source.dataset;
  switch (act) {
    case 'area':
      area = Number(arg);
      return redraw(source);
    case 'guide':
      book.guided = !book.guided;
      if (!book.guided) reading = false;
      save();
      return redraw(source);
    case 'open':
      reading = arg === 'lesson';
      if (!reading && !book.labs[lab.slug]) save();
      draw();
      app.querySelector('.console').scrollIntoView({ block: 'start' });
      app
        .querySelector(`.switch [data-arg="${arg}"]`)
        .focus({ preventScroll: true });
      return;
    case 'grade':
      return check();
    case 'help':
      helping = !helping;
      exact = false;
      draw();
      return app.querySelector(helping ? '.helper button' : '.ask').focus({
        preventScroll: true,
      });
    case 'where':
      return point(Number(arg));
    case 'exact':
      exact = true;
      draw();
      return app.querySelector('[data-act="where"]').focus({
        preventScroll: true,
      });
    case 'edit':
      report = false;
      draw();
      app.querySelector('.console').scrollIntoView({ block: 'start' });
      return;
    case 'reset':
      return $('reset').showModal();
    case 'undo':
      undo();
      return app.querySelector('[data-act="grade"]')?.focus({
        preventScroll: true,
      });
  }
  if (perform(act, arg)) redraw(source);
}

function onChange(event) {
  const source = event.target;
  const { field, bit } = source.dataset;
  if (!field) return;
  if (perform(bit ? 'bit' : 'set', `${field}:${bit ?? source.value}`))
    redraw(source);
}

// Typing updates the state quietly so the cursor never jumps.
function onInput(event) {
  const field = event.target.dataset.text;
  if (!field) return;
  const result = step(lab, s, 'text', field, event.target.value);
  if (!result) return;
  if (typing !== field && changed(s, result.next)) remember();
  if (changed(s, result.next)) typing = field;
  s = result.next;
  save();
}

function onSubmit(event) {
  event.preventDefault();
  const form = event.target.closest('[data-form]');
  if (!form) return;
  const line = form.querySelector('input');
  if (perform(form.dataset.form)) redraw(line);
}

let recall = 0;
function onKey(event) {
  const { key, target } = event;
  const typed = target.matches('input[type="text"], textarea');
  if ((event.ctrlKey || event.metaKey) && lab && !$('reset').open) {
    if (key === 'Enter' && !reading) {
      event.preventDefault();
      check();
    } else if (key.toLowerCase() === 'z' && !event.shiftKey && !typed && !reading) {
      event.preventDefault();
      undo();
    }
    return;
  }
  if (target.dataset.history !== undefined && /^Arrow(Up|Down)$/.test(key)) {
    event.preventDefault();
    recall = Math.max(
      0,
      Math.min(s.hist.length, recall + (key === 'ArrowUp' ? 1 : -1)),
    );
    target.value = recall ? s.hist.at(-recall) : '';
    target.dispatchEvent(new Event('input', { bubbles: true }));
    return;
  }
  if (key === 'Enter') recall = 0;
  const group = target.closest('[data-group]');
  if (group && target.tagName === 'BUTTON' && /^Arrow/.test(key)) {
    event.preventDefault();
    const list = [...group.querySelectorAll('button:not(:disabled)')];
    const move = /Right|Down/.test(key) ? 1 : -1;
    list[(list.indexOf(target) + move + list.length) % list.length].focus();
  }
}

readSave();
app.addEventListener('click', onClick);
app.addEventListener('change', onChange);
app.addEventListener('input', onInput);
app.addEventListener('submit', onSubmit);
document.addEventListener('keydown', onKey);
$('reset').addEventListener('close', (event) => {
  const dialog = event.currentTarget,
    yes = dialog.returnValue === 'yes';
  dialog.returnValue = '';
  if (!yes || !lab) return;
  remember();
  s = structuredClone(lab.start);
  save();
  draw();
  say('Lab reset.');
  app.querySelector('.console').scrollIntoView({ block: 'start' });
});
if (session)
  for (const link of document.querySelectorAll('nav a[href$="exam.html"]'))
    link.href += '?session=1';
window.addEventListener('hashchange', route);
route();
