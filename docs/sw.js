// Offline support. Caches only this app's own files; checked messages are never stored or sent.
const CACHE='scamcheck-8f208fa8fa';
const FILES=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(req.mode==='navigate'){
    // Shared text arrives as ?text=… : always answer from the cached page so it works offline; the query never leaves the phone.
    e.respondWith(caches.match('./index.html').then(r=>r||fetch(req)));return;
  }
  if(url.origin===location.origin){e.respondWith(caches.match(req,{ignoreSearch:true}).then(r=>r||fetch(req)));return;}
  if(/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){
    e.respondWith(caches.open(CACHE).then(c=>c.match(req).then(r=>r||fetch(req).then(res=>{c.put(req,res.clone());return res}).catch(()=>r))));
  }
});
