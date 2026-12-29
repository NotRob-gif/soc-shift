import {labSpecs,labData,requiredPaths,serviceChecks,flowsAllowed,profileId,labTests,validLab} from './lab-model.js?v=e6271cc';
const D=labData, app=document.querySelector('main');
const temp=new URLSearchParams(location.search).has('session');
const key='soc-shift-labs-v1';
let n=-1,s,feedback=false, guided=true, notice='',saved={},volatile=false;
try {const raw=JSON.parse((temp?sessionStorage:localStorage).getItem(key)||'{}');
  labSpecs.forEach((_,i)=>{const v=raw?.[i];if(validLab(i,v?.state))saved[i]={state:v.state,passed:v.passed===true};});
} catch {volatile=true;}
const pad=i=>String(i+1).padStart(2,'0');
const btn=(text,action,value='',cls='')=>`<button class="${cls}" data-act="${action}" data-v="${value}">${text}</button>`;
const stack=html=>'<div class="tools">'+html+'</div>';
const hintLine=t=>'<p class="note">'+t+'</p>';
const stateTag=(ok,a='Pass',b='Review')=>`<span class="tag ${ok?'good':'bad'}">${ok?a:b}</span>`;
const options=(k,values)=>stack(values.map((label,i)=>`<button aria-pressed="${s[k]===i}" data-act="set" data-v="${k}:${i}">${label}</button>`).join(''));
const checkBox=(k,bit,label)=>`<label class="box"><input type="checkbox" data-field="${k}" data-bit="${bit}" ${s[k]&bit?'checked':''}> ${label}</label>`;
const table=(head,rows)=>'<div class="scroll"><table><thead><tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(cell=>'<td>'+cell+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const work=(title,body)=>'<section class="work"><h3>'+title+'</h3>'+body+'</section>';

function trafficLab(){
  const data=D.traffic[s.service], [requests,done,used]=data[s.minute];
  const stamp=s.service*6+s.minute;
  const item=i=>i===-1?'Not collected':D.services[Math.floor(i/6)]+' · '+D.minutes[i%6];
  const graph=data.map(([r,d],i)=>`<button class="bar" aria-pressed="${i===s.minute}" data-act="set" data-v="minute:${i}"><small>${r}</small><span style="height:${Math.ceil(r/20)+3}px"><i style="height:${100*d/r}%"></i></span>${D.minutes[i]}</button>`).join('');
  return work('01 / Service traffic',options('service',D.services)+`<div class="bars">${graph}</div>`+hintLine('Select a minute. Teal shows completed connections. Amber shows connections still waiting for the final acknowledgment.'))+
    work('02 / '+D.services[s.service]+' · '+D.minutes[s.minute],`<pre>TCP requests         ${requests}\nCompleted            ${done}\nIncomplete           ${requests-done}\nPending queue        ${used}% full</pre>`+
      stack(btn('Pin handshake summary','set','hand:'+stamp)+btn('Pin queue record','set','queue:'+stamp)))+
    work('03 / Incident ticket',`<p><b>Handshakes</b> · ${item(s.hand)}<br><b>Queue</b> · ${item(s.queue)}</p>`+options('diagnosis',D.diag)+hintLine('Route to')+options('team',D.teams));
}

function tlsLab(){
  const i=s.server,certName=j=>D.certs[j][0]+'.mvu.example · '+D.certs[j][1];
  const scan=table(['Service','Policy','Certificate'],D.names.map((h,j)=>[h,...serviceChecks(s,j).map(x=>s.report===2?stateTag(x):'—')]));
  return work('01 / Campus baseline',hintLine('Enroll and library require TLS 1.2 and 1.3. Staff requires 1.3 only. Every certificate must be valid and match the service name.')+scan+stack(btn('Run baseline check','set','report:2','gold')+(s.report===1?'Settings changed. Recheck.':'')))+
  work('02 / Listener settings',options('server',D.names.map(h=>h+'.mvu.example'))+stack(D.protocols.map((p,j)=>checkBox('p'+i,1<<j,p)).join('')))+
  work('03 / Bind certificate',hintLine('Installed · '+certName(s['c'+i]))+options('c'+i,D.certs.map((_,j)=>certName(j))));
}

