const V='s-360af7308d';
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('s-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;const p=e.request.mode==='navigate'?new URL('./index.html',registration.scope).href:u.href.split(/[?#]/)[0];
e.respondWith(caches.open(V).then(async c=>await c.match('fertig')?c.match(p):null).then(r=>r||fetch(e.request)))});
