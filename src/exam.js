import { bank as archive, versions } from './exam-bank.js?v=a9df2f2';
import { practiceForm } from './exam-form.js?v=3bf2767';

// Historical question IDs still resolve when an earlier attempt is opened.
const bank = archive.slice();
for (const q of practiceForm) bank[q.id] = {...q, form:true, why:q.why ?? q.reasons[0]};
let slot = 'exam';

// Practice sessions have their own storage. The campaign save is never accessed.
const el = id => document.getElementById(id);
const root = el('exam');
const panel = el('popup');
const temporary = new URLSearchParams(location.search).has('session');
const modes = {timed:'Timed exam', open:'Untimed exam', drill:'Quick practice', cases:'Scenario practice', retry:'Retry missed'};
const labels = ['General security concepts', '', 'Security architecture', 'Security operations', 'Program management and oversight'];
const esc = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const letter = n => String.fromCharCode(65 + n);
function storageKey(area = slot, version = code) {
  if (area === 'legacy') return 'soc-shift-exam-v1-' + version;
  return `soc-shift-${version}-${area}-1`;
}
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
  let draw = practiceForm;
  if (kind === 'retry') draw = retry.map(id => bank[id]);
  if (kind === 'cases') draw = practiceForm.filter(q => q.steps);
  if (kind === 'drill') {
    const pool = shuffle(practiceForm.filter(q => q.pick === 1));
    const group = n => pool.filter(q => Number(q.obj[0]) === n);
    draw = domain ? group(domain).slice(0, 10) :
      shuffle(versions[code].quota.flatMap((_, i) => group(i + 1).slice(0, 2)));
  }
  // Keep the form fixed and balance the key positions across each sitting.
  const positions = shuffle(draw.filter(q => q.pick === 1).map((_,i) => i % 4));
  return draw.map(q => {
    const lists = q.tasks ? q.tasks.map(t => t.options) : [q.choices];
    const order = lists.map(options => {
      const indexes = options.map((_,i) => i);
      if (q.tasks) return indexes.sort((a,b) => options[a].localeCompare(options[b]));
      if (q.pick !== 1) return shuffle(indexes);
      const choices = shuffle(indexes.slice(1));
      choices.splice(positions.pop(), 0, 0);
      return choices;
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

function readSave(area = slot, version = code) {
  const key = storageKey(area, version);
  try {
    const value = memory.get(key) || (temporary ? sessionStorage : localStorage).getItem(key);
    const parsed = value && JSON.parse(value);
    return validAttempt(parsed, version) ? parsed : null;
  } catch { return null; }
}

function saveRun() {
  const text = JSON.stringify(run);
  memory.set(storageKey(), text);
  try { (temporary ? sessionStorage : localStorage).setItem(storageKey(), text); }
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
  document.body.classList.toggle('exam-mode', name==='question' && !!bank[run.items[run.pos].id].form);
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
  code = '801';
  slot = 'exam';
  run = readSave();
  if (expired()) return finish();
  const notice = run ? `<aside class="strip"><div><b>${modes[run.kind]} · ${run.done ? 'Last result' : 'In progress'}</b>
    <p>${run.done ? `${score(run.items)} of 90 correct · ${percent(run.items)}%` : `${count()} of 90 complete ${run.limit ? ' · <span data-clock></span> remaining' : ''}`}</p></div>
    <button class="gold" data-do="${run.done ? 'results' : 'resume'}">${run.done ? 'View results' : 'Resume'}</button></aside>` : '';
  const other = [['study','801'],['study','701'],['legacy','801'],['legacy','701']].map(([area, version]) => {
    const saved = readSave(area, version);
    if (!saved) return '';
    return `<button data-do="saved" data-id="${area}" data-version="${version}">${saved.done ? 'Review' : 'Resume'} ${area === 'legacy' ? 'previous ' : ''}SY0-${version} ${modes[saved.kind].toLowerCase()} · ${saved.items.length} questions</button>`;
  }).join('');
  display('home',`<section class="paper landing">
    <div class="splash"><div class="kicker">Mesa Vista University</div><h1 data-focus tabindex="-1">Practice Exam</h1><p>Security+ · SY0-801</p></div>
    <div class="pad">
      <h2>90 questions · 5 domains</h2>
      <p class="muted">Work through five interactive cases, then answer 85 single-choice questions. Both modes use the same questions in the same order. Answer choices shuffle on each attempt.</p>
      ${notice}${run?.done ? domainReport(false) : ''}
      <div class="modes">
        <button class="mode yellow" data-do="start" data-id="timed"><span class="kicker">90 MINUTES</span><strong>Timed exam</strong><span>Flag questions and review your work. Feedback unlocks after grading. The clock keeps running if you leave.</span></button>
        <button class="mode blue" data-do="start" data-id="open"><span class="kicker">NO TIME LIMIT</span><strong>Untimed exam</strong><span>Take your time. Check an answer to lock it and see why each option is right or wrong.</span></button>
      </div>
      ${other ? `<div class="actions saved">${other}</div>` : ''}
      <details><summary>Short practice</summary>
        <p>Review questions from this exam. Short practice and retries share one save, separate from your full exam.</p>
        <div class="pick"><select id="domain" aria-label="Practice topic"><option value="0">All five domains</option>${domains().map((d,i)=>`<option value="${i+1}">${i+1}. ${d}</option>`).join('')}</select>
        <div class="actions"><button data-do="start" data-id="drill">10 questions</button><button data-do="start" data-id="cases">5 scenarios</button></div></div>
      </details>
      <details><summary>Scoring and saves</summary>
        <p>Each fully correct question earns one point. A case needs all its decisions correct for the point. Review also shows which individual decisions you got right. Incomplete questions and answers revealed with Help me earn zero.</p>
        <p>Questions per domain · ${versions[code].quota.join(' / ')}. Your latest full attempt saves separately from the campaign and earlier exam versions. Elapsed time includes time away.</p>
        <p>These are original exercises. A practice percentage does not predict a CompTIA scaled score.</p></details>
      <div class="save-note">${temporary?'Saved in this tab only.':'Progress saves in this browser.'} <a href="${temporary?'./exam.html':'./exam.html?session=1'}">${temporary?'Use device saves':'Use this tab only'}</a></div>
    </div></section>`);
}

function startSlot(kind) {
  return kind === 'timed' || kind === 'open' ? 'exam' : 'study';
}

function askStart(kind) {
  const domain = Number(el('domain')?.value || 0);
  const area = startSlot(kind);
  const previous = readSave(area, kind === 'retry' ? code : '801');
  if (!previous) return begin(kind,domain);
  const label = area === 'exam' ? 'full exam' : 'short practice';
  modal('Start a new attempt?',`<p>This replaces your ${previous.done ? 'previous result' : 'unfinished attempt'} for ${label}. Your other saves stay intact.</p>`,
    `<button data-do="close">Cancel</button><button class="gold" data-do="begin" data-id="${kind}" data-domain="${domain}">Start ${modes[kind].toLowerCase()}</button>`);
}

function begin(kind,domain) {
  const items = createSet(code,kind,domain,kind==='retry' ? misses().map(t=>t.id) : []);
  if (!items.length) return;
  const start = Date.now();
  slot = startSlot(kind);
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

function decisionRow(t, i, review, step) {
  const task = bank[t.id].tasks[i], choice = t.answers[i];
  const id = `decision-${i}`, tag = `Item ${String(i+1).padStart(2,'0')}`;
  const heading = `<div class="record-line"><span>${tag}</span><span>${step.take ? 'Checklist' : task.options.length === 2 ? 'Decision' : 'Finding'}</span></div>`;
  let control;
  if (review) {
    const answer = choice < 0 ? 'No response' : task.options[choice];
    control = `<div class="outcome ${choice===0?'good':'miss'}">${choice===0?'Correct':'Your response'} · ${esc(answer)}</div>
      ${choice===0 ? '' : `<strong>Correct response · ${esc(task.options[0])}</strong>`}<p>${esc(task.why)}</p>`;
  } else if (step.take) {
    control = `<input id="${id}" type="checkbox" data-check="${i}" ${task.options[choice]==='Select'?'checked':''}>`;
    return `<div class="decision">${heading}<label class="checkline">${control}<span>${esc(task.label)}</span></label></div>`;
  } else if (task.options.length === 2) {
    control = `<div class="switches" role="group" aria-labelledby="${id}">${t.order[i].map(n=>`<label><input type="radio" data-task="${i}" name="decision-${i}" value="${n}" ${choice===n?'checked':''}> ${esc(task.options[n])}</label>`).join('')}</div>`;
  } else {
    control = `<select data-task="${i}" aria-labelledby="${id}"><option value="-1">Select…</option>${t.order[i].map(n=>`<option value="${n}" ${choice===n?'selected':''}>${esc(task.options[n])}</option>`).join('')}</select>
      <small class="chosen" id="selection-${i}">${esc(task.options[choice]||'')}</small>`;
  }
  return `<div class="decision">${heading}<div class="decision-label" id="${id}">${esc(task.label)}</div>${control}</div>`;
}

function consolePanel(t, index, review) {
  const q = bank[t.id], step = q.steps[index];
  return `<div class="work-panel"><h3><i aria-hidden="true"></i>${esc(step.panel)}</h3>
    ${step.evidence ? `<pre class="records">${esc(step.evidence)}</pre>` : ''}
    <div class="panel-note">${step.size} items${step.take ? ` · Select ${step.take}` : ' · Choose one response per item'}</div>
    ${stepRows(q,index).map(i=>decisionRow(t,i,review,step)).join('')}</div>`;
}

function stepProgress(t, index) {
  const q=bank[t.id], step=q.steps[index], rows=stepRows(q,index);
  if (step.take) {
    const selected=rows.filter(i=>q.tasks[i].options[t.answers[i]]==='Select').length;
    return `${selected} of ${step.take} selected`;
  }
  return `${rows.filter(i=>t.answers[i]>=0).length} of ${rows.length} answered`;
}

function decisionScore(t) {
  return `${t.answers.filter(n=>n===0).length} of ${t.answers.length} decisions correct`;
}

function activity(t, locked) {
  const q=bank[t.id], index=t.step??0, step=q.steps[index], last=index===q.steps.length-1;
  return `<section class="activity" aria-label="${esc(q.title)}">
    <div class="activity-head"><h1 data-focus tabindex="-1">Activity · ${esc(q.title)}</h1><p>${esc(q.prompt)}</p></div>
    <div class="step-bar"><div role="group" aria-label="Scenario steps">${q.steps.map((s,i)=>`<button id="step-${i}" data-do="case-step" data-id="${i}" aria-label="Step ${i+1}, ${esc(s.name)}" aria-current="${i===index?'step':'false'}" class="${stepDone(t,i)?'done':''}">${i+1}</button>`).join('')}</div><span>Step ${index+1} of ${q.steps.length}</span></div>
    <div class="stage-scroll" tabindex="0" role="region" aria-label="Step ${index+1} tasks">
      <h2><span aria-hidden="true">▤</span> ${index+1}. ${esc(step.name)}</h2><p class="instruction">${esc(step.instruction)}</p>
      ${consolePanel(t,index,locked)}
    </div>
    <div class="stage-actions">${index?`<button data-do="case-step" data-id="${index-1}">← Back</button>`:''}
      <span role="status" id="hint">${locked ? decisionScore(t) : stepProgress(t,index)}</span>
      ${last ? locked ? '' : '<button data-do="record-case">Record responses</button>' : `<button data-do="case-step" data-id="${index+1}">Next →</button>`}
    </div><div class="activity-foot">SOC SHIFT</div>
  </section>`;
}

function caseReview(t) {
  const q=bank[t.id];
  return `<h2>${esc(q.title)}</h2><p>${decisionScore(t)}</p>`+q.steps.map((step,index)=>{
    const rows=stepRows(q,index), good=rows.filter(i=>t.answers[i]===0).length;
    return `<details class="case-review" ${good!==rows.length?'open':''}><summary>${index+1}. ${esc(step.name)} · ${good}/${rows.length} correct</summary>
      <p>${esc(step.instruction)}</p>${consolePanel(t,index,true)}</details>`;
  }).join('');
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
  if (q.form && q.tasks) return caseReview(t);
  if (q.tasks) return scenario(t, review);
  return `<div class="choices" role="group" aria-label="Answer choices">` + t.order[0].map((n,k) => {
    const picked = t.answers.includes(n), right = n < q.pick;
    const reason = review && q.reasons && (!q.form || !right) ? `<span class="reason">${esc(q.reasons[n])}</span>` : '';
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
  return `${q.context ? `<p class="context">${esc(q.context)}</p>` : ''}${q.record ? `<pre class="records">${esc(q.record)}</pre>` : ''}<h1 class="prompt" tabindex="-1" data-focus>${esc(q.prompt)}</h1>`;
}

function answerPanel(t) {
  const q = bank[t.id], status = t.help ? 'Helped · No credit' : correct(t) ? 'Correct' : 'Incorrect';
  return `<aside class="study" id="answer" tabindex="-1"><h2>${status}</h2><p>${esc(q.why)}</p>
    <p>${studyLink(q,' target="_blank" rel="noopener"')}</p><p class="muted">This response is locked. ${correct(t) ? '' : 'You can try it again after grading.'}</p></aside>`;
}

function question() {
  if (expired()) return finish();
  const {pos, items, kind, limit}=run, t=items[pos], q=bank[t.id];
  if (!q.form) return legacyQuestion();
  const locked=!!(t.checked || t.help), last=pos===items.length-1;
  const body = q.steps ? activity(t,locked) : `<section class="single">${promptHTML(q)}${answersHTML(t,locked)}<p role="status" id="hint"></p></section>`;
  display('question',`<div class="exam-view">
    <div class="exam-top"><div class="exam-line"><span class="exam-name">${modes[kind]} · SY0-${code}</span>
      <span class="exam-time">${limit?'Remaining':'Elapsed'} <b data-clock></b></span><span>Question ${pos+1} of ${items.length}</span><button data-do="home">Save &amp; exit</button></div></div>
    <div class="exam-body"><div class="tools-line"><h2>Question ${pos+1}</h2>
      <button id="flag" aria-pressed="${t.flag}" data-do="flag">${t.flag?'Flagged':'Flag for review'}</button>
      ${!limit && !locked ? `<button data-do="check" id="check" ${answered(t)?'':'disabled'}>Check answer</button><button data-do="help">Help me</button>`:''}</div>
      ${locked ? answerPanel(t) : ''}${body}
    </div>
    <div class="exam-bottom"><div class="exam-line"><button data-do="back" ${pos?'':'disabled'}>Previous</button><small id="complete">${count()} complete</small>
      <progress id="meter" value="${count()}" max="${items.length}" aria-label="Questions completed"></progress>
      <button data-do="map">Review list</button><button class="forward" data-do="${last?'map':'next'}">${last?'Finish':'Next question'}</button></div></div>
  </div>`);
}

function navigateCase(index) {
  const t=run.items[run.pos], q=bank[t.id];
  if (!q.form || !q.steps) return;
  const missing = q.steps.findIndex((_,i)=>!stepDone(t,i));
  if (index === 'record') {
    if (missing < 0) {
      el('hint').textContent='Response recorded. You can continue to the next question.';
      el('hint').classList.add('recorded');
      return;
    }
    t.step=missing;
  } else t.step=Number(index);
  saveRun();
  question();
  if (index === 'record') el('hint').textContent=`Complete step ${missing+1} first. ${stepProgress(t,missing)}.`;
}

function setCheck(t, row, selected) {
  const q=bank[t.id], index=t.step??0, step=q.steps[index];
  const rows=stepRows(q,index);
  const marked=rows.filter(i=>q.tasks[i].options[t.answers[i]]==='Select');
  if (selected && marked.length>=step.take) return false;
  const active=new Set(marked);
  if (selected) active.add(row);
  else active.delete(row);
  for (const i of rows) {
    const opts=q.tasks[i].options;
    t.answers[i]=active.has(i) ? opts.indexOf('Select') : active.size===step.take ? opts.indexOf('Leave clear') : -1;
  }
  return true;
}

function updateAnswer(e) {
  if (view!=='question' || run.done) return;
  if (expired()) return finish();
  const input=e.target, n=Number(input.value), t=run.items[run.pos], q=bank[t.id];
  if (t.help || t.checked) return;
  const hint=el('hint');
  hint.classList.remove('recorded');
  hint.textContent='';
  if (input.dataset.check!==undefined) {
    if (!setCheck(t,Number(input.dataset.check),input.checked)) {
      input.checked=false;
      hint.textContent='Clear a selection before adding another.';
      return;
    }
  } else if (input.dataset.task!==undefined) {
    const i=Number(input.dataset.task);
    t.answers[i]=n;
    const selection=el('selection-'+i);
    if (selection) selection.textContent=q.tasks[i].options[n] || '';
  } else if (input.name==='answer') {
    if (q.pick===1) t.answers=[n];
    else if (!input.checked) t.answers=t.answers.filter(v=>v!==n);
    else if (t.answers.length<q.pick) t.answers.push(n);
    else {
      input.checked=false;
      hint.textContent='Two answers are already selected. Uncheck one to change it.';
      return;
    }
  } else return;
  if (q.steps) {
    const index=t.step??0;
    const mark=el('step-'+index);
    if (q.form) {
      mark.classList.toggle('done',stepDone(t,index));
      hint.textContent=stepProgress(t,index);
    } else mark.textContent=stepDone(t,index)?' ✓':'';
  }
  saveRun();
  if (el('check')) el('check').disabled=!answered(t);
  el('meter').value=count();
  el('complete').textContent=count()+' complete';
}

function legacyQuestion() {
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
  const cases=list.filter(t=>bank[t.id].form && bank[t.id].tasks);
  const decisions=cases.reduce((n,t)=>n+t.answers.length,0);
  const matched=cases.reduce((n,t)=>n+(t.help?0:t.answers.filter(a=>a===0).length),0);
  const topics=[...new Map(wrong.map(t=>[topic(bank[t.id]),bank[t.id]]))].map(([name,q])=>({name,q,n:wrong.filter(t=>topic(bank[t.id])===name).length})).sort((a,b)=>b.n-a.n).slice(0,3);
  display('results',`<section class="paper"><div class="headband"><span>SY0-${code} / ${modes[run.kind]}</span><button data-do="home">Exam home</button></div>
    <div class="pad">
      <div class="report"><strong>${percent(list)}%</strong><div><div class="kicker">${run.limit && run.finish===run.limit?'Time expired':'Practice result'}</div>
      <h1 class="prompt" data-focus tabindex="-1">${score(list)} of ${list.length} correct</h1><p>${list.length-count()} incomplete · ${flagged} flagged · ${helped()} helped · ${timeLabel(run.finish-run.start)} elapsed</p></div></div>
      <div class="actions">${wrong.length?'<button class="gold" data-do="review" data-id="missed">Review missed</button>':''}<button data-do="review" data-id="all">Review all</button>${flagged?'<button data-do="review" data-id="flags">Review flags</button>':''}</div>
      ${cases.length ? `<p class="muted">Cases · ${score(cases)}/${cases.length} fully correct · ${matched}/${decisions} decisions correct without help</p>` : ''}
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
    case 'saved':
      slot=id;
      code=btn.dataset.version;
      run=readSave();
      if (!run) home();
      else if (run.done) results();
      else question();
      break;
    case 'case-step': navigateCase(id); break;
    case 'record-case': navigateCase('record'); break;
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
