// Offline: neueste Fassung aus dem Netz, sonst die gespeicherte
const C='flip-stack-a240f94455',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('flip-stack-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(C),key=q.mode==='navigate'?'./':q,old=await c.match(key),net=fetch(q).then(async r=>{if(r.ok&&!r.redirected)await c.put(key,r.clone());return r});
  if(!old)return net;net.catch(()=>{});return Promise.race([net.then(r=>r.ok?r:old).catch(()=>old),new Promise(f=>setTimeout(()=>f(old),2500))])})())});
