(()=>{
const listIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 6h12M8 12h12M8 18h12M3 6h1M3 12h1M3 18h1"/></svg>';
const chatIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-6 3V6a2 2 0 0 1 2-2Z"/></svg>';
// Navigation is shared by all workspace views through workspaceRail().
let scope='My team',directory=false;
const originalItems=companyItems;
companyItems=function(){const all=originalItems().map(r=>({...r,accuracy:knowledgeRecords.find(k=>k.id===r.id)?.pool?.accuracy,team:r.own?(knowledgeRecords.find(k=>k.id===r.id)?.pool?.team||'Payments team'):r.id==='example-1'?'Payments team':r.id==='example-3'?'Platform team':r.id==='example-4'?'Operations team':'Payroll team'}));return directory?all.filter(r=>scope==='Company'||scope==='My team'&&r.team==='Payments team'||scope==='Collaborating teams'&&['Platform team','Operations team'].includes(r.team)):all};
const originalDirectory=poolDirectory;poolDirectory=function(){directory=true;let html;try{html=originalDirectory()}finally{directory=false}return html.replace('<div class="pool-toolbar">',`<div class="pool-scope" role="group" aria-label="Knowledge scope">${['My team','Collaborating teams','Company'].map(t=>`<button data-wf-scope="${t}" aria-pressed="${scope===t}">${t}</button>`).join('')}</div><p class="scope-caption">${scope==='My team'?'Payments team':scope==='Collaborating teams'?'Platform & Operations · Teams you work with':'All teams across your company'}</p><div class="pool-toolbar">`)};
const originalDetail=poolDetail;poolDetail=function(r){return (r.accuracy&&r.accuracy!=='confirmed'?'<p class="scope-caption">AI-assisted draft · Not yet confirmed by its author</p>':'')+originalDetail(r)};
let permissions;try{permissions=JSON.parse(localStorage.getItem('capture-permissions-v1'))}catch{}permissions=permissions||{record:true,files:false,scope:'selected',folders:['Work projects']};permissions.record=true;
function persist(){localStorage.setItem('capture-permissions-v1',JSON.stringify(permissions))}
const originalApps=apps;apps=function(){return originalApps().replace('<div class="filterbar">',`<p class="apps-intro">The agent only sees the apps you allow here. Skipped files stay private.</p><div class="filterbar">`)};
let savedTicket;try{savedTicket=JSON.parse(localStorage.getItem('demo-ticket-progress'))}catch{}
let step=0,finished=false,ticketActive=false,reminder=false,notice='Notes are ready for review.';
let completed=new Set();
window.resetDemoTicket=()=>{step=0;finished=false;ticketActive=false;reminder=false;completed.clear();state.sessionActive=false;state.captureStarted=false;state.recording=false;state.testResult=null;state.code=COBOL_BUG;window.liveAnswer='';liveAsk=null;saveTicket()};
function saveTicket(){localStorage.setItem('demo-ticket-progress',JSON.stringify({step,finished,active:ticketActive,completed:[...completed],code:state.code}))}

function milestone(id,title,summary){if(completed.has(id))return;completed.add(id);window.addStageKnowledge?.(id,title,summary);setUnread(true);saveTicket()}

let unread=localStorage.getItem('daily-list-unread')==='true';
function setUnread(value){unread=value;localStorage.setItem('daily-list-unread',String(value))}


function progress(){const current=finished?5:step+1;return `<section class="ticket-progress ticket-progress-minimal"><div class="ticket-progress-meter"><span>${current}/5</span><div class="ticket-track" role="progressbar" aria-label="Ticket progress" aria-valuemin="0" aria-valuemax="5" aria-valuenow="${current}"><i style="width:${current*20}%"></i></div></div><div class="ticket-progress-step"><span>Ticket PAY-156</span><strong>${['Investigating','Implementing','Validating','Summarizing','Complete'][current-1]}</strong></div></section>`}
const baseAgent=agent;agent=function(){return baseAgent().replace('<nav class="agent-tools',`${ticketActive||finished?progress():''}${liveCard()}${window.__todayOpen&&!state.review?todayPanel():reminder&&!state.review?`<section class="agent-daily-note"><p>${esc(notice)}</p><div><button data-today-open>View today’s list →</button><button data-daily-cancel>Cancel</button></div></section>`:''}<nav class="agent-tools`).replace('aria-label="Dashboard">',`aria-label="Dashboard" class="daily-list-button">${unread?'<i class="daily-unread-dot"></i>':''}`)};
window.captureAllowed=()=>permissions.record;
window.onRecordingStarted=()=>{finished=false;step=0;completed.clear();ticketActive=true;saveTicket()};
const originalLaunch=launchApp;launchApp=function(id){const appId=id==='chrome'?'browser':id;const autoCapture=state.selected.includes(appId)&&(typeof accessOf!=='function'||accessOf(appId)==='always')&&permissions.record;if(!state.sessionActive&&autoCapture){setTimeout(()=>toast('Recording started automatically'),350);state.sessionActive=true;state.sessionId=crypto.randomUUID();state.captureStarted=true;if(!ticketActive&&!finished)window.onRecordingStarted?.()}originalLaunch(id);if(id==='vscode'){ticketActive=true;saveTicket()}if(!permissions.record){state.recording=false}render()};
const previousEndApp=endApp;endApp=function(){const wasCode=state.codeOpen||state.activeApp==='vscode';if(wasCode&&state.sessionActive){const priorStep=step,wasFinished=finished;finishCapture();if(!wasFinished&&!state.testResult?.passed){step=priorStep;finished=false;ticketActive=true;saveTicket()}}previousEndApp();if(wasCode){notice='Notes are ready to review.';reminder=true;setUnread(true);state.agentCollapsed=false;state.agentPanel=null;render()}};
const originalToggle=toggleRecording;toggleRecording=function(){if(!permissions.record){toast('Enable screen recording in Settings first.');return}originalToggle()};
const originalRun=runExercise;runExercise=function(){originalRun();if(state.recording&&state.testResult?.passed){milestone('implementation','Implementation complete','Added an IS NUMERIC check; blank amounts go to the error file.');step=Math.max(step,3);milestone('validation','Validation complete','Test job ended RC=0000; record 0002 went to the error file.')}saveTicket();render();};
const originalFinish=finishCapture;finishCapture=function(){if(!state.sessionActive)return;if(originalFinish()){ticketActive=true;step=4;finished=true;saveTicket();render()}};
document.addEventListener('click',e=>{const scopeButton=e.target.closest('[data-wf-scope]');if(scopeButton){scope=scopeButton.dataset.wfScope;kb.poolItem=null;render()}if(state.recording&&e.target.closest('[data-action="apply-fix"]')){ticketActive=true;step=Math.max(step,2);milestone('investigation','Investigation complete','A blank IN-PAY-AMT causes S0C7 in 2100-CALC-NET.');milestone('implementation','Implementation complete','Added an IS NUMERIC check; blank amounts go to the error file.');saveTicket();render()}});
document.addEventListener('input',e=>{if(state.recording&&e.target.id==='practice-code'){ticketActive=true;step=Math.max(step,1);milestone('investigation','Investigation complete','A blank IN-PAY-AMT causes S0C7 in 2100-CALC-NET.');saveTicket();const panel=document.querySelector('.desktop-agent');if(panel)panel.outerHTML=agent();}});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.permission){permissions[t.dataset.permission]=t.checked;if(!permissions.record){state.recording=false}persist();render()}if(t.dataset.folderScope){permissions.scope=t.dataset.folderScope;persist();render()}if(t.dataset.folder){permissions.folders=t.checked?[...new Set([...permissions.folders,t.dataset.folder])]:permissions.folders.filter(f=>f!==t.dataset.folder);persist()}});

