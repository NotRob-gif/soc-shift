import { icon, wordmark, sprite, stars } from './art.js?v=7b852f9';
import { questions } from './questions.js';

const $ = (id) => document.getElementById(id);
const screen = $('screen'),
  menu = $('menu'),
  hud = $('hud');
const saveKey = 'soc-shift-v1';
let game,
  view = 'title',
  back,
  selected = 0;
const music = new Audio('assets/campus.mp3');
music.volume = 0.22;
music.loop = true;
function soundButton() {
  $('sound').innerHTML = icon(music.paused ? 'off' : 'on');
  $('sound').ariaLabel = $('sound').title = music.paused
    ? 'Play music'
    : 'Mute music';
}
$('sound').onclick = () =>
  music.paused
    ? music.play().catch(() => notify('Audio unavailable'))
    : music.pause();
music.onplay = music.onpause = soundButton;
soundButton();
wordmark(document.querySelector('h1 canvas'));
stars();
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(saveKey));
    return validSave(data) ? copySave(data) : null;
  } catch {
    return null;
  }
}
// Anyone using this browser can edit a save, so check every field before the
// game puts it on the page. A save that fails is ignored, and New Game works.
function validSave(g) {
  const whole = (n, low, high) => Number.isInteger(n) && n >= low && n <= high;
  const list = (items, check) => Array.isArray(items) && items.every(check);
  const question = (i) => whole(i, 0, questions.length - 1);
  if (
    g?.version !== 1 ||
    !whole(g.stage, 0, missions.length) ||
    !whole(g.step, 0, 99) ||
    !Object.hasOwn(names, g.room) ||
    !Number.isFinite(g.x) ||
    !Number.isFinite(g.y) ||
    !list(g.deck, question) ||
    !list(g.clues, (clue) => typeof clue === 'string') ||
    !list(g.answers, (a) => question(a?.q) && whole(a.pick, 0, 3))
  )
    return false;
  // The companion and its name are chosen together at the end of stage 0.
  if (g.stage > 0) {
    if (typeof g.name !== 'string' || !whole(g.pet, 0, 2)) return false;
  } else if (g.name !== undefined || g.pet !== undefined) return false;
  const b = g.battle;
  if (b === undefined) return true;
  return (
    whole(b?.id, 0, threats.length - 1) &&
    whole(b.enemy, 0, threats[b.id][1]) &&
    whole(b.hp, 0, threats[b.id][2]) &&
    whole(b.round, 1, 1e6) &&
    whole(b.turn, 0, 1) &&
    question(b.q) &&
    list(b.order, (i) => whole(i, 0, 3)) &&
    b.order.length === 4 &&
    ['undefined', 'boolean'].includes(typeof b.help) &&
    new Set(b.order).size === 4 &&
    ['ask', 'feedback', 'foe'].includes(b.phase) &&
    (whole(b.pick, 0, 3) || (b.phase === 'ask' && b.pick === undefined))
  );
}
// Copy the fields the game uses and leave anything else in the save behind.
function copySave(g) {
  const copy = {
    version: 1,
    stage: Number(g.stage),
    room: Object.keys(names).find((id) => id === g.room),
    x: Number(g.x),
    y: Number(g.y),
    answers: g.answers.map((a) => ({
      q: Number(a.q),
      pick: Number(a.pick),
      ...(a.help === true && { help: true }),
    })),
    deck: g.deck.map(Number),
    clues: g.clues.map(String),
    step: Number(g.step),
  };
  if (g.stage > 0) {
    copy.name = g.name.slice(0, 14);
    copy.pet = Number(g.pet);
  }
  const b = g.battle;
  if (!b) return copy;
  copy.battle = {
    id: Number(b.id),
    hp: Number(b.hp),
    enemy: Number(b.enemy),
    round: Number(b.round),
    turn: Number(b.turn),
    phase: ['ask', 'feedback', 'foe'].find((phase) => phase === b.phase),
    q: Number(b.q),
    order: b.order.map(Number),
    help: b.help === true,
  };
  if (b.pick !== undefined) copy.battle.pick = Number(b.pick);
  return copy;
}
function title() {
  view = 'title';
  $('title').inert = false;
  world?.engine.loop.sleep();
  $('title').hidden = false;
  screen.hidden = hud.hidden = $('world').hidden = true;
  const entries = [
    ['New Game', 'play', newGame],
    ['Continue', 'folder', resume],
    ['Controls', 'pad', () => controls(title)],
    ['About', 'info', about],
  ];
  // The single-file campaign has no separate exam or labs pages.
  const hosted = location.protocol === 'https:' || location.protocol === 'http:';
  if (hosted)
    entries.splice(
      2,
      0,
      ['Practice Exam', 'badge', () => location.assign('./exam.html')],
      ['Practice Labs', 'flask', () => location.assign('./labs.html')],
    );
  menu.classList.toggle('with-exam', hosted);
  menu.innerHTML = entries
    .map(([name, glyph], i) =>
      `<button ${i === 1 && !load() ? 'disabled' : ''}>${icon(glyph)}${name}</button>`,
    )
    .join('');
  [...menu.children].forEach((btn, i) => {
    btn.onpointerenter = btn.onfocus = () => {
      if (!btn.disabled) highlight(i);
    };
    btn.onclick = () => entries[i][2]();
  });
  highlight(0);
}
function highlight(i) {
  selected = i;
  [...menu.children].forEach((btn, j) =>
    btn.classList.toggle('active', i === j),
  );
}