function zoneLab(){
  const rules=s.rules.map(id=>[D.zones[id>>4],D.zones[(id>>2)&3],D.ports[id&3],btn('Remove','del',id)]);
  const map=D.zones.map((z,i)=>`<button data-act="set" data-v="z${s.host}:${i}" aria-pressed="${s['z'+s.host]===i}"><b>${z}</b><span>${D.hosts.filter((h,j)=>s['z'+j]===i).join(', ')||'Empty'}</span></button>`).join('');
  const paths=[...requiredPaths,15,10,30,11,36].map(id=>{const a=id>>4,b=(id>>2)&3,c=id&3;const yes=flowsAllowed(s,a,b,c);return [D.zones[a]+' → '+D.zones[b],D.ports[c],yes?'Allowed':'Denied',stateTag(yes===requiredPaths.includes(id))]});
  return work('01 / Network map',hintLine('Select a host, then its destination zone. Gateway belongs in the screened subnet, Portal in Application and Records in Data.')+options('host',D.hosts)+`<div class="map">${map}</div>`)+
    work('02 / Allow rules',hintLine('Approved paths only. Internet → Screened subnet over HTTPS. Screened subnet → Application over App TLS. Application → Data over SQL.')+table(['Source','Target','Service',''],rules)+hintLine('Fallback policy')+options('allowAll',['Deny','Allow'])+
    '<h4>New allow rule</h4>'+hintLine('Source')+options('from',D.zones)+hintLine('Destination')+options('to',D.zones)+hintLine('Service')+options('port',D.ports)+stack(btn('Add rule','add','','gold')))+
    work('03 / Policy tests',stack(btn('Test paths','set','tested:1'))+(s.tested?table(['Flow','Service','Actual','Result'],paths):hintLine('Test the policy again after each change.')));
}

function localLab(){
  const i=s.user, u=s['u'+i];
  const rows=D.users.map(([name,role],j)=>[btn(name,'set','user:'+j,i===j?'selected':''),role,s['u'+j]&1?'Enabled':'Disabled']);
  const test=D.users.map(([name],j)=>{const m=s['u'+j];return [name,m&1?'Allowed':'Denied',(m&3)===3?'Yes':'No',(m&5)===5?'Allowed':'Denied',stateTag(m===[0,1,0,3][j])]});
  return work('01 / LIB-04 · Users',hintLine('Guest and the former contractor must be disabled without elevated or remote memberships. Lena needs standard local access. Mina needs local administration. No remote access is approved.')+table(['Account','Assignment','Status'],rows))+
  work('02 / '+D.users[i][0]+' · Properties',hintLine('Changes apply immediately to this simulated workstation.')+stack(checkBox('u'+i,1,'Account enabled'))+'<h4>Member of</h4>'+stack(checkBox('u'+i,2,'Administrators')+checkBox('u'+i,4,'Remote Desktop Users'))+hintLine(u&1?'Local sign-in enabled':'Disabled accounts cannot sign in. Existing group memberships remain until removed.'))+
  work('03 / Access verification',stack(btn('Test sign-ins','set','tested:1','gold'))+(s.tested?table(['User','Local','Admin','Remote','Policy'],test):''));
}

function cloudLab(){
  const grants=D.principals.map((p,i)=>[p,...D.rights.map((r,j)=>checkBox('r'+i,1<<j,`<span class="sr">${p} ${r}</span>`))]);
  const checks=D.principals.map((p,i)=>{const m=i===0&&s.publicBlock?0:(s['r'+i]|(s.publicBlock?0:s.r0));return [p,...D.rights.map((_,j)=>m&(1<<j)?'Allow':'Deny'),stateTag(m===[0,2,1,1][i])]});
  return work('01 / Scholarship archive',hintLine('Keep object versions for recovery. Record access events. Block public access even if a future policy accidentally grants it.')+
    stack(checkBox('publicBlock',1,'Block public access')+checkBox('versioning',1,'Object versioning')+checkBox('audit',1,'Access logging')))+
    work('02 / Source bucket permissions',hintLine('Remove all public grants. The intake app only writes. Reviewers and the backup worker only read from this source. No one in this list needs delete rights.')+table(['Principal',...D.rights],grants))+
    work('03 / Effective access',stack(btn('Simulate access','set','tested:1','gold'))+(s.tested?table(['Principal',...D.rights,'Result'],checks):hintLine('Public grants affect every role unless blocked.')));
}