window.markDailyListUnread=()=>setUnread(true);
window.showDailyListReminder=()=>{notice='New notes are ready to check.';reminder=true;setUnread(true)};
window.markDailyListRead=()=>{reminder=false;setUnread(false)};
document.addEventListener('click',e=>{if(e.target.closest('[data-daily-cancel]')){reminder=false;render();return}if(e.target.closest('[data-nb="review"]')){reminder=false;setUnread(false)}},true);

/* ---- Today's captures (expands from the agent's daily note) ---- */
const todayItems=[
 {id:'s0c7',title:'Fix S0C7 in the nightly payment batch',time:'10:55',ticket:'PAY-156',where:'Job PAYB210',
  summary:'PAYB210 abended with S0C7 because WS-PAY-AMT (COMP-3) received spaces from the new inbound file.',
  why:'The new file added a 2-byte field before the amount, so every field after it shifted. The active copybook PAYREC still described the old layout.',
  steps:[['10:12','Checked job PAYB210 in SDSF · S0C7 at offset +0004A2'],['10:20','Matched the offset to COMPUTE WS-NET-AMT in PAYB210.cbl (IDz)'],['10:34','Compared the inbound file with copybook PAYREC · 2-byte shift at column 41'],['10:41','Updated PAYREC and added IF WS-PAY-AMT IS NUMERIC before the COMPUTE'],['10:55','Reran PAYB210 in TEST · RC=0000 · 1,204 records']],
  ask:'Should a non-numeric amount go to the error file, or stop the job?'},
 {id:'restart',title:'Restart PAYB300 from the last checkpoint',time:'14:20',ticket:'PAY-161',where:'Job PAYB300',
  summary:'After the S0C7 fix, PAYB300 can restart from step STEP040 instead of rerunning the full batch.',
  why:'STEP010–030 already committed to DB2. Rerunning them would post the same payments twice.',
  steps:[['14:02','Read the checkpoint dataset PAY.PROD.CKPT in 3270'],['14:11','Confirmed STEP030 committed · COMMIT count 1,204'],['14:20','Submitted PAYB300 with RESTART=STEP040 · RC=0000']],
  ask:'Who signs off a production restart: you, or operations?'},
 {id:'fee',title:'Month-end fee rounding rule',time:'09:05',ticket:'PAY-133',where:'Program FEECALC',confirmed:true,
  summary:'Fees round half-up to two decimals with ROUNDED on the final COMPUTE only.',why:'Rounding intermediate results drifted totals by a few cents per 10,000 accounts.',steps:[],ask:''}];
