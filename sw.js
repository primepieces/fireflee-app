const C='fireflee-start',D=['./','manifest.json','icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(D.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url),W=new URL('./',self.location).pathname;if(q.method!=='GET'||u.origin!==self.location.origin)return;
  const k=u.pathname===W||u.pathname===W+'index.html'?'./':D.find(d=>d!=='./'&&u.pathname===W+d);if(!k)return;
  e.respondWith((async()=>{const c=await caches.open(C);const netz=fetch(new Request(q.url,{cache:'no-cache'})).then(async r=>{if(r.ok)await c.put(k,r.clone());return r});netz.catch(()=>{});

    const alt=new Promise(r=>setTimeout(async()=>{const a=await c.match(k);if(a)r(a)},5000));try{return await Promise.race([netz,alt])}catch(x){const a=await c.match(k);if(a)return a;throw x}})())});