function mobileLab(){
  const d=s.device,live=s.published,scope=live<0?0:Math.floor(live/32);
  const policy=m=>m<0?'Original profile':`Lock ${D.delays[(m>>3)&3]} min · ${m&1?'Encrypted':'Encryption optional'} · ${m&2?'PIN':'No PIN rule'} · ${m&4?'Integrity on':'Integrity off'}`;
  const list=D.phones.map(([id,type,status],i)=>[btn(id,'set','device:'+i,i===d?'selected':''),type,status,i===3?(s.locked?'Lock queued':'Offline'):s['sync'+i]<0?'Original profile':s['sync'+i]===live?'Synced':'Older profile']);
  const detail=d===3?hintLine(`Campus session · ${s.revoked?'Revoked':'Active'} / Lock · ${s.locked?'Queued for reconnect':'Not requested'}`)+stack(btn('Revoke session','set','revoked:1')+btn('Queue remote lock','set','locked:1')):
    hintLine(policy(s['sync'+d]))+stack(btn('Sync device','sync')+(d===2?btn('Restore personal profile','set','sync2:-1'):''));
  return work('01 / Configuration profile',hintLine('Require encryption, a passcode and device integrity checks. Set a five-minute automatic lock. Assign only to Field tablets.')+
    stack(checkBox('encrypt',1,'Require encryption')+checkBox('pin',1,'Require passcode')+checkBox('integrity',1,'Block compromised devices'))+
    '<h4>Lock after</h4>'+options('delay',D.delays.map(m=>m+' min'))+'<h4>Assignment</h4>'+options('target',D.targets)+stack(btn('Publish policy','publish','','gold'))+
    hintLine(live<0?'No policy published':`Published · ${D.targets[scope]} · ${policy(live)}${live!==profileId(s)?' · Unpublished changes':''}`))+
    work('02 / Device inventory',hintLine('Sync both online field tablets. Do not change BYOD-09. The missing tablet needs its session revoked and a pending remote lock.')+table(['Device','Ownership','Connection','Policy'],list))+
    work('03 / '+D.phones[d][0],detail);
}

function recordsLab(){
  const filtered=row=>row.filter((_,i)=>s.columns&(1<<i));
  const rows=D.records.map(([id,age,hold],i)=>[id,age,hold,`<div role="group" aria-label="Disposition for ${id}">${options('a'+i,D.disposition)}</div>`]);
  const result=s.staged?`<pre>DRAFT  /  Internal analytics\nFields  ${filtered(D.fields).join(', ')||'None'}\nScope   ${D.audience[s.recipient]}\nExpiry  ${D.expiry[s.expiry]}\nAccess  ${s.protect?'Encrypted':'Unprotected'}</pre>`:'';
  return work('01 / Retention queue',hintLine('Policy MV-24 · Retain support records for 24 months. Queue older records for disposal unless under a preservation hold. A hold overrides age.')+table(['Record','Age','Hold','Decision'],rows))+
    work('02 / Report builder',hintLine('Analytics needs only month and ticket category. Remove all other fields. Inspect the two fictional rows below.')+stack(D.fields.map((f,i)=>checkBox('columns',1<<i,f)).join(''))+
    (s.columns?table(filtered(D.fields),D.sample.map(filtered)):hintLine('Select a field for the preview.')))+
    work('03 / Sharing policy',hintLine('Restrict to the Analytics team for seven days with encryption. This stages a preview only.')+options('recipient',D.audience)+options('expiry',D.expiry)+stack(checkBox('protect',1,'Encrypt report')+btn('Stage report','set','staged:1','gold'))+result);
}

const labViews=[trafficLab, tlsLab, zoneLab, localLab, cloudLab, mobileLab, recordsLab];
let undoSteps=[];

