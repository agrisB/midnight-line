// Midnight line — keeps the app working offline. Bump VERSION after changing any file.
const VERSION='midnight-line-v9';
const FILES=["./", "index.html", "zones.json", "world.json", "manifest.webmanifest", "fonts/manrope-latin.woff2", "fonts/manrope-latin-ext.woff2", "icons/icon-v2-192.png", "icons/icon-v2-512.png", "icons/maskable-v2-512.png", "icons/apple-touch-icon-v2.png", "icons/favicon-v2.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.open(VERSION).then(async c=>{
    const hit=await c.match(r,{ignoreSearch:true});
    const net=fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}).catch(()=>hit);
    return hit||net;   // cached copy first, refreshed in the background
  }));
});
