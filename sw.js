/* Mise à jour MANUELLE : l'app est servie depuis le cache et ne change que si l'utilisateur accepte (la page réécrit alors le cache). */
/* V = nom du cache. Le CHANGER force UNE mise à jour automatique pour tout le monde (réservé aux cas exceptionnels). Ne pas y toucher pour une version normale. */
const V='elisitra-app-2',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png','icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(async c=>{for(const u of F){if(!await c.match(u))await c.add(new Request(u,{cache:'reload'}))}}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('elisitra-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET'||u.origin!=location.origin||u.pathname.endsWith('/version.json')||u.searchParams.has('__net'))return;e.respondWith(caches.open(V).then(c=>c.match(q,{ignoreSearch:q.mode=='navigate'}).then(r=>r||fetch(q).then(n=>{if(n.ok)c.put(q,n.clone());return n}).catch(()=>q.mode=='navigate'?c.match('index.html'):Response.error()))))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||new URL(q.url).origin!=location.origin)return;e.respondWith(fetch(q,{cache:'no-cache'}).then(n=>{if(n.ok){const k=n.clone();caches.open(V).then(c=>c.put(q,k))}return n}).catch(()=>caches.match(q).then(r=>r||(q.mode=='navigate'?caches.match('index.html'):Response.error()))))});

/* ===== Rappels de tâches (1.2.17) : lit le calendrier des rappels écrit par la page (IndexedDB elisitra-rem) ===== */
const rdb=()=>new Promise((ok,ko)=>{const r=indexedDB.open('elisitra-rem',1);r.onupgradeneeded=()=>['s','f','c'].forEach(n=>r.result.createObjectStore(n));r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)});
const rtx=(st,mode,fn)=>rdb().then(d=>new Promise((ok,ko)=>{const t=d.transaction(st,mode);let r;t.oncomplete=()=>ok(r);t.onabort=t.onerror=()=>ko(t.error);fn(t,v=>{r=v})}));
const claim=key=>rtx('f','readwrite',(t,set)=>{const s=t.objectStore('f'),g=s.get(key);g.onsuccess=()=>{if(g.result===undefined){s.put(Date.now(),key);set(true)}else set(false)}});
const getList=()=>rtx('s','readonly',(t,set)=>{const g=t.objectStore('s').get('list');g.onsuccess=()=>set(g.result||[])});
const putList=l=>rtx('s','readwrite',t=>{t.objectStore('s').put(l,'list')});
const addCmd=c=>rtx('c','readwrite',t=>{t.objectStore('c').add(c)});
const cfg=()=>rtx('s','readonly',(t,set)=>{const g=t.objectStore('s').get('cfg');g.onsuccess=()=>set(g.result||null)});
const srv=async(path,body)=>{try{const c=await cfg();if(!c)return;const sub=await self.registration.pushManager.getSubscription();if(!sub)return;await fetch(c.api+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({sub:sub.toJSON(),...body}),keepalive:true})}catch{}};
const notify=e=>self.registration.showNotification(e.title,{body:e.body,tag:e.tag,icon:'icon-192.png',badge:'icon-192.png',data:{rm:1,id:e.id,a:e.a},actions:[{action:'done',title:e.a[0]},{action:'snz',title:e.a[1]}]});
async function remCheck(){
  const cs=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  if(cs.some(c=>c.visibilityState=='visible'))return; /* l'application ouverte s'en occupe */
  if(self.Notification&&Notification.permission!='granted')return;
  const now=Date.now();
  for(const e of await getList()){
    if(e.at>now)continue;
    if(!await claim(e.key))continue;
    if(now-e.at>(e.k=='late'?864e5:432e5))continue;
    await notify(e)}}
/* Web Push : le serveur e-Lisitra envoie le rappel à l'heure, application fermée */
self.addEventListener('push',e=>e.waitUntil((async()=>{
  let d={};try{d=e.data.json()}catch{}
  const cs=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  if(cs.some(c=>c.visibilityState=='visible')){cs.forEach(c=>c.postMessage({type:'rm-check'}));return}
  await notify({title:d.title||'e-Lisitra',body:d.body||'',tag:d.tag||'rm',id:d.id,a:d.a&&d.a.length==2?d.a:['Terminer','Reporter 1 h']})})()));
self.addEventListener('periodicsync',e=>{if(e.tag=='elisitra-reminders')e.waitUntil(remCheck())});
self.addEventListener('message',e=>{if(e.data&&e.data.type=='rm-check')e.waitUntil(remCheck())});
self.addEventListener('notificationclick',e=>{
  const n=e.notification,d=n.data||{};n.close();
  e.waitUntil((async()=>{
    const act=e.action,cs=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    if(d.rm&&(act=='done'||act=='snz')){
      const until=Date.now()+36e5;
      await addCmd({op:act,id:d.id,until});
      let l=await getList();l=l.filter(x=>x.id!=d.id);
      if(act=='snz')l.push({key:d.id+':snz:'+until,id:d.id,k:'snz',at:until,title:n.title,body:n.body,tag:'t'+d.id+'snz',a:d.a});
      await putList(l);
      if(act=='done')await srv('/cancel',{id:d.id});else await srv('/snooze',{id:d.id,until,title:n.title,body:n.body,tag:'t'+d.id+'snz',a:d.a});
      cs.forEach(c=>c.postMessage({type:'rm-cmd'}));
      return}
    const c=cs[0];
    if(c){await c.focus();c.postMessage({type:'rm-cmd'})}else await self.clients.openWindow('./')})())});