const tcode=t=>esc(t).replace(/(\+[0-9A-F]{6}|RC=\d{4}|[A-Z][A-Z0-9]*\.(?:cbl|PROD\.CKPT)|PAY\.PROD\.CKPT|\b(?:WS-[A-Z-]+|PAYB\d+|PAYREC|FEECALC|STEP\d{3}|S0C7|COMP-3|RESTART=STEP\d{3})\b)/g,'<code>$1</code>');
let todayOpenId='s0c7';const todayState={};
const tStatus=it=>todayState[it.id]?.status||(it.confirmed?'confirmed':'review');
function todayPanel(){const need=todayItems.filter(it=>tStatus(it)==='review').length;return `<section class="today-card" aria-label="Today’s captures"><header class="today-head"><span>Today’s captures</span><span class="today-count">${need?`${need} need review`:'All reviewed'}</span><button class="today-close" data-today-close aria-label="Close today’s captures">${icon('close')}</button></header><div class="today-list">${todayItems.map(it=>{const st=tStatus(it),open=todayOpenId===it.id;return `<article class="today-item ${open?'open':''}"><button class="today-row" data-today-toggle="${it.id}" aria-expanded="${open}"><span class="today-badge ${st}" aria-hidden="true">${st==='review'?'!':'✓'}</span><span class="today-title"><strong>${esc(it.title)}</strong><small>${esc(it.time)} · ${esc(it.ticket)} · ${esc(it.where)}</small></span><span class="today-state ${st}">${st==='review'?'Needs review':st==='shared'?'Shared':'Confirmed'}</span></button>${open?todayDetail(it,st):''}</article>`}).join('')}</div></section>`}
function todayDetail(it,st){const note=todayState[it.id]?.note||'';return `<div class="today-detail"><dl><dt>Summary</dt><dd>${tcode(it.summary)}</dd><dt>Why</dt><dd>${tcode(it.why)}</dd>${it.steps.length?`<dt>Captured</dt><dd><ol class="today-steps">${it.steps.map(([t,s])=>`<li><time>${t}</time><span>${tcode(s)}</span></li>`).join('')}</ol></dd>`:''}${it.ask&&st==='review'?`<dt>Agent asks</dt><dd><label class="today-ask" for="today-note-${it.id}">${esc(it.ask)}</label><div class="today-note-row"><input id="today-note-${it.id}" data-today-note="${it.id}" value="${esc(note)}" placeholder="Only you know this rule…" autocomplete="off"><button class="today-speak" data-today-speak="${it.id}">${icon('voice')}<span>Speak</span></button></div></dd>`:note?`<dt>Your note</dt><dd>${esc(note)}</dd>`:''}</dl><p class="today-privacy">${icon('lock')} Names, steps and job output only · no record data</p><div class="today-actions">${st==='review'?`<button class="today-btn primary" data-today-confirm="${it.id}">Confirm</button><button class="today-btn" data-nb="review">Edit</button>`:st==='confirmed'?`<button class="today-btn primary" data-today-share="${it.id}">Share with team</button>`:'<span class="today-done">Shared with the Payments team</span>'}<button class="today-btn" data-nb="review">Open ${esc(it.ticket)}</button><button class="today-discard" data-today-discard="${it.id}">Discard</button></div></div>`}
document.addEventListener('click',e=>{const t=e.target;
 const open=t.closest('[data-today-open]');if(open){e.preventDefault();e.stopPropagation();window.__todayOpen=true;reminder=false;setUnread(false);render();return}
 if(t.closest('[data-today-close]')){window.__todayOpen=false;render();return}
 const tg=t.closest('[data-today-toggle]');if(tg){todayOpenId=todayOpenId===tg.dataset.todayToggle?null:tg.dataset.todayToggle;render();document.querySelector(`[data-today-toggle="${tg.dataset.todayToggle}"]`)?.focus();return}
 const c=t.closest('[data-today-confirm]');if(c){const id=c.dataset.todayConfirm;todayState[id]={...todayState[id],status:'confirmed'};toast('Confirmed. You can share it with your team now.');render();return}
 const sh=t.closest('[data-today-share]');if(sh){const id=sh.dataset.todayShare;todayState[id]={...todayState[id],status:'shared'};toast('Shared with the Payments team.');render();return}
 const d=t.closest('[data-today-discard]');if(d){const id=d.dataset.todayDiscard;const i=todayItems.findIndex(x=>x.id===id);if(i>-1){const [gone]=todayItems.splice(i,1);toast(`Discarded “${gone.title}”.`)}todayOpenId=todayItems[0]?.id||null;render();return}
 const sp=t.closest('[data-today-speak]');if(sp){const id=sp.dataset.todaySpeak;const ans={s0c7:'Error file. Operations should never see a stop for one bad amount.',restart:'Operations runs it, but I approve the restart step in the ticket first.'}[id]||'';todayState[id]={...todayState[id],note:ans};render();return}
},true);
document.addEventListener('input',e=>{const n=e.target.closest?.('[data-today-note]');if(n){const id=n.dataset.todayNote;todayState[id]={...todayState[id],note:n.value}}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&window.__todayOpen){window.__todayOpen=false;render()}});

