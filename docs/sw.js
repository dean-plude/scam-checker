// Offline support. Caches only this app's own files; checked messages are never stored or sent.
const CACHE='scamcheck-56e23b7bc2';
const FILES=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./icons/apple-touch-icon.png'];
// r10c: the page text for each language but English is in lang/<code>.js. Each is kept here the first time it is used
// (only a file made for this version: it names the version), and then comes from here, also without internet.
// r11c: the file now also has that language's warning-sign texts. When a new version installs, it also fetches its own
// file for each language an older version had kept (the languages this phone uses), so an update doesn't leave the
// phone without its language offline. That is best effort: a file it can't get now is fetched the next time it's used.
// r14: the language files now also hold each language's warning-sign patterns, so a message written in a language is
// checked fully only once that language's file is in. So the service worker now keeps every language's file when it
// installs (best effort: one it can't get now is fetched, and kept, the first time it's needed), and the app works
// without internet in every language once installed.
const LANGFILE=/\/lang\/([a-z]{2})\.js$/,TAG='"56e23b7bc2"',LANGS=["es","vi","zh","tl","ko","pt","ru","ar","ht","hi","fr","de","ja","id","it","pl"];
function keepLangs(c){
  return Promise.all(LANGS.map(code=>{const u=new URL('./lang/'+code+'.js?v=56e23b7bc2',location.href).href;
      return fetch(u).then(res=>res.ok?res.clone().text().then(t=>t.indexOf(TAG)>=0?c.put(u,res):0):0).catch(()=>{})}))
  .catch(()=>{});
}
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES).then(()=>keepLangs(c))).then(()=>self.skipWaiting()))});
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
