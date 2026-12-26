// Работа без интернета: сначала сеть, при её отсутствии сохранённая копия.
const C='drill-v12',F=['./','index.html','data.js','keigo.js','cond.js','jita.js','yari.js','sou.js','hazu.js','joshi.js','texts.js','keigo-texts.js','cond-texts.js','jita-texts.js','yari-texts.js','sou-texts.js','hazu-texts.js','joshi-texts.js','backup.js','lang/zh.js','lang/ko.js','lang/es.js','lang/pt.js','lang/fr.js','lang/ne.js','lang/si.js','lang/vi.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('drill-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