function applyLabAction(i,previous,act,arg){
  const next={...previous,rules:previous.rules};
  if(i===2) next.rules=[...previous.rules]; else delete next.rules;
  const [field,raw]=arg.split(':'),v=Number(raw);
  let note='';
  if(act==='set'||act==='bit'){
    if(!Object.hasOwn(next,field)||field==='rules')return null;
    next[field]=act==='bit' ? next[field]^v : v;
    if(i===1 && /^[cp]\d$/.test(field))next.report=1;
    if(i===2 && (/^z\d$/.test(field)||field==='allowAll'))next.tested=0;
    if(i===3 && /^u\d$/.test(field))next.tested=0;
    if(i===4 && field!=='tested')next.tested=0;
    if(i===6 && field!=='staged')next.staged=0;
    if(field==='hand'||field==='queue')note='Evidence pinned to the incident ticket.';
    if(field==='tested'||field==='report')note='Test results updated.';
    if(field==='staged')note='Draft staged for review. Nothing was sent.';
  } else if(act==='add'){
    const id=next.from*16+next.to*4+next.port;
    if(next.from===next.to)note='Choose different source and destination zones.';
    else if(next.rules.includes(id))note='This rule is already present.';
    else {next.rules.push(id);next.tested=0;note='Allow rule added.';}
  } else if(act==='del'){
    next.rules=next.rules.filter(x=>x!==Number(arg));next.tested=0;note='Rule removed.';
  } else if(act==='publish'){
    if(!next.target)note='Choose an assignment first.';
    else {next.published=profileId(next);note='Policy published. Sync the assigned devices.';}
  } else if(act==='sync'){
    if(next.published<0)note='Publish the draft first.';
    else if(next.device===2 && next.published<64)note='Personal device outside the published scope.';
    else {next['sync'+next.device]=next.published;note='Device synchronized.';}
  } else return null;
  return validLab(i,next)?{next,note}:null;
}

function labSave(passed=false){
  saved[n]={state:s,passed:passed||Boolean(saved[n]?.passed)};
  try{(temp?sessionStorage:localStorage).setItem(key,JSON.stringify(saved));}catch{volatile=true;}
}

function directory(){
  const done=labSpecs.filter((_,i)=>saved[i]?.passed).length;
  const tiles=labSpecs.map((l,i)=>`<a class="tile" href="#${l.slug}">
    <div class="between"><span class="tiny">LAB ${pad(i)} / ${l.time}</span><span class="tag ${saved[i]?.passed?'good':''}">${saved[i]?.passed?'Passed':saved[i]?'Resume':'Start'} ›</span></div>
    <h2>${l.title}</h2><p>${l.tool}</p></a>`).join('');
  app.innerHTML=`<section class="hero"><span class="tiny">Mesa Vista University</span><h1 tabindex="-1">Practice Labs</h1>
    <p>Investigate incidents and configure a simulated campus network. All data and devices are fictional.</p>
    <div class="between"><strong>${done} of 7 passed</strong><progress max="7" value="${done}" aria-label="Labs passed"></progress></div></section>
    <div class="homebar"><b>Choose a lab</b>${stack(btn(guided?'Guided mode':'Challenge mode','guide')+`<a href="${temp?'labs.html':'labs.html?session=1'}">${temp?'Use device saves':'Use this tab only'}</a>`)}</div>
    <div class="tiles">${tiles}</div><p class="footnote">${guided?'Guided mode includes step-by-step coaching.':'Challenge mode hides coaching until you ask for it.'} ${temp?'Saved in this tab only.':'Progress saves in this browser.'}</p>`;
}

function reportLab(tests){
  const hits=tests.filter(t=>t.ok).length,pass=hits===tests.length;
  return `<section id="grade" class="work result ${pass?'complete':''}" tabindex="-1"><div class="between"><h3>${pass?'Lab passed':'Check your work'}</h3><strong>${hits} / ${tests.length} checks</strong></div>`+
    tests.map(t=>`<div class="finding">${stateTag(t.ok)}<div><b>${t.title}</b>${t.ok?'':`<p>${t.feedback}</p>`}</div></div>`).join('')+
    (pass?`<p class="lesson"><b>What to remember</b><br>${labSpecs[n].learn}</p>`:'')+
    stack(pass ? `<a class="button gold" href="${n<6?'#'+labSpecs[n+1].slug:'#'}">${n<6?'Next lab':'All labs'} ›</a>` : btn('Keep working','edit','','gold'))+'</section>';
}

