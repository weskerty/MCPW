import{RE}from'./recursos.mjs';import fs from 'fs';import RP from'../lib/rapier/rapier.mjs';import{Mundo,MU_LISTO}from'../src/Mundo.js';import{RG_ARMAS as AR}from'../src/Reglas.js';
await MU_LISTO;const TG=(65535<<16)|3;let mal=0;
for(const m of process.argv[2]?process.argv[2].split(','):[...Object.keys(RE.m),...Object.keys(RE.d)]){
  const M=new Mundo(RE,{m,r:5,j:Array.from({length:8},(_,i)=>({id:'p'+i,n:'P'+i}))}),r=[];let s=11;const RN=()=>(s=(s*1103515245+12345)&0x7fffffff)/0x7fffffff;let c=0;
  const VE=()=>{let d=0,h=0,o=0;for(let i=0;i<8;i++){const j=M.S.j[i];if(j.b!=null){M.W.removeRigidBody(M.B(j));j.b=null;}}
    for(let k=0;k<5;k++)for(let i=0;i<8;i++){const j=M.S.j[i];if(j.b!=null){M.W.removeRigidBody(M.B(j));j.b=null;}M.NACE(i);const p=M.B(j).translation();if(M.W.intersectionWithShape(p,0,new RP.Ball(21),undefined,TG))d++;
      const n=M.S.j.filter((q,x)=>x!==i&&q.b!=null).some(q=>{const t=M.B(q).translation();return Math.hypot(t.x-p.x,t.y-p.y)<42;});if(n)o++;}
    for(let t=0;t<90;t++){M.S.tu.f='ini';M.S.tu.q=99;M.paso(0);}h=M.S.j.filter(j=>j.b==null||M.B(j).translation().y>M.M.a).length;mal+=d+h+o;return`${d}/${o}/${h}`;};
  r.push('0: '+VE());
  for(const n of[40,120,260,500]){for(;c<n;c++){const x=RN()*M.M.w,y=RN()*M.M.a;M.XP(x,y,{x:[60,...AR.nuke.e[0].P.a[0].x.slice(1)]},-1);if(c%4===0){M.S.tu.f='ini';M.S.tu.q=99;M.paso(0);}}r.push(n+': '+VE());}
  console.log(m.padEnd(22),'dentro/encimados/caidos de 40|',r.join(' | '));M.libre();
}
console.log('total',mal);process.exit();
