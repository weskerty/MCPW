import{RE}from'./recursos.mjs';import fs from 'fs';import{Mundo,MU_LISTO}from'../src/Mundo.js';import{RG_LISTA,RG_ROTAS,RG_ARMAS}from'../src/Reglas.js';
await MU_LISTO;
const T=+process.argv[2]||5000,SE=(process.argv[3]||'1').split(','),maps=process.argv[4]?process.argv[4].split(','):[...Object.keys(RE.m),...Object.keys(RE.d)],VE=process.argv[5],K=8;
const EN=(q,x,y)=>{let c=0;for(let i=0,j=q.length-2;i<q.length;j=i,i+=2)if(q[i+1]>y!==q[j+1]>y&&x<(q[j]-q[i])*(y-q[i+1])/(q[j+1]-q[i+1])+q[i])c^=1;return c;};
const BO=(q,x,y)=>{let m=1e9;for(let i=0,j=q.length-2;i<q.length;j=i,i+=2){const a=q[i]-q[j],b=q[i+1]-q[j+1],l=a*a+b*b||1,t=Math.max(0,Math.min(1,((x-q[j])*a+(y-q[j+1])*b)/l)),u=q[j]+a*t-x,v=q[j+1]+b*t-y;m=Math.min(m,u*u+v*v);}return Math.sqrt(m);};
export const HONDO=(M,x,y)=>{let h=0,d=0;for(const e of M.S.e){const b=M.B(e),t=b.translation(),r=e.c?b.rotation():0,c=Math.cos(r),s=Math.sin(r),X=((x-t.x)*c+(y-t.y)*s)*K,Y=((y-t.y)*c-(x-t.x)*s)*K;for(const p of e.p){const w=Math.min(...p.map(q=>BO(q,X,Y)))/K,z=EN(p[0],X,Y)&&!p.slice(1).some(q=>EN(q,X,Y))?22+w:22-w;if(z>h){h=z;d=e.c?1:0;}}}return[h,d];};
const TO={};let mal=0;
for(const m of maps){
  const R={nace:0,cae:0,emp:0,naceN:0},ca={};
  for(const se of SE){
    let s=+se*7919+m.length*31+Object.keys(RE.m).indexOf(m)*101;const RN=()=>(s=(s*1103515245+12345)&0x7fffffff)/0x7fffffff;
    const J=Array.from({length:8},(_,i)=>({id:'p'+i,n:'P'+i})),A=new Mundo(RE,{m,r:s,j:J});let k=0;const D=J.map(()=>0),N=J.map(()=>-99);let ul='';
    const IN=(i,t)=>{const p=A.B(A.S.j[i]).translation();return HONDO(A,p.x,p.y);};
    A.S.j.forEach((j,i)=>{const h=IN(i);R.naceN++;if(h[0]>1){R.nace++;if(VE)console.log(m,'nace inicial',i,h);}});
    for(let i=0;i<T;i++){
      const U=A.S.tu,E=[];if(U.f==='final'){U.q=600;A.S.j.forEach((j,n)=>{if(i%30===0)j.mk=Math.floor(RN()*8);if(j.b!=null&&j.cd<=0&&RN()<.02){const l=RG_LISTA.filter(w=>!RG_ROTAS.includes(w)),w=l[Math.floor(RN()*l.length)],o=A.S.j[Math.floor(RN()*8)];j.am[w]=9;ul=w;E.push(['F',n,w,RG_ARMAS[w].t==='a'?Math.round(Math.atan2(o.y-j.y,o.x-j.x)*18000/Math.PI):Math.floor(18000+RN()*18000),Math.floor(30+RN()*70),Math.max(0,Math.min(A.M.w,Math.round(o.x))),100]);}});}else if(i===1200&&process.env.FI){U.f='final';U.q=600;U.i=-1;U.d=0;}if(i%40===0)k=[0,1,2,2,1,6,5][Math.floor(RN()*7)];
      if(U.f==='turno'&&!U.d){if(U.q>90)U.q=Math.min(U.q,240);if(RN()<.03){const l=RG_LISTA.filter(w=>!RG_ROTAS.includes(w)&&w!=='tele'),w=l[Math.floor(RN()*l.length)],j=A.S.j[U.i],v=A.S.j.filter((o,n)=>n!==U.i&&o.b!=null);A.S.j[U.i].am[w]=9;ul=w;let g=Math.floor(18000+RN()*18000),X=RN()*A.M.w;if(v.length&&RN()<.8){const o=v[Math.floor(RN()*v.length)];X=o.x;if(RG_ARMAS[w].t==='a')g=Math.round(Math.atan2(o.y-j.y,o.x-j.x)*18000/Math.PI);}if(j.b!=null)E.push(['f',w,g,Math.floor(30+RN()*70),Math.round(X),100]);}}
      const ev=A.paso(k,E);
      for(const e of ev)if(e[0]==='nace'){N[e[1]]=i;D[e[1]]=0;R.naceN++;const h=HONDO(A,e[2],e[3]);if(h[0]>1){R.nace++;if(VE)console.log(m,i,'nace',h,e[2]|0,e[3]|0);}}
      A.S.j.forEach((j,n)=>{if(j.b==null){D[n]=0;return;}const h=IN(n);if(h[0]>9){if(++D[n]===30){h[1]?R.emp++:R.cae++;ca[ul]=(ca[ul]||0)+1;if(VE)console.log(m,i,'dentro',n,'hondo',h[0].toFixed(0),h[1]?'suelto':'fijo',ul,'v',JSON.stringify(A.B(j).linvel()),'pos',j.x|0,j.y|0);}}else D[n]=0;});
    }
  }
  const x=R.nace+R.cae+R.emp;mal+=x;for(const w in ca)TO[w]=(TO[w]||0)+ca[w];
  console.log(m.padEnd(22),x?'MAL':'ok ','| nace dentro',R.nace+'/'+R.naceN,'| queda en fijo',R.cae,'| en trozo suelto',R.emp,JSON.stringify(ca));
}
console.log('total',mal,JSON.stringify(TO));process.exit();
