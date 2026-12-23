// Con internet carga siempre la última versión; sin internet, la guardada
const C='suscripciones-1',A=['./','manifest.webmanifest','icon-180.png','icon-192.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const save=r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r};
  if(/fonts\.(googleapis|gstatic)\.com/.test(e.request.url))e.respondWith(caches.match(e.request).then(h=>h||fetch(e.request).then(save)));
  else if(new URL(e.request.url).origin===location.origin)e.respondWith(fetch(e.request,{cache:'no-cache'}).then(save).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(h=>h||caches.match('./'))));
});
// Avisos de cobro
addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}
  e.waitUntil(registration.showNotification(d.title||'Próximo cobro',{body:d.body||'Abre la app para verlo.',tag:d.tag,icon:'icon-192.png'}))});
addEventListener('notificationclick',e=>{e.notification.close();
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(w=>w[0]?w[0].focus():clients.openWindow('./')))});