/* ---- Live question: the agent asks the expert while the capture is still running ---- */
let liveAsk=null,liveListening=false,liveTimer=null;window.liveAnswer=window.liveAnswer||'';
function liveCard(){if(state.review||state.agentCollapsed)return '';
 if(!liveAsk&&state.recording&&state.activeApp==='vscode'&&!window.liveAnswer)return `<section class="live-follow" role="status"><i aria-hidden="true"></i>Following your work in PAYB210.cbl</section>`;
 if(liveAsk==='thinking')return `<section class="ask-card ask-busy live-ask" role="status" aria-live="polite"><span class="ask-spinner" aria-hidden="true"></span><span>Looking at your change…</span></section>`;
 if(liveAsk==='asking')return `<section class="ask-card live-ask" aria-label="Question from your agent"><span class="ask-meta">Your agent has a question</span><span class="ask-diff"><code>PAYB210.cbl:12</code><ins>+ IF IN-PAY-AMT IS NUMERIC</ins></span><form id="live-form"><label class="ask-q" for="live-answer">Why send a blank amount to the error file instead of posting it as zero?</label><textarea id="live-answer" placeholder="Type or say why…" ${liveListening?'readonly':''}>${esc(window.liveAnswer)}</textarea><div class="ask-foot"><button type="button" class="ask-voice ${liveListening?'active':''}" data-live-voice aria-pressed="${liveListening}">${icon('voice')}<span>${liveListening?'Listening':'Voice'}</span></button><span class="ask-wave ${liveListening?'on':''}" aria-hidden="true">${'<i></i>'.repeat(8)}</span><button class="ask-next" id="live-send" ${!window.liveAnswer.trim()||liveListening?'disabled':''}>Send</button></div></form></section>`;
 if(liveAsk==='understood')return `<section class="ask-card live-ask" role="status" aria-live="polite"><span class="ask-meta">${icon('check')} Understood</span><p class="live-summary"><strong>Business rule · saved to PAY-156</strong>A blank <code>IN-PAY-AMT</code> is an unconfirmed payment. Send it to the error file, never post it as zero.</p><div class="ask-foot"><button type="button" class="ask-link" data-live-edit>Edit</button><button type="button" class="ask-next" data-live-ok>OK</button></div></section>`;
 return ''}
