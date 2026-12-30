const $=s=>document.querySelector(s), side=$('aside'), paths=[
'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
'M3 4h18v6H3z M3 14h18v6H3z M6 7h1 M6 17h1',
'M2 4h20v13H2z M12 17v4 M8 21h8',
'M3 3h18v18H3z M3 9h18 M9 9v12',
'M8 3v5 M16 3v5 M5 8h14v3a7 7 0 0 1-14 0z M12 18v4',
'M7 6l-5 6 5 6 M17 6l5 6-5 6 M14 3l-4 18',
'M3 6a9 3 0 1 0 18 0a9 3 0 1 0-18 0v12a9 3 0 0 0 18 0V6 M3 12a9 3 0 0 0 18 0',
'M5 7h14 M5 17h14 M9 4v6 M15 14v6',
'M17 10a7 7 0 1 0-14 0a7 7 0 1 0 14 0l5 5',
'M9 6l6 6-6 6','M12 4v16 M4 12h16','M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0 M8 12l3 3 5-6',
'M12 3a9 9 0 1 0 9 9 M12 3v9h9z','M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0 M6 18L18 6','M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0'
],ic=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+paths[i]+'"/></svg>',
views=['Overview','Backend','Frontend','Page reviews','Connectors','API cleanup','Data sources'], states=['Completed','In progress','Blocked','Next'],colors=['#21b487','#7762ee','#ef7969','#b4bfd3'],ink=['#087456','#5943cc','#b63931','#546079'],bg=['#e3f8ef','#eeebff','#ffedeb','#edf1f7'],
checks=[[],['Implementation complete','Tests pass for success and failure','Verified in the target environment'],['Main flow implemented','Mobile layout tested','End-to-end interaction verified'],['Primary action is clear and easy to find','Typography, spacing and colors are consistent','Layout works on mobile and desktop','Keyboard focus, contrast and labels are accessible','Loading, empty and error states guide the user'],['Platform access and permitted actions confirmed','Trigger runs once in a controlled test','Replies stop follow-ups and failures are logged'],['Confirm route ownership and remove duplicate logic','Validate inputs and account boundaries','Check error responses and remove sensitive logging','Run regression tests'],['Free or affordable pricing confirmed','Commercial discovery and storage explicitly permitted','Retention and deletion rules documented','Government contracts and procurement excluded']],
esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let data=JSON.parse(localStorage.getItem('damolix3')||'null')||{tasks:[],repo:'',info:''},tasks=data.tasks,v=0,f=-1,page=0
function add(a,n,s=3,p=1,d='',source='Build plan'){
tasks.push({a,n,p,d,source,id:tasks.length,blocked:s===2,done:checks[a].map((_,i)=>s===0||s===1&&!i)})}
if(!tasks.length){
add(5,'Review campaign creation API',1,0,'POST /campaign/create · Verify campaign ownership and validation.')
add(2,'Build the campaign editor',1,0,'Connect step ordering, optional notes and message variants.')
add(4,'Gmail',1,0,'Send and follow up')
add(1,'Verify stop-on-reply logic',1,0,'Test a reply arriving before a queued follow-up.')
add(3,'Campaign dashboard',3,0)
add(1,'Resolve verification loop',2,0,'Reproduce repeated verification and confirm session persistence before release.')
add(5,'Clean up CSV import',3,0,'POST /campaign/import-csv · Check duplicate handling and platform mapping.')
for(let n of ['PostgreSQL campaign storage','Redis and BullMQ worker','Campaign step scheduler','CSV lead mapping','Message personalization'])add(1,n,0,1,'Reported implementation. Recheck before release.','Reported progress')
add(1,'Run full campaign pipeline',3,1)
add(2,'Deploy public website',0,1,'Reported launch of damolix.com','Reported progress')
add(2,'Connect lead import flow',1)
add(2,'Display campaign analytics')
add(2,'Show connector health')
for(let n of ['Home','Sign in','Sign up','Email verification','Campaign editor','Lead discovery','Lead import','Inbox','Analytics','Settings','Integrations'])add(3,n)
for(let [n,d] of [['Facebook','Public post discovery'],['Messenger','Reply routing'],['Instagram','Message handling'],['Threads','Post discovery'],['Reddit','Discussion discovery'],['LinkedIn','Connection requests'],['X','Post discovery']])add(4,n,['LinkedIn','X'].includes(n)?2:3,2,d)
add(5,'Validate lead deduplication',3,1,'POST /campaign/add-lead')
add(5,'Review analytics responses')
add(6,'Brave Search API',3,1,'Check current search pricing and result storage rights.')
add(6,'First-party business directories',3,2,'Review permission for each directory before use.')
add(6,'Opt-in company submissions',3,1,'Confirm consent covers commercial outreach.')
}
const status=t=>t.blocked?2:t.done.every(Boolean)?0:t.done.some(Boolean)?1:3, count=(l,i)=>l.filter(t=>status(t)===i).length,pct=l=>Math.round(count(l,0)*100/(l.length||1)),save=()=>localStorage.setItem('damolix3',JSON.stringify(data))
cog.innerHTML=ic(7);lens.innerHTML=ic(8)
function go(i){v=i;f=-1;page=0;q.value='';side.classList.remove('open');render();scrollTo(0,0)}
q.oninput=()=>{f=-1;page=0;render()}
document.addEventListener('click',e=>{if(!side.contains(e.target)&&!e.target.closest('#menu'))side.classList.remove('open')})
function filter(i){f=i;page=0;render()}
function render(){
save()
$('nav').innerHTML=views.map((x,i)=>(i===0?'<small>WORKSPACE</small>':i===3?'<small>REVIEW</small>':'')+'<button class="'+(v===i?'active':'')+'" onclick="go('+i+')">'+ic(i)+x+'</button>').join('')
crumb.textContent=views[v]
let search=q.value.trim().toLowerCase(),list=tasks.filter(t=>search?[t.n,t.d,views[t.a]].join(' ').toLowerCase().includes(search):!v||v===t.a),l=list.filter(t=>f<0||status(t)===f).sort((a,b)=>[3,0,2,1][status(a)]-[3,0,2,1][status(b)]||a.p-b.p||a.id-b.id),compare=!search&&v===4
let summary='<div class=grid><div class=card><div class=row><h2>Overall progress</h2><div class=big>'+pct(tasks)+'%</div></div><div class=bar>'+states.map((x,i)=>'<i style="background:'+colors[i]+';flex:'+count(tasks,i)+'"></i>').join('')+'</div><div class=legend>'+states.map((x,i)=>'<button onclick="filter('+i+')"><b>'+count(tasks,i)+'</b><i class=dot style="--c:'+colors[i]+'"></i>'+x+'</button>').join('')+'</div></div><div class=card><h2>Build milestones</h2>'+[1,2].map(i=>{let m=tasks.filter(t=>t.a===i);return '<button class=track onclick="go('+i+')"><div class=ring style="--c:'+(i===1?'#6856e9':'#259ece')+';--v:'+pct(m)+'%"><b>'+pct(m)+'%</b></div><span>'+views[i]+'<small>'+count(m,0)+' of '+m.length+' completed</small></span>'+ic(9)+'</button>'}).join('')+'</div></div>'
$('article').innerHTML='<section><div><h1>'+(search?'Search results':['Build overview','Backend milestones','Frontend milestones','Page reviews','Platform connectors','API cleanup','Commercial data sources'][v])+'</h1><p>'+(search?'Across all workspace areas.':['Track progress and priorities for the Damolix outreach platform.','Review worker, scheduling and campaign milestones.','Track implementation separately from design reviews.','Check clarity, consistency and accessibility. Planned pages need confirmation against the app.','Compare planned actions and test progress. No live messages are sent.','Review endpoints, remove duplication and verify fixes.','Review only. No paid services can be activated here.'][v])+'</p></div><button class=primary onclick="create()">'+ic(10)+'Add '+(['task','milestone','milestone','page','connector','task','source'][v])+'</button></section>'+(!v&&!search?summary:'<br>')+'<div class=card><div class="row tools"><h2>'+(!v&&!search?'Work queue':l.length+' items')+'</h2><div class=tabs>'+[-1,1,2,3,0].map(i=>'<button class="'+(i===f?'active':'')+'" onclick="filter('+i+')">'+(states[i]||'All')+' <b>'+(i<0?list.length:count(list,i))+'</b></button>').join('')+'</div></div><div class=scroll><table class="'+(compare?'compare':'')+'"><thead><tr><th>'+(compare?'Platform':'Task')+'</th><th>'+(compare?'Automation':'Area')+'</th><th>Status</th><th>'+(!v||search?'Priority':'Checks')+'</th><th></th></tr></thead><tbody>'+l.slice(page*9,page*9+9).map(t=>{let i=status(t);return '<tr onclick="edit('+t.id+')"><td><button>'+esc(t.n)+'</button></td><td class=area>'+(compare?esc(t.d):ic(t.a)+views[t.a])+'</td><td><span class=tag style="--ink:'+ink[i]+';--bg:'+bg[i]+'">'+ic(11+i)+states[i]+'</span></td><td>'+(!v||search?'<i class=dot style="--c:'+['#ed795e','#eeb045','#93a3be'][t.p]+'"></i>'+['High','Medium','Low'][t.p]:t.done.filter(Boolean).length+' / '+t.done.length)+'</td><td>'+ic(9)+'</td></tr>'}).join('')+'</tbody></table></div><div class="row foot"><small>'+(l.length?page*9+1+'–'+Math.min(l.length,page*9+9)+' of '+l.length:'No matching tasks')+'</small><div class=row><button '+(!page?'disabled':'')+' onclick="page--;render()">Previous</button><button '+((page+1)*9>=l.length?'disabled':'')+' onclick="page++;render()">Next</button></div></div></div><p><small>Based on reported progress and planned reviews · Saved in this browser</small></p>'
}
function modal(title,body){box.innerHTML='<div class=row><h2>'+esc(title)+'</h2><button aria-label="Close" onclick="box.close()">✕</button></div>'+body;box.showModal()}
function options(arr,i){return arr.map((x,j)=>'<option value="'+j+'" '+(j===i?'selected':'')+'>'+x+'</option>').join('')}
function priority(i){return '<small>Priority</small><select aria-label="Priority" id=priority>'+options(['High','Medium','Low'],i)+'</select>'}
function edit(id){
let t=tasks[id];modal(t.n,'<small>'+views[t.a]+' · '+esc(t.source)+'</small><p>'+esc(t.d||'Complete the checks below to update progress.')+(t.a===4&&['X','LinkedIn'].includes(t.n)?' · Paused for cost review.':'')+'</p><form>'+checks[t.a].map((x,i)=>'<label><input type=checkbox '+(t.done[i]?'checked':'')+'>'+x+'</label>').join('')+'<hr style="border:1px solid #eee"><label><input type=checkbox '+(t.blocked?'checked':'')+'>Blocked by a dependency</label>'+priority(t.p)+'<div class=row><small id=result></small><button class=primary>Save review</button></div></form>')
let form=$('form'),read=()=>{let done=Array.from(form.querySelectorAll('input'),x=>x.checked),blocked=done.pop();return {done,blocked,p:+$('#priority').value}}
form.onchange=()=>$('#result').textContent=states[status(read())];form.onchange()
form.onsubmit=e=>{e.preventDefault();Object.assign(t,read());page=0;box.close();render()}
}
const excluded=s=>/govern|procure|tender|public.sector|federal|municipal|\bgov\b|state.contract|sam\.gov|council.contract/i.test(s.replace(/[_-]/g,' '))
function create(){
modal('Add work item','<form><small>Area</small><select id=area aria-label="Area">'+options(views,v||1).replace(/<option value="0".*?<\/option>/,'')+'</select><small>Item name</small><input required maxlength=95 id=item aria-label="Item name"><div id=action><small>Automation action</small><input maxlength=65 aria-label="Automation action" id=act></div>'+priority(1)+'<p id=error></p><button class=primary>Add to queue</button></form>')
area.onchange=()=>$('#action').hidden=area.value!=4;area.onchange()
$('form').onsubmit=e=>{e.preventDefault();let a=+area.value,n=item.value.trim(),d=a===4?act.value.trim()||'Define trigger':''
if(!n||excluded(n+' '+d)||tasks.some(t=>t.a===a&&t.n.toLowerCase()===n.toLowerCase()))return $('#error').textContent='Use a unique, commercial-only item name.'
add(a,n,3,+$('#priority').value,d,'Workspace');box.close();go(a);filter(3);page=Math.floor(tasks.filter(t=>t.a===a&&status(t)===3&&t.p<=tasks.at(-1).p).length/9-.001);render()}
}
function syncPanel(){modal('Automation settings','<p>Checks automatically set status, recalculate milestones and sort the queue. Blocked items stay blocked until cleared.</p><h2>Public GitHub repository</h2><p>Discover Next.js pages and API routes on open and every 15 minutes while this tab is open. Only file paths are inspected. New routes enter review. Existing reviews are preserved.</p><form><input id=repo aria-label="Public repository" placeholder="owner/repository" value="'+esc(data.repo)+'" pattern="[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+"><small id=info>'+esc(data.info||'Discovery is off.')+'</small><br><br><div class=row><button type=button onclick="disconnect()">Disconnect</button><button class=primary>Save and scan</button></div></form>');$('form').onsubmit=e=>{e.preventDefault();data.repo=repo.value;save();scan()}}
function disconnect(){data.repo='';data.info='Discovery is off.';save();box.close()}
async function scan(){
let r=data.repo;if(!r)return disconnect()
function report(s){data.info=s;save();if($('#info'))$('#info').textContent=s}
report('Scanning public paths…')
try{
let res=await fetch('https://api.github.com/repos/'+r+'/git/trees/HEAD?recursive=1',{credentials:'omit'}),j=await res.json()
if(r!==data.repo)return
if(!res.ok||!j.tree)throw Error()
let before=tasks.length
for(let {path} of j.tree){
let m=path.match(/(?:^|\/)(app|pages)\/(.+)\.[jt]sx?$/)
if(!m||excluded(path)||/node_modules|\.next\//.test(path))continue
let [,dir,name]=m
if(dir==='app'&&!/(^|\/)(page|route)$/.test(name)||dir==='pages'&&/^_|\.test$|\.spec$/.test(name))continue
let a=/^api\//.test(name)||dir==='app'&&/(^|\/)route$/.test(name)?5:3
let n='/'+name.split('/').filter(x=>!/^\(.*\)$|^@/.test(x)).join('/').replace(dir==='app'?/(^|\/)(page|route)$/:/(^|\/)index$/,'')
if(!tasks.some(t=>t.a===a&&t.n===n))add(a,n,3,1,path,'GitHub discovery')
}
report(new Date().toLocaleString()+' · '+(tasks.length-before)+' new routes'+(j.truncated?' · Partial scan':''));render()
}catch{if(r===data.repo)report('Scan failed. Check public access or try later. Existing reviews are unchanged.')}}
render();if(data.repo)scan();setInterval(()=>{if(data.repo)scan()},900000)
