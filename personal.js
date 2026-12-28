/* Local user data. Learning nodes live in curriculum.js and are never mutated here. */
const personalKey='csharp-roadmap-personal-v1';
const noteColors=['#e5bf74','#9cbbe8','#95c9a7','#c3a0dc','#e59c9c','#b6bac3'];
let personal={notes:[],journals:{},strokes:[]};
try{
 const data=JSON.parse(localStorage.getItem(personalKey)||'{}');
 if(data&&Array.isArray(data.notes)&&data.journals&&Array.isArray(data.strokes))personal=data;
}catch{}
let selectedPersonalNote=null,attachmentDb=null,attachments=[],attachmentError=null,storageScope='guest';
const expandedPersonalOwners=new Set();
let inkMode='off',inkColor='#e5bf74',inkWidth=10,activeStroke=null,erasedStrokeBatch=[],drawingPointer=null;
const undoInk=[];
let toastTimer;
function uid(){return globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);}
function toast(message,error=false){
 const el=$('personalToast');el.textContent=message;el.classList.toggle('error',error);el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,4200);
}
function savePersonal(){
 if(window.roadmapCloud?.active()){window.roadmapCloud.onStateChanged();return true;}
 try{localStorage.setItem(personalKey,JSON.stringify(personal));return true;}catch{toast(roadmapText('Не удалось сохранить личные данные. Освободи место в браузере или экспортируй резервную копию.'),true);return false;}
}
function openAttachmentDb(){
 return new Promise((resolve,reject)=>{
  if(!globalThis.indexedDB){reject(Error(roadmapText('IndexedDB недоступна')));return;}
  const request=indexedDB.open('csharp-roadmap-attachments',1);
  request.onupgradeneeded=()=>{const store=request.result.createObjectStore('files',{keyPath:'id'});store.createIndex('owner','owner');};
  request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);request.onblocked=()=>reject(Error(roadmapText('Хранилище занято')));
 });
}
function storageFileId(id,scope=storageScope){return scope==='guest'?id:scope+':'+id;}
async function dbWrite(records,deleteIds=[],localOnly=false){
 if(!attachmentDb)throw Error(roadmapText('Хранилище вложений недоступно'));
 const scope=storageScope;
 if(!localOnly&&window.roadmapCloud?.active())await window.roadmapCloud.syncFileChanges(records,deleteIds);
 if(storageScope!==scope)throw Error(roadmapText('Аккаунт изменился'));
 return new Promise((resolve,reject)=>{
  const tx=attachmentDb.transaction('files','readwrite'),store=tx.objectStore('files');
  records.forEach(record=>store.put({...record,id:storageFileId(record.id,scope),fileId:record.id,scope}));
  deleteIds.forEach(id=>store.delete(storageFileId(id,scope)));
  tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||Error(roadmapText('Отмена записи')));
 });
}
function dbRead(){
 const scope=storageScope;
 return new Promise((resolve,reject)=>{
  const tx=attachmentDb.transaction('files','readonly'),request=tx.objectStore('files').getAll();
  request.onsuccess=()=>resolve(request.result.filter(f=>(f.scope||'guest')===scope).map(f=>({...f,id:f.fileId||f.id})));
  request.onerror=()=>reject(request.error);
 });
}
async function initializePersonal(){
 try{attachmentDb=await openAttachmentDb();attachments=await dbRead();}
 catch(error){attachmentError=error;toast(roadmapText('Вложения недоступны в этом браузере. Заметки и рисунки сохраняются отдельно.'),true);}
 renderPersonalNodes();renderInk();renderPersonalNav();refreshAttachmentList();
}
function ownerFiles(owner){return attachments.filter(f=>f.owner===owner);}
function currentPersonalOwner(){return selectedPersonalNote?'note:'+selectedPersonalNote:selectedSkill?'skill:'+selectedSkill:'module:'+selectedNode;}
function journal(owner){
 if(!personal.journals[owner])personal.journals[owner]={text:'',links:''};
 return personal.journals[owner];
}
function sizeLabel(size){return size>=1048576?(size/1048576).toFixed(1)+roadmapText(' МБ'):size>=1024?Math.round(size/1024)+roadmapText(' КБ'):size+roadmapText(' Б');}
function safeLinks(text){
 return String(text||'').split(/\r?\n/).map(line=>line.trim()).filter(line=>{
  try{const u=new URL(line);return u.protocol==='https:'||u.protocol==='http:';}catch{return false;}
 });
}
function attachmentsMarkup(owner){
 const rows=ownerFiles(owner);
 return (window.roadmapCloud?.active()?roadmapText('<p class="personal-empty">Облако: до 10 МБ на файл.</p>'):'')+(attachmentError?roadmapText('<p class="personal-warning">Вложения недоступны в этом браузере.</p>'):'')+(rows.length?rows.map(f=>'<div class="attachment-row"><button data-download="'+esc(f.id)+'" title="'+esc(f.name)+'"><span>▤ '+esc(f.name)+'</span><small>'+sizeLabel(f.size)+'</small></button><button class="attachment-delete" data-remove-file="'+esc(f.id)+roadmapText('" aria-label="Удалить вложение">×</button></div>')).join(''):roadmapText('<p class="personal-empty">Файлов пока нет.</p>'));
}
function personalPanel(owner,showText=true){
 const j=personal.journals[owner]||{text:'',links:''};
 return '<'+(showText?'details':'section')+' class="personal-panel" data-owner="'+esc(owner)+'" '+(showText&&expandedPersonalOwners.has(owner)?'open':'')+'>'+(showText?roadmapText('<summary>✎ Мои заметки и файлы</summary>'):roadmapText('<h3>Вложения и ссылки</h3>'))+(showText?roadmapText('<label class="personal-label" for="journalText">Мои заметки</label><textarea id="journalText" rows="5" placeholder="Что запомнить, вопросы, мысли...">')+esc(j.text)+'</textarea>':'')+roadmapText('<label class="personal-label" for="journalLinks">Ссылки</label><textarea id="journalLinks" rows="2" placeholder="https://... (по одной на строку)">')+esc(j.links)+'</textarea><div id="personalLinksList">'+safeLinks(j.links).map(url=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(url)+' ↗</a>').join('')+roadmapText('</div><div class="personal-file-header"><span>Вложения</span><button id="attachFile" ')+(!attachmentDb?'disabled':'')+roadmapText('>＋ Файл</button><input id="personalFile" type="file" multiple hidden></div><div id="attachmentList">')+attachmentsMarkup(owner)+'</div>'+(showText?roadmapText('<button id="attachCanvasNote" class="personal-secondary">＋ Заметка на карте</button>'):'')+'</'+(showText?'details':'section')+'>';
}
function bindPersonalPanel(owner){
 const panel=document.querySelector('.personal-panel');if(!panel)return;
 if(panel.tagName==='DETAILS')panel.ontoggle=()=>{if(panel.open)expandedPersonalOwners.add(owner);else expandedPersonalOwners.delete(owner);};
 const text=$('journalText'),links=$('journalLinks');
 if(text)text.oninput=()=>{journal(owner).text=text.value;savePersonal();};
 if(links)links.oninput=()=>{journal(owner).links=links.value;savePersonal();$('personalLinksList').innerHTML=safeLinks(links.value).map(url=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(url)+' ↗</a>').join('');};
 $('attachFile').onclick=()=>$('personalFile').click();
 $('personalFile').onchange=async e=>{
  const files=Array.from(e.target.files||[]);e.target.value='';if(!files.length)return;
  try{
   if(!attachmentDb)throw Error(roadmapText('Хранилище не готово'));
   if(window.roadmapCloud?.active()&&files.some(f=>f.size>window.roadmapCloud.maxFileSize))throw Error(roadmapText('Для облака размер одного файла до 10 МБ'));
   const records=files.map(file=>({id:uid(),owner,name:file.name,size:file.size,type:file.type,created:Date.now(),blob:file}));
   await dbWrite(records);attachments=Array.from(new Map([...attachments,...records].map(f=>[f.id,f])).values());refreshAttachmentList();renderPersonalNodes();toast(roadmapText('Добавлено файлов: ')+records.length);
  }catch(error){toast(error.message?.includes(roadmapText('10 МБ'))?error.message:roadmapText('Не удалось сохранить файл. Проверь подключение и доступное место.'),true);}
 };
 const attach=$('attachCanvasNote');if(attach)attach.onclick=()=>addPersonalNote(selectedNode);
 bindAttachmentButtons(owner);
}
function bindAttachmentButtons(owner){
 const list=$('attachmentList');if(!list)return;
 list.querySelectorAll('[data-download]').forEach(b=>b.onclick=()=>{
  const f=attachments.find(item=>item.id===b.dataset.download);if(!f)return;
  const url=URL.createObjectURL(f.blob),a=document.createElement('a');a.href=url;a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
 });
 list.querySelectorAll('[data-remove-file]').forEach(b=>b.onclick=async()=>{
  const f=attachments.find(item=>item.id===b.dataset.removeFile);if(!f||!confirm(roadmapText('Удалить вложение «')+f.name+'»?'))return;
  try{await dbWrite([],[f.id]);attachments=attachments.filter(item=>item.id!==f.id);refreshAttachmentList();renderPersonalNodes();toast(roadmapText('Вложение удалено'));}
  catch{toast(roadmapText('Не удалось удалить вложение.'),true);}
 });
}
function refreshAttachmentList(){
 const panel=document.querySelector('.personal-panel'),list=$('attachmentList');if(!panel||!list)return;
 const owner=panel.dataset.owner;list.innerHTML=attachmentsMarkup(owner);const button=$('attachFile');if(button)button.disabled=!attachmentDb;bindAttachmentButtons(owner);
}
function renderPersonalNav(){
 const root=$('personalNav');if(!root)return;
 root.innerHTML=personal.notes.length?personal.notes.map(n=>'<button class="route personal-route '+(selectedPersonalNote===n.id?'active':'')+'" data-personal-nav="'+esc(n.id)+'"><i class="dot" style="background:'+n.color+'"></i><span>'+esc(n.title||roadmapText('Без названия'))+'</span></button>').join(''):roadmapText('<p class="personal-empty">Пока нет заметок.</p>');
 root.querySelectorAll('[data-personal-nav]').forEach(b=>b.onclick=()=>{const n=personal.notes.find(note=>note.id===b.dataset.personalNav);if(n){showGraph();selectPersonalNote(n.id);focus(n.x+136,n.y+75,.85);}});
}
function renderPersonalNodes(){
 const root=$('personalNodes');if(!root)return;
 root.innerHTML=personal.notes.map(n=>'<article class="node personal-node '+(selectedPersonalNote===n.id?'selected':'')+'" data-personal-id="'+esc(n.id)+'" style="left:'+n.x+'px;top:'+n.y+'px;--note-color:'+n.color+'"><div class="personal-node-head" data-note-move="'+esc(n.id)+'"><span>✎</span><strong>'+esc(n.title||roadmapText('Без названия'))+'</strong><span class="move-grip">⋮⋮</span></div><div class="personal-node-text">'+esc(n.text||roadmapText('Добавь свой текст…'))+'</div><div class="personal-node-foot"><span>'+esc(n.linkedModule&&moduleById[n.linkedModule]?moduleById[n.linkedModule].title:roadmapText('Личная заметка'))+'</span><span>▤ '+ownerFiles('note:'+n.id).length+'</span></div></article>').join('');
 root.querySelectorAll('[data-personal-id]').forEach(el=>{
  el.onclick=()=>{if(!noteDragged)selectPersonalNote(el.dataset.personalId);noteDragged=false;};
  el.querySelector('[data-note-move]').addEventListener('pointerdown',startNoteMove);
 });
 $('personalEdges').innerHTML=personal.notes.filter(n=>n.linkedModule&&moduleById[n.linkedModule]).map(n=>{
  const m=moduleById[n.linkedModule],a={x:m.x+m.width/2,y:m.y+m.height/2},b={x:n.x+136,y:n.y+75},mid=(a.x+b.x)/2;
  return '<path d="M '+a.x+' '+a.y+' C '+mid+' '+a.y+' '+mid+' '+b.y+' '+b.x+' '+b.y+'" stroke="'+n.color+'" fill="none" stroke-width="2" stroke-dasharray="7 7" opacity=".65"/>';
 }).join('');
}
let noteDragged=false,noteMove=null;
function startNoteMove(e){
 if(inkMode!=='off'||e.button!==0)return;
 const n=personal.notes.find(note=>note.id===e.currentTarget.dataset.noteMove);if(!n)return;
 e.stopPropagation();noteMove={id:n.id,px:e.clientX,py:e.clientY,x:n.x,y:n.y,moved:false,pointer:e.pointerId,el:e.currentTarget};
 e.currentTarget.setPointerCapture(e.pointerId);
 e.currentTarget.addEventListener('pointermove',movePersonalNote);
 e.currentTarget.addEventListener('pointerup',finishPersonalNoteMove,{once:true});
 e.currentTarget.addEventListener('pointercancel',finishPersonalNoteMove,{once:true});
}
function movePersonalNote(e){
 if(!noteMove)return;
 const dx=(e.clientX-noteMove.px)/scale,dy=(e.clientY-noteMove.py)/scale;
 if(Math.abs(e.clientX-noteMove.px)+Math.abs(e.clientY-noteMove.py)>4)noteMove.moved=true;
 if(!noteMove.moved)return;
 const n=personal.notes.find(note=>note.id===noteMove.id);n.x=noteMove.x+dx;n.y=noteMove.y+dy;
 const card=noteMove.el.closest('.personal-node');card.style.left=n.x+'px';card.style.top=n.y+'px';mini();
}
function finishPersonalNoteMove(){
 if(!noteMove)return;
 const move=noteMove;noteMove=null;move.el.removeEventListener('pointermove',movePersonalNote);
 move.el.removeEventListener('pointerup',finishPersonalNoteMove);move.el.removeEventListener('pointercancel',finishPersonalNoteMove);
 noteDragged=move.moved;if(move.moved){savePersonal();renderPersonalNodes();mini();setTimeout(()=>noteDragged=false,50);}
}
function addPersonalNote(linkedModule=null){
 setInkMode('off');showGraph();
 let nx=(graph.clientWidth/2-x)/scale-136,ny=(graph.clientHeight/2-y)/scale-75;
 if(linkedModule&&moduleById[linkedModule]){
  const n=moduleById[linkedModule];nx=n.x+n.width+38;ny=n.y+n.height+25;
 }
 for(let i=0;i<20;i++){if(!personal.notes.some(n=>Math.abs(n.x-nx)<260&&Math.abs(n.y-ny)<145)&&!roadmap.some(n=>nx<n.x+n.width&&nx+272>n.x&&ny<n.y+n.height&&ny+150>n.y))break;ny+=175;}
 const n={id:uid(),title:roadmapText('Новая заметка'),text:'',color:noteColors[0],x:nx,y:ny,linkedModule:linkedModule||null};
 personal.notes.push(n);savePersonal();selectPersonalNote(n.id);focus(n.x+136,n.y+75,Math.max(scale,.8));$('personalNoteTitle')?.focus();$('personalNoteTitle')?.select();
}
function selectPersonalNote(id){if(!personal.notes.some(n=>n.id===id))return;selectedPersonalNote=id;selectedSkill=null;$('detail').scrollTop=0;refresh();}
function renderPersonalDetail(){
 const n=personal.notes.find(note=>note.id===selectedPersonalNote);if(!n){selectedPersonalNote=null;return false;}
 const owner='note:'+n.id;
 $('details').innerHTML=roadmapText('<div class="detail-top"><span>Личная нода</span><button id="locatePersonal" class="locate">⌖ На карте</button></div><h2>Заметка</h2><label class="personal-label" for="personalNoteTitle">Заголовок</label><input id="personalNoteTitle" class="personal-input" value="')+esc(n.title)+roadmapText('" maxlength="160"><label class="personal-label" for="personalNoteText">Текст</label><textarea id="personalNoteText" rows="8" placeholder="Твоя заметка…">')+esc(n.text)+roadmapText('</textarea><label class="personal-label">Цвет ноды</label><div class="note-colors">')+noteColors.map(c=>'<button style="--swatch:'+c+roadmapText('" aria-label="Цвет ')+c+'" data-note-color="'+c+'" class="'+(n.color===c?'active':'')+'"></button>').join('')+roadmapText('</div><label class="personal-label" for="noteLink">Привязать к учебной ноде</label><select id="noteLink" class="personal-input"><option value="">Без привязки</option>')+roadmap.map(m=>'<option value="'+m.id+'" '+(n.linkedModule===m.id?'selected':'')+'>'+esc(m.title)+'</option>').join('')+'</select>'+personalPanel(owner,false)+roadmapText('<button id="deleteNote" class="personal-danger">Удалить личную заметку</button><p class="personal-empty">Учебные ноды защищены. Перетаскивай заметку за верхнюю панель.</p>');
 const update=()=>{n.title=$('personalNoteTitle').value;n.text=$('personalNoteText').value;savePersonal();renderPersonalNodes();renderPersonalNav();};
 $('personalNoteTitle').oninput=update;$('personalNoteText').oninput=update;
 $('details').querySelectorAll('[data-note-color]').forEach(b=>b.onclick=()=>{n.color=b.dataset.noteColor;savePersonal();renderPersonalNodes();renderPersonalNav();$('details').querySelectorAll('[data-note-color]').forEach(a=>a.classList.toggle('active',a.dataset.noteColor===n.color));});
 $('noteLink').onchange=e=>{n.linkedModule=e.target.value||null;savePersonal();renderPersonalNodes();};
 $('locatePersonal').onclick=()=>focus(n.x+136,n.y+75,.85);
 $('deleteNote').onclick=async()=>{
  if(!confirm(roadmapText('Удалить личную заметку «')+(n.title||roadmapText('Без названия'))+roadmapText('» и её вложения?')))return;
  try{
   const ids=ownerFiles(owner).map(f=>f.id);if(ids.length)await dbWrite([],ids);
   attachments=attachments.filter(f=>f.owner!==owner);personal.notes=personal.notes.filter(note=>note.id!==n.id);delete personal.journals[owner];savePersonal();selectedPersonalNote=null;renderPersonalNodes();renderPersonalNav();openModule(n.linkedModule||selectedNode);toast(roadmapText('Заметка удалена'));
  }catch{toast(roadmapText('Не удалось удалить заметку с вложениями.'),true);}
 };
 bindPersonalPanel(owner,false);return true;
}
/* Marker strokes use world coordinates so zoom/pan do not move annotations. */
function worldPoint(e){const rect=graph.getBoundingClientRect();return {x:Math.round((e.clientX-rect.left-x)/scale*10)/10,y:Math.round((e.clientY-rect.top-y)/scale*10)/10};}
function smoothStroke(points){
 if(!points.length)return '';
 let d='M '+points[0].x+' '+points[0].y;
 if(points.length===1)return d+' l .01 0';
 for(let i=1;i<points.length-1;i++){const p=points[i],q=points[i+1];d+=' Q '+p.x+' '+p.y+' '+(p.x+q.x)/2+' '+(p.y+q.y)/2;}
 const end=points.at(-1);return d+' L '+end.x+' '+end.y;
}
function renderInk(){
 $('inkLayer').innerHTML=personal.strokes.map(stroke=>'<path d="'+smoothStroke(stroke.points)+'" stroke="'+stroke.color+'" stroke-width="'+stroke.width+'" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".72"/>').join('');
}
function setInkMode(mode){
 inkMode=mode;graph.classList.toggle('inking',mode!=='off');graph.classList.toggle('erasing',mode==='erase');
 $('inkTools').hidden=mode==='off';$('inkTools').style.top=(document.querySelector('.toolbar').offsetTop+document.querySelector('.toolbar').offsetHeight+7)+'px';$('markerToggle').classList.toggle('active-tool',mode!=='off');
 $('penMode').classList.toggle('active-tool',mode==='draw');$('eraserMode').classList.toggle('active-tool',mode==='erase');
}
function pointDistance(p,a,b){
 const dx=b.x-a.x,dy=b.y-a.y,len=dx*dx+dy*dy;
 const t=len?Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/len)):0;
 return Math.hypot(p.x-(a.x+t*dx),p.y-(a.y+t*dy));
}
function eraseAt(p){
 const removed=[];
 personal.strokes=personal.strokes.filter(stroke=>{
  const radius=stroke.width/2+12/scale,hit=stroke.points.some((a,i)=>pointDistance(p,a,stroke.points[i+1]||a)<=radius);
  if(hit)removed.push(stroke);return !hit;
 });
 if(removed.length){erasedStrokeBatch.push(...removed);renderInk();}
}
function pushUndo(action){undoInk.push(action);if(undoInk.length>50)undoInk.shift();}
function finishInk(e){
 if(drawingPointer!==e.pointerId)return;
 e.stopImmediatePropagation();drawingPointer=null;
 if(activeStroke){pushUndo({kind:'add',id:activeStroke.id});activeStroke=null;}
 if(erasedStrokeBatch.length){pushUndo({kind:'remove',strokes:[...erasedStrokeBatch]});erasedStrokeBatch=[];}
 savePersonal();renderInk();mini();
}
function undoDrawing(){
 const action=undoInk.pop();if(!action){toast(roadmapText('Нет действий для отмены'));return;}
 if(action.kind==='add')personal.strokes=personal.strokes.filter(s=>s.id!==action.id);
 else personal.strokes.push(...action.strokes);
 savePersonal();renderInk();mini();
}
function bindInkControls(){
 $('markerToggle').onclick=()=>{showGraph();setInkMode(inkMode==='off'?'draw':'off');};
 $('penMode').onclick=()=>setInkMode('draw');$('eraserMode').onclick=()=>setInkMode('erase');
 $('markerColor').oninput=e=>{inkColor=e.target.value;setInkMode('draw');};
 $('markerWidth').oninput=e=>{inkWidth=+e.target.value;$('markerWidthValue').textContent=inkWidth;};
 $('inkUndo').onclick=undoDrawing;
 $('inkClear').onclick=()=>{if(personal.strokes.length&&confirm(roadmapText('Удалить все линии маркера? Заметки и учебные ноды сохранятся.'))){pushUndo({kind:'remove',strokes:[...personal.strokes]});personal.strokes=[];savePersonal();renderInk();mini();}};
 $('inkClose').onclick=()=>setInkMode('off');
 graph.addEventListener('pointerdown',e=>{
  if(inkMode==='off'||e.button!==0)return;e.preventDefault();e.stopImmediatePropagation();
  drawingPointer=e.pointerId;graph.setPointerCapture(e.pointerId);const p=worldPoint(e);
  if(inkMode==='draw'){activeStroke={id:uid(),color:inkColor,width:inkWidth,points:[p]};personal.strokes.push(activeStroke);renderInk();}
  else{erasedStrokeBatch=[];eraseAt(p);}
 },true);
 graph.addEventListener('pointermove',e=>{
  if(drawingPointer!==e.pointerId)return;e.preventDefault();e.stopImmediatePropagation();const p=worldPoint(e);
  if(activeStroke){const last=activeStroke.points.at(-1);if(Math.hypot(last.x-p.x,last.y-p.y)>1/scale){activeStroke.points.push(p);renderInk();}}
  else if(inkMode==='erase')eraseAt(p);
 },true);
 graph.addEventListener('pointerup',finishInk,true);graph.addEventListener('pointercancel',finishInk,true);
 graph.addEventListener('click',e=>{if(inkMode!=='off'){e.preventDefault();e.stopImmediatePropagation();}},true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&inkMode!=='off'&&!$('examDialog').open){setInkMode('off');}if(inkMode!=='off'&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&!e.target.closest('input,textarea,select')){e.preventDefault();undoDrawing();}});
}
function personalExtent(){
 let minX=0,minY=0,maxX=bounds.w,maxY=bounds.h;
 for(const n of personal.notes){minX=Math.min(minX,n.x-60);minY=Math.min(minY,n.y-60);maxX=Math.max(maxX,n.x+332);maxY=Math.max(maxY,n.y+210);}
 for(const s of personal.strokes)for(const p of s.points){minX=Math.min(minX,p.x-40);minY=Math.min(minY,p.y-40);maxX=Math.max(maxX,p.x+40);maxY=Math.max(maxY,p.y+40);}
 return {minX,minY,w:maxX-minX,h:maxY-minY};
}
function blobBase64(blob){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]||'');reader.onerror=()=>reject(reader.error);reader.readAsDataURL(blob);});}
async function personalBackup(){
 if(attachmentDb)attachments=await dbRead();
 const snapshot=structuredClone(personal);
 const files=await Promise.all(attachments.filter(f=>validOwner(f.owner,snapshot.notes)).map(async f=>({id:f.id,owner:f.owner,name:f.name,size:f.size,type:f.type,created:f.created,data:await blobBase64(f.blob)})));
 return {personal:snapshot,attachments:files};
}
function validOwner(owner,notes){
 if(typeof owner!=='string')return false;
 const [kind,id]=owner.split(':');
 return kind==='module'?Object.hasOwn(moduleById,id):kind==='skill'?Object.hasOwn(byId,id):kind==='note'?notes.some(n=>n.id===id):false;
}
function normalizePersonal(data){
 if(!data||typeof data!=='object')return {notes:[],journals:{},strokes:[]};
 const notes=(Array.isArray(data.notes)?data.notes:[]).filter(n=>n&&typeof n.id==='string'&&/^[a-zA-Z0-9_-]+$/.test(n.id)&&Number.isFinite(n.x)&&Number.isFinite(n.y)).map(n=>({id:n.id,title:String(n.title||'').slice(0,160),text:String(n.text||''),color:noteColors.includes(n.color)?n.color:noteColors[0],x:n.x,y:n.y,linkedModule:Object.hasOwn(moduleById,n.linkedModule)?n.linkedModule:null}));
 const journals={};for(const [owner,j] of Object.entries(data.journals||{}))if(j&&validOwner(owner,notes))journals[owner]={text:String(j.text||''),links:String(j.links||'')};
 const strokes=(Array.isArray(data.strokes)?data.strokes:[]).filter(s=>s&&typeof s.id==='string'&&/^[a-zA-Z0-9_-]+$/.test(s.id)&&/^#[0-9a-f]{6}$/i.test(s.color)&&Number.isFinite(s.width)&&s.width>0&&s.width<=100&&Array.isArray(s.points)).map(s=>({id:s.id,color:s.color,width:s.width,points:s.points.filter(p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y)).map(p=>({x:p.x,y:p.y}))})).filter(s=>s.points.length>0);
 return {notes,journals,strokes};
}
async function mergePersonalBackup(data){
 if(!data.personal&&!data.attachments)return;
 const incoming=normalizePersonal(data.personal),notes=new Map(personal.notes.map(n=>[n.id,n])),strokes=new Map(personal.strokes.map(s=>[s.id,s]));
 incoming.notes.forEach(n=>notes.set(n.id,n));incoming.strokes.forEach(s=>strokes.set(s.id,s));
 const mergedNotes=[...notes.values()],records=[];
 for(const f of Array.isArray(data.attachments)?data.attachments:[]){
  if(!f||typeof f.id!=='string'||typeof f.data!=='string'||!validOwner(f.owner,mergedNotes))continue;
  const bytes=Uint8Array.from(atob(f.data),c=>c.charCodeAt(0)),blob=new Blob([bytes],{type:String(f.type||'application/octet-stream')});
  records.push({id:f.id,owner:f.owner,name:String(f.name||'file'),size:blob.size,type:blob.type,created:Number(f.created)||Date.now(),blob});
 }
 if(records.length){await dbWrite(records);attachments=await dbRead();}
 personal={notes:mergedNotes,journals:{...personal.journals,...incoming.journals},strokes:[...strokes.values()]};savePersonal();
 selectedPersonalNote=null;undoInk.length=0;renderPersonalNodes();renderInk();renderPersonalNav();
}
