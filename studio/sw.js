const CACHE='screen-play-v1',root=self.registration.scope;
const core=['./','./index.html','./studio.css','./data.js','./studio.js','./app.webmanifest','./assets/bloom.jpg','./assets/icon-192.png','./assets/icon-512.png','./assets/dm.ttf','./assets/anton.ttf'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(core)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('screen-play-')&&k!==CACHE)await caches.delete(k);await clients.claim()})()));
self.addEventListener('fetch',e=>{
 const q=e.request;
 if(q.method!=='GET'||!q.url.startsWith(root)||q.headers.has('Range')||/\.(mp4|pdf)(\?|$)/.test(q.url))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE);
 const key=q.mode==='navigate'?root:q;
 try{const r=await fetch(q,{cache:'no-cache'});if(r.ok&&r.type==='basic')await c.put(key,r.clone()).catch(()=>{});return r}
 catch{return (await c.match(key))||Response.error()}})())
});