import RP from'../lib/rapier/rapier.mjs';
import{RG_ARMAS as AR,RG_CF,RG_RARO,RG_F,RG_JE}from'./Reglas.js';
import{MP_DE}from'./Mapas.js';
const TI=Object.hasOwn,L=Array.isArray,F=(a=-1e6,b=1e6)=>x=>typeof x==='number'&&x>=a&&x<=b,I=(a=-1e6,b=1e6)=>x=>Number.isInteger(x)&&x>=a&&x<=b,U=(...l)=>x=>l.includes(x),O=f=>x=>x===undefined||f(x),W=x=>x===''||typeof x==='string'&&TI(AR,x),A=(n,f,m)=>x=>L(x)&&x.length<=n&&(m==null||x.length>=m)&&x.every(f),B=F(0,1e300),ID=x=>typeof x==='string'&&/^([0-9a-f]{64}|bot\d{1,2}|yo)$/.test(x),NO=x=>typeof x==='string'&&x.length<21&&!/[<>]/.test(x),RO=A(4,I(-1,999)),PO=A(4e4,I(),6),PS=x=>L(x)&&x.length<400&&x.every(p=>L(p)&&p.length>0&&p.length<200&&p.every(q=>PO(q)&&q.length%2===0));
const MI=(d,e)=>{if(!d||typeof d!=='object'||L(d))return'dato';for(const k in e)if(!e[k](TI(d,k)?d[k]:undefined))return k;for(const k of Object.keys(d))if(!TI(e,k))return k;return'';},CL=(l,f)=>x=>x&&typeof x==='object'&&!L(x)&&Object.keys(x).every(k=>l(k)&&f(x[k]));
const EF=new Map(),PR=new Map(),ME=e=>{EF.set(JSON.stringify(e),e);if(e.P&&!PR.has(JSON.stringify(e.P))){PR.set(JSON.stringify(e.P),e.P);for(const a of e.P.a)for(const h of a.h||[])ME(h);}};
for(const w in AR)AR[w].e.forEach(ME);for(const s in RG_RARO)RG_RARO[s].e?.forEach(ME);
export const RV_I=I;
export const RV_EV=l=>{
  if(!L(l))return null;const r=[],M=I(0,39);
  for(const e of l.slice(0,120)){
    if(!L(e))continue;const[k,a,b]=e,T=(w,g,p,x,y)=>typeof w==='string'&&TI(AR,w)&&I(-36000,36000)(g)&&I(0,100)(p)?[w,g,p,F()(x)?x:0,F()(y)?y:0]:null;
    if(k==='f'){const t=T(...e.slice(1));if(t)r.push(['f',...t]);}
    else if(k==='F'){const t=M(a)&&T(...e.slice(2));if(t)r.push(['F',a,...t]);}
    else if(k==='z'){if(M(a)&&I(0,7)(b))r.push(['z',a,b]);}
    else if(k==='s')r.push(['s']);
    else if(k==='-'){if(ID(a))r.push(['-',a]);}
    else if(k==='+'&&a&&ID(a.id)&&NO(a.n)&&RO(a.ro))r.push(['+',{id:a.id,n:a.n,ro:a.ro}]);
  }
  return r.length?r:null;
};
export const RV_TRAMO=d=>{
  if(!I(1,1e6)(d.e)||!I(1,1e8)(d.n)||!L(d.i)||d.i.length>16||!L(d.v)||d.v.length>16)return null;const l=[],v=[];
  for(const x of d.i){if(!L(x)||!I(0,7)(x[0])||!I(1,64)(x[1])||l.length>64)return null;for(let q=0;q<x[1];q++)l.push(x[0]);}
  for(const x of d.v){if(!L(x)||!I(0,127)(x[0]))return null;v.push([x[0],RV_EV(x[1])]);}
  return{e:d.e,n:d.n,l,v,a:d.a|0,w:W(d.w)&&d.w||'nuke'};
};
export const RV_FOTO=(RE,o)=>{
  const S=o?.S,G=(n,l,m,e,x)=>{if(!L(l)||l.length>m)return n;for(const d of l){const k=MI(d,e)||x?.(d);if(k)return n+'.'+k;}return'';};
  if(!S||typeof o.w!=='string'||Object.keys(o).length!==2||typeof S.m!=='string')return'forma';const M=MP_DE(RE,S.m);if(!M)return'mapa';if(!RG_CF(S.cf))return'cf';
  if(!L(S.j)||!S.j.length)return'j';const J=I(0,S.j.length-1),X=F(-2e4,2e4),V=F(),Z=I(0,1e6),DD=A(3,V,3);
  let k=MI(S,{t:I(0,1e7),r:I(0,4294967295),m:()=>1,k:O(A(20,W)),ra:O(A(12,q=>L(q)&&q.length===5&&q.slice(0,3).every(F(-400,3400))&&TI(RG_RARO,q[3])&&q[4]==='raro')),j:L,p:L,o:L,e:L,c:L,q:L,n:I(1,1e7),cf:L,a:F(0,2e3),aO:F(0,2e3),tu:x=>!MI(x,{i:I(-1,S.j.length-1),f:U('ini','cambio','turno','quieto','final','libre'),q:I(-100,8e4),d:U(0,1),w:W,h:Z,ron:I(0,1e4),R:I(0,6),L:U(S.cf[1]?S.cf[1]*3600+180:0),vu:O(U(0,1)),li:O(U(0,1)),em:O(U(0,1))})});if(k)return k;
  if(['cambio','turno','quieto'].includes(S.tu.f)&&S.tu.i<0||S.tu.f==='libre'&&!S.cf[7])return'tu';
  k=G('j',S.j,40,{id:ID,n:NO,ro:RO,bot:U(0,1),eq:U(0,1),wi:Z,v:F(0,200),pu:I(0,1e4),mt:Z,md:Z,dn:F(0),b:x=>x===null||B(x),dir:U(1,-1),su:U(0,1),sa:Z,mu:Z,gi:Z,ag:Z,no:A(2,F(-2,2),2),st:CL(U('fu','ac','ga','hi','pe','ma','es','fz','po','pr','pa'),I(0,600)),am:CL(w=>TI(AR,w),I(0,999)),out:U(0,1),ul:x=>x===null||L(x)&&x.length===2&&J(x[0])&&Z(x[1]),x:X,y:X,su2:O(J),w:O(W),a:O(I()),cd:O(Z),mk:O(I(0,7)),fu:O(Z),je:O(I(0,RG_JE)),vo:O(U(0,1))})
    ||G('p',S.p,120,{id:Z,P:x=>PR.has(JSON.stringify(x)),u:J,t:I(-9,1e4),b:B,vx:V,vy:V,e:Z,D:O(x=>x===0||DD(x)),pe:O(x=>x===0||A(4,F(-1e6,1e300),4)(x)),dq:O(Z),ag:O(Z),dm:O(Z),ng:O(Z)},d=>d.D&&!d.P.D?'D':'')
    ||G('q',S.q,4e3,{e:x=>EF.has(JSON.stringify(x)),u:J,g:I(),p:I(0,100),x:O(V),y:O(V),k:I(0,99),t:I(-1,2e3),iv:O(x=>x===null||!MI(x,{x:V,y:V})),o:O(A(2,V,2))})
    ||G('o',S.o,90,{id:Z,s:x=>typeof x==='string',m:x=>typeof x==='string',v:V,V,b:B,ag:O(Z),i:O(Z)},d=>TI(RG_F,d.m)&&TI(RG_F[d.m],d.s)?'':'s')
    ||G('c',S.c,20,{id:Z,k:U('vida','muni'),v:V,b:B,ag:O(Z)})
    ||G('e',S.e,400,{o:I(-1,M.e.length-1),p:PS,q:x=>L(x)&&x.length<3e3&&x.every(PO),m:U('wood','ice','stone','desert','gris'),u:U(0,1),b:B,c:O(A(2,V,2)),p0:O(x=>PS([x])),ap:O(U(0,1)),ag:O(Z)},d=>d.c&&!d.p0?'p0':'');
  if(k)return k;if(new Set(S.j.map(j=>j.id)).size!==S.j.length)return'id';
  for(const p of S.p)p.P=PR.get(JSON.stringify(p.P));for(const q of S.q)q.e=EF.get(JSON.stringify(q.e));return'';
};
let PI=null;
export const RV_MUNDO=N=>{
  if(!N.W)return'w';const S=N.S,l=[...S.j,...S.o,...S.p,...S.c,...S.e].filter(e=>e.b!=null),X=F(-3e4,3e4),R=x=>Number.isFinite(x);if(new Set(l.map(e=>e.b)).size!==l.length||N.W.bodies.len()!==l.length||N.W.colliders.len()>2e4||N.W.impulseJoints.len()||N.W.multibodyJoints.len())return'cuerpos';
  for(const e of l){const b=N.B(e);if(!b||b.handle!==e.b)return'cuerpo';const p=b.translation(),v=b.linvel();if(!X(p.x)||!X(p.y)||!R(v.x)||!R(v.y)||!R(b.rotation())||!R(b.angvel())||!b.numColliders()&&!S.e.includes(e))return'cuerpo';}
  if(!PI){const w=new RP.World({x:0,y:0});PI=['numSolverIterations','numInternalPgsIterations','maxCcdSubsteps','contact_erp'].map(k=>[k,w.integrationParameters[k]]);w.free();}
  return PI.every(([k,v])=>N.W.integrationParameters[k]===v)?'':'motor';
};
export const RV_JUGADA=(RE,o)=>{
  if(!o||typeof o!=='object'||!L(o.l)||!o.l.length||o.l.length>6e3||!I(0,o.l.length-1)(o.t)||RV_FOTO(RE,o.f)||!I(0,o.f.S.j.length-1)(o.i)||!I(0,4294967295)(o.h))return null;const l=[];
  for(const x of o.l){if(!L(x)||!I(0,7)(x[0])||!W(x[3]))return null;l.push([x[0],RV_EV(x[1]),x[2]|0,x[3]]);}
  return{f:JSON.stringify(o.f),l,i:o.i,t:o.t,h:o.h};
};
