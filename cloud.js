/* Account sync stores independent items, so edits to different notes or skills
   on separate devices don't overwrite an entire account snapshot. */
(() => {
 const config=window.ROADMAP_FIREBASE_CONFIG;
 const button=$('accountLogin'),logout=$('accountLogout'),indicator=$('accountStatus');
 let sdk,auth,db,user=null,ready=false,baseline=new Map(),guestState=null,guestFiles=[],unsubscribeItems=null,unsubscribeFiles=null;
 let epoch=0,timer=null,flushPromise=null,fileQueue=Promise.resolve(),applying=false;
 const cacheKey=uid=>'csharp-roadmap-account-v2:'+uid;
 const itemRef=(uid,id)=>sdk.doc(db,'users',uid,'items',id);
 const itemCollection=uid=>sdk.collection(db,'users',uid,'items');
 const filesCollection=uid=>sdk.collection(db,'users',uid,'files');
 const fileRef=(uid,id)=>sdk.doc(db,'users',uid,'files',id);
 const chunkRef=(uid,id,rev,index)=>sdk.doc(db,'users',uid,'files',id,'chunks',rev+'-'+index);
 const MAX_FILE=10*1024*1024,CHUNK=192*1024;
 function stateMap(){
  const m=new Map(),put=(kind,id,value)=>m.set(kind+'_'+encodeURIComponent(id),{kind,id,value:JSON.stringify(value)});
  for(const [id,value] of Object.entries(saved))if(Object.hasOwn(byId,id))put('progress',id,value);
  for(const [id,value] of Object.entries(examChecks))if(Object.hasOwn(examSpecs,id))put('exam',id,value);
  personal.notes.forEach(n=>put('note',n.id,n));
  for(const [id,j] of Object.entries(personal.journals))if(j.text||j.links)put('journal',id,j);
  personal.strokes.forEach(s=>put('stroke',s.id,s));
  return m;
 }
 const equal=(a,b)=>a?.value===b?.value&&a?.kind===b?.kind&&a?.id===b?.id;
 function changedKeys(a,b){return new Set([...a.keys(),...b.keys()].filter(k=>!equal(a.get(k),b.get(k))));}
 function applyMap(m,update=true){
  const nextSaved={},nextChecks={},nextPersonal={notes:[],journals:{},strokes:[]};
  for(const record of m.values()){
   if(!record||typeof record.value!=='string')continue;
   try{
    const {kind,id}=record,v=JSON.parse(record.value);
    if(kind==='progress'&&Object.hasOwn(byId,id)&&Number.isInteger(v)&&v>=0&&v<=4)nextSaved[id]=v;
    else if(kind==='exam'&&Object.hasOwn(examSpecs,id)&&Array.isArray(v))nextChecks[id]=v.filter(i=>Number.isInteger(i)&&i>=0&&i<examSpecs[id].acceptance.length);
    else if(kind==='note'&&v?.id===id)nextPersonal.notes.push(v);
    else if(kind==='stroke'&&v?.id===id)nextPersonal.strokes.push(v);
    else if(kind==='journal'&&v&&typeof id==='string')nextPersonal.journals[id]=v;
   }catch{}
  }
  applying=true;saved=nextSaved;examChecks=nextChecks;personal=normalizePersonal(nextPersonal);
  if(selectedPersonalNote&&!personal.notes.some(n=>n.id===selectedPersonalNote))selectedPersonalNote=null;
  if(update){renderInk();refresh();}
  applying=false;
 }
 function snapshotCache(){
  if(!user)return;
  try{localStorage.setItem(cacheKey(user.uid),JSON.stringify({items:[...stateMap()],baseline:[...baseline]}));}
  catch{setStatus(roadmapText('Локальный кеш заполнен'),true);}
 }
 function readCache(uid){
  try{const c=JSON.parse(localStorage.getItem(cacheKey(uid))||'null');return c?{items:new Map(c.items),baseline:new Map(c.baseline)}:null;}catch{return null;}
 }
 function setStatus(text,error=false){indicator.textContent=text;indicator.classList.toggle('sync-error',error);}
 function remoteMap(snapshot){return new Map(snapshot.docs.map(d=>[d.id,d.data()]));}
 function mergeRemote(incoming){
  const current=stateMap(),dirty=changedKeys(current,baseline),merged=new Map(incoming);
  for(const key of dirty){if(current.has(key))merged.set(key,current.get(key));else merged.delete(key);}
  baseline=incoming;
  if(changedKeys(current,merged).size)applyMap(merged);
  snapshotCache();
  if(dirty.size)schedule();else setStatus(roadmapText('Синхронизировано'));
 }
 function schedule(){
  if(!user||applying)return;snapshotCache();clearTimeout(timer);
  if(ready){setStatus(roadmapText('Сохранение…'));timer=setTimeout(()=>flush().catch(()=>{}),1400);}
 }
 async function flush(){
  if(!user||!ready||applying)return;
  if(flushPromise){await flushPromise;if(changedKeys(stateMap(),baseline).size)return flush();return;}
  clearTimeout(timer);
  const uid=user.uid,version=epoch,current=stateMap(),keys=[...changedKeys(current,baseline)];
  if(!keys.length){setStatus(roadmapText('Синхронизировано'));return;}
  const work=(async()=>{
   try{
    for(let i=0;i<keys.length;i+=200){
     if(epoch!==version)return;
     const batch=sdk.writeBatch(db),part=keys.slice(i,i+200);
     for(const key of part){
      const record=current.get(key),ref=itemRef(uid,key);
      if(record){if(new Blob([record.value]).size>700000)throw Error(roadmapText('Слишком большая заметка или рисунок'));batch.set(ref,{...record,updatedAt:sdk.serverTimestamp()});}
      else batch.delete(ref);
     }
     await batch.commit();
     if(epoch!==version)return;
     for(const key of part){if(current.has(key))baseline.set(key,current.get(key));else baseline.delete(key);}
    }
    snapshotCache();setStatus(roadmapText('Синхронизировано'));
   }catch(error){console.warn('Roadmap sync:',error.code||error.message);snapshotCache();setStatus(roadmapText('Не синхронизировано'),true);throw error;}
  })();
  flushPromise=work;
  try{await work;}finally{if(flushPromise===work)flushPromise=null;}
  if(epoch===version&&changedKeys(stateMap(),baseline).size)schedule();
 }
 function attachItemListener(uid,version){
  unsubscribeItems=sdk.onSnapshot(itemCollection(uid),{includeMetadataChanges:true},snap=>{
   if(epoch!==version||snap.metadata.hasPendingWrites||snap.metadata.fromCache)return;
   mergeRemote(remoteMap(snap));
  },error=>{console.warn('Roadmap state:',error.code);setStatus(roadmapText('Нет связи с облаком'),true);});
 }
 function setAccountUi(){
  button.hidden=!!user;logout.hidden=!user;$('accountMigrate').hidden=!user||(!guestState?.size&&!guestFiles.length);
  $('accountName').hidden=!user;$('accountName').textContent=user?.displayName||user?.email||'Google';
  $('accountName').title=user?.email||'';
 }
 async function enterAccount(next){
  const version=++epoch;
  unsubscribeItems?.();unsubscribeFiles?.();unsubscribeItems=null;unsubscribeFiles=null;clearTimeout(timer);ready=false;
  await personalReady;
  if(epoch!==version)return;
  if(!next){
   if(user){snapshotCache();user=null;storageScope='guest';if(guestState)applyMap(guestState,false);attachments=attachmentDb?await dbRead():[];selectedPersonalNote=null;renderInk();refresh();}
   setAccountUi();setStatus(roadmapText('Локально'));return;
  }
  if(!user){guestState=stateMap();guestFiles=[...attachments];}else snapshotCache();
  user=next;storageScope='account:'+next.uid;setAccountUi();setStatus(roadmapText('Загрузка…'));
  const cache=readCache(next.uid);
  baseline=cache?.baseline||new Map();applyMap(cache?.items||new Map(),false);
  attachments=attachmentDb?await dbRead():[];selectedPersonalNote=null;renderInk();refresh();
  try{
   const snap=await sdk.getDocs(itemCollection(next.uid));
   if(epoch!==version)return;
   ready=true;mergeRemote(remoteMap(snap));attachItemListener(next.uid,version);attachFileListener(next.uid,version);
   if(changedKeys(stateMap(),baseline).size)schedule();
  }catch(error){
   if(epoch!==version)return;
   ready=true;setStatus(roadmapText('Нет связи с облаком'),true);attachItemListener(next.uid,version);attachFileListener(next.uid,version);
   if(changedKeys(stateMap(),baseline).size)schedule();
  }
 }
 function fileMeta(record,rev,count){
  return {owner:record.owner,name:record.name,size:record.size,type:record.type||'',created:record.created||Date.now(),rev,count,updatedAt:sdk.serverTimestamp()};
 }
 async function removeChunks(uid,id,rev,count){
  for(let offset=0;offset<count;offset+=100){
   const batch=sdk.writeBatch(db);
   for(let i=offset;i<Math.min(count,offset+100);i++)batch.delete(chunkRef(uid,id,rev,i));
   await batch.commit();
  }
 }
 async function uploadFile(uid,f){
  if(!(f.blob instanceof Blob))throw Error(roadmapText('Файл недоступен'));
  if(f.blob.size>MAX_FILE)throw Error(roadmapText('Для облака размер одного файла до 10 МБ'));
  const ref=fileRef(uid,f.id),previous=await sdk.getDoc(ref),old=previous.exists()?previous.data():null;
  const rev=uidSafe(),count=Math.max(1,Math.ceil(f.blob.size/CHUNK));let uploaded=0;
  try{
   for(let offset=0;offset<count;offset+=10){
    const batch=sdk.writeBatch(db);
    for(let i=offset;i<Math.min(count,offset+10);i++){
     const content=await blobBase64(f.blob.slice(i*CHUNK,(i+1)*CHUNK));
     batch.set(chunkRef(uid,f.id,rev,i),{content,index:i,rev});
    }
    await batch.commit();uploaded=Math.min(count,offset+10);
   }
   await sdk.setDoc(ref,fileMeta(f,rev,count));f.cloudRev=rev;
  }catch(error){if(uploaded)removeChunks(uid,f.id,rev,uploaded).catch(()=>{});throw error;}
  if(old?.rev&&old.rev!==rev)removeChunks(uid,f.id,old.rev,old.count).catch(()=>{});
 }
 function uidSafe(){return globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);}
 async function removeFile(uid,id){
  const ref=fileRef(uid,id),snap=await sdk.getDoc(ref);if(!snap.exists())return;
  const f=snap.data(),batch=sdk.writeBatch(db);
  for(let i=0;i<f.count;i++)batch.delete(chunkRef(uid,id,f.rev,i));
  batch.delete(ref);await batch.commit();
 }
 async function syncFileChanges(records,deleteIds){
  if(!user)return;
  const uid=user.uid,version=epoch;
  const job=async()=>{
   if(version!==epoch)throw Error(roadmapText('Аккаунт изменился'));
   setStatus(roadmapText('Сохранение файлов…'));
   for(const f of records)await uploadFile(uid,f);
   for(const id of deleteIds)await removeFile(uid,id);
   if(version===epoch)setStatus(roadmapText('Синхронизировано'));
  };
  const pending=fileQueue.then(job,job);fileQueue=pending.catch(()=>{if(version===epoch)setStatus(roadmapText('Ошибка сохранения файлов'),true);});return pending;
 }
 async function downloadFile(uid,id,f){
  const parts=[];
  for(let offset=0;offset<f.count;offset+=10){
   const docs=await Promise.all(Array.from({length:Math.min(10,f.count-offset)},(_,j)=>sdk.getDoc(chunkRef(uid,id,f.rev,offset+j))));
   for(const snap of docs){if(!snap.exists())throw Error(roadmapText('Часть файла отсутствует'));parts.push(Uint8Array.from(atob(snap.data().content),c=>c.charCodeAt(0)));}
  }
  const blob=new Blob(parts,{type:f.type||'application/octet-stream'});
  if(blob.size!==f.size)throw Error(roadmapText('Размер файла не совпадает'));
  return {id,owner:f.owner,name:f.name,size:f.size,type:f.type,created:f.created,cloudRev:f.rev,blob};
 }
 function attachFileListener(uid,version){
  unsubscribeFiles=sdk.onSnapshot(filesCollection(uid),{includeMetadataChanges:true},snap=>{
   if(epoch!==version||snap.metadata.hasPendingWrites||snap.metadata.fromCache)return;
   const remote=new Map(snap.docs.map(d=>[d.id,d.data()]));
   const job=async()=>{
    if(epoch!==version)return;
    const existing=new Map(attachments.map(f=>[f.id,f])),fresh=[];
    for(const [id,f] of remote){
     const current=existing.get(id);
     if(current?.cloudRev===f.rev&&current.blob){fresh.push(current);continue;}
     fresh.push(await downloadFile(uid,id,f));
    }
    if(epoch!==version)return;
    const removed=attachments.filter(f=>!remote.has(f.id)).map(f=>f.id);
    if(attachmentDb)await dbWrite(fresh,removed,true);
    if(epoch!==version)return;
    attachments=fresh;refreshAttachmentList();renderPersonalNodes();
   };
   const pending=fileQueue.then(job,job);fileQueue=pending.catch(error=>{console.warn('Roadmap files:',error.code||error.message);setStatus(roadmapText('Ошибка синхронизации файлов'),true);});
  },()=>setStatus(roadmapText('Нет связи с файлами'),true));
 }
 $('accountMigrate').onclick=async()=>{
  if(!user||!ready||!confirm(roadmapText('Перенести локальный прогресс, заметки и вложения в текущий Google-аккаунт? Существующие записи аккаунта сохранят приоритет.')))return;
  $('accountMigrate').disabled=true;
  try{
   const merged=stateMap();for(const [id,item] of guestState||[])if(!merged.has(id))merged.set(id,item);
   applyMap(merged);schedule();
   const existingIds=new Set(attachments.map(f=>f.id));
   const records=guestFiles.filter(f=>!existingIds.has(f.id)&&validOwner(f.owner,personal.notes)).map(f=>({...f}));
   if(records.length){await dbWrite(records);attachments=Array.from(new Map([...attachments,...records].map(f=>[f.id,f])).values());refreshAttachmentList();renderPersonalNodes();}
   await flush();toast(roadmapText('Локальные данные перенесены в аккаунт'));$('accountMigrate').hidden=true;
  }catch(error){toast(error.message?.includes(roadmapText('10 МБ'))?error.message:roadmapText('Не удалось перенести все данные.'),true);}
  finally{$('accountMigrate').disabled=false;}
 };
 window.roadmapCloud={active:()=>!!user,onStateChanged:schedule,syncFileChanges,maxFileSize:MAX_FILE,flush,waitFiles:()=>fileQueue};
 logout.onclick=async()=>{
  logout.disabled=true;
  try{await Promise.race([Promise.all([flush().catch(()=>{}),fileQueue]),new Promise(resolve=>setTimeout(resolve,4000))]);await sdk.signOut(auth);}
  catch{toast(roadmapText('Не удалось выйти из аккаунта.'),true);}finally{logout.disabled=false;}
 };
 button.onclick=async()=>{
  if(!sdk){toast(roadmapText('Вход ещё не готов.'),true);return;}
  button.disabled=true;
  try{await sdk.signInWithPopup(auth,new sdk.GoogleAuthProvider());}
  catch(error){console.warn('Google sign-in:',error.code);toast(roadmapText('Не удалось войти через Google: ')+(error.code||roadmapText('ошибка')),true);}
  finally{button.disabled=false;}
 };
 window.addEventListener('online',()=>{if(user)schedule();});
 if(!config?.apiKey||location.protocol==='file:'){
  button.disabled=true;button.title=location.protocol==='file:'?roadmapText('Вход доступен на опубликованном сайте'):roadmapText('Не настроен Firebase');setStatus(roadmapText('Локально'));return;
 }
 button.disabled=true;setStatus(roadmapText('Подключение…'));
 import('./vendor/firebase-sdk.js?v=20261228-2').then(firebaseSdk=>{
  sdk=firebaseSdk;
  const app=sdk.initializeApp(config);auth=sdk.getAuth(app);db=sdk.getFirestore(app);
  button.disabled=false;sdk.onAuthStateChanged(auth,next=>enterAccount(next).catch(error=>{console.warn('Account startup:',error);setStatus(roadmapText('Ошибка входа'),true);}));
 }).catch(error=>{console.warn('Firebase SDK:',error);setStatus(roadmapText('Google недоступен'),true);button.disabled=true;});
})();
