const base=self.registration.scope, cacheName='tc-v4-shell-device-link-1';
const shell=['./','./index.html','./config.js','./logo.webp','./icon-180.png','./icon-192.png','./icon-512.png','./manifest.webmanifest'].map(s=>new URL(s,base).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(c=>c.addAll(shell)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
  const r=event.request;
  if(r.method!=='GET'||!shell.includes(r.url))return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    try{
      const result=await fetch(r,{cache:'no-cache'});
      if(result.ok&&!result.redirected)await cache.put(r,result.clone());
      return result;
    }catch(e){return (await cache.match(r))||Response.error();}
  })());
});