function drawLab(){
  document.getElementById('warning').hidden=!volatile;
  if(n<0)return directory();
  const l=labSpecs[n], tests=labTests(n,s);
  const intro=`<aside><a class="crumb" href="#">‹ All labs</a><div class="tiny">Lab ${pad(n)} / ${l.d}</div><h1 tabindex="-1">${l.title}</h1><p>${l.brief}</p>
    <div class="between"><b>${guided?'Guided mode':'Challenge mode'}</b>${btn(guided?'Hide coaching':'Show coaching','guide')}</div>
    ${guided?`<ol>${l.guide.map(t=>`<li>${t}</li>`).join('')}</ol>`:''}
    <p class="note">${temp?'Saved in this tab only.':'Lab progress saves automatically.'} All actions are simulated.</p></aside>`;
  app.innerHTML=`<div class="workspace">${intro}<div class="console"><div class="titlebar"><span class="light"></span>${l.tool}<span class="tiny">MVU / ${pad(n)}</span></div>
    ${labViews[n]()}
    ${feedback?reportLab(tests):''}
    <div class="dock"><span role="status">${notice}</span><div class="tools">${btn('Reset','reset')}${btn('Undo','undo')}${btn(n===0?'Submit ticket':'Check work','grade','','gold')}</div></div>
    </div></div>`;
  app.querySelector('[data-act="undo"]').disabled=!undoSteps.length;
}

function enterLab(){
  n=labSpecs.findIndex(l=>location.hash==='#'+l.slug);
  undoSteps=[];feedback=false;notice='';
  if(n>=0)s=saved[n]?.state??structuredClone(labSpecs[n].start);
  document.title=(n<0?'Practice Labs':labSpecs[n].title)+' • SOC Shift';
  drawLab();
  app.querySelector('h1')?.focus({preventScroll:true});window.scrollTo(0,0);
}

function interactLab(e){
  const b=e.target.closest('[data-act],[data-field]');
  if(!b || (b.tagName==='INPUT')!==(e.type==='change'))return;
  const act=b.dataset.act||'bit',arg=b.dataset.v??`${b.dataset.field}:${b.dataset.bit}`;
  const prevY=b.getBoundingClientRect().top;
  const focusKey=b.dataset.field?`[data-field="${b.dataset.field}"][data-bit="${b.dataset.bit}"]`:`[data-act="${act}"][data-v="${arg}"]`;
  notice='';
  if(act==='guide')guided=!guided;
  else if(act==='grade'){
    feedback=true;labSave(labTests(n,s).every(t=>t.ok));drawLab();
    const grade=document.getElementById('grade');grade.focus({preventScroll:true});grade.scrollIntoView({block:'start'});return;
  }else if(act==='edit'){
    feedback=false;drawLab();app.querySelector('.console').scrollIntoView();return;
  }else if(act==='reset'){
    document.getElementById('reset').showModal();return;
  }else if(act==='undo'){
    if(!undoSteps.length)return;
    s=undoSteps.pop();feedback=false;notice='Last change undone.';labSave();
  }else{
    const result=applyLabAction(n,s,act,arg);
    if(!result)return;
    if(JSON.stringify(result.next)!==JSON.stringify(s)){
      const field=arg.split(':')[0];
      if(!['service','minute','server','host','user','device','from','to','port'].includes(field)){
        undoSteps.push(s);if(undoSteps.length>40)undoSteps.shift();feedback=false;
      }
      s=result.next;labSave();
    }
    notice=result.note;
  }
  drawLab();
  const replacement=app.querySelector(focusKey);
  if(replacement){replacement.focus({preventScroll:true});if(act!=='guide')window.scrollBy(0,replacement.getBoundingClientRect().top-prevY);}
}

function startLabs(){
  app.addEventListener('click',interactLab);
  app.addEventListener('change',interactLab);
  document.getElementById('reset').addEventListener('close',e=>{
    const modal=e.currentTarget,yes=modal.returnValue==='yes';modal.returnValue='';
    if(!yes||n<0)return;
    undoSteps.push(s);s=structuredClone(labSpecs[n].start);feedback=false;notice='Lab reset.';labSave();drawLab();
  });
  window.addEventListener('hashchange',enterLab);enterLab();
}

startLabs();
