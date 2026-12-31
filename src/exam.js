import { bank, versions } from './exam-bank.js?v=a9df2f2';

// Practice sessions have their own storage. The campaign save is never accessed.
const el = id => document.getElementById(id);
const root = el('exam');
const panel = el('popup');
const temporary = new URLSearchParams(location.search).has('session');
const modes = {timed:'Timed exam', open:'Untimed exam', drill:'Quick practice', cases:'Scenario practice', retry:'Retry missed'};
const labels = ['General security concepts', '', 'Security architecture', 'Security operations', 'Program management and oversight'];
const esc = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const letter = n => String.fromCharCode(65 + n);
const key = () => 'soc-shift-exam-v1-' + code;
const memory = new Map();

// Link each objective to a related lesson when one is available.
const lessonFor = {
  801: {'1.1':'accounts', '1.3':'tls', '2.1':'vulns', '2.3':'mail', '2.4':'weblog', '2.5':'signins', '2.6':'chatbot',
    '3.1':'cloud', '3.2':'zones', '3.3':'records', '3.4':'recovery', '4.1':'linux', '4.2':'mobile', '4.3':'vulns',
    '4.4':'signins', '4.5':'accounts', '4.7':'evidence', '4.8':'evidence', '5.2':'risk', '5.4':'records', '5.6':'mail'},
  701: {'1.2':'accounts', '1.4':'tls', '2.2':'mail', '2.3':'weblog', '2.4':'signins', '2.5':'linux', '3.1':'cloud',
    '3.2':'zones', '3.3':'records', '3.4':'recovery', '4.1':'linux', '4.2':'mobile', '4.3':'vulns', '4.4':'signins',
    '4.5':'mail', '4.6':'accounts', '4.8':'evidence', '4.9':'signins', '5.2':'risk', '5.4':'records', '5.6':'mail'},
};
let code = '801', run = null, view = 'home', filter = 'all', reviewIndex = 0;
const domains = () => labels.map((name,i) => name || versions[code].second);
const objective = q => q[versions[code].field];
const belongs = (t,d) => Number(objective(bank[t.id])[0]) === d;
const helped = () => run.items.filter(t => t.help).length;
const studyLink = (q,extra='') => {
  const slug = lessonFor[code][objective(q)];
  const page = temporary ? './study.html?session=1' : './study.html';
  return `<a href="${page}${slug ? '#lesson-' + slug : ''}"${extra}>${slug ? 'Review this topic' : 'Open the study guide'} ›</a>`;
};
const misses = () => run.items.filter(t => !correct(t));
const count = () => run.items.filter(answered).length;
const score = items => items.filter(correct).length;
const percent = items => Math.round(score(items) * 100 / items.length);

