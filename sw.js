/* 인터넷이 없을 때도 열리게 마지막으로 연 파일을 기기에 남겨 둠. 인터넷이 되면 늘 새 파일을 먼저 받고, 3초 안에 답이 없으면 남겨 둔 것을 엶 */
const C="chongron-1", keyOf=u=>{ const x=new URL(u); x.search=x.hash=""; return x.href; };
addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>Promise.all(["./","index.html.bin"].map(u=>c.add(new Request(u,{cache:"no-cache"})).catch(()=>{})))).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(clients.claim()));
addEventListener("fetch",e=>{ const q=e.request; if(q.method!=="GET"||!q.url.startsWith(registration.scope)) return;
  const k=keyOf(q.url); let put; const net=fetch(q,{cache:"no-cache"}).then(r=>{ if(r.ok){ const d=r.clone(); put=caches.open(C).then(c=>c.put(k,d)).catch(()=>{}); } return r; });
  e.waitUntil(net.then(()=>put,()=>{}));
  e.respondWith((async()=>{ const old=await (await caches.open(C)).match(k); return old?Promise.race([net.catch(()=>old),new Promise(z=>setTimeout(()=>z(old),3000))]):net; })()); });