import { campus, names } from './world.js';
const companions = [
  [
    'Sentinel',
    'Network defense',
    'A cybernetic wolf that patrols network boundaries. Its shield lights up when traffic crosses a trust boundary.',
    'Shield Rush',
  ],
  [
    'Cipher',
    'Cryptography',
    'A cybernetic fox with a knack for spotting tampered data. Its tail glows when a signature checks out.',
    'Cipher Flare',
  ],
  [
    'Specter',
    'Threat detection',
    'A cybernetic falcon that surveys activity logs from above. Its sharp eyes pick out patterns in the noise.',
    'Pulse Dive',
  ],
];
const missions = [
  ['lab', 'prof', 'Meet your professor'],
  ['lab', 'prof', 'Run the training battle'],
  ['lab', 'mail', 'Inspect the inbox'],
  ['lab', 'mail', 'Clear the mail gateway'],
  ['court', 'maya', 'Interview Maya'],
  ['library', 'leon', 'Interview Leon'],
  ['library', 'logs', 'Check the activity log'],
  ['library', 'logs', 'Trace the session'],
  ['help', 'it', 'File an incident ticket'],
  ['help', 'kiosk', 'Recommend controls'],
  ['lab', 'prof', 'Brief Prof. Vega'],
  ['lab', 'soc', 'Defeat Phantom Root'],
  ['lab', 'prof', 'Collect your badge'],
];
// What Help me says for each mission above.
const tips = [
  'Talk to Prof. Vega and choose a companion.',
  'Talk to Prof. Vega in the Cyber Lab to start a practice battle. Each right answer lands one hit.',
  'Use the mail console on the right side of the Cyber Lab. Read each email and pick the best answer. A wrong pick tells you why, and you can try again.',
  'Use the mail console in the Cyber Lab again to start the battle. If you lose, you can try again right away.',
  'Maya is by the fountain in the Courtyard. Ask her both questions.',
  'Leon is in the Library, on the left side of the Courtyard. Ask him both questions.',
  'Use the PC on the left side of the Library. Read the list of events, then answer two questions about it.',
  'Use the Library PC again to start the battle. If you lose, you can try again right away.',
  'Talk to Sam at the IT Help Desk, under the clock tower in the Courtyard. Answer three questions to fill in the ticket. Your case notes have the facts.',
  'Use the security kiosk on the right side of the IT Help Desk. Pick the controls that would stop this attack next time.',
  'Go back to the Cyber Lab, on the right side of the Courtyard, and talk to Prof. Vega.',
  'Use the SOC console at the top of the Cyber Lab to start the last battle.',
  'Talk to Prof. Vega in the Cyber Lab to collect your badge.',
];
const domains = [
  'General Security Concepts',
  'Threats, Vulnerabilities & Mitigations',
  'Security Architecture',
  'Security Operations',
  'Security Program Management & Oversight',
];
const entities = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};
const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => entities[c]);
// Other people can contribute questions. Show their text as text, never as code.
const safeQuestions = questions.map((q) => ({
  objective: escapeHtml(q.objective),
  prompt: escapeHtml(q.prompt),
  explanation: escapeHtml(q.explanation),
  choices: q.choices.map(escapeHtml),
}));
const shuffle = (list) => {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
let world,
  timer,
  storageWarning = false;
function notify(message) {
  $('toast').hidden = false;
  $('toast').textContent = message;
  clearTimeout(timer);
  timer = setTimeout(() => ($('toast').hidden = true), 3000);
}
function save() {
  try {
    localStorage.setItem(saveKey, JSON.stringify(game));
  } catch {
    storageWarning = true;
    notify('Local save unavailable. Keep this tab open.');
  }
}
function button(label, fn, style = 'btn') {
  const b = document.createElement('button');
  b.className = style;
  b.innerHTML = label;
  b.onclick = fn;
  return b;
}
function modal(content, actions = [], cancel, style = '') {
  view = 'modal';
  back = cancel;
  world?.stop();
  hud.inert = true;
  $('title').inert = true;
  if (world && style !== 'dialogue') world.engine.loop.sleep();
  screen.hidden = false;
  screen.className = style;
  screen.innerHTML = `<section class="panel" role="dialog" aria-modal="true" tabindex="-1">${content}<div class="actions"></div></section>`;
  const card = screen.firstChild;
  for (const [label, fn, css] of actions)
    card.lastChild.append(button(label, fn, css));
  card.focus({ preventScroll: true });
  screen.scrollTop = 0;
  return card;
}
const head = (tag, name) => `<small>${tag}</small><h2>${name}</h2>`;
function controls(close) {
  modal(
    head('Field guide', 'Controls') +
      `
  <p><b>Move</b> with WASD or the arrow keys. Tap the ground to walk, or tap a person or label to walk over and interact.</p>
  <p><b>Interact</b> nearby with E, Space or Enter. Select the gold objective to walk there automatically.</p>
  <p><b>Menus</b> use arrows or Tab and Enter. In battle, press 1–4 to answer. Esc opens the field menu or goes back.</p>
  <p><b>Stuck?</b> Press H or choose Help me. It tells you what to do next and can walk you there.</p>
  <p>Your progress saves in this browser. Music is optional.</p>`,
    [['Back', close, 'btn primary']],
    close,
  );
}
function about() {
  modal(
    head('SOC Shift • Demo v1.0', 'About') +
      `<p>One morning at Mesa Vista University. A suspicious email. Your first shift in a security operations center.</p><p>Play a 15–25 minute campus RPG with ${questions.length} original practice questions mapped to all five CompTIA Security+ SY0-701 domains.</p><p>Independent study demo. Not affiliated with or endorsed by CompTIA. All people, records and systems are fictional.</p>`,
    [['Back', title, 'btn primary']],
    title,
  );
}
function confirmNew(cancel) {
  modal(
    head('Local save', 'Start over?') +
      '<p>Starting a new shift replaces your saved progress and review history on this browser.</p>',
    [
      ['Cancel', cancel],
      ['Start new shift', start, 'btn primary'],
    ],
    cancel,
  );
}
function newGame() {
  load() ? confirmNew(title) : start();
}
function start() {
  game = {
    version: 1,
    stage: 0,
    room: 'lab',
    x: 404,
    y: 278,
    answers: [],
    deck: [],
    clues: [],
    step: 0,
  };
  save();
  enter();
}
function resume() {
  game = load();
  if (game) enter();
  else title();
}
function enter() {
  $('title').hidden = true;
  $('world').hidden = false;
  if (game.stage === 13) return summary();
  if (world) {
    world.engine.scale.refresh();
    return room();
  }
  modal(head('Mesa Vista University', 'Preparing campus…'));
  world = campus({
    active: () => view === 'field',
    interact,
    nearby,
    goal,
    ready: room,
  });
}
function goal() {
  const [place, id] = missions[game.stage];
  return place === game.room ? id : game.room === 'court' ? place : 'exit';
}
function room() {
  hud.hidden = false;
  hud.innerHTML = `<div id="markers"></div><div id="location">${icon('pin')}${names[game.room]}</div><button id="help" class="square" aria-label="Help me"><span>?</span>Help<span>me</span></button><button id="pause" class="square" aria-label="Field menu">${icon('pause')}</button><button id="quest"></button><div id="near"></div>`;
  $('help').onclick = helpMe;
  $('pause').onclick = pause;
  $('quest').onclick = () => world.guide();
  world.show(game);
  field();
  if (game.stage === 0) intro();
  else if (game.battle) battle();
}
function field() {
  document.activeElement.blur();
  view = 'field';
  back = null;
  hud.inert = false;
  if (!world.engine.loop.running) world.engine.loop.wake();
  screen.hidden = true;
  hud.hidden = false;
  const [place, , task] = missions[game.stage];
  $('quest').innerHTML =
    `<span>${place === game.room ? 'Objective' : names[place]} &nbsp; ◆ &nbsp; ${game.stage}/12</span>${task} ›`;
  world.refresh();
  save();
}
function nearby(o) {
  const div = $('near');
  div.replaceChildren();
  if (o)
    div.append(button('<kbd>E</kbd> ' + o.label, () => world.use(), 'prompt'));
}
function advance() {
  game.stage++;
  game.step = 0;
  save();
  if (game.stage === 13) summary();
  else field();
}
function pause() {
  save();
  modal(
    head('Field menu', names[game.room]) +
      `<p><strong>${missions[game.stage][2]}</strong> · ${names[missions[game.stage][0]]}</p><p>${escapeHtml(game.name)} • ${game.answers.length} practice answers</p><p>${storageWarning ? 'Saving unavailable' : 'Saved to this browser'}</p>`,
    [
      ['Resume', field, 'btn primary'],
      ['Help me', helpMe],
      ['Case notes', notes],
      ['Controls', () => controls(pause)],
      ['Title screen', title],
    ],
    field,
  );
}
// Plain directions to the current mission, and a guide who walks the player there.
let escort = false;
window.addEventListener('pointerdown', () => (escort = false), true);
function helpMe() {
  const [place, , task] = missions[game.stage];
  modal(
    head('Help me', task) +
      `<p>${tips[game.stage]}</p>
  <p>You are in the ${names[game.room]}. ${place === game.room ? 'It is right here.' : `You need the ${names[place]}.`} Choose <b>Walk me there</b> and your character goes by itself.</p>
  <p>To walk yourself, tap the ground or use the arrow keys. To talk or use something, tap its name, or stand close and press E.</p>`,
    [
      ['Close', field],
      [
        'Walk me there',
        () => {
          field();
          escort = true;
          world.guide();
        },
        'btn primary',
      ],
    ],
    field,
  );
}
function talk(who, lines, finish = field, label = 'Continue') {
  let i = 0;
  function next() {
    const line = lines[i++];
    modal(
      `<small>${who}</small><p>${line}</p>`,
      [
        [
          i < lines.length ? 'Next ▸' : label + ' ▸',
          i < lines.length ? next : finish,
          'btn primary',
        ],
      ],
      null,
      'dialogue',
    );
  }
  next();
}
function intro() {
  talk(
    'Prof. Vega • Cyber Lab',
    [
      'Welcome to Mesa Vista! I saw your application for the help desk internship. They require Security+ certification. How about some practice before exam day?',
      'You’ll shadow me in our security operations center, or SOC. We investigate alerts and protect the people behind the screen.',
      'First, choose a training companion. Your answers power its attacks in our simulator. Pick one you’d like to have at your side.',
    ],
    choose,
    'Choose companion',
  );
}
function choose() {
  const card = modal(
    head('Training program • Enrollment', 'Choose your companion') +
      '<p>All three use the same practice questions.</p><div id="starters"></div>',
    [],
    null,
    'wide starters',
  );
  companions.forEach(([name, role, desc], i) =>
    card
      .querySelector('#starters')
      .append(
        button(
          `<div class="portrait">${sprite(i)}</div><h3>${name}</h3><small>${role}</small><p>${desc}</p>`,
          () => confirmPet(i),
          'choice pet p' + i,
        ),
      ),
  );
}
function confirmPet(i) {
  const [name, role, , skill] = companions[i];
  modal(
    `<div class="portrait p${i}">${sprite(i)}</div>` +
      head(role, 'Partner with ' + name + '?') +
      `<p>Battle move · <strong>${skill}</strong></p><label>Nickname (optional)<input id="nick" placeholder="${name}" maxlength="14" autocomplete="off"></label>`,
    [
      ['Back', choose],
      [
        'Confirm',
        () => {
          game.name = $('nick').value.trim() || name;
          game.pet = i;
          game.stage = 1;
          save();
          room();
          talk('Prof. Vega', [
            `Look at ${escapeHtml(game.name)} go! Come talk to me to start training. Walk with WASD or the arrows, or tap my name. The gold objective also leads you to me. Stuck at any time? Choose Help me.`,
          ]);
        },
        'btn primary',
      ],
    ],
    choose,
    'confirm',
  );
}
function travel(id) {
  const from = game.room;
  game.room = id === 'exit' ? 'court' : id;
  game.x = id === 'exit' ? { lab: 654, library: 145, help: 400 }[from] : 400;
  game.y = id === 'exit' ? 277 : 358;
  room();
  if (escort) world.guide();
}
function interact(id) {
  if (id === 'exit' || names[id]) return travel(id);
  if (id !== goal()) return side(id);
  switch (game.stage) {
    case 1:
      return talk(
        'Prof. Vega',
        [
          'This is Bit Bug, a harmless training program. Each round you answer two questions. Every correct answer lands one hit. Read the explanations to learn from misses.',
          'Then Bit Bug gets its own question. It can hit you only if it answers correctly. Run out of health? Retry with full health. Your study record carries over.',
        ],
        () => beginBattle(0),
        'Train',
      );
    case 2:
      return assignment();
    case 3:
      return beginBattle(1);
    case 4:
      return interview(0);
    case 5:
      return interview(1);
    case 6:
      return assignment();
    case 7:
      return beginBattle(2);
    case 8:
      return assignment();
    case 9:
      return assignment();
    case 10:
      return talk(
        'Prof. Vega',
        [
          'Sam confirmed Leon’s sessions are revoked and his account is secured. We found one more student with an identical report. The mail team has quarantined the matching messages.',
          'We’ve isolated a copy of the incident in the SOC simulator. At the console, face Phantom Root, the avatar of the campaign. Let’s see what you learned.',
        ],
        advance,
      );
    case 11:
      return beginBattle(3);
    case 12:
      return talk(
        'Prof. Vega',
        [
          'We found no further suspicious sessions after containment. Maya’s early report gave us a head start. Your interviews connected the incidents and helped us protect other students.',
          'You’ve earned your first badge, Campus Defender. Keep practicing for Security+ and I’ll see you at the internship interviews!',
        ],
        advance,
        'Accept badge',
      );
  }
}
function side(id) {
  const chats = {
    prof: [
      'Prof. Vega',
      'A report is a lead. Check the original evidence and record what you know separately from what you suspect.',
    ],
    maya: [
      'Maya',
      'I always open the campus portal from a bookmark now. My inbox is full of messages that look official.',
    ],
    leon: ['Leon', 'I’m glad I reported it. I was nervous I’d get in trouble.'],
    pat: [
      'Pat',
      'I used to think a padlock meant a site was safe. HTTPS protects the connection, but even a scam site can use it.',
    ],
    jo: [
      'Jo',
      'The library is on the left and IT is under the clock. I use the gold objective when I’m running late.',
    ],
    ben: [
      'Ben',
      'I almost put my password in a support ticket once. Sam told me the help desk will never need it.',
    ],
    park: [
      'Dr. Park',
      'Our campus separates student Wi-Fi from administrative systems. Segmentation limits how far an incident can spread.',
    ],
    it: [
      'Sam • IT',
      'For an urgent report, contact us through the official directory. Never trust the callback number in a suspicious email.',
    ],
    librarian: [
      'Ms. Lin',
      'Use the library PC for case records. Remember to sign out on shared devices.',
    ],
    dev: [
      'Dev',
      'I got an unexpected sign-in prompt during class. I denied it and called IT from the campus directory.',
    ],
    soc: ['SOC console', 'Simulation locked. Professor approval required.'],
    kiosk: ['Security kiosk', 'Control changes require an escalated ticket.'],
    mail: [
      'Mail console',
      'Report suspicious messages with the built-in report button. Preserve headers and timestamps for the mail team.',
    ],
    logs: ['Library PC', 'Activity records are restricted to assigned cases.'],
    archive: [
      'Study PC',
      'Protect confidentiality with access controls, integrity with tamper detection, and availability with redundancy. Together these are the CIA triad.',
    ],
  };
  const [name, txt] = chats[id];
  talk(name, [txt]);
}
const directions = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  w: 'up',
  s: 'down',
  a: 'left',
  d: 'right',
};
window.addEventListener('keyup', (e) => {
  if (directions[e.key]) world?.key(directions[e.key], false);
});
window.addEventListener('keydown', (e) => {
  const key = e.key,
    dir = directions[key];
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (key === 'Escape') {
    if (view === 'field') pause();
    else if (view === 'modal') back?.();
    return;
  }
  if (e.target.tagName === 'INPUT') {
    if (key === 'Enter') screen.querySelector('.primary')?.click();
    return;
  }
  if (key === 'Tab' || e.target.tagName === 'A') return;
  escort = false;
  if (key === 'h' && !e.repeat) {
    if (view === 'field') helpMe();
    else screen.querySelector('.ask')?.click();
    return;
  }
  const select = ['Enter', ' ', 'e'].includes(key);
  if (!select && !dir && !/^[1-4]$/.test(key)) return;
  e.preventDefault();
  if (e.repeat && (!dir || view !== 'field')) return;
  if (select && document.activeElement === $('sound')) {
    $('sound').click();
    $('sound').blur();
    return;
  }
  if (view === 'field') {
    if (dir) world.key(dir, true);
    if (select) {
      if (document.activeElement.matches('#hud button:focus-visible'))
        document.activeElement.click();
      else world.use();
    }
  } else if (view === 'title') {
    if (dir) {
      const total = menu.children.length;
      // Short screens show two columns, so up and down move by a full row.
      const columns =
        getComputedStyle(menu).gridTemplateColumns.split(' ').length;
      const step =
        (['up', 'left'].includes(dir) ? -1 : 1) *
        (['up', 'down'].includes(dir) ? columns : 1);
      let i = selected;
      do {
        i = (i + step + total) % total;
      } while (menu.children[i].disabled);
      highlight(i);
    } else if (select) menu.children[selected].click();
  } else {
    const buttons = [
      ...screen.querySelectorAll('button:not(:disabled),summary'),
    ];
    const n = buttons.indexOf(document.activeElement);
    if (dir) {
      const prev = ['up', 'left'].includes(dir);
      buttons[
        n < 0
          ? prev
            ? buttons.length - 1
            : 0
          : (n + (prev ? -1 : 1) + buttons.length) % buttons.length
      ]?.focus();
    } else if (select)
      (
        buttons[n] ||
        screen.querySelector('.primary') ||
        buttons.find((el) => el.tagName === 'BUTTON')
      )?.click();
    else screen.querySelectorAll('.answer')[Number(key) - 1]?.click();
  }
});
$('sound').addEventListener('click', () => $('sound').blur());
window.addEventListener('pagehide', () => {
  if (view !== 'title' && game) save();
});

