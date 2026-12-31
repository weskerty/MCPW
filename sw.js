importScripts('lista.js');
const L=self.LS,B=new URL('./',location).href,N=new URL(B).pathname.split('/')[1]||'juego',T=N+'-nueva',TG='partida'+new URL(B).pathname,ES=/\.(html|css|js|mjs|json|ttf|woff2)$|^recursos\/(laminas|suelo|ui)\//;
let AL=new AbortController();
const HA=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',b),0,8)].map(x=>x.toString(16).padStart(2,'0')).join('');
const LI=async c=>(await(await c.match(B+'lista'))?.json())||{};
const BA=async(c,p)=>{const r=await fetch(B+p,{cache:'no-cache',signal:AL.signal}),k=r.clone();if(r.status!==200||await HA(await r.arrayBuffer())!==L[p])throw new Error('Error Archivo '+p);await c.put(B+p,k);};
const VA=async(l,n,f)=>{l=l.slice();await Promise.all(Array.from({length:n},async()=>{while(l.length)await f(l.pop());}));};
const TI=async c=>new Set((await c.keys()).map(q=>q.url.slice(B.length)));
addEventListener('install',e=>e.waitUntil((async()=>{
  await caches.delete(T);const c=await caches.open(N),t=await caches.open(T),a=await LI(c),q=await TI(c);
  await VA(Object.keys(L).filter(p=>q.has(p)?a[p]!==L[p]:ES.test(p)),6,p=>BA(t,p));
})()));
addEventListener('activate',e=>e.waitUntil((async()=>{
  const c=await caches.open(N),t=await caches.open(T),a=await LI(c);
  for(const p of await TI(c))if(p!=='lista'&&a[p]!==L[p])await c.delete(B+p);
  for(const q of await t.keys())await c.put(q,await t.match(q));
  await c.put(B+'lista',new Response(JSON.stringify(L)));await caches.delete(T);await clients.claim();
})()));
addEventListener('message',e=>{
  if(e.data==='ya')skipWaiting();
  if(e.data==='basta')AL.abort();
  if(e.data?.av)e.waitUntil(registration.showNotification(String(e.data.av).slice(0,40),{body:String(e.data.x||'').slice(0,90),icon:B+'recursos/pwa/icono-192.png',badge:B+'recursos/pwa/icono-192.png',tag:TG,renotify:true,vibrate:[120,60,120],data:e.source?.id}));
  if(e.data==='todo')e.waitUntil((async()=>{if(AL.signal.aborted)AL=new AbortController();const c=await caches.open(N),q=await TI(c);await VA(Object.keys(L).filter(p=>!q.has(p)&&!/^recursos\/(fondos\/|sonidos\/musica([2-9]|\d\d))|^emotes\/(?!emotes\.json)/.test(p)),3,p=>BA(c,p).catch(()=>{}));})());
});
addEventListener('notificationclick',e=>{
  if(e.notification.tag!==TG)return;e.notification.close();
  e.waitUntil((async()=>{const l=(await clients.matchAll({type:'window',includeUncontrolled:true})).filter(c=>c.url.startsWith(B)),c=l.find(c=>c.id===e.notification.data)||l[0];return c?c.focus():clients.openWindow(B);})());
});
const PA=async(q,r)=>{const m=/bytes=(\d+)-(\d*)/.exec(q.headers.get('range')||'');if(!m)return r;const b=await r.blob(),s=+m[1],f=Math.min(m[2]?+m[2]:b.size-1,b.size-1);return new Response(b.slice(s,f+1,b.type),{status:206,headers:{'Content-Type':b.type||'audio/mpeg','Content-Range':`bytes ${s}-${f}/${b.size}`,'Content-Length':f+1-s,'Accept-Ranges':'bytes'}});};
const SI=async(e,p)=>{
  const c=await caches.open(N);let r=await c.match(B+p);if(r)return PA(e.request,r);
  r=await fetch(B+p,{cache:'no-cache'});if(r.status!==200)return r;
  const k=r.clone(),b=await r.arrayBuffer();if(await HA(b)===L[p])e.waitUntil(c.put(B+p,k).catch(()=>{}));return PA(e.request,new Response(b,{headers:{'Content-Type':r.headers.get('Content-Type')||''}}));
};
addEventListener('fetch',e=>{
  const q=e.request,u=q.url.split(/[?#]/)[0],p=u===B?'index.html':u.slice(B.length);if(q.method!=='GET'||!u.startsWith(B)||!L[p])return;
  e.respondWith((async()=>{
    if(q.mode==='navigate'&&registration.waiting&&(await clients.matchAll({type:'window'})).length<2){registration.waiting.postMessage('ya');return new Response('',{headers:{Refresh:'0'}});}
    return SI(e,p);
  })().catch(()=>fetch(q)));
});
