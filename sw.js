// Offline cache. Page: network with a 3 s timeout, then cache. Other files: cache first.
// Only successful responses are cached, so an error page can never replace a good copy.
const C='douceglycemie-v6';
const FILES=['./','index.html','manifest.json','icon.svg','icon-180.png','icon-512.png','urbanist.woff2','vendor/jspdf.umd.min.js','vendor/jspdf.plugin.autotable.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
function fromNetwork(req){
  return fetch(req).then(r=>{ if(r.ok){ const cp=r.clone(); caches.open(C).then(c=>c.put(req,cp)); } return r; });
}
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET' || new URL(req.url).origin!==location.origin) return;
  if(req.mode==='navigate'){
    e.respondWith(new Promise(resolve=>{
      let done=false;
      const fallback=()=>caches.match(req).then(r=>r||caches.match('index.html'));
      const t=setTimeout(()=>fallback().then(r=>{ if(r && !done){ done=true; resolve(r); } }),3000);
      fromNetwork(req).then(r=>{
        if(done) return;
        if(r.ok){ done=true; clearTimeout(t); resolve(r); }
        else fallback().then(c=>{ if(!done){ done=true; clearTimeout(t); resolve(c||r); } });
      }).catch(()=>fallback().then(c=>{ if(!done){ done=true; clearTimeout(t); resolve(c||Response.error()); } }));
    }));
    return;
  }
  e.respondWith(caches.match(req).then(c=>{ const n=fromNetwork(req).catch(()=>c); return c||n; }));
});
