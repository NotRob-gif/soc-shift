import { bank, versions } from './exam-bank.js?v=657b667';

// Practice sessions have their own storage. The campaign save is never accessed.
const el = id => document.getElementById(id);
const root = el('exam');
const panel = el('popup');
const temporary = new URLSearchParams(location.search).has('session');
const modes = {timed:'Timed exam', open:'Untimed exam', drill:'Quick practice', cases:'Scenario lab', retry:'Retry missed'};
const labels = ['General security concepts', '', 'Security architecture', 'Security operations', 'Program management and oversight'];
const esc = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const letter = n => String.fromCharCode(65 + n);
const key = () => 'soc-shift-exam-v1-' + code;
const memory = new Map();
// Six scenarios per full exam, spread across the domains.
const scenarios = [1, 1, 1, 2, 1];
// The lab that practices each objective. Other topics open the study guide.
const labFor = {
  801: {'1.1':'accounts', '1.3':'tls', '2.1':'vulns', '2.3':'mail', '2.4':'weblog', '2.5':'signins', '2.6':'chatbot',
    '3.1':'cloud', '3.2':'zones', '3.3':'records', '3.4':'recovery', '4.1':'linux', '4.2':'mobile', '4.3':'vulns',
    '4.4':'signins', '4.5':'accounts', '4.7':'evidence', '4.8':'evidence', '5.2':'risk', '5.4':'records', '5.6':'mail'},
  701: {'1.2':'accounts', '1.4':'tls', '2.2':'mail', '2.3':'weblog', '2.4':'signins', '2.5':'linux', '3.1':'cloud',
    '3.2':'zones', '3.3':'records', '3.4':'recovery', '4.1':'linux', '4.2':'mobile', '4.3':'vulns', '4.4':'signins',
    '4.5':'mail', '4.6':'accounts', '4.8':'evidence', '4.9':'signins', '5.2':'risk', '5.4':'records', '5.6':'mail'},
};
const labNames = {tls:'Repair the TLS policy', zones:'Build a screened subnet', accounts:'Restrict local accounts',
  cloud:'Review cloud storage', mobile:'Harden the mobile fleet', records:'Protect student records', signins:'Trace a password attack',
  linux:'Harden a Linux server', mail:'Stop spoofed campus email', vulns:'Triage a vulnerability scan', evidence:'Contain and preserve an infected PC',
  weblog:'Read a web server log', recovery:'Plan a recovery that works', risk:'Work a risk register', chatbot:'Secure a help desk chatbot'};
