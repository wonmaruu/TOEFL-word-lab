const CACHE='wordlab-pwa-v1.5.0-'+self.registration.scope;
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./examples-v13-1.js','./examples-v13-2.js','./examples-v13-3.js','./word-expansion-v14.js','./screenshot-words-v141.js','./length-training-v15.js'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('wordlab-pwa-')&&key.endsWith(self.registration.scope)&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
if(req.mode==='navigate'){event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const res=await fetch(req,{cache:'no-store'});if(res.ok){try{await cache.put('./index.html',res.clone());}catch(e){console.warn(e);}}return res;}catch(e){return (await cache.match('./index.html'))||Response.error();}})());return;}
event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(req))||fetch(req)));});