import { tasks, notesFor, interviews } from './case.js';
function notes() {
  modal(
    head('Incident MV-104', 'Case notes') + notesFor(game.stage),
    [['Back', pause, 'btn primary']],
    pause,
  );
}

function assignment() {
  const list = tasks[game.stage];
  if (game.step >= list.length) return finishTask();
  const [tag, exhibit, prompt, choices, why] = list[game.step];
  const extra =
    game.stage === 8
      ? '<details><summary>View case notes</summary>' +
        notesFor(8) +
        '</details>'
      : '';
  const card = modal(
    head(
      tag,
      {
        2: 'Email triage',
        6: 'Session audit',
        8: 'Help desk ticket',
        9: 'Security controls',
      }[game.stage],
    ) +
      `<div class="progress"><i style="width:${(100 * game.step) / list.length}%"></i></div>${exhibit}${extra}<p>${prompt}</p><div class="options"></div>`,
    [
      ['? Help me', () => explain(tag, choices[0], why), 'btn ask'],
      ['Return to campus', field],
    ],
    field,
    'work',
  );
  for (const i of shuffle([0, 1, 2])) {
    card.querySelector('.options').append(
      button(
        choices[i],
        () => {
          if (!i) {
            game.step++;
            save();
          }
          const finish = game.step === list.length;
          modal(
            head(tag, i ? 'Check the evidence' : 'Good call') + `<p>${why}</p>`,
            [
              [
                i ? 'Try again' : finish ? 'Complete' : 'Continue',
                finish ? finishTask : assignment,
                'btn primary',
              ],
            ],
          );
        },
        'choice',
      ),
    );
  }
}
function explain(tag, answer, why) {
  modal(
    head(tag, 'Help me') +
      `<p>The best answer is <b>${answer}</b>.</p><p>${why}</p>`,
    [['Back to the question', assignment, 'btn primary']],
    assignment,
  );
}
function finishTask() {
  const feedback = {
    2: 'The mail team is searching for both messages. Clear the simulated gateway threat at the mail console to see the first student report.',
    6: 'IT is handling containment. Trace the suspicious session in the library simulator, then document your findings at the help desk.',
    8: 'Ticket MV-104 escalated to incident response. Use the security kiosk here to recommend longer-term controls.',
    9: 'Recommendations attached. Return to the Cyber Lab and brief Professor Vega.',
  };
  talk('Case update', [feedback[game.stage]], advance);
}
function interview(index) {
  const [who, intro, lines] = interviews[index];
  const choices = lines
    .map(([ask, reply], i) => [
      ask,
      () =>
        talk(who, [reply], () => {
          game.clues.push(ask);
          save();
          interview(index);
        }),
    ])
    .filter(([ask]) => !game.clues.includes(ask));
  if (!choices.length)
    return talk(
      'Case notes',
      [
        index
          ? 'Leon has notified IT. Review his activity timeline on the library PC.'
          : 'Maya reported the grant lure without clicking. Find Leon in the library to compare reports.',
      ],
      advance,
    );
  modal(
    head('Student interview', who) + '<p>“' + intro + '”</p>',
    choices.concat([['Return to campus', field]]),
    field,
    'interview',
  );
}