let code = '801', run = null, view = 'home', filter = 'all', reviewIndex = 0;
const domains = () => labels.map((name,i) => name || versions[code].second);
const objective = q => q[versions[code].field];
const belongs = (t,d) => Number(objective(bank[t.id])[0]) === d;
const helped = () => run.items.filter(t => t.help).length;
const practice = (q,extra='') => {
  const slug = labFor[code][objective(q)];
  return `<a href="./labs.html${temporary?'?session=1':''}#${slug || 'study'}"${extra}>${slug ? 'Practice lab: ' + labNames[slug] : 'Open the study guide'} ›</a>`;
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
  const group = n => pool.filter(q => Number(q[field][0]) === n);
  let draw;
  if (kind === 'retry') draw = shuffle(retry.map(id => bank[id]));
  else if (kind === 'cases') draw = pool.filter(q => q.tasks);
  else if (kind === 'drill') draw = domain ? group(domain).slice(0, 10) :
    shuffle(quota.flatMap((_, i) => group(i + 1).slice(0, 2)));
  else {
    const selected = quota.flatMap((n, i) => {
      const available = group(i + 1);
      const chosen = new Set(available.filter(q => q.tasks).slice(0, scenarios[i]));
      const rest = available.filter(q => !q.tasks);
      // Include every objective, then fill the remaining domain quota.
      for (let j = 0; j < topics[i].length; j++) {
        const key = `${i + 1}.${j + 1}`;
        if (![...chosen].some(q => q[field] === key)) {
          chosen.add(rest.find(q => q[field] === key));
        }
      }
      for (const q of rest) {
        if (chosen.size >= n) break;
        chosen.add(q);
      }
      return [...chosen];
    });
    draw = [...shuffle(selected.filter(q => q.tasks)), ...shuffle(selected.filter(q => !q.tasks))];
  }
  return draw.map(q => {
    const lists = q.tasks ? q.tasks.map(task => task.options) : [q.choices];
    return {id:q.id, order:lists.map(list => shuffle(list.map((_,i) => i))),
      answers:q.tasks ? q.tasks.map(() => -1) : [], flag:false};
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
        !['undefined','boolean'].includes(typeof t.help)) return false;
    const q = bank[t.id], a = t.answers, sizes = q.tasks ? q.tasks.map(r => r.options.length) : [q.choices.length];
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
  if (!run || run.done || !run.limit) return;
  if (expired()) return finish();
  for (const clock of document.querySelectorAll('[data-clock]')) {
    clock.textContent = timeLabel(run.limit - Date.now());
    clock.classList.toggle('urgent',run.limit - Date.now() <= 300000);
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
      <h1 data-focus tabindex="-1">Practice Exam</h1><p>Security+ study lab</p></div>
    <div class="pad">
      <div class="row"><h2>Choose your exam</h2><div class="tabs" aria-label="Exam version">${['801','701'].map(v=>`<button data-do="version" data-id="${v}" aria-pressed="${v===code}">SY0-${v}</button>`).join('')}</div></div>
      <p class="muted">${v.topics.flat().length} objectives across five domains · 90 questions from a bank of ${bank.filter(q=>q[v.field]).length}, including six interactive scenarios</p>
      ${notice}
      <div class="modes">
        <button class="mode yellow" data-do="start" data-id="timed"><span class="kicker">90 MINUTES</span><strong>Timed exam</strong><span>The clock keeps running if you leave. Your answers are graded when time runs out.</span></button>
        <button class="mode blue" data-do="start" data-id="open"><span class="kicker">NO TIME LIMIT</span><strong>Untimed exam</strong><span>Work at your own pace. Flag questions and come back to them before submitting.</span></button>
      </div>
      <div class="row drill"><div><h2>Short practice</h2><p class="muted">Choose a topic or try all ${bank.filter(q=>q.tasks && q[v.field]).length} scenarios.</p></div>
        <div class="pick"><select id="domain" aria-label="Practice topic"><option value="0">All five domains</option>${domains().map((d,i)=>`<option value="${i+1}">${i+1}. ${d}</option>`).join('')}</select>
        <div class="actions"><button data-do="start" data-id="drill">10 questions</button><button data-do="start" data-id="cases">Scenario lab</button></div></div></div>
      <details><summary>How grading and saves work</summary>
      <p>Each complete, correct question earns one point. Select every required answer or finish all three parts of a scenario. Unanswered questions earn zero. Review explanations after you submit.</p>
      <p>Stuck? Press Help me on any question to see the right answer and why it is right. That question is marked Helped, does not count as correct and comes back when you retry missed questions.</p>
      <p>Full exam questions by domain · ${v.quota.join(' / ')}. Each version keeps its latest attempt separately from your campaign. Starting another attempt in that version replaces the previous one.</p>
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

function answersHTML(t,review=false) {
  const q = bank[t.id];
  if (q.tasks) {
    return `<pre class="exhibit">${esc(q.exhibit)}</pre><div class="tasklist">` + q.tasks.map((task,i)=>{
      const selected = t.answers[i];
      const choice = review ? `${selected<0 && t.help?'':`<div class="feedback ${selected===0?'yes':'no'}">${selected===0?'Correct':'Your answer'} · ${esc(task.options[selected] ?? 'Unanswered')}</div>`}${selected===0?'':`<div class="feedback yes">Correct · ${esc(task.options[0])}</div>`}` :
        `<select id="task-${i}" data-task="${i}"><option value="-1">Choose an action</option>${t.order[i].map(n=>`<option value="${n}" ${selected===n?'selected':''}>${esc(task.options[n])}</option>`).join('')}</select>`;
      return `<div class="task"><label for="task-${i}">${i+1}. ${esc(task.label)}</label>${choice}</div>`;
    }).join('')+'</div>';
  }
  return `<div class="choices" role="group" aria-label="Answer choices">` + t.order[0].map((n,k)=>{
    const picked = t.answers.includes(n), right = n < q.pick;
    const body = `<span class="letter">${letter(k)}</span><span>${esc(q.choices[n])}</span>`;
    if (review) return `<div class="choice ${right?'yes':picked?'no':''}">${body}<small>${right?(picked?'Correct · your choice':'Correct answer'):picked?'Your choice':''}</small></div>`;
    return `<label class="choice"><input name="answer" type="${q.pick===1?'radio':'checkbox'}" value="${n}" ${picked?'checked':''}>${body}</label>`;
  }).join('')+'</div>';
}

function itemType(q) {
  return q.tasks?'Scenario · Complete all three':q.pick===2?'Select two answers':'Select one answer';
}

// Help shows the answer, the reason and where to practice the topic.
function answerPanel(t) {
  const q=bank[t.id];
  const keys=q.tasks?'':t.order[0].map((n,k)=>n<q.pick?letter(k):'').filter(Boolean).join(' and ');
  return `<aside class="study" id="answer" tabindex="-1"><h2>${q.tasks?'The right answers are marked above':`The right answer is ${keys}`}</h2>
    <p><b>Why?</b> ${esc(q.why)}</p><p>${practice(q,' target="_blank" rel="noopener"')}</p>
    <p class="muted">This question is marked Helped, so it does not count as correct. You can try it again with Retry missed.</p></aside>`;
}

function question() {
  if (expired()) return finish();
  const {pos,items,limit,kind} = run, t=items[pos], q=bank[t.id];
  display('question',`<section class="paper">
    <div class="headband"><span>SY0-${code} / ${modes[kind]}</span>${limit?'<span class="clock" data-clock></span>':''}<button data-do="home">Save &amp; exit</button></div>
    <div class="pad">
      <div class="row"><h2>Question ${pos+1} of ${items.length}</h2><div class="actions"><button class="ask" data-do="help" ${t.help?'disabled':''}>? Help me</button><button id="flag" aria-pressed="${t.flag}" data-do="flag">${t.flag?'Flagged':'Flag for review'}</button></div></div>
      <progress id="meter" value="${count()}" max="${items.length}" aria-label="Questions completed"></progress>
      <div class="row"><span class="kicker">${itemType(q)}</span><small id="complete">${count()} complete</small></div>
      <h1 class="prompt" tabindex="-1" data-focus>${esc(q.prompt)}</h1>
      ${answersHTML(t,t.help)}<div id="hint" role="status"></div>${t.help?answerPanel(t):''}
      <div class="row nav"><button data-do="back" ${pos===0?'disabled':''}>Back</button>
        <button data-do="map">Review list</button>
        <button class="gold" data-do="${pos===items.length-1?'map':'next'}">${pos===items.length-1?'Finish':'Next'}</button></div>
    </div></section>`);
}

function updateAnswer(e) {
  if (view!=='question' || run.done) return;
  if (expired()) return finish();
  const input=e.target, n=Number(input.value), t=run.items[run.pos], q=bank[t.id];
  const hint=el('hint');
  hint.textContent='';
  if (input.dataset.task!==undefined) t.answers[Number(input.dataset.task)]=n;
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
  modal('Review list',`<p>${count()} complete · ${n} incomplete · ${f} flagged ${run.limit?' · <b data-clock></b>':''}</p><div class="actions">${n?'<button data-do="incomplete">First incomplete</button>':''}${f?'<button data-do="flagged">First flagged</button>':''}</div><div class="grid">${numbers}</div>`,
    '<button data-do="close">Keep working</button><button class="gold" data-do="confirm">Submit exam</button>');
}

function confirmFinish() {
  const n=run.items.length-count();
  modal('Submit for grading?',`<p>${n ? `${n} incomplete ${n===1?'question will':'questions will'} score zero.` : 'All questions are complete.'} You can review explanations after submitting. Your answers will be locked.</p>`,
    '<button data-do="map">Review list</button><button class="gold" data-do="finish">Grade now</button>');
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

function results() {
  const list=run.items, wrong=misses(), flagged=list.filter(t=>t.flag).length;
  const rows=domains().map((name,i)=>{
    const items=list.filter(t=>belongs(t,i+1));
    if (!items.length) return '';
    return `<button class="domain" data-do="review" data-id="${i+1}"><span>${i+1}. ${name}</span><progress value="${score(items)}" max="${items.length}"></progress><b>${score(items)}/${items.length}</b><span>›</span></button>`;
  }).join('');
  const topics=[...new Map(wrong.map(t=>[topic(bank[t.id]),bank[t.id]]))].map(([name,q])=>({name,q,n:wrong.filter(t=>topic(bank[t.id])===name).length})).sort((a,b)=>b.n-a.n).slice(0,3);
  display('results',`<section class="paper"><div class="headband"><span>SY0-${code} / ${modes[run.kind]}</span><button data-do="home">Exam home</button></div>
    <div class="pad">
      <div class="report"><strong>${percent(list)}%</strong><div><div class="kicker">${run.limit && run.finish===run.limit?'Time expired':'Practice result'}</div>
      <h1 class="prompt" data-focus tabindex="-1">${score(list)} of ${list.length} correct</h1><p>${list.length-count()} incomplete · ${flagged} flagged · ${helped()} helped${run.limit?' · '+timeLabel(run.finish-run.start)+' elapsed':''}</p></div></div>
      <div class="actions">${wrong.length?'<button class="gold" data-do="review" data-id="missed">Review missed</button>':''}<button data-do="review" data-id="all">Review all</button>${flagged?'<button data-do="review" data-id="flags">Review flags</button>':''}</div>
      <h2 class="break">Results by domain</h2><p class="muted">Choose a domain to see its questions and explanations.</p>
      ${rows}
      ${wrong.length?`<aside class="study"><h2>Study next</h2><ul>${topics.map(t=>`<li>${t.name} · ${t.n} missed<br>${practice(t.q)}</li>`).join('')}</ul><button data-do="start" data-id="retry">Retry ${wrong.length} missed</button></aside>`:'<aside class="study">Every answer was correct. Try another set to reinforce what you learned.</aside>'}
      <p class="muted">One point per fully correct question. This percentage is for practice only.</p>
    </div></section>`);
}

function review(which,index=0) {
  const group=run.items.filter(t=>which==='all' || (which==='missed' && !correct(t)) || (which==='flags' && t.flag) || belongs(t,Number(which)));
  const t=group[index];
  if (!t) return results();
  filter=which;
  reviewIndex=index;
  const q=bank[t.id], status=correct(t)?'Correct':t.help?'Helped':answered(t)?'Incorrect':'Incomplete';
  display('review',`<section class="paper"><div class="headband"><span>Review ${index+1} of ${group.length}</span><button data-do="results">Results</button></div>
    <div class="pad"><div class="kicker">SY0-${code} / ${topic(q)}</div>
    <h2>Question ${run.items.indexOf(t)+1} · ${status}${t.flag?' · Flagged':''}</h2>
    <h1 class="prompt" data-focus tabindex="-1">${esc(q.prompt)}</h1>
    ${answersHTML(t,true)}
    <aside class="study"><h2>Why this works</h2><p>${esc(q.why)}</p><p>${practice(q)}</p></aside>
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
    case 'help':
      run.items[run.pos].help=true;
      saveRun();
      question();
      el('answer').focus({preventScroll:true});
      el('answer').scrollIntoView({block:'nearest'});
      break;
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
  if (temporary) el('labs-link').href += '?session=1';
  home();
}

init();