function maybeAsk(){if(!state.recording||liveAsk||window.liveAnswer||!/IS\s+NUMERIC/i.test(state.code||''))return;liveAsk='thinking';render();clearTimeout(liveTimer);liveTimer=setTimeout(()=>{if(liveAsk!=='thinking')return;liveAsk='asking';render()},1400)}
let liveDebounce;
document.addEventListener('click',e=>{const t=e.target;
 if(t.closest('[data-action="apply-fix"]'))setTimeout(maybeAsk,300);
 if(t.closest('[data-live-voice]')){if(liveListening)return;liveListening=true;render();setTimeout(()=>{liveListening=false;window.liveAnswer='It is a settlement rule. A blank amount means the bank never confirmed the payment. Posting it as zero would close it as paid. Operations reprocess the error file the next morning.';render();document.getElementById('live-send')?.focus()},1800);return}
 if(t.closest('[data-live-ok]')){liveAsk='done';render();return}
 if(t.closest('[data-live-edit]')){liveAsk='asking';render();document.getElementById('live-answer')?.focus();return}});
document.addEventListener('input',e=>{if(e.target.id==='practice-code'){clearTimeout(liveDebounce);liveDebounce=setTimeout(maybeAsk,1200)}if(e.target.id==='live-answer'){window.liveAnswer=e.target.value;const b=document.getElementById('live-send');if(b)b.disabled=!e.target.value.trim()}});
document.addEventListener('submit',e=>{if(e.target.id!=='live-form')return;e.preventDefault();if(!window.liveAnswer.trim())return;liveAsk='understood';ticketActive=true;milestone('decision','Business rule confirmed','A blank IN-PAY-AMT is an unconfirmed payment. It goes to the error file and is never posted as zero.');saveTicket();render()});

render();
})();
