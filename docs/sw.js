// Offline support. Caches only this app's own files; checked messages are never stored or sent.
const CACHE='scamcheck-5a1593a117';
const FILES=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./icons/apple-touch-icon.png'];
// r10c: the page text for each language but English is in lang/<code>.js. Each is kept here the first time it is used
// (only a file made for this version: it names the version), and then comes from here, also without internet.
const LANGFILE=/\/lang\/[a-z]{2}\.js$/,TAG='"5a1593a117"';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(req.mode==='navigate'){
    // Shared text arrives as ?text=… : always answer from the cached page so it works offline; the query never leaves the phone.
    e.respondWith(caches.match('./index.html').then(r=>r||fetch(req)));return;
  }
  if(url.origin===location.origin&&LANGFILE.test(url.pathname)){
    e.respondWith(caches.open(CACHE).then(c=>c.match(req,{ignoreSearch:true}).then(r=>r||fetch(req).then(res=>{
      if(!res.ok)return res;
      return res.clone().text().then(t=>t.indexOf(TAG)>=0?c.put(req,res.clone()).then(()=>res,()=>res):res,()=>res);
    }))));return;
  }
  if(url.origin===location.origin){e.respondWith(caches.match(req,{ignoreSearch:true}).then(r=>r||fetch(req)));return;}
  if(/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){
    e.respondWith(caches.open(CACHE).then(c=>c.match(req).then(r=>r||fetch(req).then(res=>{c.put(req,res.clone());return res}).catch(()=>r))));
  }
});
