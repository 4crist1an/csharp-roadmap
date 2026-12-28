const $=id=>document.getElementById(id);
const labels=[roadmapText('Не изучал'),roadmapText('Повторить'),roadmapText('Изучаю'),roadmapText('На практике'),roadmapText('Освоено')];
const colors=['#85868f','#e3ad65','#80b9e8','#b9a2e8','#79cda0'];
const byId=Object.fromEntries(skills.map(s=>[s.id,s]));
const bySection=Object.fromEntries(sections.map(s=>[s[0],s]));
const skillModule=Object.fromEntries(roadmap.flatMap(n=>n.topics.map(id=>[id,n.id])));
const key='csharp-roadmap-v1';
const examKey='csharp-roadmap-exam-checks-v1';
const localReview=location.protocol==='file:';
const graph=$('graph'),world=$('world');
let saved={},examChecks={},currentExam=null;
try{saved=JSON.parse(localStorage.getItem(key)||'{}')}catch{}
try{examChecks=JSON.parse(localStorage.getItem(examKey)||'{}')}catch{}
let route='all',selectedNode='m-methods',selectedSkill=null,listMode=false,scale=.9,x=0,y=0,dragging=false,dragOrigin;
let bounds={w:1,h:1},links=[],showAllLinks=false;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function status(s){const v=saved[s.id];return Number.isInteger(v)&&v>=0&&v<=4?v:s.course&&localReview?1:0;}
function save(){if(window.roadmapCloud?.active()){window.roadmapCloud.onStateChanged();return;}try{localStorage.setItem(key,JSON.stringify(saved));localStorage.setItem(examKey,JSON.stringify(examChecks))}catch{}}
function learned(n){return n.kind==='choice'?n.topics.some(id=>status(byId[id])>=3):n.topics.every(id=>status(byId[id])>=3);}
function mastered(n){return n.kind==='choice'?n.topics.some(id=>status(byId[id])===4):n.topics.every(id=>status(byId[id])===4);}
function requirements(n){
 const total=n.prerequisites.length+(n.alternatives?.length?1:0);
 const done=n.prerequisites.filter(id=>learned(moduleById[id])).length+(n.alternatives?.some(id=>learned(moduleById[id]))?1:0);
 return {total,done,ready:done===total};
}
function readiness(n){
 const r=requirements(n);
 if(mastered(n))return {label:roadmapText('Освоено'),color:colors[4]};
 if(learned(n))return {label:roadmapText('На практике'),color:colors[4]};
 if(r.ready)return {label:r.total?roadmapText('Можно продолжать'):roadmapText('Можно начать'),color:'#91d2a7'};
 return {label:roadmapText('Входы ')+r.done+'/'+r.total+roadmapText(' · ещё ')+(r.total-r.done),color:'#c3a16f'};
}
function pointOn(n,side,fraction=.5){
 if(side==='left')return {x:n.x,y:n.y+n.height*fraction};
 if(side==='right')return {x:n.x+n.width,y:n.y+n.height*fraction};
 if(side==='top')return {x:n.x+n.width*fraction,y:n.y};
 return {x:n.x+n.width*fraction,y:n.y+n.height};
}
const normals={left:{x:-1,y:0},right:{x:1,y:0},top:{x:0,y:-1},bottom:{x:0,y:1}};
function curveFor(start,end,fromSide,toSide){
 const length=Math.hypot(end.x-start.x,end.y-start.y),reach=Math.max(45,Math.min(270,length*.43));
 const a=normals[fromSide],b=normals[toSide];
 return {start,end,c1:{x:start.x+a.x*reach,y:start.y+a.y*reach},c2:{x:end.x+b.x*reach,y:end.y+b.y*reach}};
}
function curvePoint(c,t){const u=1-t;return {x:u*u*u*c.start.x+3*u*u*t*c.c1.x+3*u*t*t*c.c2.x+t*t*t*c.end.x,y:u*u*u*c.start.y+3*u*u*t*c.c1.y+3*u*t*t*c.c2.y+t*t*t*c.end.y};}
function curveHits(c,from,to){
 let hits=0;
 for(const n of roadmap){
  if(n.id===from||n.id===to)continue;
  for(let i=1;i<40;i++){const p=curvePoint(c,i/40);if(p.x>n.x-9&&p.x<n.x+n.width+9&&p.y>n.y-9&&p.y<n.y+n.height+9){hits++;break;}}
 }
 return hits;
}
function chooseSides(from,to){
 const dx=(to.x+to.width/2)-(from.x+from.width/2),dy=(to.y+to.height/2)-(from.y+from.height/2);
 const horizontal=dx>0?['right','left']:['left','right'],vertical=dy>0?['bottom','top']:['top','bottom'];
 const pairs=Math.abs(dx)>Math.abs(dy)?[horizontal,vertical,[horizontal[0],vertical[1]],[vertical[0],horizontal[1]]]:[vertical,horizontal,[vertical[0],horizontal[1]],[horizontal[0],vertical[1]]];
 return pairs.map(([a,b],index)=>{
  const c=curveFor(pointOn(from,a),pointOn(to,b),a,b);
  return {a,b,c,hits:curveHits(c,from.id,to.id),cost:index*2+Math.hypot(c.end.x-c.start.x,c.end.y-c.start.y)*.001};
 }).sort((a,b)=>a.hits-b.hits||a.cost-b.cost)[0];
}
function layout(){
 const pitchX=360,pitchY=300,margin=100;
 const coords=Object.values(positions),minX=Math.min(...coords.map(p=>p[0])),minY=Math.min(...coords.map(p=>p[1]));
 let maxX=0,maxY=0;
 for(const n of roadmap){
  n.width=248;n.height=97+n.topics.length*27;
  const [col,row]=positions[n.id];
  n.x=margin+(col-minX)*pitchX;n.y=margin+(row-minY)*pitchY+(259-n.height)/2;
  maxX=Math.max(maxX,n.x+n.width);maxY=Math.max(maxY,n.y+n.height);
 }
 bounds={w:maxX+margin,h:maxY+margin};
 links=roadmap.flatMap(n=>[...n.prerequisites.map(id=>({from:id,to:n.id,optional:false})),...n.alternatives.map(id=>({from:id,to:n.id,optional:true}))]);
 for(const e of links){
  const from=moduleById[e.from],to=moduleById[e.to],best=chooseSides(from,to);
  e.fromSide=best.a;e.toSide=best.b;
  const local=from.section===to.section||mainBridges.has(e.from+'>'+e.to);
  const distance=Math.hypot((from.x-to.x)/pitchX,(from.y-to.y)/pitchY);
  e.visible=local&&best.hits===0&&distance<=3.35;
 }
 // Distinct sockets on each node face keep neighboring branches visually separate.
 const groups={};
 for(const e of links){
  (groups[e.from+':'+e.fromSide]??=[]).push({e,end:'start',other:moduleById[e.to]});
  (groups[e.to+':'+e.toSide]??=[]).push({e,end:'end',other:moduleById[e.from]});
 }
 for(const [key,items] of Object.entries(groups)){
  const [id,side]=key.split(':'),n=moduleById[id],horizontalSide=side==='top'||side==='bottom';
  items.sort((a,b)=>(horizontalSide?a.other.x-b.other.x:a.other.y-b.other.y));
  items.forEach((item,i)=>{const fraction=.18+.64*(i+1)/(items.length+1);item.e[item.end]=pointOn(n,side,fraction);});
 }
 for(const e of links){
  const c=curveFor(e.start,e.end,e.fromSide,e.toSide);
  e.visible=e.visible&&curveHits(c,e.from,e.to)===0;
  e.path='M '+c.start.x+' '+c.start.y+' C '+c.c1.x+' '+c.c1.y+' '+c.c2.x+' '+c.c2.y+' '+c.end.x+' '+c.end.y;
 }
}
function renderGraph(){
 layout();
 const independent=roadmap.filter(n=>['tools','terminal','devops','diagnostics','workflow','apiTools'].includes(n.section));
 const minX=Math.min(...independent.map(n=>n.x))-40,minY=Math.min(...independent.map(n=>n.y))-60,maxX=Math.max(...independent.map(n=>n.x+n.width))+40,maxY=Math.max(...independent.map(n=>n.y+n.height))+40;
 $('groups').innerHTML='<div class="forest-zone" style="left:'+minX+'px;top:'+minY+'px;width:'+(maxX-minX)+'px;height:'+(maxY-minY)+roadmapText('px"><strong>Самостоятельные инструменты</strong><small>Можно изучать параллельно с основной картой</small></div>');
 const defs='<defs>'+sections.map(([id,,color])=>'<marker id="arrow-'+id+'" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto"><path d="M 0 1 L 10 6 L 0 11" fill="none" stroke="'+color+'" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></marker>').join('')+'</defs>';
 $('edges').innerHTML=defs+links.map(e=>{
  const section=moduleById[e.to].section,color=bySection[section][2];
  return '<path class="dependency '+(e.optional?'choice-edge ':'')+(e.visible?'local-edge':'extra-edge')+'" data-from="'+e.from+'" data-to="'+e.to+'" d="'+e.path+'" stroke="'+color+'" marker-end="url(#arrow-'+section+')" fill="none"/>';
 }).join('');
 $('nodes').innerHTML=roadmap.map(n=>{
  const c=bySection[n.section][2],r=requirements(n),remote=links.filter(e=>e.to===n.id&&!e.visible),extra=remote.length;
  return '<article class="node study-node '+(n.kind==='exercise'?'exercise-node':'')+'" data-module="'+n.id+'" style="left:'+n.x+'px;top:'+n.y+'px;width:'+n.width+'px;height:'+n.height+'px;--accent:'+c+'"><button class="module-head" data-open="'+n.id+'"><span class="dot" style="background:'+c+'"></span><span>'+esc(n.title)+'</span></button><div class="module-readiness"><span class="ready-label"></span><span class="module-count"></span></div><div class="topic-rows">'+n.topics.map(id=>'<button class="topic-row" data-topic="'+id+'"><i class="dot"></i><span>'+esc(byId[id].title)+'</span><span class="topic-status"></span></button>').join('')+'</div><div class="module-footer" title="'+esc(remote.map(e=>moduleById[e.from].title).join(', '))+'">'+(r.total>1?roadmapText('Все входы: '):r.total===1?roadmapText('Вход: '):roadmapText('Без предпосылок'))+(r.total?r.total:'')+(n.alternatives?.length?roadmapText(' · 1 вариант'):'')+(extra?' · +'+extra+roadmapText(' в других ветках'):'')+'</div></article>';
 }).join('');
 $('nodes').querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>openModule(b.dataset.open));
 $('nodes').querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>openSkill(b.dataset.topic));
 refresh();
}
function relatedNodes(section){
 if(section==='all')return new Set(roadmap.map(n=>n.id));
 const result=new Set();
 function visit(id){if(result.has(id))return;result.add(id);const n=moduleById[id];[...n.prerequisites,...(n.alternatives||[])].forEach(visit);}
 roadmap.filter(n=>n.section===section).forEach(n=>visit(n.id));
 return result;
}
function skillMatches(s){
 const q=$('search').value.toLowerCase().trim(),f=$('filter').value,n=moduleById[skillModule[s.id]];
 const filter=f==='all'||(f==='ready'?requirements(n).ready&&!learned(n):f==='blocked'?!requirements(n).ready:status(s)===+f);
 return filter&&(!q||[s.title,s.desc,s.version,n.title].some(v=>v.toLowerCase().includes(q)));
}
function refresh(){
 const all=skills.length,done=skills.filter(s=>status(s)===4).length;
 $('progressText').textContent=done+' / '+all+roadmapText(' освоено · ')+Math.round(done/all*100)+'%';
 $('progressFill').style.width=done/all*100+'%';
 $('routes').innerHTML=[['all',roadmapText('Вся карта'),'#a8a9b5'],...sections].map(([id,title,c])=>'<button class="route '+(route===id?'active':'')+'" data-route="'+id+'"><i class="dot" style="background:'+c+'"></i>'+esc(title)+'<span class="count">'+roadmap.filter(n=>id==='all'||n.section===id).length+'</span></button>').join('');
 $('routes').querySelectorAll('button').forEach(b=>b.onclick=()=>setRoute(b.dataset.route));
 const related=relatedNodes(route);
 document.querySelectorAll('.study-node').forEach(el=>{
  const n=moduleById[el.dataset.module],r=readiness(n);
  el.classList.toggle('dim',n.id!==selectedNode&&(!related.has(n.id)||!n.topics.some(id=>skillMatches(byId[id]))));
  el.classList.toggle('selected',n.id===selectedNode&&!selectedPersonalNote);
  el.classList.toggle('ready-node',requirements(n).ready&&!learned(n));
  el.classList.toggle('learned-node',learned(n));
  el.querySelector('.ready-label').textContent=r.label;el.querySelector('.ready-label').style.color=r.color;
  el.querySelector('.module-count').textContent=n.kind==='choice'?(mastered(n)?'1/1':'0/1')+roadmapText(' · выбор'):n.topics.filter(id=>status(byId[id])===4).length+'/'+n.topics.length;
  el.querySelectorAll('[data-topic]').forEach(b=>{
   const s=byId[b.dataset.topic],v=status(s);
   b.classList.toggle('active',s.id===selectedSkill);
   b.querySelector('.dot').style.background=colors[v];b.querySelector('.topic-status').textContent=v===4?'✓':v===3?'◆':v===2?'◐':v===1?'↻':'';
  });
 });
 document.querySelectorAll('.dependency').forEach(p=>{
  const from=p.dataset.from,to=p.dataset.to,active=from===selectedNode||to===selectedNode;
  p.style.display=p.classList.contains('extra-edge')&&(!showAllLinks||!active)?'none':'';
  p.style.opacity=active?'1':related.has(from)&&related.has(to)?'.78':'.10';
  p.classList.toggle('active-edge',active);
 });
 const visible=skills.filter(skillMatches),q=$('search').value.toLowerCase().trim(),personalMatches=$('filter').value==='all'?personal.notes.filter(n=>!q||[n.title,n.text].some(t=>t.toLowerCase().includes(q))):[];
 $('listView').innerHTML=visible.length?visible.map(s=>'<button class="list-row" data-list-skill="'+s.id+'"><i class="dot" style="background:'+bySection[s.section][2]+'"></i>'+esc(s.title)+'<span class="badge">'+esc(s.version)+'</span><span class="status" style="color:'+colors[status(s)]+'">'+labels[status(s)]+'</span></button>').join('') : (personalMatches.length?'':roadmapText('<div class="empty">Навыки не найдены</div>'));
 if(personalMatches.length){$('listView').insertAdjacentHTML('afterbegin',personalMatches.map(n=>'<button class="list-row" data-list-note="'+esc(n.id)+'"><i class="dot" style="background:'+n.color+'"></i>'+esc(n.title||roadmapText('Без названия'))+roadmapText('<span class="badge">Личная заметка</span></button>')).join(''));}
 $('listView').querySelectorAll('[data-list-skill]').forEach(b=>b.onclick=()=>{openSkill(b.dataset.listSkill);showGraph();focusNode(selectedNode)});
 $('listView').querySelectorAll('[data-list-note]').forEach(b=>b.onclick=()=>{const n=personal.notes.find(note=>note.id===b.dataset.listNote);if(n){showGraph();selectPersonalNote(n.id);focus(n.x+136,n.y+75,.85);}});
 $('challengeJump').hidden=route==='all';
 detail();renderPersonalNodes();renderPersonalNav();transform();
}
function showGraph(){listMode=false;$('listView').hidden=true;$('listToggle').textContent=roadmapText('☷ Список');}
function openModule(id){selectedPersonalNote=null;selectedNode=id;selectedSkill=null;$('detail').scrollTop=0;refresh();}
function openSkill(id){selectedPersonalNote=null;selectedSkill=id;selectedNode=skillModule[id];$('detail').scrollTop=0;refresh();}
function setRoute(id){
 setInkMode('off');route=id;$('search').value='';$('filter').value='all';showGraph();
 if(id==='all'){refresh();fit();return;}
 const nodes=roadmap.filter(n=>n.section===id),first=nodes.find(n=>requirements(n).ready&&!learned(n))||nodes[0];
 openModule(first.id);focusNode(first.id);
}
function prereqButton(id,isChoice=false){
 const n=moduleById[id],done=learned(n);
 return '<button class="requirement '+(done?'met':'')+'" data-module-detail="'+id+'"><span class="req-icon">'+(done?'✓':isChoice?'◇':'○')+'</span><span>'+esc(n.title)+'</span></button>';
}
function moduleContext(n){
 const r=requirements(n),next=roadmap.filter(other=>other.prerequisites.includes(n.id)||other.alternatives?.includes(n.id));
 return '<div class="module-context"><div class="meta"><span class="badge" style="color:'+bySection[n.section][2]+'">'+esc(bySection[n.section][1])+'</span><span class="badge">'+(n.kind==='exercise'?roadmapText('Практический проект'):n.kind==='choice'?roadmapText('Выбери одну тему'):roadmapText('Учебная нода'))+roadmapText('</span></div><h3>Перед этой нодой</h3>')+(n.prerequisites.length?roadmapText('<p class="small-note">Нужны все перечисленные ноды.</p><div class="requirements">')+n.prerequisites.map(id=>prereqButton(id)).join('')+'</div>':'<p class="small-note">'+(n.alternatives?.length?roadmapText('Выбери вариант ниже.'):roadmapText('Можно начать самостоятельно.'))+'</p>')+(n.alternatives?.length?roadmapText('<p class="small-note">Выбери одну из этих нод:</p><div class="requirements">')+n.alternatives.map(id=>prereqButton(id,true)).join('')+'</div>':'')+'<div class="ready-summary" style="color:'+readiness(n).color+'">'+readiness(n).label+(r.ready&&r.total?roadmapText(' · выполнено ')+r.done+'/'+r.total:'')+roadmapText('</div><h3>Темы этой ноды</h3>')+(n.kind==='choice'?roadmapText('<p class="small-note">Достаточно выбрать и изучить один UI-фреймворк.</p>'):'')+'<div class="requirements">'+n.topics.map(id=>'<button class="requirement" data-skill-detail="'+id+'"><i class="dot" style="background:'+colors[status(byId[id])]+'"></i><span>'+esc(byId[id].title)+'</span><small>'+labels[status(byId[id])]+'</small></button>').join('')+roadmapText('</div><h3>Следующие ноды</h3>')+(next.length?roadmapText('<p class="small-note">Выбери любое направление. Для каждой ноды проверь её входы.</p><div class="requirements">')+next.map(o=>'<button class="requirement" data-module-detail="'+o.id+'"><span>→</span><span>'+esc(o.title)+'</span></button>').join('')+'</div>':roadmapText('<p class="small-note">Конец этой ветки.</p>'))+'</div>';
}
function codeBlock(text){return '<pre class="learning-code"><code>'+esc(text)+'</code></pre>';}
function bulletList(items){return '<ul class="learning-list">'+items.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>';}
function checkedItems(id){
 const values=examChecks[id];
 return Array.isArray(values)?values.filter((v,i,a)=>Number.isInteger(v)&&v>=0&&v<examSpecs[id].acceptance.length&&a.indexOf(v)===i):[];
}
function examProgress(id){return checkedItems(id).length+'/'+examSpecs[id].acceptance.length;}
function examCard(s){
 const spec=examSpecs[s.id];
 return roadmapText('<section class="exam-card"><div class="exam-eyebrow">Техническое задание</div><p>')+esc(spec.scenario)+'</p><div class="exam-card-meta"><span>'+spec.requirements.length+roadmapText(' требований</span><span id="examCardProgress">✓ ')+examProgress(s.id)+'</span></div><button class="exam-open" data-exam="'+s.id+roadmapText('">Открыть полное ТЗ →</button></section>');
}
function noteMarkup(s){
 const note=skillNotes[s.id];if(!note)return '';
 return roadmapText('<h3>Что нужно понимать</h3>')+bulletList(note.focus)+roadmapText('<h3>Пример</h3>')+codeBlock(note.example)+roadmapText('<h3>Самопроверка</h3><div class="self-check"><p>')+esc(note.question)+roadmapText('</p><details><summary>Показать ответ</summary><p>')+esc(note.answer)+'</p></details></div>';
}
function examMarkdown(id){
 const spec=examSpecs[id],s=byId[id],list=items=>items.map(t=>'- '+t).join('\n');
 return ['# '+s.title,roadmapText('## Сценарий'),spec.scenario,roadmapText('## Исходные условия'),spec.setup,roadmapText('## Требования'),list(spec.requirements),...(spec.starter?[roadmapText('## Исходный код'),'~~~csharp\n'+spec.starter+'\n~~~']:[]),roadmapText('## Пример входа и результата'),'~~~text\n'+spec.example+'\n~~~',roadmapText('## Критерии сдачи'),spec.acceptance.map((t,i)=>'- ['+(checkedItems(id).includes(i)?'x':' ')+'] '+t).join('\n'),roadmapText('## Что сдать'),spec.deliverables,...(spec.bonus?[roadmapText('## Дополнительно'),spec.bonus]:[])].join('\n\n');
}
function updateExamProgress(id){
 const count=checkedItems(id).length,total=examSpecs[id].acceptance.length;
 const progress=$('examCompletion');if(progress)progress.textContent=count+' / '+total+roadmapText(' критериев выполнено');
 const bar=$('examProgressBar');if(bar)bar.style.width=count/total*100+'%';
 const card=$('examCardProgress');if(card&&selectedSkill===id)card.textContent='✓ '+count+'/'+total;
}
function openExam(id){
 const spec=examSpecs[id];if(!spec)return;
 currentExam=id;$('examTitle').textContent=byId[id].title;
 $('examBody').innerHTML=roadmapText('<section class="exam-section"><h3>Цель проекта</h3><p>')+esc(spec.scenario)+roadmapText('</p></section><section class="exam-section"><h3>Исходные условия</h3><p>')+esc(spec.setup)+roadmapText('</p></section><section class="exam-section"><h3>Функциональные и технические требования</h3><ol class="exam-requirements">')+spec.requirements.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol></section>'+(spec.starter?roadmapText('<section class="exam-section"><h3>Исходный код для рефакторинга</h3>')+codeBlock(spec.starter)+'</section>':'')+roadmapText('<section class="exam-section"><h3>Пример сценария и ожидаемого результата</h3>')+codeBlock(spec.example)+roadmapText('</section><section class="exam-section"><h3>Критерии сдачи</h3><div class="exam-completion"><span id="examCompletion"></span><div class="track"><i id="examProgressBar"></i></div></div><div class="exam-checks">')+spec.acceptance.map((t,i)=>'<label class="exam-check"><input type="checkbox" data-exam-check="'+i+'" '+(checkedItems(id).includes(i)?'checked':'')+'><span>'+esc(t)+'</span></label>').join('')+roadmapText('</div></section><section class="exam-section"><h3>Что сдать</h3><p>')+esc(spec.deliverables)+'</p></section>'+(spec.bonus?roadmapText('<section class="exam-section exam-bonus"><h3>Дополнительная сложность</h3><p>')+esc(spec.bonus)+'</p></section>':'');
 $('examBody').querySelectorAll('[data-exam-check]').forEach(input=>input.onchange=()=>{
  const i=+input.dataset.examCheck,values=new Set(checkedItems(id));input.checked?values.add(i):values.delete(i);examChecks[id]=[...values];save();updateExamProgress(id);
 });
 updateExamProgress(id);
 if(!$('examDialog').open)$('examDialog').showModal();
 $('examBody').scrollTop=0;
}
$('examClose').onclick=()=>$('examDialog').close();
$('examDownload').onclick=()=>{if(!currentExam)return;const url=URL.createObjectURL(new Blob([examMarkdown(currentExam)],{type:'text/markdown;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download=currentExam+'.md';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
function detail(){
 if(selectedPersonalNote&&renderPersonalDetail())return;
 const n=moduleById[selectedNode],s=selectedSkill?byId[selectedSkill]:null,c=bySection[n.section][2];
 let html='<div class="detail-top"><span>'+(s?roadmapText('Навык'):roadmapText('Учебная нода'))+roadmapText('</span><button class="locate" id="locateNode">⌖ На карте</button></div>');
 if(!s){
  html+='<h2>'+esc(n.title)+'</h2>'+n.topics.filter(id=>examSpecs[id]).map(id=>'<div class="exam-card"><b>'+esc(byId[id].title)+'</b><p>'+esc(examSpecs[id].scenario)+'</p><button class="exam-open" data-exam="'+id+roadmapText('">Открыть ТЗ · ')+examProgress(id)+' →</button></div>').join('')+moduleContext(n);
 }else{
  html+='<button class="back-module" id="backModule">← '+esc(n.title)+'</button><h2>'+esc(s.title)+'</h2><div class="meta"><span class="badge" style="color:'+c+'">'+esc(bySection[s.section][1])+'</span><span class="badge">'+esc(s.version)+'</span><span class="badge">'+['',roadmapText('Базовый'),roadmapText('Средний'),roadmapText('Сложный')][s.level]+'</span>'+(s.course?'<span class="badge">'+(localReview?roadmapText('Повторение курса'):roadmapText('Курс SimpleCode'))+'</span>':'')+'</div>'+(examSpecs[s.id]?examCard(s):'')+roadmapText('<h3>О чём навык</h3><p>')+esc(s.desc)+roadmapText('</p><h3>Мой прогресс</h3><div class="states">')+labels.map((l,i)=>'<button class="state '+(status(s)===i?'active':'')+'" data-status="'+i+'" style="--status:'+colors[i]+'"><i class="dot"></i>'+l+(status(s)===i?' ✓':'')+'</button>').join('')+'</div>'+(examSpecs[s.id]?'':noteMarkup(s)+roadmapText('<h3>Что попробовать</h3><p>')+esc(s.practice)+'</p>')+roadmapText('<h3>Материалы</h3><div class="materials"><a href="')+esc(s.url)+roadmapText('" target="_blank" rel="noopener">Документация / руководство ↗</a>')+(s.course?'<a href="'+playlist+roadmapText('" target="_blank" rel="noopener">Курс SimpleCode ↗</a>'):'')+roadmapText('<a href="https://metanit.com/sharp/tutorial/" target="_blank" rel="noopener">METANIT · справочник C# ↗</a><a href="')+C+roadmapText('whats-new/" target="_blank" rel="noopener">История версий C# ↗</a></div><h3>Предпосылки навыка</h3><div class="requirements">')+(s.parents.length?s.parents.map(id=>'<button class="requirement" data-skill-detail="'+id+'"><span style="color:'+colors[status(byId[id])]+'">●</span><span>'+esc(byId[id].title)+'</span></button>').join(''):roadmapText('<p class="small-note">Можно изучать самостоятельно.</p>'))+'</div>'+moduleContext(n);
 }
 const owner=s?'skill:'+s.id:'module:'+n.id;
 $('details').innerHTML=html.replace('</h2>','</h2>'+personalPanel(owner));
 bindPersonalPanel(owner);
 $('locateNode').onclick=()=>focusNode(n.id);
 $('details').querySelectorAll('[data-exam]').forEach(b=>b.onclick=()=>openExam(b.dataset.exam));
 $('details').querySelectorAll('[data-module-detail]').forEach(b=>b.onclick=()=>openModule(b.dataset.moduleDetail));
 $('details').querySelectorAll('[data-skill-detail]').forEach(b=>b.onclick=()=>openSkill(b.dataset.skillDetail));
 if(s){$('backModule').onclick=()=>openModule(n.id);$('details').querySelectorAll('[data-status]').forEach(b=>b.onclick=()=>{saved[s.id]=+b.dataset.status;save();refresh()})}
}
function transform(){
 world.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')';graph.classList.toggle('overview-zoom',scale<.28);
 graph.style.backgroundSize=[16,16,80,80].map(n=>n*scale+'px '+n*scale+'px').join(',');
 graph.style.backgroundPosition=x+'px '+y+'px';$('zoomVal').textContent=Math.round(scale*100)+'%';mini();
}
function focus(gx,gy,z){scale=Math.max(.035,Math.min(1.7,z));x=graph.clientWidth/2-gx*scale;y=graph.clientHeight/2-gy*scale;transform();}
function focusNode(id,z=.78){const n=moduleById[id];focus(n.x+n.width/2,n.y+n.height/2,z);}
function fit(){const b=personalExtent();focus(b.minX+b.w/2,b.minY+b.h/2,Math.min((graph.clientWidth-70)/b.w,(graph.clientHeight-100)/b.h));}
function zoom(newScale,px=graph.clientWidth/2,py=graph.clientHeight/2){newScale=Math.max(.035,Math.min(1.7,newScale));x=px-(px-x)/scale*newScale;y=py-(py-y)/scale*newScale;scale=newScale;transform();}
function mini(){
 const c=$('mini'),ctx=c.getContext('2d'),b=personalExtent(),f=Math.min(c.width/b.w,c.height/b.h),ox=(c.width-b.w*f)/2-b.minX*f,oy=(c.height-b.h*f)/2-b.minY*f;
 ctx.clearRect(0,0,c.width,c.height);
 for(const n of roadmap){ctx.fillStyle=bySection[n.section][2];ctx.globalAlpha=n.id===selectedNode&&!selectedPersonalNote?1:.6;ctx.fillRect(ox+n.x*f,oy+n.y*f,n.width*f,n.height*f)}
 for(const n of personal.notes){ctx.fillStyle=n.color;ctx.globalAlpha=.9;ctx.fillRect(ox+n.x*f,oy+n.y*f,272*f,150*f)}
 for(const stroke of personal.strokes){ctx.strokeStyle=stroke.color;ctx.lineWidth=Math.max(.5,stroke.width*f);ctx.globalAlpha=.65;ctx.beginPath();stroke.points.forEach((p,i)=>i?ctx.lineTo(ox+p.x*f,oy+p.y*f):ctx.moveTo(ox+p.x*f,oy+p.y*f));ctx.stroke();}
 ctx.globalAlpha=1;ctx.lineWidth=1;ctx.strokeStyle='#eee';ctx.strokeRect(ox-x/scale*f,oy-y/scale*f,graph.clientWidth/scale*f,graph.clientHeight/scale*f);
}
graph.addEventListener('pointerdown',e=>{if(e.target.closest('.node'))return;dragging=true;dragOrigin={x:e.clientX-x,y:e.clientY-y};graph.setPointerCapture(e.pointerId);graph.classList.add('drag')});
graph.addEventListener('pointermove',e=>{if(!dragging)return;x=e.clientX-dragOrigin.x;y=e.clientY-dragOrigin.y;transform()});
function stop(){dragging=false;graph.classList.remove('drag')}
graph.addEventListener('pointerup',stop);graph.addEventListener('pointercancel',stop);
graph.addEventListener('wheel',e=>{e.preventDefault();const r=graph.getBoundingClientRect();zoom(scale*Math.exp(-e.deltaY*.0015),e.clientX-r.left,e.clientY-r.top)},{passive:false});
$('plus').onclick=()=>zoom(scale*1.25);$('minus').onclick=()=>zoom(scale/1.25);$('fit').onclick=()=>setRoute('all');
$('home').onclick=()=>{route='all';$('search').value='';$('filter').value='all';showGraph();openModule('m-start');focusNode('m-start')};
$('challengeJump').onclick=()=>{const n=roadmap.find(n=>n.topics.includes('challenge-'+route));if(n){openModule(n.id);focusNode(n.id)}};
function showList(on){listMode=on;$('listView').hidden=!on;$('listToggle').textContent=on?roadmapText('⌘ Граф'):roadmapText('☷ Список')}
$('search').oninput=()=>{showList(Boolean($('search').value.trim()));refresh()};$('filter').onchange=()=>{showList($('filter').value!=='all');refresh()};$('listToggle').onclick=()=>showList(!listMode);$('linksToggle').onclick=()=>{showAllLinks=!showAllLinks;$('linksToggle').textContent=showAllLinks?roadmapText('↝ Связи ноды ✓'):roadmapText('↝ Связи ноды');refresh()};$('readyToggle').onclick=()=>{$('search').value='';$('filter').value='ready';showList(true);refresh()};
$('mini').onclick=e=>{const r=e.target.getBoundingClientRect(),c=e.target,b=personalExtent(),f=Math.min(c.width/b.w,c.height/b.h),ox=(c.width-b.w*f)/2,oy=(c.height-b.h*f)/2;focus(b.minX+(e.clientX-r.left-ox)/f,b.minY+(e.clientY-r.top-oy)/f,scale)};
$('export').onclick=async()=>{try{await personalReady;await window.roadmapCloud?.waitFiles?.();const extra=await personalBackup();const blob=new Blob([JSON.stringify({version:2,progress:Object.fromEntries(skills.map(s=>[s.id,status(s)])),examChecks,...extra},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='csharp-roadmap-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);toast(roadmapText('Резервная копия готова'));}catch{toast(roadmapText('Не удалось создать резервную копию.'),true)}};
$('import').onclick=()=>$('file').click();
$('file').onchange=async e=>{try{await personalReady;const data=JSON.parse(await e.target.files[0].text());if(!data.progress||typeof data.progress!=='object')throw Error();await mergePersonalBackup(data);for(const [id,value] of Object.entries(data.progress))if(byId[id]&&Number.isInteger(value)&&value>=0&&value<=4)saved[id]=value;if(data.examChecks&&typeof data.examChecks==='object')for(const [id,value] of Object.entries(data.examChecks))if(examSpecs[id]&&Array.isArray(value))examChecks[id]=value.filter(i=>Number.isInteger(i)&&i>=0&&i<examSpecs[id].acceptance.length);save();refresh();toast(roadmapText('Резервная копия импортирована'))}catch(error){toast(error.message?.includes(roadmapText('10 МБ'))?error.message:roadmapText('Не удалось импортировать резервную копию.'),true)}e.target.value=''};
$('examDialog').addEventListener('close',refresh);
window.addEventListener('resize',transform);
personal=normalizePersonal(personal);
renderGraph();focusNode('m-methods',.54);
const personalReady=initializePersonal();
bindInkControls();$('newNote').onclick=()=>addPersonalNote();$('navNoteAdd').onclick=()=>addPersonalNote();

