/* Cow-Calf Records offline helper: keeps the app on the phone so it opens with no signal. */
const V='cowcalf-20261209195749';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
function fresh(req){return new Promise((res,rej)=>{const t=setTimeout(()=>rej(new Error('slow')),4000);fetch(req).then(r=>{clearTimeout(t);if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(req,c))}res(r)},e=>{clearTimeout(t);rej(e)})})}
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const u=new URL(req.url);
  if(u.origin===location.origin){e.respondWith(fresh(req).catch(()=>caches.match(req,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));return}
  if(/(^|\.)fonts\.(googleapis|gstatic)\.com$|(^|\.)cdnjs\.cloudflare\.com$/.test(u.hostname)){
    e.respondWith(caches.match(req).then(r=>r||fetch(req).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(req,c));return n})))}});