// Each cycle contains the whole bank, dealt one domain at a time.
function draw() {
  if (!game.deck.length) {
    const piles = domains.map((_, d) =>
      shuffle(
        questions
          .map((q, i) => (+q.objective[0] === d + 1 ? i : -1))
          .filter((i) => i !== -1),
      ),
    );
    while (piles.some((p) => p.length))
      game.deck.push(
        ...shuffle(piles.filter((p) => p.length).map((p) => p.pop())),
      );
  }
  return game.deck.pop();
}
const threats = [
  [
    'Bit Bug',
    4,
    4,
    'Training',
    'An alert just came in. Several students received suspicious mail about a grant. Inspect the inbox at the mail console here in the lab.',
  ],
  [
    'Mail Fang',
    6,
    5,
    'Gateway',
    'The first report came from Maya. She’s by the courtyard fountain. Ask what she saw and whether she clicked.',
  ],
  [
    'Web Crawler',
    8,
    6,
    'Session',
    'The suspicious session matched Leon’s report. Bring your findings to Sam at the IT help desk, under the clock tower.',
  ],
  [
    'Phantom Root',
    10,
    7,
    'Final boss',
    'Simulation clear. The campaign has been contained. Professor Vega is waiting for you here in the lab.',
  ],
];
function beginBattle(id) {
  const [, enemy, hp] = threats[id];
  game.battle = { id, hp, enemy, round: 1, turn: 0, phase: 'ask' };
  nextQuestion();
}
function nextQuestion() {
  const b = game.battle;
  b.phase = 'ask';
  b.q = draw();
  b.order = shuffle([0, 1, 2, 3]);
  b.help = false;
  battle();
}
function battleHelp() {
  game.battle.help = true;
  battle();
}
function opponent() {
  const b = game.battle;
  b.phase = 'foe';
  const used = game.answers.slice(-2).map((a) => a.q);
  const pool = questions.map((_, i) => i).filter((i) => !used.includes(i));
  b.q = shuffle(pool)[0];
  b.pick =
    Math.random() < [0.45, 0.61, 0.68, 0.76][b.id] ? 0 : shuffle([1, 2, 3])[0];
  if (!b.pick) b.hp--;
  battle(true);
}
function respond(i) {
  const b = game.battle;
  if (b.phase !== 'ask') return;
  b.phase = 'feedback';
  b.pick = i;
  if (!i) b.enemy--;
  game.answers.push({ q: b.q, pick: i, ...(b.help && { help: true }) });
  battle(true);
}
function continueBattle() {
  const b = game.battle;
  if (b.enemy === 0) {
    const line = threats[b.id][4];
    delete game.battle;
    game.stage++;
    game.step = 0;
    save();
    field();
    talk('Prof. Vega • Secure channel', [line]);
  } else if (b.hp === 0) beginBattle(b.id);
  else if (b.phase === 'foe') {
    b.turn = 0;
    b.round++;
    nextQuestion();
  } else if (b.turn === 0) {
    b.turn++;
    nextQuestion();
  } else opponent();
}
function combatant(name, i, value, max, css) {
  return `<div class="fighter ${css}"><div class="health"><div>${name}<span>${value}/${max} HP</span></div><div class="hearts">${Array.from({ length: max }, (_, k) => '<i class="' + (k < value ? 'filled' : '') + '"></i>').join('')}</div></div>
 <div class="platform"><div class="model">${sprite(i)}</div></div></div>`;
}
function battle(animate = false) {
  save();
  const b = game.battle,
    q = safeQuestions[b.q],
    foe = b.phase === 'foe',
    ask = b.phase === 'ask';
  const [enemy, total, max, type] = threats[b.id];
  const success = b.pick === 0,
    win = b.enemy === 0,
    lose = b.hp === 0;
  const status = foe
    ? enemy + ' answers'
    : 'Your turn • ' + (b.turn + 1) + '/2';
  const header = `<div class="arena">${combatant(escapeHtml(game.name), game.pet, b.hp, max, 'ally')}
 <div class="vs"><small>${type}</small>Round ${b.round}</div>${combatant(enemy, b.id + 3, b.enemy, total, 'foe')}</div>`;
  const result = foe
    ? success
      ? enemy + ' strikes!'
      : enemy + ' missed!'
    : success
      ? companions[game.pet][3] + '!'
      : 'Missed attack';
  // One wrong answer stays, so there is still a choice to make.
  const spare = 1 + (b.q % 3);
  const details = ask
    ? `${b.help ? '<p class="why">Two wrong answers are crossed out. Choose from the two that are left.</p>' : ''}<div class="answers"></div>`
    : `
 <div class="result ${success ? 'right' : 'wrong'}">${result} ${success ? '−1 HP' : ''}</div>
 <p>${foe ? enemy + ' chose' : 'Your answer'} · <b>${q.choices[b.pick]}</b>${success ? '' : '<br>Correct · <b>' + q.choices[0] + '</b>'}</p>
 <p class="why">${q.explanation}</p>`;
  const action = win
    ? 'Victory! Continue'
    : lose
      ? 'Defeated • Retry'
      : foe
        ? 'Next round'
        : b.turn === 0
          ? 'Question 2'
          : 'Opponent turn';
  const card = modal(
    `<div class="turn"><small>${status}</small><small>SY0-701 • ${q.objective}</small></div><h3>${q.prompt}</h3>${details}`,
    ask
      ? b.help
        ? []
        : [['? Help me', battleHelp, 'btn ask']]
      : [[action, continueBattle, 'btn primary']],
    battlePause,
    'battle',
  );
  screen.insertAdjacentHTML('afterbegin', header);
  const pauseButton = button(icon('pause'), battlePause, 'square battlePause');
  pauseButton.ariaLabel = 'Battle menu';
  card.append(pauseButton);
  if (ask)
    b.order.forEach((i, k) => {
      const choice = button(
        `<span>${k + 1}</span>${q.choices[i]}`,
        () => respond(i),
        'choice answer',
      );
      choice.disabled = b.help === true && i > 0 && i !== spare;
      card.querySelector('.answers').append(choice);
    });
  if (animate && success) {
    const target = screen.querySelector(foe ? '.ally' : '.foe');
    screen.querySelector(foe ? '.foe' : '.ally').classList.add('attack');
    target.classList.add('damage');
    target.insertAdjacentHTML('beforeend', '<em>−1</em>');
  }
}
function battlePause() {
  modal(
    head('Simulation paused', threats[game.battle.id][0]) +
      '<p>Answer two questions per round. Correct answers deal one damage. Then the opponent attempts a different question. Both sides can miss.</p><p>Not sure? Help me crosses out two wrong answers. You can use it on every question.</p><p>Only your answers count toward accuracy. Progress saves after every answer.</p>',
    [
      ['Resume', () => battle(), 'btn primary'],
      ['Title screen', title],
    ],
    () => battle(),
  );
}
function summary() {
  hud.hidden = true;
  const all = game.answers,
    misses = all.filter((a) => a.pick !== 0),
    helped = all.filter((a) => a.help === true).length;
  const score = (list) =>
    list.length
      ? Math.round(
          (list.filter((a) => a.pick === 0).length * 100) / list.length,
        )
      : 0;
  const areas = domains.map((name, i) => {
    const list = all.filter((a) => +questions[a.q].objective[0] === i + 1);
    return { name, i, list, rate: score(list) };
  });
  const weak = areas
    .slice()
    .sort((a, b) => a.rate - b.rate)
    .filter((d) => d.rate < 100)
    .slice(0, 2);
  const focus = weak.length
    ? 'Review ' + weak.map((d) => d.name).join(' and ') + '.'
    : 'Perfect run. Try a replay for more scenarios across the five domains.';
  modal(
    `<div class="award">${icon('badge')}<div>${head('Demo complete • Badge earned', 'Campus Defender')}</div></div>
 <p>You and ${escapeHtml(game.name)} helped secure Mesa Vista.</p>
 <div class="stats"><div>${score(all)}%<small>Accuracy</small></div><div>${all.length}<small>Answered</small></div><div>${misses.length}<small>Missed</small></div>${helped ? `<div>${helped}<small>Helped</small></div>` : ''}</div>
 ${areas.map(({ i, name, list, rate }) => `<div class="domain">${i + 1}. ${name}<span>${list.filter((a) => !a.pick).length}/${list.length} · ${rate}%</span></div><div class="progress"><i style="width:${rate}%"></i></div>`).join('')}
 <p><strong>Study next</strong> · ${focus}</p>`,
    [
      ['Title', title],
      ...(misses.length ? [['Review misses', () => review(misses, 0)]] : []),
      ['Replay demo', () => confirmNew(summary), 'btn primary'],
    ],
    title,
    'ending',
  );
}
function review(list, n) {
  const a = list[n],
    q = safeQuestions[a.q];
  modal(
    head(
      'Review • ' + (n + 1) + ' of ' + list.length,
      'Objective ' + q.objective,
    ) +
      `<p>${q.prompt}</p><div class="mail">You chose · ${q.choices[a.pick]}<br><b>Correct · ${q.choices[0]}</b></div><p>${q.explanation}</p>`,
    [
      ['Summary', summary],
      ...(n ? [['Previous', () => review(list, n - 1)]] : []),
      [
        n < list.length - 1 ? 'Next' : 'Done',
        () => (n < list.length - 1 ? review(list, n + 1) : summary()),
        'btn primary',
      ],
    ],
    summary,
  );
}
title();
