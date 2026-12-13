const CACHE = 'wordlab-pwa-v1.1-'+self.registration.scope;
const ASSETS = ['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install', event => {event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('wordlab-pwa-')&&key.endsWith(self.registration.scope)&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
if(req.mode==='navigate'){event.respondWith(fetch(req).then(async res=>{if(res.ok){const cache=await caches.open(CACHE);await cache.put('./index.html',res.clone());}return res;}).catch(()=>caches.open(CACHE).then(cache=>cache.match('./index.html'))));return;}
event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(req))||fetch(req)));});