function shuffle(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function createSet(code, kind, domain = 0, retry = []) {
  const {field, quota, topics} = versions[code];
  const pool = shuffle(bank.filter(q => q[field]));
  const singles = pool.filter(q => q.pick === 1 && q.choices.length === 4);
  const group = n => singles.filter(q => Number(q[field][0]) === n);
  const cases = pool.filter(q => q.steps?.length === 5);
  let draw;
  if (kind === 'retry') draw = shuffle(retry.map(id => bank[id]));
  else if (kind === 'cases') draw = cases;
  else if (kind === 'drill') draw = domain ? group(domain).slice(0, 10) :
    shuffle(quota.flatMap((_, i) => group(i + 1).slice(0, 2)));
  else {
    const opening = quota.map((_, i) => cases.find(q => Number(q[field][0]) === i + 1));
    const selected = quota.flatMap((n, i) => {
      const available = group(i + 1);
      const chosen = new Set();
      // Count the opening case toward both the domain quota and objective coverage.
      for (let j = 0; j < topics[i].length; j++) {
        const key = `${i + 1}.${j + 1}`;
        if (opening[i][field] !== key) chosen.add(available.find(q => q[field] === key));
      }
      for (const q of available.filter(q => q.context).slice(0, 3)) chosen.add(q);
      for (const q of available) {
        if (chosen.size >= n - 1) break;
        chosen.add(q);
      }
      return [...chosen];
    });
    draw = [...shuffle(opening), ...shuffle(selected)];
  }
  return draw.map(q => {
    const lists = q.tasks ? q.tasks.map(task => task.options) : [q.choices];
    const order = lists.map(list => {
      const indexes = list.map((_, i) => i);
      return list.length === 2 ? indexes.sort((a,b) => list[a].localeCompare(list[b])) : shuffle(indexes);
    });
    return {id:q.id, order, answers:q.tasks ? q.tasks.map(() => -1) : [], flag:false};
  });
}

function answered(item) {
  if (item.help) return true;
  const q = bank[item.id];
  return q.tasks ? item.answers.every(n => n >= 0) : item.answers.length === q.pick;
}

// A question answered with help never counts as correct.
function correct(item) {
  return !item.help && answered(item) && item.answers.every(n => n < (bank[item.id].pick || 1));
}

function validAttempt(s, code) {
  const inside = (n, limit) => Number.isInteger(n) && n >= 0 && n < limit;
  if (!s || s.code !== code || !['timed','open','drill','cases','retry'].includes(s.kind) ||
      !Array.isArray(s.items) || !s.items.length || s.items.length > 90 ||
      !inside(s.pos, s.items.length) || typeof s.done !== 'boolean' ||
      !Number.isSafeInteger(s.start) || s.start < 0 || !Number.isSafeInteger(s.finish) ||
      !Number.isSafeInteger(s.limit) || s.limit !== (s.kind === 'timed' ? s.start + 5400000 : 0) ||
      new Set(s.items.map(t => t?.id)).size !== s.items.length) return false;
  return s.items.every(t => {
    if (!t || !inside(t.id, bank.length) || !bank[t.id][versions[code].field] ||
        !Array.isArray(t.order) || !Array.isArray(t.answers) || typeof t.flag !== 'boolean' ||
        !['undefined','boolean'].includes(typeof t.help) || !['undefined','boolean'].includes(typeof t.checked)) return false;
    const q = bank[t.id], a = t.answers, sizes = q.tasks ? q.tasks.map(r => r.options.length) : [q.choices.length];
    if (t.step !== undefined && !inside(t.step, q.steps?.length || 0)) return false;
    if (t.checked && (t.help || !answered(t))) return false;
    return t.order.length === sizes.length && t.order.every((list, i) =>
      Array.isArray(list) && list.length === sizes[i] && new Set(list).size === list.length &&
      list.every(n => inside(n, sizes[i]))) && (q.tasks ?
      a.length === sizes.length && a.every((n,i) => n === -1 || inside(n, sizes[i])) :
      a.length <= q.pick && new Set(a).size === a.length && a.every(n => inside(n, sizes[0])));
  });
}

function readSave() {
  let value = memory.get(key());
  try {
    if (!value) value = (temporary ? sessionStorage : localStorage).getItem(key());
    const parsed = value && JSON.parse(value);
    return validAttempt(parsed,code) ? parsed : null;
  } catch { return null; }
}

function saveRun() {
  const text = JSON.stringify(run);
  memory.set(key(), text);
  try { (temporary ? sessionStorage : localStorage).setItem(key(), text); }
  catch { el('storage').hidden = false; }
}

function timeLabel(ms) {
  const secs = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2,'0')}`;
}

function expired() {
  return run && !run.done && run.limit && Date.now() >= run.limit;
}

function tick() {
  if (!run || run.done) return;
  if (expired()) return finish();
  const ms = run.limit ? run.limit - Date.now() : Date.now() - run.start;
  for (const clock of document.querySelectorAll('[data-clock]')) {
    clock.textContent = timeLabel(ms);
    clock.classList.toggle('urgent', !!run.limit && ms <= 300000);
  }
}

function display(name,html) {
  view = name;
  if (panel.open) panel.close();
  root.innerHTML = html;
  window.scrollTo(0,0);
  root.querySelector('[data-focus]')?.focus({preventScroll:true});
  tick();
}

function modal(title,body,actions) {
  panel.innerHTML = `<div class="row"><h2 id="dialog-title">${title}</h2><button class="quiet" data-do="close">Close</button></div>${body}<div class="actions">${actions}</div>`;
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
  tick();
}

function home() {
  run = readSave();
  if (expired()) return finish();
  const v = versions[code];
  const pending = run && !run.done;
  const previous = run && run.done;
  const notice = pending ? `<aside class="strip"><div><b>${modes[run.kind]} in progress</b><p>${count()} of ${run.items.length} complete ${run.limit ? ' · <span data-clock></span> remaining' : ''}</p></div><button class="gold" data-do="resume">Resume</button></aside>` :
    previous ? `<aside class="strip"><div><b>Last result · ${modes[run.kind]}</b><p>${score(run.items)} of ${run.items.length} correct · ${percent(run.items)}%</p></div><button data-do="results">View results</button></aside>` : '';
  display('home',`<section class="paper landing">
    <div class="splash"><div class="kicker">Mesa Vista University</div>
      <h1 data-focus tabindex="-1">Practice Exam</h1><p>Security+</p></div>
    <div class="pad">
      <div class="row"><h2>Choose your exam</h2><div class="tabs" aria-label="Exam version">${['801','701'].map(v=>`<button data-do="version" data-id="${v}" aria-pressed="${v===code}">SY0-${v}</button>`).join('')}</div></div>
      <p class="muted">90 questions · 5 interactive scenarios followed by 85 single-answer questions. Covers all ${v.topics.flat().length} objectives across five domains.</p>
      ${notice}${previous ? domainReport(false) : ''}
      <div class="modes">
        <button class="mode yellow" data-do="start" data-id="timed"><span class="kicker">90 MINUTES</span><strong>Timed exam</strong><span>The clock keeps running if you leave. Your answers are graded when time runs out.</span></button>
        <button class="mode blue" data-do="start" data-id="open"><span class="kicker">NO TIME LIMIT</span><strong>Untimed exam</strong><span>Flag questions for review or check an answer to lock it and see the explanation.</span></button>
      </div>
      <div class="row drill"><div><h2>Short practice</h2><p class="muted">Choose a topic or try all ${bank.filter(q=>q.steps && q[v.field]).length} scenarios.</p></div>
        <div class="pick"><select id="domain" aria-label="Practice topic"><option value="0">All five domains</option>${domains().map((d,i)=>`<option value="${i+1}">${i+1}. ${d}</option>`).join('')}</select>
        <div class="actions"><button data-do="start" data-id="drill">10 questions</button><button data-do="start" data-id="cases">Scenario practice</button></div></div></div>
      <details><summary>How grading and saves work</summary>
      <p>Each complete, correct question earns one point. Choose one answer per multiple-choice question. A scenario earns its point when every decision is correct. Unanswered questions earn zero. Review explanations after you submit.</p>
      <p>Stuck? Press Help me on any question to see the right answer and why it is right. That question is marked Helped, does not count as correct and comes back when you retry missed questions.</p>
      <p>Full exam questions by domain · ${v.quota.join(' / ')}. Elapsed time includes time away. Each version keeps its latest attempt separately from your campaign. Starting another attempt in that version replaces the previous one.</p>
      <p>These are original study questions. A practice percentage does not predict a CompTIA scaled score.</p></details>
      <div class="save-note">${temporary?'Saved in this tab only.':'Progress saves in this browser.'} <a href="${temporary?'./exam.html':'./exam.html?session=1'}">${temporary?'Use device saves':'Use this tab only'}</a></div>
    </div></section>`);
}

function askStart(kind) {
  const d = Number(el('domain')?.value || 0);
  if (!run) return begin(kind,d);
  const message = run.done ? 'Your previous result and its review will be replaced.' : 'Your unfinished attempt and its answers will be replaced.';
  modal('Start a new attempt?',`<p>${message} Your campaign and other exam version are separate.</p>`,
    `<button data-do="close">Keep current</button><button class="gold" data-do="begin" data-id="${kind}" data-domain="${d}">Start ${modes[kind].toLowerCase()}</button>`);
}

function begin(kind,domain) {
  const items = createSet(code,kind,domain,kind==='retry' ? misses().map(t=>t.id) : []);
  if (!items.length) return;
  const start = Date.now();
  run = {code,kind,items,pos:0,start,limit:kind==='timed'?start+5400000:0,finish:0,done:false};
  saveRun();
  question();
}

function stepRows(q, index) {
  const start = q.steps.slice(0, index).reduce((sum, s) => sum + s.size, 0);
  return Array.from({length:q.steps[index].size}, (_, i) => start + i);
}

function stepDone(t, index) {
  return stepRows(bank[t.id], index).every(i => t.answers[i] >= 0);
}

function taskHTML(t, i, review, full = false) {
  const task = bank[t.id].tasks[i], selected = t.answers[i];
  const label = `${i + 1}. ${esc(task.label)}`;
  if (review) {
    const chosen = selected === 0 ? '' : `<div class="feedback no">Your answer · ${esc(task.options[selected] ?? 'Unanswered')}</div>`;
    return `<div class="task"><b>${label}</b>${chosen}<div class="feedback yes">${selected === 0 ? 'Correct · your answer' : 'Correct answer'} · ${esc(task.options[0])}</div>${task.why ? `<p>${esc(task.why)}</p>` : ''}</div>`;
  }
  if (full || task.options.length === 2) {
    return `<fieldset class="task"><legend>${label}</legend><div class="pairs">${t.order[i].map(n =>
      `<label class="choice"><input type="radio" data-task="${i}" name="task-${i}" value="${n}" ${n === selected ? 'checked' : ''}>${esc(task.options[n])}</label>`).join('')}</div></fieldset>`;
  }
  return `<div class="task"><label for="task-${i}">${label}</label><select id="task-${i}" data-task="${i}">
    <option value="-1">Choose a response</option>${t.order[i].map(n => `<option value="${n}" ${selected === n ? 'selected' : ''}>${esc(task.options[n])}</option>`).join('')}
    </select><small class="selection" id="selection-${i}">${esc(task.options[selected] || '')}</small></div>`;
}

function scenario(t, review) {
  const q = bank[t.id], exhibit = `<pre class="exhibit">${esc(q.exhibit)}</pre>`;
  if (!q.steps) return exhibit + `<div class="tasklist">${q.tasks.map((_, i) => taskHTML(t, i, review)).join('')}</div>`;
  const content = i => `<div class="tasklist"><h2>${i + 1}. ${esc(q.steps[i].name)}</h2>${stepRows(q, i).map(n => taskHTML(t, n, review, q.steps[i].size === 1)).join('')}</div>`;
  if (review) return exhibit + q.steps.map((_, i) => content(i)).join('');
  const current = t.step, done = answered(t), first = q.steps.findIndex((_, i) => !stepDone(t, i));
  if (current === undefined) {
    return `<div class="brief"><div><span class="kicker">${esc(q.role)}</span><h2>${esc(q.title)}</h2>
      <p>${done ? 'Response recorded. You can change your decisions until this question is locked.' : `Inspect the evidence and complete all ${q.tasks.length} decisions. Each choice saves automatically.`}</p>
      <ol>${q.steps.map((s, i) => `<li>${esc(s.name)}${stepDone(t,i) ? ' ✓' : ''}</li>`).join('')}</ol>
      <button class="blue" data-do="step" data-id="${Math.max(0,first)}">${done ? 'Review responses' : t.answers.some(n => n >= 0) ? 'Resume scenario' : 'Open scenario'}</button></div>${exhibit}</div>`;
  }
  const last = current === q.steps.length - 1;
  return `<div class="row"><b>${esc(q.role)} · ${esc(q.title)}</b><button data-do="brief">Briefing</button></div>
    <div class="steps" role="group" aria-label="Scenario steps">${q.steps.map((s,i) => `<button data-do="step" data-id="${i}" aria-pressed="${current === i}"><span>${i+1}<span id="step-${i}">${stepDone(t,i) ? ' ✓' : ''}</span></span><small>${esc(s.name)}</small></button>`).join('')}</div>
    <div class="workspace"><div>${exhibit}</div><div>${content(current)}
      <div class="row nav"><button data-do="step" data-id="${current-1}" ${current ? '' : 'disabled'}>Previous step</button>
        <button class="blue" data-do="${last ? 'record' : 'step'}" data-id="${current+1}">${last ? 'Record responses' : 'Next step'}</button></div></div></div>`;
}

function answersHTML(t, review = false) {
  const q = bank[t.id];
  if (q.tasks) return scenario(t, review);
  return `<div class="choices" role="group" aria-label="Answer choices">` + t.order[0].map((n,k) => {
    const picked = t.answers.includes(n), right = n < q.pick;
    const reason = review && q.reasons ? `<span class="reason">${esc(q.reasons[n])}</span>` : '';
    const body = `<span class="letter">${letter(k)}</span><span>${esc(q.choices[n])}${reason}</span>`;
    if (review) return `<div class="choice ${right ? 'yes' : picked ? 'no' : ''}">${body}<small>${right ? (picked ? 'Correct · your choice' : 'Correct answer') : picked ? 'Your choice' : ''}</small></div>`;
    return `<label class="choice"><input name="answer" type="${q.pick === 1 ? 'radio' : 'checkbox'}" value="${n}" ${picked ? 'checked' : ''}>${body}</label>`;
  }).join('') + '</div>';
}

function itemType(q) {
  if (q.steps) return 'Performance question · 5 steps';
  return q.tasks ? 'Scenario · Complete all parts' : q.pick === 2 ? 'Select two answers' : 'Select one answer';
}

function promptHTML(q) {
  return `${q.context ? `<p class="context">${esc(q.context)}</p>` : ''}<h1 class="prompt" tabindex="-1" data-focus>${esc(q.prompt)}</h1>`;
}

function answerPanel(t) {
  const q = bank[t.id], status = t.help ? 'Helped · No credit' : correct(t) ? 'Correct' : 'Incorrect';
  return `<aside class="study" id="answer" tabindex="-1"><h2>${status}</h2><p>${esc(q.why)}</p>
    <p>${studyLink(q,' target="_blank" rel="noopener"')}</p><p class="muted">This response is locked. ${correct(t) ? '' : 'You can try it again after grading.'}</p></aside>`;
}

function question() {
  if (expired()) return finish();
  const {pos,items,limit,kind} = run, t=items[pos], q=bank[t.id];
  const locked = t.checked || t.help, last = pos === items.length - 1;
  display('question',`<section class="paper">
    <div class="headband"><span>SY0-${code} / ${modes[kind]}</span><span>${limit ? 'Remaining' : 'Elapsed'} <b class="clock" data-clock></b></span><button data-do="home">Save &amp; exit</button></div>
    <div class="pad">
      <div class="row"><h2>Question ${pos+1} of ${items.length}</h2><div class="actions">
        ${locked ? '' : '<button class="ask" data-do="help">? Help me</button>'}<button id="flag" aria-pressed="${t.flag}" data-do="flag">${t.flag?'Flagged':'Flag for review'}</button></div></div>
      <progress id="meter" value="${count()}" max="${items.length}" aria-label="Questions completed"></progress>
      <div class="row"><span class="kicker">${itemType(q)}</span><small id="complete">${count()} complete</small></div>
      ${promptHTML(q)}${locked ? answerPanel(t) : ''}${answersHTML(t,locked)}<div id="hint" role="status"></div>
      <div class="row nav exam-nav"><div class="actions"><button data-do="back" ${pos===0?'disabled':''}>Back</button>
        <button data-do="map">Review list</button></div><div class="actions">
        ${!locked && !limit ? `<button data-do="check" id="check" ${answered(t)?'':'disabled'}>Check answer</button>` : ''}
        <button class="gold" data-do="${last?'map':'next'}">${last?'Finish':'Next question'}</button></div></div>
    </div></section>`);
}

function changeStep(index) {
  const t = run.items[run.pos], q = bank[t.id];
  if (!q.steps || t.help || t.checked) return;
  const missing = q.steps.findIndex((_, i) => !stepDone(t, i));
  if (index === 'record' && missing !== -1) {
    t.step = missing;
  } else if (index === 'brief' || index === 'record') {
    delete t.step;
  } else t.step = Number(index);
  saveRun();
  question();
  if (index === 'record' && missing !== -1) el('hint').textContent = `Complete step ${missing+1} before recording the scenario.`;
  if (t.step !== undefined) root.querySelector('.steps').scrollIntoView({block:'nearest'});
}

function confirmAnswer(help) {
  const t = run.items[run.pos];
  if (t.help || t.checked || (!help && (!answered(t) || run.limit))) return;
  modal(help ? 'Reveal the answer?' : 'Check this answer?',
    `<p>${help ? 'Showing the solution gives this question zero points.' : 'Your current response will be graded immediately.'} You cannot change it afterward.</p>`,
    `<button data-do="close">Keep working</button><button class="gold" data-do="${help?'reveal':'lock'}">${help?'Reveal solution':'Lock and check'}</button>`);
}

function updateAnswer(e) {
  if (view!=='question' || run.done) return;
  if (expired()) return finish();
  const input=e.target, n=Number(input.value), t=run.items[run.pos], q=bank[t.id];
  if (t.help || t.checked) return;
  const hint=el('hint');
  hint.textContent='';
  if (input.dataset.task!==undefined) {
    const i=Number(input.dataset.task);
    t.answers[i]=n;
    const selection=el('selection-'+i);
    if (selection) selection.textContent=q.tasks[i].options[n] || '';
    if (q.steps) el('step-'+t.step).textContent=stepDone(t,t.step)?' ✓':'';
  }
  else if (input.name==='answer') {
    if (q.pick===1) t.answers=[n];
    else if (!input.checked) t.answers=t.answers.filter(v=>v!==n);
    else if (t.answers.length<q.pick) t.answers.push(n);
    else {
      input.checked=false;
      hint.textContent='Two answers are already selected. Uncheck one to change it.';
      return;
    }
  } else return;
  saveRun();
  if (el('check')) el('check').disabled=!answered(t);
  el('meter').value=count();
  el('complete').textContent=count()+' complete';
}

function moveTo(pos) {
  if (pos<0 || pos>=run.items.length) return;
  run.pos=pos;
  saveRun();
  question();
}

function reviewList() {
  const n=run.items.length-count(), f=run.items.filter(t=>t.flag).length;
  const numbers=run.items.map((t,i)=>`<button class="${answered(t)?'filled':''} ${t.flag?'marked':''}" data-do="goto" data-id="${i}" aria-label="Question ${i+1}, ${answered(t)?'complete':'incomplete'}${t.flag?', flagged':''}">${i+1}${t.flag?'<sup>★</sup>':''}</button>`).join('');
  modal('Review list',`<p>${count()} complete · ${n} incomplete · ${f} flagged ${run.limit?' · <b data-clock></b>':''}</p><div class="actions">${n?'<button data-do="incomplete">First incomplete</button>':''}${f?'<button data-do="flagged">First flagged</button>':''}</div><div class="muted">Blue = complete · White = incomplete · ★ = flagged</div><div class="grid">${numbers}</div>`,
    '<button data-do="close">Keep working</button><button class="gold" data-do="confirm">Finish exam</button>');
}

function confirmFinish() {
  const n=run.items.length-count();
  modal('Submit for grading?',`<p>${n ? `${n} incomplete ${n===1?'question will':'questions will'} score zero.` : 'All questions are complete.'} You can review explanations after submitting. Your answers will be locked.</p>`,
    '<button data-do="map">Review list</button><button data-do="home">Save &amp; exit</button><button class="gold" data-do="finish">Grade now</button>');
}

function finish() {
  if (!run || run.done) return;
  run.done=true;
  run.finish=run.limit ? Math.min(run.limit,Date.now()) : Date.now();
  saveRun();
  results();
}

function topic(q) {
  const [d,i] = objective(q).split('.').map(Number);
  return `${objective(q)} · ${versions[code].topics[d-1][i-1]}`;
}

function domainReport(expanded) {
  const rows = domains().map((name, i) => {
    const items = run.items.filter(t => belongs(t, i+1));
    if (!items.length) return '';
    const summary = `<span>${i+1}. ${esc(name)}</span><progress value="${score(items)}" max="${items.length}" aria-label="${esc(name)}"></progress><b>${percent(items)}%</b>`;
    if (!expanded) return `<button class="domain" data-do="review" data-id="${i+1}">${summary}<span>›</span></button>`;
    const rows = versions[code].topics[i].map((title, j) => {
      const key = `${i+1}.${j+1}`, group = items.filter(t => objective(bank[t.id]) === key);
      if (!group.length) return '';
      return `<button class="topic" data-do="review" data-id="${key}"><span>${key} · ${esc(title)}</span><b>${score(group)}/${group.length} ›</b></button>`;
    }).join('');
    return `<details class="analysis"><summary class="domain">${summary}<span>›</span></summary>${rows}</details>`;
  }).join('');
  return expanded ? rows : `<details><summary>Last attempt by domain</summary>${rows}</details>`;
}

function responses() {
  const numbers = run.items.map((t, i) => {
    const status = correct(t) ? 'correct' : t.help ? 'helped' : answered(t) ? 'incorrect' : 'incomplete';
    return `<button class="${correct(t) ? 'yes' : 'no'} ${t.flag ? 'marked' : ''}" data-do="response" data-id="${i}" aria-label="Question ${i+1}, ${status}${t.flag ? ', flagged' : ''}">${i+1}${t.flag ? '<sup>★</sup>' : ''}</button>`;
  }).join('');
  return `<details><summary>Individual responses</summary><p>Green = correct · Red = missed · ★ = flagged. Select a question to review it.</p><div class="grid">${numbers}</div></details>`;
}

function results() {
  const list=run.items, wrong=misses(), flagged=list.filter(t=>t.flag).length;
  const topics=[...new Map(wrong.map(t=>[topic(bank[t.id]),bank[t.id]]))].map(([name,q])=>({name,q,n:wrong.filter(t=>topic(bank[t.id])===name).length})).sort((a,b)=>b.n-a.n).slice(0,3);
  display('results',`<section class="paper"><div class="headband"><span>SY0-${code} / ${modes[run.kind]}</span><button data-do="home">Exam home</button></div>
    <div class="pad">
      <div class="report"><strong>${percent(list)}%</strong><div><div class="kicker">${run.limit && run.finish===run.limit?'Time expired':'Practice result'}</div>
      <h1 class="prompt" data-focus tabindex="-1">${score(list)} of ${list.length} correct</h1><p>${list.length-count()} incomplete · ${flagged} flagged · ${helped()} helped · ${timeLabel(run.finish-run.start)} elapsed</p></div></div>
      <div class="actions">${wrong.length?'<button class="gold" data-do="review" data-id="missed">Review missed</button>':''}<button data-do="review" data-id="all">Review all</button>${flagged?'<button data-do="review" data-id="flags">Review flags</button>':''}</div>
      <p class="muted">Practice target · 80% correct</p>
      ${responses()}
      <h2 class="break">Objective analysis</h2><p class="muted">Expand a domain and select an objective to review its questions.</p>
      ${domainReport(true)}
      ${wrong.length?`<aside class="study"><h2>Study next</h2><ul>${topics.map(t=>`<li>${t.name} · ${t.n} missed<br>${studyLink(t.q)}</li>`).join('')}</ul><button data-do="start" data-id="retry">Retry ${wrong.length} missed</button></aside>`:'<aside class="study">Every answer was correct. Try another set to reinforce what you learned.</aside>'}
      <p class="muted">One point per fully correct question. This percentage is for practice only.</p>
    </div></section>`);
}

function review(which,index=0) {
  const group=run.items.filter(t=>which==='all' || (which==='missed' && !correct(t)) || (which==='flags' && t.flag) || objective(bank[t.id])===which || belongs(t,Number(which)));
  const t=group[index];
  if (!t) return results();
  filter=which;
  reviewIndex=index;
  const q=bank[t.id], status=correct(t)?'Correct':t.help?'Helped':answered(t)?'Incorrect':'Incomplete';
  display('review',`<section class="paper"><div class="headband"><span>Review ${index+1} of ${group.length}</span><button data-do="results">Results</button></div>
    <div class="pad"><div class="kicker">SY0-${code} / ${topic(q)}</div>
    <h2>Question ${run.items.indexOf(t)+1} · ${status}${t.flag?' · Flagged':''}</h2>
    ${promptHTML(q)}
    ${answersHTML(t,true)}
    <aside class="study"><h2>Why this works</h2><p>${esc(q.why)}</p><p>${studyLink(q)}</p></aside>
    <div class="row nav"><button data-do="prev-review" ${index?'':'disabled'}>Back</button><button data-do="results">Results</button>
    <button class="gold" data-do="next-review">${index+1===group.length?'Done':'Next'}</button></div></div></section>`);
}

function handleClick(e) {
  const btn=e.target.closest('button[data-do]');
  if (!btn || btn.disabled) return;
  if (expired()) return finish();
  const {id,domain}=btn.dataset;
  switch (btn.dataset.do) {
    case 'version': code=id; home(); el('exam').querySelector('[aria-pressed="true"]')?.focus({preventScroll:true}); break;
    case 'start': askStart(id); break;
    case 'begin': begin(id,Number(domain)); break;
    case 'home': home(); break;
    case 'resume': question(); break;
    case 'back': moveTo(run.pos-1); break;
    case 'next': moveTo(run.pos+1); break;
    case 'goto': moveTo(Number(id)); break;
    case 'incomplete': moveTo(run.items.findIndex(t=>!answered(t))); break;
    case 'flagged': moveTo(run.items.findIndex(t=>t.flag)); break;
    case 'flag': {
      const t=run.items[run.pos];
      t.flag=!t.flag;
      btn.setAttribute('aria-pressed',String(t.flag));
      btn.textContent=t.flag?'Flagged':'Flag for review';
      saveRun();
      break;
    }
    case 'step': changeStep(id); break;
    case 'brief': case 'record': changeStep(btn.dataset.do); break;
    case 'help': case 'check': confirmAnswer(btn.dataset.do==='help'); break;
    case 'lock': case 'reveal': {
      const t=run.items[run.pos];
      if (t.help || t.checked) return;
      if (btn.dataset.do==='reveal') t.help=true;
      else if (!run.limit && answered(t)) t.checked=true;
      else return;
      saveRun();
      question();
      el('answer')?.focus({preventScroll:true});
      break;
    }
    case 'response': review('all',Number(id)); break;
    case 'map': reviewList(); break;
    case 'confirm': confirmFinish(); break;
    case 'finish': finish(); break;
    case 'close': panel.close(); break;
    case 'results': results(); break;
    case 'review': review(id); break;
    case 'prev-review': review(filter,reviewIndex-1); break;
    case 'next-review': review(filter,reviewIndex+1); break;
  }
}

function init() {
  document.addEventListener('click',handleClick);
  root.addEventListener('change',updateAnswer);
  document.addEventListener('keydown',e=>{
    if (panel.open || e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.target.tagName==='SELECT') return;
    if (view==='question' && /^[1-5]$/.test(e.key)) {
      const input=root.querySelectorAll('input[name="answer"]')[Number(e.key)-1];
      if (input) {e.preventDefault(); input.click(); input.focus();}
    }
  });
  window.addEventListener('pageshow',e=>{ if(e.persisted) tick(); });
  document.addEventListener('visibilitychange',tick);
  setInterval(tick,1000);
  if (temporary) el('study-link').href += '?session=1';
  home();
}

init();
