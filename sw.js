const V="rutina-v2";
const FILES=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","img/lunes.jpg","img/martes.jpg","img/miercoles.jpg","img/jueves.jpg","img/viernes.jpg","img/plan.jpg","img/hoja.jpg","img/B-lunes.jpg","img/B-martes.jpg","img/B-miercoles.jpg","img/B-jueves.jpg","img/B-viernes.jpg","img/B-plan.jpg","img/hoja-B.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match("index.html"))))});
