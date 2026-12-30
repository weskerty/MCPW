import{RE}from'./recursos.mjs';import fs from 'fs';import{Mundo,MU_LISTO}from'../src/Mundo.js';import'../src/Piel.js';import{RG_ARMAS as AR,RG_LISTA,RG_ROTAS}from'../src/Reglas.js';await MU_LISTO;
const D=JSON.parse(fs.readFileSync(new URL('../recursos/laminas/ar.json',import.meta.url))).s,m=process.argv[2]||'arco';
for(const w of RG_LISTA){
  const M=new Mundo(RE,{m,r:7,j:[{id:'a',n:'a'},{id:'b',n:'b'}]});for(const j of M.S.j)for(const w in j.am)j.am[w]=9;while(M.S.tu.f!=='turno')M.paso(0,[]);
  const i=M.S.tu.i,p=M.B(M.S.j[i]).translation(),g=p.x<M.M.w/2?-6000:-12000,t0=M.S.t,no=M.puede(i,w,g,70,(M.M.w/2)|0,20);let l=M.paso(0,[['f',w,g,70,(M.M.w/2)|0,20]]),x=[],pj=new Set(),vy=null,far=0,v0=null;
  for(let k=0;k<700;k++){for(const q of M.S.p){pj.add(q.P.s);const b=M.W.getRigidBody(q.b);if(q.P===AR[w].e[0].P){v0=b.linvel().y;far=Math.max(far,Math.abs(b.translation().x-p.x));}}const h=M.S.p.some(q=>q.P===AR[w].e[0].P);if(!h&&v0!=null&&vy==null)vy=v0|0;l=M.paso(0,[]);for(const e of l)if(e[0]==='x'&&x.length<1)x.push(M.S.t-t0);if(M.S.tu.f==='cambio')break;}
  const f=['m_'+w,...pj].filter(s=>!D[s]&&!['fuego','gas','acido','plasma','plaga','vacio','nada'].includes(s));
  console.log(w.padEnd(5),AR[w].n.padEnd(24),AR[w].t,no||'ok',RG_ROTAS.includes(w)?'ROTA':'','| 1er golpe',x[0]??'-','| al abrir vy',vy??'-','| lejos',far|0,'|',[...pj].join(),f.length?'FALTA '+f:'');M.libre();
}
