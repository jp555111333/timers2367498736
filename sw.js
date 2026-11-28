/* Routine Timer offline support. Change the version to force every device to refresh its saved copy. */
const CACHE='routine-timer-v1';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./fonts/big-shoulders-display-latin-800-normal.woff2','./fonts/figtree-latin-400-normal.woff2','./fonts/figtree-latin-500-normal.woff2','./fonts/figtree-latin-600-normal.woff2','./fonts/figtree-latin-700-normal.woff2'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
function store(req,res){
  if(res&&(res.ok||res.type==='opaque')){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy)).catch(()=>{});}
  return res;
}
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==location.origin)return;
  /* Newest copy when online, saved copy when offline. */
  e.respondWith(
    fetch(req).then(res=>store(req,res)).catch(()=>
      caches.match(req,{ignoreSearch:true}).then(hit=>hit||(req.mode==='navigate'?caches.match('./index.html'):Response.error()))
    )
  );
});
