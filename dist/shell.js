/* v5.19 Workspace sidebar: Home / Agent | Calendar, Documents, Knowledge Library | My Tickets */
(()=>{
paths.home='<path d="M3.5 11 12 4l8.5 7M6 9.5V20h12V9.5"/>';
paths.calendar='<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>';
paths.docs='<path d="M6 3.5h8l4 4V20.5H6z"/><path d="M14 3.5v4h4M9 12h6M9 16h6"/>';
const MY=[
 {id:'tk156',key:'PAY-156',t:'Blank amounts',c:'linear-gradient(135deg,#a9a6f0,#7a79d8)',act:'data-nb="refine-case:s0c7"'},
 {id:'tk161',key:'PAY-161',t:'Restart abend',c:'linear-gradient(135deg,#9fe0d0,#5fbfb0)',act:'data-shell="soon"'},
 {id:'tk149',key:'PAY-149',t:'Fee change',c:'linear-gradient(135deg,#8ab4f8,#5a8fe0)',act:'data-shell="soon"'},
 {id:'tk133',key:'PAY-133',t:'Rerun step',c:'linear-gradient(135deg,#4b5472,#272d44)',act:'data-shell="soon"'}];
workspaceRail=function(active){
 if(active==='map')active='tk156';
 const b=(id,label,tip,act,glyph,extra='')=>`<button ${act} aria-label="${label}" data-tooltip="${tip}" ${active===id?'aria-current="page"':''} class="${active===id?'active ':''}${extra}">${icon(glyph)}<small>${label}</small></button>`;
 return `<nav class="workspace-rail" aria-label="Workspace navigation">
  ${b('review','Home','Your tickets and what you captured','data-nb="review"','home')}
  ${b('chat','Agent','Ask why code is the way it is, find things, catch up on the business','data-chat="open"','chat')}
  <div class="rail-sep" role="separator"></div>
  ${b('calendar','Calendar','What is coming up on the team','data-shell="go:calendar"','calendar')}
  ${b('documents','Documents','Runbooks and guides','data-shell="go:documents"','docs')}
  ${b('pool','Knowledge Library','Browse shared team knowledge','data-action="kb-view:pool"','pool')}
  <div class="rail-label">My Tickets</div>
  ${MY.map(m=>`<button ${m.act} aria-label="${m.key}" data-tooltip="${m.key} ${m.t}" ${active===m.id?'aria-current="page"':''} class="rail-tk ${active===m.id?'active':''}"><i style="background:${m.c}"></i><small>${m.key} ${m.t}</small></button>`).join('')}
  ${b('downloads','Downloads','View saved skills','data-action="pool-downloads"','download','rail-downloads')}
  ${b('settings','Settings','Choose apps and capture permissions','data-action="agent-settings"','gear','rail-settings')}
 </nav>`};
/* Calendar + Documents pages */
const prev=knowledge,pb=bindKnowledge;
const shell='<header class="mac-titlebar"><div class="mac-traffic"><button class="mac-close" data-action="kb-desktop" aria-label="Close Knowledge Capture"><span>×</span></button><button class="mac-minimize" data-action="kb-desktop" aria-label="Minimize Knowledge Capture"><span>−</span></button><button class="mac-maximize" data-action="kb-maximize" aria-label="Toggle full screen"><span>↗</span></button></div><strong>Knowledge Capture</strong></header>';
const DAYS=[['Mon','14'],['Tue','15'],['Wed','16'],['Thu','17'],['Fri','18']];
const EV=[
 [0,'09:30','Payments standup','a'],[0,'14:00','PAYB210 code review','b'],
 [1,'02:00','Nightly batch window','c'],[1,'11:00','Bank format change call','b'],
 [2,'10:00','PAY-156 test job','a'],[2,'15:30','Month-end checklist','c'],
 [3,'09:30','Payments standup','a'],[3,'13:00','Copybook PAYREC review','b'],
 [4,'09:30','Payments standup','a'],[4,'16:00','Fee change rollout prep','c']];
const DOCS=[['PAYB210 runbook','How the nightly payment job runs and how to rerun it','Updated today'],['PAYREC copybook guide','Field layout and which programs read it','2 days ago'],['Error file handling','What lands in PAY.PROD.ERRFILE and who clears it','Last week'],['Month-end fee checklist','Steps before the fee change goes live','Last week']];
const VIEW={
 calendar:()=>`<section class="cl-page sh-page" aria-label="Calendar"><header class="cl-head"><div><h1>Calendar</h1><p>This week for the payments team</p></div></header><div class="sh-cal">${DAYS.map((d,i)=>`<div class="sh-day${i===2?' today':''}"><div class="sh-dh"><span>${d[0]}</span><b>${d[1]}</b></div>${EV.filter(e=>e[0]===i).map(e=>`<div class="sh-ev k-${e[3]}"><small>${e[1]}</small>${e[2]}</div>`).join('')}</div>`).join('')}</div></section>`,
 documents:()=>`<section class="cl-page sh-page" aria-label="Documents"><header class="cl-head"><div><h1>Documents</h1><p>Runbooks and guides the team relies on</p></div></header><div class="cl-list">${DOCS.map(d=>`<div class="sh-doc"><span class="sh-di">${icon('file')}</span><div><b>${d[0]}</b><p>${d[1]}</p></div><em>${d[2]}</em></div>`).join('')}</div></section>`};
knowledge=function(){
 if(!VIEW[kb.view])return prev();
 document.title='Knowledge Capture · '+(kb.view==='calendar'?'Calendar':'Documents');
 return `<div class="wallpaper"></div><main class="knowledge-app rf-app cl-app ${kb.maximized?'maximized':''}">${shell}${workspaceRail(kb.view)}${VIEW[kb.view]()}</main>`};
bindKnowledge=function(){if(VIEW[kb.view])return;return pb()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-shell]');if(!b)return;e.preventDefault();const [a,v]=b.dataset.shell.split(':');
 if(a==='go'){state.screen='knowledge';kb.view=v;kb.loading=false;state.modal=null;history.replaceState(null,'','#'+v);render()}
 else if(a==='soon')toast('Not mapped yet')},true);
const hv=()=>{const r=location.hash.slice(1);if(VIEW[r]){state.screen='knowledge';kb.view=r;kb.loading=false}};
hv();if(state.screen==='knowledge')render();window.addEventListener('popstate',()=>{setTimeout(()=>{hv();render()},0)});
})();
