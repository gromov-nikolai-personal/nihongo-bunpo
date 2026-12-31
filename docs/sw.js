// Работа без интернета: сначала сеть, при её отсутствии сохранённая копия.
const C='drill-v52',F=['./','index.html','data.js','keigo.js','cond.js','jita.js','yari.js','sou.js','hazu.js','joshi.js','giongo.js','kanji.js','texts.js','keigo-texts.js','cond-texts.js','jita-texts.js','yari-texts.js','sou-texts.js','hazu-texts.js','joshi-texts.js','backup.js','voice.js','events.js','lang/zh.js','lang/ko.js','lang/es.js','lang/pt.js','lang/fr.js','lang/ne.js','lang/si.js','lang/vi.js','lang/bn.js','lang/my.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'}))))
 // переводы предложений хранятся только для выбранных языков: обновляем те, что уже были
 .then(async()=>{const u=new Set((await Promise.all((await caches.keys()).map(async k=>(await(await caches.open(k)).keys()).map(r=>r.url.split('?')[0])))).flat().filter(x=>/\/tr\/\w+\.js$/.test(x))),c=await caches.open(C);await Promise.all([...u].map(x=>c.add(new Request(x,{cache:'reload'})).catch(()=>{})))})
 .then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('drill-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
 // сверяем с сервером, чтобы не смешать файлы разных версий; в кэше адрес без ?v=
 e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request.url.split('?')[0],k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
