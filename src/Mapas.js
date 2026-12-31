import{MU_SEN,MU_COS}from'./Mundo.js';
import{RG_F}from'./Reglas.js';
const{abs,max,min,floor,round,sqrt,imul}=Math;
export const MP_RN=s=>{s>>>=0;return()=>{let t=s=(s+0x6D2B79F5)>>>0;t=imul(t^t>>>15,t|1);t^=t+imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};};
const DENTRO=(q,x,y)=>{let c=0;for(let i=0,j=q.length-2;i<q.length;j=i,i+=2)if(q[i+1]>y!==q[j+1]>y&&x<(q[j]-q[i])*(y-q[i+1])/(q[j+1]-q[i+1])+q[i])c^=1;return c;};
const GIRA=(q,p)=>{const A=p=>{let a=0;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)a+=p[j]*p[i+1]-p[i]*p[j+1];return a>0;};if(A(q)!==A(p))return q;const r=[];for(let j=q.length-2;j>=0;j-=2)r.push(q[j],q[j+1]);return r;};
const BOX=q=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let i=0;i<q.length;i+=2){a=min(a,q[i]);c=max(c,q[i]);b=min(b,q[i+1]);d=max(d,q[i+1]);}return[a,b,c,d];};
const ONDA=(rn,n)=>{const v=Array.from({length:n+2},rn);return t=>{const x=max(0,min(1,t))*n,i=floor(x),f=x-i,u=f*f*(3-2*f);return v[i]*(1-u)+v[i+1]*u-.5;};};
const RUGOSO=(p,r,rn)=>{
  if(!r)return p;const q=[],n=p.length;
  for(let i=0;i<n;i+=2){
    const x=p[i],y=p[i+1],X=p[(i+2)%n],Y=p[(i+3)%n],l=sqrt((X-x)*(X-x)+(Y-y)*(Y-y)),k=max(1,round(l/46));q.push(x,y);
    for(let j=1;j<k;j++){const t=j/k,d=(rn()-.5)*2*r;q.push(x+(X-x)*t+(Y-y)/l*d,y+(Y-y)*t-(X-x)/l*d);}
  }
  return q;
};
const FORMAS={
  p:v=>v,
  caja:([x,y,w,h])=>[x,y,x+w,y,x+w,y+h,x,y+h],
  suelo:(v,e,m)=>[...v,v[v.length-2],e.hasta??m.h+60,v[0],e.hasta??m.h+60],
  techo:(v,e)=>{const r=[];for(let i=v.length-2;i>=0;i-=2)r.push(v[i],v[i+1]);return[...r,v[0],e.hasta??-260,v[v.length-2],e.hasta??-260];},
  puente:([x,y,X,Y,g=18])=>[x,y,X,Y,X,Y+g,x,Y===y?y+g:y+g],
  rampa:([x,y,X,Y])=>[x,y,X,Y,...(Y>y?[x,Y]:[X,y])],
  circulo:([x,y,r])=>{const p=[],n=max(12,round(r/7));for(let i=0;i<n;i++){const a=floor(i*36000/n)-9000;p.push(x+MU_COS(a)*r,y+MU_SEN(a)*r);}return p;},
  arco:([x,y,r,g=40])=>{const p=[],n=14;for(let i=0;i<=n;i++){const a=18000+floor(i*18000/n);p.push(x+MU_COS(a)*r,y+MU_SEN(a)*r);}for(let i=n;i>=0;i--){const a=18000+floor(i*18000/n);p.push(x+MU_COS(a)*(r-g),y+MU_SEN(a)*(r-g));}return p;},
  escalera:([x,y,n,dx,dy],e,m)=>{const p=[],b=e.hasta??m.h+60;let X=x,Y=y;p.push(X,b,X,Y);for(let i=0;i<n;i++){X+=dx;p.push(X,Y);if(i<n-1){Y+=dy;p.push(X,Y);}}p.push(X,b);return p;},
  roca:([x,y,a,b],e,m,rn)=>{const p=[],n=max(12,round((a+b)/15)),f=[2,3,5].map(k=>[k,floor(rn()*36000),[.09,.08,.05][k===2?0:k===3?1:2]]);for(let i=0;i<n;i++){const t=floor(i*36000/n)-9000,r=f.reduce((s,[k,o,h])=>s+MU_SEN(t*k+o)*h,1)+(rn()-.5)*.05,s=MU_SEN(t);p.push(x+MU_COS(t)*a*r,y+(s<0?max(s*r,-.8):s*r)*b);}return p;},
  isla:([x,y,w,h],e,m,rn)=>{
    const p=[],k=max(3,round(w/60)),o=ONDA(rn,3),A=min(26,w*.08);for(let i=0;i<=k;i++){const t=i/k;p.push(x+w*t,y+o(t)*A+(i===0||i===k?6:0));}
    const n=max(4,round(w/42));for(let i=1;i<n;i++){const t=1-i/n,c=1-abs(2*t-1);p.push(x+w*t+(rn()-.5)*10,y+14+h*(1-(1-c)*(1-c))*(.62+.38*rn()));}return p;
  }
};
const CASA=([x,y,w,n],e,T)=>{
  const H=116,g=16,b={x:e.x??T.x[1],m:e.m??'stone'},r=[{caja:[x+6,y-n*H,w-12,n*H],...b,f:1,g:0,c:[-70,-70,-70]}];
  for(let k=1;k<=n;k++){const Y=y-k*H,i=k%2,z=k===n?0:74;r.push({caja:[x+(i?z:0),Y,w-z,g],...b,g:k===n?e.g??T.g:0});for(const X of[x,x+w-14])r.push({caja:[X,Y+g,14,H-g-52],...b,g:0});}
  return r;
};
export const MP_ARMA=(T,d,rn=MP_RN(1))=>{
  const m={n:d.n,w:d.w,h:d.h,a:d.a,t:d.t,s:[],e:[],o:[],l:[]};if(T.hie)m.hie=1;if(T.gr)m.gr=T.gr;
  const PON=e=>{
    if(e.casa)return CASA(e.casa,e,T).forEach(PON);
    const k=Object.keys(FORMAS).find(k=>e[k]);if(!k)throw new Error('Error Forma '+JSON.stringify(e).slice(0,60));
    const p=RUGOSO(FORMAS[k](e[k],e,m,rn),e.r||0,rn).map(round),t=k==='puente';
    const i=e.x??(t?T.x[2]??T.x[1]:T.x[0]);
    const q={p,m:e.m??(t?T.mp??'wood':T.m),x:i,g:e.g??(e.f||t?0:T.g),f:e.f?1:0,u:e.u?1:0,o:e.o??1,c:e.c??(e.f?[-60,-60,-60]:[0,0,0]),...(e.q?{q:e.q.map(q=>GIRA(q,p))}:{})};m.e.push(q);
    if(d.espejo&&!e.solo){const V=p=>{const r=[];for(let j=p.length-2;j>=0;j-=2)r.push(d.w-p[j],p[j+1]);return r;};m.e.push({...q,p:V(p),...(q.q?{q:q.q.map(V)}:{})});}
  };
  if(d.fo)m.fo=d.fo;d.e.forEach(PON);
  for(const[f,t,x,y,g,u]of d.o||[]){m.o.push([x,y,g||0,f,t,u?1:0]);if(d.espejo)m.o.push([d.w-x,y,-(g||0),f,t,u?1:0]);}
  m.s=d.s?d.s.flatMap(s=>d.espejo?[s,[d.w-s[0],s[1]]]:[s]):MP_NACE(m);
  return m;
};
const SOL=m=>{const L=m.e.filter(e=>!e.f).map(e=>[e.p,BOX(e.p),e.q||[]]);return(x,y)=>L.some(([p,b,q])=>x>=b[0]&&x<=b[2]&&y>=b[1]&&y<=b[3]&&DENTRO(p,x,y)&&!q.some(h=>DENTRO(h,x,y)));};
const PISOS=(m,S)=>{
  const c=[],D=[0,2250,4500,6750,9000,11250,13500,15750,18000,20250,22500,24750,27000,29250,31500,33750];
  for(let x=66;x<=m.w-66;x+=22){let v=S(x,-20);for(let y=-12;y<m.a-46;y+=8){const s=S(x,y);if(s&&!v){
    let Y=y;while(S(x,Y-1))Y--;const z=Y-34;let ok=z>0&&D.every(a=>!S(x+MU_COS(a)*27,z+MU_SEN(a)*27));
    if(ok)for(const d of[-18,18]){let t=Y-16;while(t<Y+17&&!S(x+d,t))t++;if(abs(t-Y)>13)ok=0;}
    if(ok)c.push([x,z]);}v=s;}}
  return c;
};
export const MP_NACE=m=>{
  const c=PISOS(m,SOL(m)).filter(([x,y])=>m.o.every(o=>(o[0]-x)*(o[0]-x)+(o[1]-y)*(o[1]-y)>4900)),r=[];if(!c.length)return r;
  r.push(c[floor(c.length/7)]);
  while(r.length<8){let b=null,d=0;for(const p of c){let q=1e12;for(const s of r)q=min(q,(s[0]-p[0])*(s[0]-p[0])+(s[1]-p[1])*(s[1]-p[1])*1.6);if(q>d){d=q;b=p;}}if(d<9000)break;r.push(b);}
  return r;
};
const TIPO={
  rocas(R,w,h,a,rn){
    const e=[],b=[],N=round(w*a/150000);for(let i=0;i<400&&b.length<N;i++){const A=R(95,b.length<2?250:180),B=A*R(.5,.85),x=R(A,w-A),y=R(B+110,a-50);if(b.some(q=>{const u=(q[0]-x)/(q[2]+A+45),v=(q[1]-y)/(q[3]+B+75);return u*u+v*v<1;}))continue;b.push([x,y,A,B]);e.push({roca:[x,y,A,B]});}
    b.sort((p,q)=>p[0]-q[0]);for(let i=1;i<b.length;i++){const p=b[i-1],q=b[i],X=p[0]+p[2]*.8,Y=q[0]-q[2]*.8;if(Y-X>30&&Y-X<260&&abs(p[1]-q[1])<80&&rn()<.6)e.push({puente:[X-20,p[1]-p[3]*.25,Y+20,q[1]-q[3]*.25]});}
    return e;
  },
  colinas(R,w,h,a,rn){
    const e=[],k=1+floor(rn()*(w/800)),g=R(90,170),L=(w-60-g*(k-1))/k;
    for(let i=0;i<k;i++){
      const x=30+i*(L+g),o=ONDA(rn,3+floor(L/420)),q=ONDA(rn,4+floor(L/120)),n=max(5,round(L/44)),v=[],B=R(170,300),A=R(120,300);
      for(let j=0;j<=n;j++){const t=j/n,z=min(1,min(t,1-t)*n/2.2);v.push(x+L*t+(j===0?-16:j===n?16:0),min(a+46,a-(B+o(t)*A+q(t)*40)*(.35+.65*z)+(j===0||j===n?90:0)));}
      e.push({suelo:v});
    }
    const n=1+floor(rn()*(w/520));for(let i=0;i<n;i++){const W=R(150,300);e.push({isla:[R(60,w-60-W),R(90,a-560),W,R(50,100)]});}
    return e;
  },
  islas(R,w,h,a,rn){
    const e=[],b=[],N=round(w*a/118000);
    for(let i=0;i<260&&b.length<N;i++){const W=R(150,360),H=R(60,170),x=R(20,w-20-W),y=R(120,a-90);if(b.some(q=>x<q[0]+q[2]+46&&x+W>q[0]-46&&y<q[1]+q[3]+96&&y+H>q[1]-96))continue;b.push([x,y,W,H]);e.push({isla:[x,y,W,H]});}
    b.sort((p,q)=>p[0]-q[0]);for(let i=1;i<b.length;i++){const p=b[i-1],q=b[i],d=q[0]-p[0]-p[2];if(d>20&&d<190&&abs(p[1]-q[1])<70&&rn()<.7)e.push({puente:[p[0]+p[2]-14,p[1]+4,q[0]+14,q[1]+4]});}
    return e;
  },
  cueva(R,w,h,a,rn){
    const e=[{caja:[-30,-120,w+60,h+200],f:1,g:0,c:[-105,-105,-105]}],n=round(w/70),o=ONDA(rn,4+floor(w/400)),q=ONDA(rn,5+floor(w/260)),v=[],t=[],G=R(330,430),M=a*.52;
    for(let i=0;i<=n;i++){const u=i/n,c=M+o(u)*200;v.push(u*(w+60)-30,min(a-30,c+G/2+q(u)*90));t.push(u*(w+60)-30,max(60,c-G/2-q(1-u)*90));}
    e.push({suelo:v},{techo:t,g:0});const k=1+floor(rn()*(w/700));
    for(let i=0;i<k;i++){const W=R(130,240),x=(i+.5)*w/k-W/2+R(-80,80);e.push({isla:[x,M+o((x+W/2)/w)*200+R(-40,20),W,R(40,70)]});}
    return e;
  },
  torres(R,w,h,a,rn){
    const e=[],n=max(4,round(w/330)),d=w/n,b=[];
    for(let i=0;i<n;i++){const W=R(110,190),x=d*(i+.5)-W/2+R(-20,20),y=R(a*.3,a-150);b.push([x,y,W]);const k=[x,y,x+W,y,x+W+R(4,26),h+60,x-R(4,26),h+60];e.push({p:k,r:5});if(rn()<.5&&a-y>260)e.push({puente:[x-R(50,90),y+R(120,170),x+20,y+R(120,170)]},{puente:[x+W-20,y+R(140,190),x+W+R(50,90),y+R(140,190)]});}
    for(let i=1;i<n;i++){const p=b[i-1],q=b[i];if(abs(p[1]-q[1])<150&&rn()<.75)e.push({puente:[p[0]+p[2]-12,p[1]+5,q[0]+12,q[1]+5]});else{const W=min(130,q[0]-p[0]-p[2]-40);if(W>70)e.push({isla:[p[0]+p[2]+20,(p[1]+q[1])/2+R(-30,30),W,40]});}}
    return e;
  },
  canon(R,w,h,a,rn){
    const e=[],L=(s)=>{const v=[],k=3+floor(rn()*2),W=w*R(.3,.38);let x=-30,y=a-R(430,560);const X=[];for(let i=0;i<k;i++){const u=(W+30)/k;X.push(x,y+R(-8,8),x+u*.5,y+R(-10,10),x+u-6,y);x+=u;y+=i<k-1?R(70,(a-60-y)/(k-i)):0;}X.push(x+18,a+70);if(s)for(let i=X.length-2;i>=0;i-=2)v.push(w-X[i],X[i+1]);return s?v:X;};
    e.push({suelo:L(0),r:3},{suelo:L(1),r:3});const W=R(w*.16,w*.26),y=a-R(80,190);e.push({isla:[w/2-W/2,y,W,R(110,170)]});
    if(rn()<.7){const z=a-R(420,520),q=w*R(.12,.2);e.push({isla:[w/2-q/2,z,q,60]});}
    return e;
  },
  terrazas(R,w,h,a,rn){
    const e=[],n=3+floor(rn()*2),F=(a-190)/n;for(let i=0;i<n;i++){const y=170+F*i+R(-10,10),k=1+floor(rn()*2+w/1500),g=R(120,190),L=(w-80-g*(k-(i%2)))/k;for(let j=0;j<k;j++){const x=40+(i%2?0:g/2)+j*(L+g)+R(-20,20);e.push({isla:[max(20,x),y,min(L,w-40-x),R(40,80)]});}}
    e.push({suelo:[-30,a-40+R(0,30),w*.22,a-70,w*.3,a+60]},{suelo:[w*.7,a+60,w*.78,a-70,w+30,a-40+R(0,30)]});return e;
  },
  ciudad(R,w,h,a,rn){
    const e=[{suelo:[-30,a-60,w+30,a-60],g:'asfalto'}],n=max(2,round(w/480)),d=w/n;
    const b=[];for(let i=0;i<n;i++){const W=round(R(210,300)),p=2+floor(rn()*3),x=round(d*(i+.5)-W/2+R(-30,30));b.push([x,a-60-p*116,W]);e.push({casa:[x,a-60,W,p]});}
    for(let i=1;i<n;i++){const p=b[i-1],q=b[i];if(rn()<.75){const y=max(p[1],q[1])+4;e.push({puente:[p[0]+p[2]-6,y,q[0]+6,y,14]});}}
    return e;
  },
  crater(R,w,h,a,rn){
    const v=[],n=round(w/50),q=ONDA(rn,8),D=R(260,400);for(let i=0;i<=n;i++){const t=i/n,c=2*t-1,b=c*c;v.push(t*(w+60)-30,a-90-D*min(1,b*1.5)*(b>.72?1-(b-.72)*1.6:1)+q(t)*36);}
    const e=[{suelo:v}],k=2+floor(rn()*2);for(let i=0;i<k;i++){const W=R(130,230);e.push({isla:[w*(i+.6)/(k+.2)-W/2+R(-50,50),R(a*.25,a-420),W,R(40,80)]});}return e;
  }
};
const COSAS=(m,T,rn)=>{
  const S=SOL(m),c=PISOS(m,S),n=2+floor(rn()*(m.w/420));let k=0;
  for(let i=0;i<60&&k<n&&c.length;i++){
    const[x,z]=c[floor(rn()*c.length)],y=z+34,t=T.o[floor(rn()*T.o.length)],H=1+floor(rn()*3),r=rn();if(m.o.some(o=>abs(o[0]-x)<130&&abs(o[1]-y)<190)||[-24,24].some(d=>!S(x+d,y+16)||S(x+d,y-60)))continue;k++;
    if(r<.2)m.o.push([x,y-28,0,'bola_m',t,0]);else if(r<.35)m.o.push([x,y-52,0,'caja_g',t,0]);else for(let j=0;j<H;j++)m.o.push([x,y-28-j*53,0,'caja_m',t,0]);
  }
};
const MEM=new Map();
export const MP_AZAR=(RE,s,z)=>{
  const K=Object.keys(RE.t).filter(k=>RE.t[k].tipos);
  for(let v=0;;v++){
    const rn=MP_RN(s+v*7919),R=(a,b)=>a+rn()*(b-a),t=K[floor(rn()*K.length)],T=RE.t[t],w=round([0,1250,1750,2350][z]+R(-90,130)),h=round([0,950,1080,1250][z]),a=h-130,q=T.tipos[floor(rn()*T.tipos.length)];
    const d={n:'Al azar',t,w,h,a,e:TIPO[q](R,w,h,a,rn),s:[]},m=MP_ARMA(T,d,rn);COSAS(m,T,rn);m.s=MP_NACE(m);m.q=q;if(m.s.length>5||v>15)return m;
  }
};
export const MP_NOM=(z,s=Math.random()*4294967295)=>'azar-'+(s>>>0).toString(36)+'-'+z;
export const MP_LISTA=RE=>[...Object.keys(RE.m).map(k=>[k,RE.m[k].w,0]),...Object.keys(RE.d).map(k=>[k,RE.d[k].w,1])];
export const MP_PU=(RE,m)=>typeof m==='string'&&(Object.hasOwn(RE.d,m)||/^azar-[0-9a-z]{1,7}-[123]$/.test(m));
const MD=new Map(),NU=(x,a,b)=>Number.isInteger(x)&&x>=a&&x<=b,TI=Object.hasOwn;
export const MP_VALE=(RE,d)=>{
  const T=d&&typeof d.t==='string'&&TI(RE.t,d.t)&&RE.t[d.t];if(!T?.x||typeof d.n!=='string'||!/^[ -;=?-~]{1,24}$/.test(d.n))return null;
  if(!NU(d.w,1000,2600)||!NU(d.h,700,1400)||!NU(d.a,d.h-220,d.h-90)||!Array.isArray(d.e)||d.e.length>120||!Array.isArray(d.o)||d.o.length>40)return null;
  let z=0;const e=[],o=[];
  for(const q of d.e){const p=q?.p,i=T.x.indexOf(q?.x),h=q?.q||[];if(i<0||!Array.isArray(h)||h.length>60||[p,...h].some(p=>!Array.isArray(p)||p.length<6||p.length%2||(z+=p.length)>9000||!p.every(x=>NU(x,-700,3400))))return null;e.push({p,...(h.length?{q:h}:{}),x:q.x,m:[T.m,'stone',T.mp||'wood'][i],g:q.f||i>1?0:T.g,f:q.f?1:0});}
  for(const q of d.o){if(!Array.isArray(q)||!['wood','ice','stone','metal','raro'].includes(q[1])||!TI(RG_F[q[1]],q[0])||!NU(q[2],-100,2700)||!NU(q[3],-500,1500))return null;o.push(q.slice(0,4));}
  return{n:d.n,t:d.t,w:d.w,h:d.h,a:d.a,e,o};
};
export const MP_MIO=d=>'mio-'+JSON.stringify(d);
const MIO=(RE,n)=>{try{const d=n.length<6e4&&MP_VALE(RE,JSON.parse(n.slice(4))),m=d&&MP_ARMA(RE.t[d.t],d);return m&&m.s.length>3?m:null;}catch(e){return null;}};
export const MP_DE=(RE,n)=>{
  if(Object.hasOwn(RE.d,n)){let m=MD.get(n);if(!m){const d=RE.d[n];MD.set(n,m=MP_ARMA(RE.t[d.t],d,MP_RN(d.w*31+d.h+n.length*7919)));}return m;}
  if(Object.hasOwn(RE.m,n))return RE.m[n];const c=/^azar-([0-9a-z]{1,7})-([123])$/.exec(n);if(!c&&!n.startsWith('mio-'))return null;
  let m=MEM.get(n);if(!m){m=c?MP_AZAR(RE,parseInt(c[1],36)>>>0,+c[2]):MIO(RE,n);if(!m)return null;if(MEM.size>8)MEM.clear();MEM.set(n,m);}return m;
};
