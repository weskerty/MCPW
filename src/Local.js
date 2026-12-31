import{PU_CADA,PU_FIN}from'../lib/Pulso.js';
function LO1(o){
  const id=Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,'0')).join(''),G=new Map();let c=null,cod='',pu=false;
  const E=(k,...a)=>o[k]?.(...a),D=(p,d)=>setTimeout(()=>c?.postMessage({f:id,t:p,d}),30+Math.random()*50);
  const iv=PU_CADA(()=>{c?.postMessage({f:id,v:1});const t=Date.now();G.forEach((v,p)=>{if(t-v>4000){G.delete(p);E('sale',p);}});},700);
  const R={get yo(){return id;},get sala(){return cod;},get host(){return[...G.keys()].every(p=>id<p);},get publica(){return pu;},get gente(){return[...G.keys()].map(id=>({id,directo:true,ms:50}));},
    async entrar(x,p){c?.close();cod=x;pu=x==='LOCAL'||!!p;c=new BroadcastChannel('duelo'+x+(pu?o.v||'':''));c.onmessage=({data:m})=>{if(m.x){if(G.delete(m.f))E('sale',m.f);return;}const n=!G.has(m.f);if(n&&G.size>=o.max-1)return;G.set(m.f,Date.now());if(n){c?.postMessage({f:id,v:1});E('entra',m.f);}if(m.d&&(!m.t||m.t===id))E('dato',m.f,m.d);};c.postMessage({f:id,v:1});E('sala',x);},
    jugar(){pu=true;return R.entrar('LOCAL');},todos(d){D(0,d);},a(p,d){D(p,d);},rapido(){},fija(){},salir(){},fin(){PU_FIN(iv);c?.postMessage({f:id,x:1});c?.close();c=null;cod='';}};
  addEventListener('pagehide',R.fin);return R;
}
export const LO_B={RD1:LO1,VZ1:()=>({MU:new Set(),on:false,une(){},lugar(){},habla:()=>false,abre:async()=>null,calla(){},fin(){}})};
