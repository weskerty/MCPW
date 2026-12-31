import RP from '../lib/rapier/rapier.mjs';
import CL from '../lib/clipper.mjs';
import EC from '../lib/earcut.js';
import {RG_ARMAS as AR,RG_LISTA,RG_ROTAS,RG_MAX,RG_VIDA,RG_G,RG_R as PR,RG_TURNO,RG_RONDAS,RG_GR,RG_AG,RG_C0,RG_MT,RG_LI,RG_ES,RG_ROBO,RG_ORD,RG_MOCHILA,RG_FU,RG_RARO,RG_FORMAS,RG_F,RG_JE} from './Reglas.js';
import{MP_DE}from'./Mapas.js';
const{abs,max,min,sqrt,floor,round,imul}=Math,PI2=6.283185307179586,K=8;
const GT=1,GO=2,GP=4,GM=8,GC=16,GR=(a,b)=>(a<<16)|b,TODO=GT|GO|GP|GC;
export const MU_CL=CL;
export const MU_LISTO=RP.init({});
export const MU_SEN=g=>{
  g=((g%36000)+36000)%36000;let s=1;
  if(g>=18000){g-=18000;s=-1;}
  if(g>9000)g=18000-g;
  const x=g*PI2/36000,y=x*x;
  return s*x*(1-y/6*(1-y/20*(1-y/42*(1-y/72*(1-y/110)))));
};
export const MU_COS=g=>MU_SEN(g+9000);
const AREA=p=>{let a=0;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)a+=p[j]*p[i+1]-p[i]*p[j+1];return a/2;};
const PT=p=>{const r=[];for(let i=0;i<p.length;i+=2)r.push({X:p[i],Y:p[i+1]});return r;};
const TP=p=>{const r=[];for(const q of p)r.push(q.X,q.Y);return r;};
const LIM=p=>CL.Clipper.CleanPolygon(p,6);
const CORTA=(ps,c)=>{
  const k=new CL.Clipper(),t=new CL.PolyTree(),r=[];
  for(const p of ps)for(const q of p)k.AddPath(PT(q),CL.PolyType.ptSubject,true);
  if(c)k.AddPath(PT(c),CL.PolyType.ptClip,true);
  k.Execute(c?CL.ClipType.ctDifference:CL.ClipType.ctUnion,t,CL.PolyFillType.pftNonZero,CL.PolyFillType.pftNonZero);
  for(const e of CL.JS.PolyTreeToExPolygons(t)){
    const o=LIM(e.outer);if(o.length<3||abs(AREA(TP(o)))<120*K*K)continue;
    r.push([TP(o),...e.holes.map(LIM).filter(h=>h.length>2).map(TP)]);
  }
  return r;
};
export const MU_FONDO=m=>{
  const E=(e,k,t)=>{for(const p of[e.p,...e.q||[]])k.AddPath(PT(p.map(x=>round(x*K))),t,true);},r=[];
  m.e.forEach((e,i)=>{
    if(!e.f)return;const k=new CL.Clipper(),s=[],a=[],b=[];E(e,k,CL.PolyType.ptSubject);for(const o of m.e)if(!o.f)E(o,k,CL.PolyType.ptClip);
    k.Execute(CL.ClipType.ctDifference,s,CL.PolyFillType.pftNonZero,CL.PolyFillType.pftNonZero);
    const O=(p,d,o)=>{const c=new CL.ClipperOffset(3);c.AddPaths(p,CL.JoinType.jtMiter,CL.EndType.etClosedPolygon);c.Execute(o,d*K);};O(s,-9,a);O(a,9,b);
    const p=CORTA(b.map(q=>[TP(q)]));if(p.length)r.push([i,p]);
  });
  return r;
};
const CAJA=ps=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const p of ps)for(let i=0;i<p[0].length;i+=2){const x=p[0][i],y=p[0][i+1];a=min(a,x);b=min(b,y);c=max(c,x);d=max(d,y);}return[a/K,b/K,c/K,d/K];};
const TRIS=ps=>{
  const v=[],t=[];
  for(const p of ps){const f=[],h=[],b=v.length/2;p.forEach((q,i)=>{if(i)h.push(f.length/2);for(const x of q)f.push(x);});for(const i of EC(f,h))t.push(i+b);for(const x of f)v.push(x/K);}
  return[v,t];
};
const FRI={wood:.7,ice:.06,stone:.8,desert:.7,gris:.7},DUR={wood:50,ice:12,stone:100};
const B64=b=>{let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(s);},D64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
export const MU_COMPRIME=async s=>B64(new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()));
export const MU_ABRE=async(s,m=4e6)=>{
  const r=new Blob([D64(s)]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(),d=new TextDecoder();let o='',n=0;
  for(;;){const{done,value}=await r.read();if(done)return o+d.decode();if((n+=value.length)>m){r.cancel().catch(()=>{});throw new Error('Error Datos muy grandes');}o+=d.decode(value,{stream:true});}
};

const ZO=new WeakMap();
export class Mundo{
  constructor(RE,o){
    this.RE=RE;this.EV=[];
    if(o.S){this.S=o.S;this.W=RP.World.restoreSnapshot(D64(o.w));this.M=MP_DE(RE,o.S.m);this.CF();return;}
    this.M=MP_DE(RE,o.m);this.W=new RP.World({x:0,y:RG_G});
    this.S={t:0,r:o.r>>>0,m:o.m,j:[],p:[],o:[],e:[],c:[],q:[],n:1,cf:o.cf||RG_C0.slice(),a:this.M.a,aO:this.M.a,tu:{i:-1,f:'ini',q:180,d:0,w:'',h:0,ron:1,R:o.cf?.[1]?0:RG_RONDAS(o.j.length),L:o.cf?.[1]?o.cf[1]*3600+180:0}};
    if(!this.S.cf[3])this.S.k=RG_MOCHILA(()=>this.RN());
    this.CF();
    this.M.e.forEach((e,i)=>{if(e.f)return;const p=CORTA([[e.p,...e.q||[]].map(p=>p.map(x=>round(x*K)))]);if(p.length)this.TE({o:i,p,q:[],m:e.m,u:e.u?1:0});});
    this.S.e.forEach(e=>{if(e.p.length===1&&abs(AREA(e.p[0][0]))/K/K<45000&&this.APOYO(e,e.p[0]))e.ap=1;});
    this.M.o.forEach((a,i)=>this.OB(a,i));
    this.W.step();if(!o.m.startsWith('mio-'))this.SORTEA();
    o.j.forEach(j=>this.JU(j));
    const l=this.S.j,n=l.length;for(let i=n-1;i>0;i--){const k=floor(this.RN()*(i+1));[l[i],l[k]]=[l[k],l[i]];}
    if(this.S.cf[6])l.forEach((j,i)=>j.eq=i%2);
    l.forEach((j,i)=>this.NACE(i,i));
  }
  CF(){this.G=RG_G*min(RG_GR[this.S.cf[2]],this.M.gr||1);this.W.gravity={x:0,y:this.G};const g=this.W.integrationParameters;this.W.timestep=1/60;g.lengthUnit=50;}
  libre(){this.W.free();}
  get TL(){const f=this.S.tu.f;return f==='final'||f==='libre';}
  queda(){const S=this.S,T=S.tu;if(T.f==='final')return T.em?T.q/60:0;if(this.S.cf[7])return T.f==='libre'?T.q/60:RG_LI[RG_MT.indexOf(this.S.cf[1])];if(T.L)return max(0,T.L-S.t)/60;return T.f==='turno'&&T.ron>=T.R&&!S.j.some((j,i)=>i>T.i&&!j.out)?T.q/60:1e9;}
  foto(){return JSON.stringify({S:this.S,w:B64(this.W.takeSnapshot())});}
  RN(){let t=this.S.r=(this.S.r+0x6D2B79F5)>>>0;t=imul(t^t>>>15,t|1);t^=t+imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;}
  B(e){return this.W.getRigidBody(e.b);}
  huella(){
    let h=2166136261;const f=new Float32Array(1),u=new Uint32Array(f.buffer),A=x=>{f[0]=x;h=imul(h^u[0],16777619)>>>0;};
    for(const l of[this.S.j,this.S.o,this.S.p,this.S.e])for(const e of l)if(e.b!=null){const p=this.B(e).translation();A(p.x);A(p.y);}
    for(const j of this.S.j){A(j.v);A(j.pu);}A(this.S.r%16777216);return h;
  }
  TE(e){
    const din=!!e.c,d=din?RP.RigidBodyDesc.dynamic().setTranslation(e.x,e.y).setRotation(e.a||0).setLinvel(e.vx||0,e.vy||0):RP.RigidBodyDesc.fixed(),b=this.W.createRigidBody(d);
    e.b=b.handle;delete e.x;delete e.y;delete e.a;delete e.vx;delete e.vy;this.TK(e,b);this.S.e.push(e);return e;
  }
  TK(e,b){
    const[v,t]=TRIS(e.p),A=d=>this.W.createCollider(d.setFriction(FRI[e.m]||.7).setRestitution(.05).setCollisionGroups(GR(GT,GO|GP|GM|GC|GT)),b);
    if(!e.c){if(t.length)A(RP.ColliderDesc.trimesh(new Float32Array(v),new Uint32Array(t),RP.TriMeshFlags.FIX_INTERNAL_EDGES));return;}
    for(let i=0;i<t.length;i+=3){
      const P=k=>({x:v[t[i+k]*2],y:v[t[i+k]*2+1]}),a=P(0),b2=P(1),c=P(2);
      if(abs((b2.x-a.x)*(c.y-a.y)-(c.x-a.x)*(b2.y-a.y))>16)A(RP.ColliderDesc.triangle(a,b2,c).setDensity(.035));
    }
  }
  TQ(e){const b=this.B(e);while(b.numColliders())this.W.removeCollider(b.collider(0),true);return b;}
  SORTEA(){
    const{w}=this.M,l=this.S.ra=[],n=min(9,2+round(w/420)),k=Object.keys(RG_FORMAS),R=(x,y,m)=>this.W.castRayAndGetNormal(new RP.Ray({x,y},{x:0,y:1}),1500,true,undefined,GR(65535,m));
    for(let v=0;v<n*40&&l.length<n;v++){
      const x=round(70+this.RN()*(w-140)),y=-60+this.RN()*this.M.a,s=k[v<k.length?v:floor(this.RN()*k.length)],[X,,,Y]=RG_FORMAS[s].p[0].map(abs).slice(0,4);
      if(l.some(q=>abs(q[0]-x)<150&&abs(q[1]-y)<150)||this.W.intersectionWithShape({x,y},0,new RP.Ball(50),undefined,GR(65535,GT|GO)))continue;
      const h=[-X,0,X].map(d=>R(x+d,y,GT|GO)),t=h[1]?.timeOfImpact;if(h.some(q=>!q||abs(q.timeOfImpact-t)>(v<n*14?5:13)||q.normal.y>(v<n*14?-.95:-.86))||y+t>this.S.a-24||R(x,y,GO)?.timeOfImpact<=t+1)continue;
      const q=[x,round(y+min(...h.map(q=>q.timeOfImpact))-Y),0,s,'raro'];l.push(q);this.OB(q,this.M.o.length+l.length-1);
    }
    this.W.step();
  }
  OB([x,y,a,s,m,u],i){
    const f=RG_F[m]?.[s];if(!f||y>this.M.h+260||x<-400||x>this.M.w+400)return;
    const b=this.W.createRigidBody(RP.RigidBodyDesc.dynamic().setTranslation(x,y).setRotation(a).setSleeping(true)),A=d=>d&&this.W.createCollider(d.setDensity(f.d[0]/1000).setFriction(f.d[1]).setRestitution(f.d[2]).setCollisionGroups(GR(GO,TODO|GM)),b);
    if(f.r)A(RP.ColliderDesc.ball(f.r));else for(const p of f.p)A(RP.ColliderDesc.convexHull(new Float32Array(p)));
    const D=m==='raro'?RG_RARO[s].v:DUR[m]||0;this.S.o.push({id:this.S.n++,s,m,v:u?0:D,V:D,b:b.handle,i});
  }
  JU(j){
    const l=this.S.j,k=l.findIndex(x=>x.id===j.id);
    if(k>=0){Object.assign(l[k],{out:0,n:j.n,ro:j.ro});return k;}
    if(l.filter(x=>!x.out).length>=RG_MAX)return-1;
    const U=RG_LISTA[this.S.cf[3]-1],am={};for(const w of RG_LISTA)am[w]=U?w===U?99:0:!this.S.k||this.S.k.includes(w)?AR[w].m:0;
    const q=l.filter(x=>!x.out&&x.eq).length,eq=this.S.cf[6]&&q*2<l.filter(x=>!x.out).length?1:0;
    l.push({id:j.id,n:j.n,ro:j.ro||[-1,-1,-1],bot:j.bot?1:0,eq,wi:j.wi|0,v:0,pu:0,mt:0,md:0,dn:0,b:null,dir:1,su:0,sa:0,mu:60,gi:0,ag:0,no:[0,-1],st:{},am,out:0,ul:null,x:0,y:0});
    return l.length-1;
  }
  ZONA(x,y){
    if(!this.S.cf[7])return true;const q=16,X=v=>round(v/q)+30;let z=ZO.get(this.M);
    if(!z){
      const A=new Mundo(this.RE,{m:this.S.m,r:1,j:[]}),n=round(this.M.w/q)+60,h=round(this.M.a/q)+30,b=new RP.Ball(PR-4),v=new Uint16Array(n*h),g=GR(65535,GT);let m=0;z={n,v,k:0};
      for(let y=0,k=0,i=0;y<h;y++)for(let x=0;x<n;x++,i++){if(v[i])continue;const p=[i];let c=0;k++;while(p.length){const j=p.pop();if(v[j])continue;const a=j%n,o=(j-a)/n;if(A.W.intersectionWithShape({x:(a-30)*q,y:(o-30)*q},0,b,undefined,g)){v[j]=65535;continue;}v[j]=k;c++;if(a)p.push(j-1);if(a<n-1)p.push(j+1);if(o)p.push(j-n);if(o<h-1)p.push(j+n);}if(c>m){m=c;z.k=k;}}
      A.libre();ZO.set(this.M,z);
    }
    const a=X(x),o=X(y);return[0,1,-1].some(d=>[0,1,-1].some(e=>z.v[(o+d)*z.n+a+e]===z.k));
  }
  LUGAR(n){
    const{w,s}=this.M,a=this.S.a,L=this.S.j.filter(j=>j.b!=null).map(j=>this.B(j).translation()),g=GR(65535,GT|GO|GC),bola=new RP.Ball(PR+3);
    const OK=(x,y,d)=>x>60&&x<w-60&&y<a-50&&!this.W.intersectionWithShape({x,y},0,bola,undefined,g)&&this.ZONA(x,y)&&L.every(p=>{const u=p.x-x,v=p.y-y;return u*u+v*v>d*d;});
    const RY=(x,y)=>this.W.castRayAndGetNormal(new RP.Ray({x,y},{x:0,y:1}),a+400-y,false,undefined,GR(65535,GT)),LL=this.M.hie?-.94:-.82;
    if(n!=null&&n<s.length&&OK(s[n][0],s[n][1],60)){const h=RY(...s[n]);if(h&&h.normal.y<LL&&s[n][1]+h.timeOfImpact<a-20)return s[n];}
    for(let i=0;i<300;i++){
      const x=70+this.RN()*(w-140),y=30+this.RN()*(a-110);if(!OK(x,y,0))continue;
      const h=RY(x,y),z=h?y+h.timeOfImpact-PR-14:0;if(h&&h.normal.y<(i<150?LL:-.8)&&OK(x,z,i<100?170:i<220?90:52))return[x,z];
    }
    const C=[];for(let x=70;x<w-60;x+=22)for(let y=40;y<a-60;y+=22){if(!OK(x,y,0))continue;const h=RY(x,y),z=h?y+h.timeOfImpact-PR-14:0;if(h&&h.normal.y<-.7&&OK(x,z,48))C.push([x,z]);}
    if(C.length)return C[floor(this.RN()*C.length)];
    for(let i=0;i<400;i++){
      const x=90+this.RN()*(w-180),y=60+this.RN()*(a-200);if(![-40,0,40].every(d=>OK(x+d,y,50)&&OK(x+d,y+PR+12,0)))continue;
      const X=round(x*K),Y=round((y+PR+4)*K),W=42*K,H=16*K;this.TE({o:-1,m:'ice',u:0,q:[],p:[[[X-W,Y,X+W,Y,X+W-H,Y+H,X-W+H,Y+H]]]});return[x,y];
    }
    return[w/2,-60];
  }
  SACA(i,p){
    const g=GR(65535,GT|GO),I=(x,y,r)=>this.W.intersectionWithShape({x,y},0,new RP.Ball(r),undefined,g);if(!I(p.x,p.y,5))return;
    const b=this.B(this.S.j[i]);let q=null;
    for(let r=12;r<320&&!q;r+=8)for(let k=0;k<16&&!q;k++){const a=27000+(k+1>>1)*(k&1?2250:-2250),x=p.x+MU_COS(a)*r,y=p.y+MU_SEN(a)*r;if(!I(x,y,PR))q=[x,y];}
    q??=this.LUGAR();b.setTranslation({x:q[0],y:q[1]},true);b.setLinvel({x:0,y:0},true);
  }
  NACE(i,n){
    const j=this.S.j[i],[x,y]=this.LUGAR(n);
    const b=this.W.createRigidBody(RP.RigidBodyDesc.dynamic().setTranslation(x,y).lockRotations().setCanSleep(false).setCcdEnabled(true));
    this.W.createCollider(RP.ColliderDesc.ball(PR).setDensity(.035).setFriction(.15).setFrictionCombineRule(RP.CoefficientCombineRule.Min).setRestitution(0).setCollisionGroups(GR(GP,TODO|GM)),b);
    Object.assign(j,{b:b.handle,v:RG_VIDA,je:RG_JE,vo:0,mu:0,gi:0,ag:0,st:this.S.tu.f==='libre'?{pr:150}:{},ul:null,x,y,dir:x<this.M.w/2?1:-1});
    this.EV.push(['nace',i,x,y]);
  }
  MUERE(i,c){
    const j=this.S.j[i];if(j.b==null)return;
    const p=this.B(j).translation();j.x=p.x;j.y=p.y;this.W.removeRigidBody(this.B(j));
    const L=this.S.tu.f==='final',F=L&&!this.S.tu.em,u=j.ul&&this.S.t-j.ul[1]<600?j.ul[0]:-1,q=F?0:j.pu,g=!F&&u>=0&&u!==i&&!this.AL(u,i)?1+min(RG_ROBO,q):0;
    j.b=null;j.v=0;j.mu=L?70:150;j.st={};if(!F){j.md++;j.pu=0;}if(g){this.S.j[u].pu+=g;this.S.j[u].mt++;}
    this.EV.push(['muere',i,p.x,p.y,c,u,g,q]);
  }
  AL(a,b){return!!this.S.cf[6]&&this.S.j[a].eq===this.S.j[b].eq;}
  GANA(){
    const l=this.S.j.map((j,i)=>[j,i]).filter(x=>!x[0].out),E=[0,1].map(e=>l.reduce((a,x)=>{if(x[0].eq===e)for(const k in a)a[k]+=x[0][k];return a;},{pu:0,mt:0,dn:0})),d=RG_ORD(...E);
    if(this.S.cf[6])return d?l.filter(x=>x[0].eq===(d>0?1:0)).map(x=>x[1]):[];
    const m=l.map(x=>x[0]).sort(RG_ORD)[0];return m&&m.pu+m.mt+m.dn?l.filter(x=>!RG_ORD(x[0],m)).map(x=>x[1]):[];
  }
  DA(i,d,u,c){
    const j=this.S.j[i];if(j.b==null||j.st.pr)return;
    const al=u>=0&&u!==i&&this.AL(u,i);d=max(1,round((al?d/2:d)*(u>=0&&this.S.j[u].st.fz?1.5:1)));
    if(j.st.es){const q=min(d,j.st.es);d-=q;if(!(j.st.es-=q))delete j.st.es;this.EV.push(['escudo',i,q]);if(!d)return;}
    j.v-=d;
    if(u>=0){j.ul=[u,this.S.t];if(u!==i&&!al&&(this.S.tu.f!=='final'||this.S.tu.em)){this.S.j[u].dn+=d;}}
    this.EV.push(['dano',i,d,c]);if(j.v<=0)this.MUERE(i,c);
  }
  XP(x,y,a,u){
    const[d,R,I,c1,c2]=a.x,S=this.S;
    this.EV.push(['x',x,y,R,a.fx||'bum',a.so||'',c2]);
    S.j.forEach((j,i)=>{
      if(j.b==null||a.am&&i===u)return;
      const b=this.B(j),p=b.translation(),dx=p.x-x,dy=p.y-y,l=sqrt(dx*dx+dy*dy)||1,e=max(0,l-PR);if(e>=R)return;
      const k=(R-e)/R;
      if(I){
        const v=b.linvel(),f=I*(.35+.65*k),ny=dy/l-.35;j.ul=[u,S.t];
        b.setLinvel({x:v.x+dx/l*f,y:min(v.y,120)+ny*f},true);b.setGravityScale(1,true);
        if(f>170){j.gi=150;j.su=0;b.lockRotations(false,true);b.setAngvel(dx/l*f*.022,true);}
      }
      if(a.apaga)delete j.st.fu;
      if(a.st&&!(a.st==='fu'&&p.y>this.S.a)){const T=(this.TL?{hi:75,pe:180,ma:240}:0)[a.st]||{fu:210,ac:300,ga:300}[a.st]||1;if(!j.st[a.st])this.EV.push(['st',i,a.st]);j.st[a.st]=max(j.st[a.st]||0,T);j.su2=u;}
      if(d)this.DA(i,d*k,u,a.st||'x');
    });
    for(const l of[S.o,S.c,S.e,S.p])for(let n=l.length-1;n>=0;n--){
      const o=l[n];if(l===S.e&&!o.c)continue;
      const b=this.B(o),p=l===S.e?b.worldCom():b.translation(),dx=p.x-x,dy=p.y-y,q=sqrt(dx*dx+dy*dy)||1,e=max(0,q-(l===S.p?4:25));if(e>=R)continue;
      const k=(R-e)/R,f=I*k*(l===S.p?.5:.8);
      if(I&&b.isDynamic()&&!b.isFixed()){const v=b.linvel(),g=min(1,60/max(30,b.mass()));b.setLinvel({x:v.x+dx/q*f*g,y:v.y+(dy/q-.3)*f*g},true);if(l!==S.p)b.setAngvel(b.angvel()+dx/q*f*g*.01,true);}
      if(l===S.p&&o.P.mi&&!o.P.mi.u&&d>8)o.t=min(o.t,8);
      if(l===S.o&&d&&o.V){o.v-=d*max(k,.5);if(o.v<=0)this.ROMPE(n,u);}
      if(l===S.c&&d>8){o.v-=d*k;if(o.v<=0){this.EV.push(['cajax',p.x,p.y]);this.W.removeRigidBody(b);l.splice(n,1);}}
    }
    if(c2>5){
      const p=[];for(let g=0;g<36000;g+=3000){const r=c1+this.RN()*(c2-c1);p.push(x+MU_COS(g)*r,y+MU_SEN(g)*r);}
      this.CRATER(p,x,y,c2);
    }
  }
  ROMPE(n,u){const o=this.S.o[n],b=this.B(o),p=b.translation(),R=o.m==='raro'&&RG_RARO[o.s];this.EV.push(['rompe',p.x,p.y,R?R.q:o.m,o.s]);this.W.removeRigidBody(b);this.S.o.splice(n,1);if(R?.e)this.HACE([{h:R.e}],p.x,p.y,u);if(R?.ca)this.CAJA(p.x,p.y,this.S.cf[3]?'vida':'muni',250);}
  CRATER(q,x,y,R){
    const S=this.S,L=S.e.slice();let toca=0;
    for(const e of L){
      if(e.u||S.cf[7]&&e.o>=0)continue;
      const b=this.B(e),t=b.translation(),r=b.rotation(),an=(r*36000/PI2)|0,c=e.c?MU_COS(an):1,s=e.c?MU_SEN(an):0;
      const w=[];for(let i=0;i<q.length;i+=2){const dx=q[i]-t.x,dy=q[i+1]-t.y;w.push(round((dx*c+dy*s)*K),round((dy*c-dx*s)*K));}
      const B=CAJA(e.p),C=CAJA([[w]]);if(C[0]>B[2]||C[2]<B[0]||C[1]>B[3]||C[3]<B[1])continue;
      const A0=e.p.reduce((a,p)=>a+abs(AREA(p[0])),0),n=CORTA(e.p,w),A1=n.reduce((a,p)=>a+abs(AREA(p[0])),0);
      if(e.p.length===n.length&&abs(A0-A1)<8*K*K&&e.p.every((p,i)=>p.length===n[i].length&&p[0].length===n[i][0].length))continue;
      toca=1;e.q.push(w);
      const fij=[],sue=[],g=n.map(p=>abs(AREA(p[0]))/K/K),m=max(0,...g);
      n.forEach((p,i)=>{if(e.c||(g[i]<45000&&(g[i]<m||m<2500)&&n.length>(m<2500?0:1)&&!this.APOYO(e,p)))(g[i]<350?0:sue.push(p));else fij.push(p);});
      this.TQ(e);
      const v=b.linvel();
      for(const p of sue)this.TROZO(e,p,t,c,s,r,v);
      if(e.c||!fij.length){this.W.removeRigidBody(b);S.e.splice(S.e.indexOf(e),1);}
      else{e.p=fij;this.TK(e,b);}
    }
    if(toca)for(const e of S.e.slice())if(!e.c&&e.ap&&!e.u){
      const B=CAJA(e.p);if(B[0]>x+R+30||B[2]<x-R-30||B[1]>y+R+30||B[3]<y-R-30||e.p.some(p=>this.APOYO(e,p)))continue;
      const b=this.B(e);for(const p of e.p)this.TROZO(e,p,{x:0,y:0},1,0,0,{x:0,y:0});this.W.removeRigidBody(b);S.e.splice(S.e.indexOf(e),1);
    }
    if(toca){for(const l of[S.o,S.c,S.j,S.e])for(const o of l)if(o.b!=null&&(l!==S.e||o.c)){const b=this.B(o);if(b.isSleeping()){const p=b.translation(),dx=p.x-x,dy=p.y-y;if(dx*dx+dy*dy<(R+260)*(R+260))b.wakeUp();}}
      const d=S.e.filter(e=>e.c);if(d.length>26){const e=d[0];this.W.removeRigidBody(this.B(e));S.e.splice(S.e.indexOf(e),1);}
      this.EV.push(['corte',x,y,R]);}
  }
  TROZO(e,p,t,c,s,r,v){
    const B=CAJA([p]),ox=round((B[0]+B[2])/2*K),oy=round((B[1]+B[3])/2*K),pp=p.map(a=>a.map((z,i)=>z-(i&1?oy:ox)));
    this.TE({o:e.o,m:e.m,u:0,c:[(e.c?e.c[0]:0)+ox/K,(e.c?e.c[1]:0)+oy/K],p:[pp],p0:pp,q:[],x:t.x+ox/K*c-oy/K*s,y:t.y+ox/K*s+oy/K*c,a:r,vx:v.x,vy:v.y});
    if(!e.c)e.q.push(p[0]);
  }
  APOYO(e,p){
    const f=p[0];let n=0;
    for(const o of this.S.e){
      if(o===e||o.c)continue;const B=CAJA(o.p),C=CAJA([p]);if(C[0]>B[2]||C[2]<B[0]||C[1]>B[3]||C[3]<B[1])continue;
      for(let i=0;i<f.length;i+=2)for(const q of o.p)if(CL.Clipper.PointInPolygon({X:f[i],Y:f[i+1]},PT(q[0]))!==0){if(++n>1)return 1;}
    }
    return 0;
  }
  RAYO(x,y,g,r,u){
    const dx=MU_COS(g),dy=MU_SEN(g),yo=this.S.j[u];let l=r.R;
    if(r.rb){
      let X=x,Y=y,a=dx,b=dy;
      for(let k=0;k<=r.rb;k++){
        const h=this.W.castRayAndGetNormal(new RP.Ray({x:X,y:Y},{x:a,y:b}),l,true,undefined,GR(65535,TODO),undefined,!k&&yo.b!=null?this.B(yo):undefined),d=h?h.timeOfImpact:l,N=X+a*d,M=Y+b*d;
        this.EV.push(['rayo',X,Y,N,M,r.ra]);if(!h)return;
        const p=h.collider.parent()?.handle,q=this.S.j.some(j=>j.b===p),Q=q||k===r.rb;this.XP(N,M,{...r.X,x:[r.X.x[0]+k*9,r.X.x[1],r.X.x[2],Q?r.X.x[3]:0,Q?r.X.x[4]:0]},u);if(q)return;
        const n=h.normal,m=2*(a*n.x+b*n.y);a-=m*n.x;b-=m*n.y;X=N+n.x*2;Y=M+n.y*2;
      }
      return;
    }
    const h=r.pa?null:this.W.castRay(new RP.Ray({x,y},{x:dx,y:dy}),l,true,undefined,GR(65535,TODO),undefined,yo.b!=null?this.B(yo):undefined);
    if(h)l=h.timeOfImpact;
    this.EV.push(['rayo',x,y,x+dx*l,y+dy*l,r.ra||'bala']);
    if(r.pa){
      const H=[];this.W.intersectionsWithRay(new RP.Ray({x,y},{x:dx,y:dy}),l,true,c=>{const p=c.collider.parent();const i=this.S.j.findIndex(j=>j.b===p?.handle);if(i>=0&&i!==u)H.push([c.timeOfImpact,i]);return true;},undefined,GR(65535,GP));
      H.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
      for(let d=30;d<l;d+=26){const px=x+dx*d,py=y+dy*d;if(px<-50||px>this.M.w+50||py>this.S.a||py<-900)break;if(this.W.intersectionWithShape({x:px,y:py},0,new RP.Ball(9),undefined,GR(65535,GT|GO)))this.XP(px,py,{x:[0,20,40,10,14],fx:'nada'},u);}
      for(const[d]of H)this.XP(x+dx*d,y+dy*d,r.X,u);
    }else if(h)this.XP(x+dx*l,y+dy*l,r.le?{...r.X,x:[r.X.x[0]+min(r.le,l*.07),...r.X.x.slice(1)]}:r.X,u);
    if(r.sa){
      let X=x+dx*l,Y=y+dy*l,v=new Set([u]);const p=h?.collider.parent()?.handle,i=this.S.j.findIndex(j=>j.b!=null&&j.b===p);if(i>=0)v.add(i);
      for(let k=0;k<r.sa;k++){
        let m=null,D=k||i>=0?84e3:26e3;this.S.j.forEach((j,n)=>{if(j.b==null||v.has(n)||this.AL(u,n))return;const q=this.B(j).translation(),a=q.x-X,b=q.y-Y,d=a*a+b*b;if(d<D){D=d;m=[n,q.x,q.y];}});
        if(!m)break;this.EV.push(['rayo',X,Y,m[1],m[2],r.ra]);v.add(m[0]);X=m[1];Y=m[2];this.XP(X,Y-4,{...r.X,x:[r.X.x[0]-k*5,...r.X.x.slice(1)]},u);
      }
    }
  }
  LANZA(P,x,y,g,v,u,o){
    if(this.S.p.length>90)return;
    const b=this.W.createRigidBody(RP.RigidBodyDesc.dynamic().setTranslation(x,y).setLinvel(MU_COS(g)*v+(o?.x||0),MU_SEN(g)*v+(o?.y||0)).setGravityScale(P.g).setCcdEnabled(true).setAngvel(P.gi||P.k==='r'?(MU_COS(g)>0?6:-6):0).setAngularDamping(P.k==='r'?1:0).setCanSleep(false));
    this.W.createCollider(RP.ColliderDesc.ball(P.r).setDensity(P.d).setFriction(P.z?1:.6).setRestitution(P.b).setRestitutionCombineRule(RP.CoefficientCombineRule.Max).setCollisionGroups(GR(GM,P.z||P.z2||P.bu?GT:P.apaga?GT|GO|GP:TODO)),b);
    const p={id:this.S.n++,P,u,t:P.t,b:b.handle,vx:0,vy:0,e:0};this.S.p.push(p);
    if(P.mi){const l=this.S.p.filter(q=>q.P.mi);if(l.length>40){this.S.p.splice(this.S.p.indexOf(l[0]),1);this.W.removeRigidBody(this.B(l[0]));}}
    if(P.ll&&this.S.j[u].b!=null)this.B(this.S.j[u]).collider(0).setSensor(true);
    return p;
  }
  EMITE(q){
    const{e,u,g,p,x:tx,y:ty}=q,j=this.S.j[u];
    let x,y;
    if(q.o){x=q.o[0];y=q.o[1];}else{if(j.b==null)return;const t=this.B(j).translation();x=t.x;y=t.y-3;}
    const n=e.c||1,un=e.d?1:n;
    for(let k=0;k<un;k++){
      const i=e.d?q.k:k,ab=(e.f||0)*100,G=g+(ab?round(e.z||q.o?(this.RN()-.5)*ab:n>1?(i/(n-1)-.5)*ab:0):0),c=MU_COS(G),s=MU_SEN(G);
      if(e.so&&i)this.EV.push(['pum',x,y,e.so]);
      if(e.re){const b=this.B(j),w=b.linvel();b.setLinvel({x:w.x-c*e.re,y:e.al?min(-e.al,-s*e.re-170):min(0,w.y)-s*e.re-170},true);b.setGravityScale(1,true);}
      else if(e.T===2){const o=this.S.j[this.CERCA(u,tx,ty)];if(!o)continue;const a=this.B(j),b=this.B(o),m=a.translation(),n=b.translation();for(const[B,p]of[[a,n],[b,m]]){B.setTranslation({x:p.x,y:p.y},true);B.setLinvel({x:0,y:0},true);}this.EV.push(['tele',m.x,m.y,n.x,n.y],['tele',n.x,n.y,m.x,m.y]);this.S.q.push({e:AR.camb.e[1],u,g,p,k:0,t:12,o:[m.x,m.y]});}
      else if(e.T===3){if(q.o)this.XP(x,y,e.X,u);}
      else if(e.T){const b=this.B(j);b.setTranslation({x:tx,y:ty},true);b.setLinvel({x:0,y:0},true);this.EV.push(['tele',x,y,tx,ty]);}
      else if(e.O){const py=ty-900+i*(900/n)*1.05;this.EV.push(['rayo',tx,-1500,tx,py,'orbi']);this.XP(tx,py,e.X,u);}
      else if(e.R)this.RAYO(x+c*20,y+s*20,G,e,u);
      else if(e.X)this.XP(x+c*e.l,y+s*e.l,e.X,u);
      else if(e.ci)this.LANZA(e.P,tx+(i-(n-1)/2)*(e.ci/n)+(this.RN()-.5)*20,-250,9000,e.v[0],u);
      else{
        const v=q.o?e.v[0]+(e.v[1]-e.v[0])*this.RN():e.v[0]+(e.v[1]-e.v[0])*p/100;let d=q.o?0:PR+e.P.r+4;
        if(d){const h=this.W.castRay(new RP.Ray({x,y},{x:c,y:s}),d+e.P.r,true,undefined,GR(65535,GT|GO),undefined,this.B(j));if(h)d=max(0,h.timeOfImpact-e.P.r-1);}
        this.LANZA(e.P,x+c*d,y+s*d-(q.o?3:0),G,v,u,q.iv);
      }
    }
  }
  CERCA(i,x,y){let m=-1,D=22500;this.S.j.forEach((j,n)=>{if(n===i||j.b==null)return;const p=this.B(j).translation(),d=(p.x-x)*(p.x-x)+(p.y-y)*(p.y-y);if(d<D){D=d;m=n;}});return m;}
  USA(i,e){
    const j=this.S.j[i];if(e.U==='v'){j.v=max(j.v,min(RG_VIDA,j.v+e.n));for(const k of['fu','ac','ga'])delete j.st[k];}else j.st[e.U]=e.U!=='es'&&this.TL?480:e.n;
  }
  HACE(l,x,y,u,v){
    for(const a of l){
      if(a.yo)this.DA(u,a.yo,u,'x');
      if(a.x)this.XP(x,y,a,u);
      if(a.h)for(const e of a.h){const g=e.f>=360?0:e.ab?9000:27000,iv=e.ab&&v?{x:v.x*.6,y:v.y*.4}:null;for(let k=0;k<(e.d?e.c:1);k++)this.S.q.push({e,u,g,iv,p:100,o:[x,y],k,t:(e.w||0)+(e.d?k*e.d:0)});}
      if(a.te){const j=this.S.j[u];if(j.b!=null&&y<this.S.a){const b=this.B(j),t=b.translation();this.EV.push(['tele',t.x,t.y,x,y-PR]);b.setTranslation({x,y:y-PR+4},true);b.setLinvel({x:0,y:0},true);}}
      if(a.mu){const X=round(x*K),Y=round(y*K),w=13*K,h=125*K,b=14*K;this.TE({o:-1,m:'ice',u:0,q:[],ap:1,p:[[[X-w,Y+b,X-w,Y-h+b,X+w,Y-h+b,X+w,Y+b]]]});this.EV.push(['muro',x,y]);}
    }
  }
  puede(i,w,g,p,x,y){
    const T=this.S.tu,j=this.S.j[i],A=AR[w];
    if(!j||j.b==null||j.out||(this.TL?T.f==='final'&&T.q<30||j.cd>0:T.f!=='turno'||T.i!==i||T.d||A?.li&&T.li))return'turno';
    if(!A||RG_ROTAS.includes(w))return'arma';
    if(!(j.am[w]>0))return'municion';
    if(!Number.isInteger(g)||abs(g)>36000||!Number.isInteger(p)||p<0||p>100)return'punteria';
    if(A.t==='o'&&!(Number.isFinite(x)&&Number.isFinite(y)&&x>=0&&x<=this.M.w&&y>=-200&&y<=this.S.a))return'lugar';
    if(w==='camb'&&this.CERCA(i,x,y)<0)return'lugar';
    if(w==='tele'&&(this.W.intersectionWithShape({x,y},0,new RP.Ball(PR),undefined,GR(65535,TODO))||!this.ZONA(x,y)))return'lugar';
    return'';
  }
  DISPARA(i,w,g,p,x,y){
    const no=this.puede(i,w,g,p,x,y),T=this.S.tu,F=this.TL;if(no){if(F)return;this.EV.push(['nulo',i,no]);return;}
    const A=AR[w],j=this.S.j[i];if(F){const l=T.f==='libre'||T.em;j.cd=l?RG_ES(A):48;j.w=A.li?j.w:w;j.a=g;delete j.st.pr;if(l&&j.am[w]<99)j.am[w]--;}else{if(j.am[w]<99)j.am[w]--;if(!A.li){T.d=1;T.w=w;}}
    if(A.li){if(!F)T.li=1;this.EV.push(['usa',i,w]);for(const e of A.e)this.USA(i,e);return;}
    j.dir=A.t==='o'?(x>=j.x?1:-1):MU_COS(g)>=0?1:-1;
    this.EV.push(['tiro',i,w,g]);let m=0;
    for(const e of A.e)if(e.T!==3)for(let k=0;k<(e.d?e.c:1);k++){const t=(w==='puno'||w==='esba'?6:0)+(e.w||0)+(e.d?k*e.d:0);m=max(m,t);this.S.q.push({e,u:i,g,p,x,y,k,t});}
    if(!F)T.q=min(T.q,m+270);
  }
  EVEN(a){
    const S=this.S,[c,...r]=a;
    if(c==='f')this.DISPARA(S.tu.i,...r);
    else if(c==='F')this.DISPARA(...r);
    else if(c==='z'){const j=S.j[r[0]];if(j&&this.TL)j.mk=r[1]&7;}
    else if(c==='+'){const i=this.JU(r[0]);if(i>=0)this.EV.push(['entra',i]);}
    else if(c==='-'){const i=S.j.findIndex(j=>j.id===r[0]&&!j.out);if(i<0)return;const j=S.j[i];if(j.b!=null){const p=this.B(j).translation();j.x=p.x;j.y=p.y;this.W.removeRigidBody(this.B(j));j.b=null;}j.out=1;j.v=0;j.mu=0;this.EV.push(['sale',i]);if(S.tu.i===i&&S.tu.f==='turno')S.tu.q=0;}
    else if(c==='s'&&S.tu.f==='turno')S.tu.q=min(S.tu.q,1);
  }
  SIG(){
    const S=this.S,T=S.tu,n=S.j.length,FI=()=>this.FINAL();
    if(T.L&&S.t>=T.L)return FI();
    for(let k=1;k<=n;k++){
      const i=T.i+k;if(i>=n&&T.i+k-n>=0&&!T.vu){T.vu=1;T.ron++;if(!T.L&&T.ron>T.R)return FI();this.EV.push(['ronda',T.ron]);}
      const j=S.j[i%n];if(j.out)continue;
      T.i=i%n;break;
    }
    if(S.cf[4])S.aO=max(340,S.aO-RG_AG[S.cf[4]]);T.vu=0;T.f='cambio';T.q=75;T.d=0;T.li=0;T.w='';T.h=0;for(const j of S.j)delete j.st.fz;this.EV.push(['sigue',T.i]);
    if(this.RN()<.42&&S.c.length<5)this.CAE();
  }
  EMPATE(){const l=this.S.j.filter(j=>!j.out).map(j=>[j.eq,j.pu]);if(this.S.cf[6])return l.reduce((a,[e,p])=>a+(e?p:-p),0)===0;l.sort((a,b)=>b[1]-a[1]);return l.length>1&&l[0][1]===l[1][1];}
  FINAL(){
    const S=this.S,T=S.tu,y=T.em,em=!y&&this.EMPATE();T.f='final';T.em=em?1:0;T.q=y?420:1200;T.h=em?T.q:T.q-110;T.i=-1;T.d=0;if(!y)S.j.forEach(j=>{j.mk=0;j.cd=0;j.w='';});
    if(!em)for(const i of this.GANA())S.j[i].wi++;this.EV.push([em?'empate':'final']);
  }
  LIBRE(){
    const S=this.S,T=S.tu,t=T.q;if(T.f==='ini'){T.f='libre';T.i=-1;T.d=0;T.q=RG_LI[RG_MT.indexOf(S.cf[1])]*60;S.j.forEach(j=>{j.mk=0;j.cd=0;j.w='nuke';});this.EV.push(['libre']);return;}
    T.q--;for(const j of S.j)if(j.cd>0)j.cd--;
    if(t%480===0&&S.c.length<4)this.CAE();
    if(t%900===0)this.EV.push(['hito']);
    if(t%1200===0){if(!S.cf[3]){for(const j of S.j)for(const w of S.k||RG_LISTA)if(AR[w].m<99&&j.am[w]<AR[w].m)j.am[w]++;this.EV.push(['repone']);}if(S.cf[4])S.aO=max(340,this.M.a*.62,S.aO-RG_AG[S.cf[4]]);}
    const O=[...this.M.o,...S.ra||[]];if(t%300===0&&O.length){const i=floor(this.RN()*O.length),a=O[i];if(!S.o.some(o=>o.i===i)&&!this.W.intersectionWithShape({x:a[0],y:a[1]},0,new RP.Ball(30),undefined,GR(65535,GO|GP|GC)))this.OB(a,i);}
    if(T.q<=0)this.FINAL();
  }
  CAE(){
    const[x,Y]=this.LUGAR(),h=this.W.castRay(new RP.Ray({x,y:Y},{x:0,y:-1}),520,true,undefined,GR(65535,GT|GO)),r=this.RN();
    this.CAJA(x,max(-80,Y-(h?max(0,h.timeOfImpact-24):520)),r<.4||this.S.cf[3]?'vida':'muni');
  }
  CAJA(x,y,k,v=20){
    const b=this.W.createRigidBody(RP.RigidBodyDesc.dynamic().setTranslation(x,y).setLinearDamping(2.2).setAngularDamping(3));
    this.W.createCollider(RP.ColliderDesc.cuboid(15,15).setDensity(.03).setFriction(.8).setCollisionGroups(GR(GC,TODO|GM)),b);
    if(this.S.c.length>15){this.W.removeRigidBody(b);return;}this.S.c.push({id:this.S.n++,k,v,b:b.handle});this.EV.push(['caja',x]);
  }
  TURNO(){
    const S=this.S,T=S.tu,act=S.j.filter(j=>!j.out);
    if(T.f==='final'){for(const j of S.j)if(j.cd>0)j.cd--;if(T.q>0&&--T.q===0&&T.em)this.FINAL();return;}
    if(!act.length)return;
    if(S.cf[7]&&(T.f==='libre'||T.f==='ini'&&T.q<=1))return this.LIBRE();
    if(T.f==='ini'){if(--T.q<=0)this.SIG();return;}
    if(T.f==='cambio'){
      const j=S.j[T.i];if(j.out)return this.SIG();
      if(--T.q<=0){if(j.b==null)this.NACE(T.i);delete j.st.pa;T.f='turno';T.q=(S.cf[0]||RG_TURNO)*60;T.h=0;this.EV.push(['turno',T.i]);}
      return;
    }
    if(T.f==='turno'){
      const j=S.j[T.i];T.q--;if(T.L&&S.t>=T.L)T.q=0;
      if(T.q<=0||j.b==null){T.f='quieto';T.q=600;T.h=0;for(const k of['hi','pe','ma','po'])delete j.st[k];}
      return;
    }
    let q=S.q.length||S.p.some(p=>!p.P.z&&!(p.P.mi&&p.pe))||S.j.some(j=>j.mu>0&&!j.out);
    if(!q)for(const l of[S.j,S.o,S.e])for(const o of l)if(o.b!=null&&(l!==S.e||o.c)){const v=this.B(o).linvel();if(v.x*v.x+v.y*v.y>400)q=1;}
    T.h=q?0:T.h+1;if(--T.q<=0||T.h>25)this.SIG();
  }
  SUELO(j,b){
    const p=b.translation();let m=null;
    for(const dx of[0,-13,13]){
      const h=this.W.castRayAndGetNormal(new RP.Ray({x:p.x+dx,y:p.y},{x:0,y:1}),sqrt(PR*PR-dx*dx)+8,true,undefined,GR(65535,GT|GO|GP|GC),undefined,b);
      if(h&&h.normal.y<-.4&&(!m||h.normal.y<m.normal.y))m=h;
    }
    return m;
  }
  RAROS(){return this.S.o.filter(o=>o.m==='raro'&&(o.s==='venti'||o.s==='resorte')).map(o=>{const b=this.B(o),p=b.translation();return abs(b.rotation())<.6&&{id:o.id,f:o.s==='venti',x:p.x,y:p.y};}).filter(o=>o);}
  SOPLA(Z,p){let s=0;for(const o of Z)if(o.f&&abs(p.x-o.x)<38&&p.y<o.y-8&&o.y-p.y<330)s=max(s,1-(o.y-p.y)/360);return s;}
  CAMINA(k){
    const S=this.S,T=S.tu,Z=this.RAROS();
    S.j.forEach((j,i)=>{
      j.vo=0;if(j.b==null)return;
      const b=this.B(j),h=this.SUELO(j,b);let v=b.linvel();const p=b.translation(),r=Z.find(o=>!o.f&&abs(p.x-o.x)<44&&o.y>p.y&&o.y-p.y<PR+17);
      if(r&&v.y>-60&&!j.sa&&(this.TL||T.f==='turno'&&T.i===i||v.y>150)){b.setLinvel({x:v.x*1.15,y:this.TL||T.i===i?-530:-v.y*.6},true);b.setGravityScale(1,true);j.sa=20;j.su=0;this.EV.push(['resorte',r.x,r.y,r.id]);v=b.linvel();}
      const s=this.SOPLA(Z,p);if(s){b.setLinvel({x:v.x,y:(v.y-s*17)*.985},true);b.setGravityScale(1,true);v=b.linvel();}
      if(j.st.pa&&v.y>95){b.setLinvel({x:v.x,y:95},true);v=b.linvel();}
      let m=j.st.hi||j.ag?0:this.TL?j.mk|0:T.f==='turno'&&T.i===i?k:0;if(j.st.ma)m=m&4|(m&1?2:0)|(m&2?1:0);const dir=(m&2?1:0)-(m&1?1:0);
      j.su=h?1:0;if(j.sa>0)j.sa--;if(h)j.no=[h.normal.x,h.normal.y];
      if(j.gi>0){
        j.gi--;const s=v.x*v.x+v.y*v.y;
        if(h&&s<3600&&j.gi<130||j.gi===0){j.gi=0;b.setRotation(0,true);b.setAngvel(0,true);b.lockRotations(true,true);}
        b.setGravityScale(1,true);return;
      }
      const hi=h?.collider.friction()<.1,fi=h?.collider.parent()?.isFixed(),sp=j.st.pe?60:150;
      if(dir)j.dir=dir;
      if(h&&j.sa<30&&v.y>-120){
        const nx=h.normal.x,ny=h.normal.y;let tx=-ny*dir,ty=nx*dir;
        if(dir){const a=hi?.12:.45,q=ty<-.8?0:1;b.setLinvel({x:v.x+(tx*sp*q-v.x)*a,y:v.y+(ty*sp*q-v.y)*a},true);b.setGravityScale(hi?1:.3,true);}
        else if(hi&&(ny>-.9||abs(v.x)>25)){b.setLinvel({x:v.x*.985,y:v.y},true);b.setGravityScale(1,true);}
        else if(fi&&ny<-.62){b.setLinvel({x:v.x*.6,y:v.y>0?v.y*.6:v.y},true);b.setGravityScale(abs(v.x)<30&&h.timeOfImpact<PR+3?0:1,true);}
        else{b.setLinvel({x:v.x*.85,y:v.y},true);b.setGravityScale(1,true);}
      }else{
        b.setGravityScale(1,true);
        if(dir&&!(v.x*dir>sp))b.setLinvel({x:v.x+dir*9,y:v.y},true);
      }
      if(m&4&&h&&!j.sa&&!j.st.pe){b.setLinvel({x:max(-170,min(170,v.x+dir*60)),y:j.st.po?-620:-375},true);b.setGravityScale(1,true);j.sa=42;j.su=0;this.EV.push(['salta',i]);}
      if(!S.cf[8])return;
      if(m&4&&j.je>0&&!j.st.pe&&p.y>-400&&(!h||j.sa)){const w=b.linvel();j.je--;j.vo=1;b.setLinvel({x:w.x+(dir&&w.x*dir<240?dir*7:0),y:min(w.y,max(-320,w.y-this.G/60-16))},true);b.setGravityScale(1,true);}
      else j.je=min(RG_JE,j.je+(h?4:S.t&1));
    });
  }
  ESTADOS(){
    const S=this.S,t=S.t;
    S.j.forEach((j,i)=>{
      if(j.mu>0&&!j.out&&--j.mu===0)this.NACE(i);
      if(j.b==null)return;
      const p=this.B(j).translation(),s=j.st,u=j.su2??-1;j.x=p.x;j.y=p.y;
      for(const[k,d,c]of[['fu',4,26],['ac',4,32],['ga',3,28]])if(s[k]){if(s[k]%c===0)this.DA(i,d,u,k);if(j.b==null)return;if(--s[k]<=0)delete s[k];}
      if(this.TL)for(const k of['hi','pe','ma','fz','po','pr','pa'])if(s[k]&&--s[k]<=0)delete s[k];
      if(p.x<-RG_FU||p.x>this.M.w+RG_FU||p.y>this.M.h+400)return this.MUERE(i,'fuera');if(p.y<-5000){const b=this.B(j),v=b.linvel();if(v.y<0)b.setLinvel({x:v.x,y:0},true);}
      if(p.y>this.S.a+6){
        const b=this.B(j),v=b.linvel();if(!j.ag){this.EV.push(['agua',p.x,this.S.a,1]);if(j.gi){j.gi=0;b.lockRotations(true,true);}}
        delete s.fu;j.ag++;b.setLinvel({x:v.x*.94,y:v.y+(45-v.y)*.12},true);b.setGravityScale(0,true);
        if(j.ag>95)this.MUERE(i,'agua');
      }else{j.ag=0;if((t+i)%10===0)this.SACA(i,p);}
      for(let n=S.c.length-1;n>=0;n--){
        const c=S.c[n],q=this.B(c).translation(),dx=q.x-p.x,dy=q.y-p.y;if(dx*dx+dy*dy>2200)continue;
        let d='';
        if(c.k==='vida')j.v=min(RG_VIDA+50,j.v+60);
        else{const l=RG_LISTA.filter(w=>AR[w].m<99&&!RG_ROTAS.includes(w));d=l[floor(this.RN()*l.length)];j.am[d]+=min(2,AR[d].m);}
        this.EV.push(['toma',i,c.k,d,q.x,q.y]);this.W.removeRigidBody(this.B(c));S.c.splice(n,1);
      }
    });
    for(const l of[S.o,S.c,S.e])for(let n=l.length-1;n>=0;n--){
      const o=l[n];if(l===S.e&&!o.c)continue;const b=this.B(o),p=b.translation();
      if(p.y>this.M.h+260||p.x<-400||p.x>this.M.w+400){this.W.removeRigidBody(b);l.splice(n,1);continue;}
      if(p.y>this.S.a&&!b.isSleeping()){
        const f=o.m==='wood'||o.m==='ice'||l===S.c,v=b.linvel();if(!o.ag){o.ag=1;this.EV.push(['agua',p.x,this.S.a,0]);}
        b.setLinvel({x:v.x*.97,y:v.y*.93-(f?min(1,(p.y-this.S.a)/14)*16:4)},true);b.setAngvel(b.angvel()*.96,true);
      }
    }
  }
  PROY(){
    const S=this.S,L=S.p.slice(),Z=L.length?this.RAROS():[];
    for(const p of L){
      const b=this.W.getRigidBody(p.b);if(!b||!S.p.includes(p))continue;
      const P=p.P,t=b.translation(),v=b.linvel(),FIN=h=>{S.p.splice(S.p.indexOf(p),1);this.W.removeRigidBody(b);const j=S.j[p.u];if(P.ll&&j.b!=null){const B=this.B(j);B.collider(0).setSensor(false);B.setLinvel({x:-v.x*.25,y:-190},true);}if(h)this.HACE(P.a,t.x,t.y,p.u,v);};
      p.e++;
      if(t.x<-600||t.x>this.M.w+600||t.y>this.M.h+100||t.y<-9000){FIN(0);continue;}
      if(P.g&&!p.pe&&!p.D){const s=this.SOPLA(Z,t);if(s)b.setLinvel({x:v.x,y:v.y-s*26*P.g},true);}
      if(P.mi&&p.e>=P.t){FIN(0);continue;}
      if(P.ll){const j=S.j[p.u];if(j.b==null){FIN(0);continue;}const B=this.B(j);B.setTranslation({x:t.x,y:t.y},true);B.setLinvel({x:v.x,y:v.y},true);j.dir=v.x<0?-1:1;}
      if(t.y>this.S.a+4&&!P.z2){if(!p.ag){p.ag=1;this.EV.push(['agua',t.x,this.S.a,0]);}if(P.z||P.k==='t'||p.ag++>40){FIN(0);continue;}b.setLinvel({x:v.x*.9,y:v.y*.9},true);}
      if(p.pe){
        const[h,x,y,r0]=p.pe,o=this.W.getRigidBody(h);let ok=!!o;
        if(ok){const q=o.translation(),a=(((o.rotation()-r0)*36000/PI2)|0),C=MU_COS(a),s=MU_SEN(a);t.x=q.x+x*C-y*s;t.y=q.y+x*s+y*C;b.setTranslation(t,true);if(!S.j.some(j=>j.b===h)&&p.e%5===0)ok=!!this.W.intersectionWithShape(t,0,new RP.Ball(P.r+6),undefined,GR(65535,GT|GO));}
        if(!ok){p.pe=0;b.setBodyType(RP.RigidBodyType.Dynamic,true);b.collider(0).setSensor(false);b.setLinvel({x:0,y:20},true);}
      }
      if(P.mi&&p.pe&&p.e>P.mi.e&&!(p.dq&&p.dq-->1)){
        const M=P.mi,k=S.j.findIndex((j,i)=>{if(j.b==null||!M.y&&(i===p.u||this.AL(p.u,i)))return false;const q=this.B(j).translation(),x=q.x-t.x,y=q.y-t.y;return x*x+y*y<M.r*M.r;});
        if(k>=0){if(!M.u||(p.ng=(p.ng|0)+1)>=M.u){FIN(1);continue;}p.dq=40;this.HACE(P.a,t.x,t.y+6,p.u,v);if(!S.p.includes(p))continue;}
      }
      if(P.bu){
        const B=P.bu,o=S.j[p.u],k=p.dq;let l=p.ng|0;S.j.forEach((j,i)=>{if(j.b==null||i===p.u||l>>(i%16)&1)return;const q=this.B(j).translation(),x=q.x-t.x,y=q.y-t.y;if(x*x+y*y<1296){l|=1<<(i%16);const a=j.v;this.DA(i,B.d,p.u,'x');if(o.b!=null)o.v=max(o.v,min(RG_VIDA,o.v+round((a-max(0,j.v))/2)));this.EV.push(['x',q.x,q.y,30,'golpe','puno_g',0]);}});p.ng=l;
        if(!k&&(p.e>=B.t||this.W.intersectionWithShape(t,0,new RP.Ball(P.r+3),undefined,GR(65535,GT|GO)))){p.dq=1;p.ng=0;b.collider(0).setSensor(true);if(p.e<B.t)this.XP(t.x,t.y,{x:[8,34,60,14,20],fx:'tierra',am:1},p.u);if(!S.p.includes(p))continue;}
        if(p.dq){if(o.b==null){FIN(0);continue;}const q=this.B(o).translation(),x=q.x-t.x,y=q.y-t.y,s=sqrt(x*x+y*y)||1;if(s<40){FIN(0);continue;}b.setLinvel({x:x/s*680,y:y/s*680},true);}
        if(--p.t<=0)FIN(0);continue;
      }
      if(P.H&&p.e>25){
        let m=null,D=1e12;S.j.forEach((j,i)=>{if(j.b==null||i===p.u)return;const q=this.B(j).translation(),dx=q.x-t.x,dy=q.y-t.y,l=dx*dx+dy*dy;if(l<D){D=l;m=[dx,dy];}});
        if(m){const l=sqrt(D)||1,x=v.x+m[0]/l*P.H,y=v.y+m[1]/l*P.H,s=sqrt(x*x+y*y),k=s>560?560/s:1;b.setLinvel({x:x*k,y:y*k},true);}
      }
      if(P.ca!=null&&p.e>=50&&v.y>P.ca){FIN(1);continue;}
      if(P.cada&&p.e%P.cada.t===0){this.XP(t.x,t.y,{x:P.cada.x,st:P.cada.st,fx:P.cada.fx||'nada',am:P.cada.am},p.u);if(!S.p.includes(p))continue;}
      if(p.D){
        const D=p.D;if(!P.D.j){D[0]*=.985;D[1]=max(.08,D[1])+.012;const s=sqrt(D[0]*D[0]+D[1]*D[1]);D[0]/=s;D[1]/=s;}
        if(D[2]%P.D.c===0)this.XP(t.x+D[0]*10,t.y+D[1]*10,{x:P.D.x,fx:'tierra'},p.u);
        if(!--D[2]){FIN(1);continue;}if(!S.p.includes(p))continue;
        if(this.W.castRay(new RP.Ray({x:t.x-D[0]*6,y:t.y-D[1]*6},{x:D[0],y:D[1]}),58,true,undefined,GR(65535,GT|GO))){b.setLinvel({x:D[0]*P.D.v,y:D[1]*P.D.v},true);continue;}
        p.dq=D[2];p.D=0;b.collider(0).setSensor(false);b.setGravityScale(P.g,true);b.setLinvel({x:D[0]*P.D.v,y:D[1]*P.D.v},true);
      }
      let g=0,otro=null;const c=b.collider(0);
      this.W.contactPairsWith(c,o=>{if(g)return;this.W.contactPair(c,o,m=>{for(let i=0;i<m.numContacts();i++)if(m.contactDist(i)<1.5){g=1;otro=o;}});});
      const dv=abs(v.x-p.vx)+abs(v.y-p.vy);
      if(g){
        const h=otro.parent().handle,i=S.j.findIndex(j=>j.b===h);
        if(P.dm&&i>=0&&!p.dm){const s=sqrt(p.vx*p.vx+p.vy*p.vy);if(s>120){p.dm=1;this.DA(i,min(60,s*P.dm),p.u,'golpe');if(P.st&&S.j[i].b!=null){S.j[i].st[P.st]=210;S.j[i].su2=p.u;}}}
        if(P.D&&!(P.D.j&&i>=0)){const s=sqrt(p.vx*p.vx+p.vy*p.vy)||1,x=p.vx/s,y=p.vy/s;p.D=[x,y,p.dq||P.D.t];c.setSensor(true);b.setGravityScale(0,true);b.setLinvel({x:x*P.D.v,y:y*P.D.v},true);b.setAngvel(0,true);this.EV.push(['taladra',p.id]);continue;}
        if(P.golpe&&dv>250&&(p.ng=(p.ng|0)+1)<4)this.XP(t.x,t.y+P.r*.6,{...P.golpe,am:1},p.u);
        if(P.pe&&!p.pe){const B=otro.parent(),q=B.translation(),r=B.rotation(),a=((-r*36000/PI2)|0),x=t.x-q.x,y=t.y-q.y;c.setSensor(true);b.setBodyType(RP.RigidBodyType.KinematicPositionBased,true);p.pe=i>=0?[h,x,y,r]:[h,x*MU_COS(a)-y*MU_SEN(a),x*MU_SEN(a)+y*MU_COS(a),0];this.EV.push(['pega',t.x,t.y]);}
        else if(P.k!=='r'){FIN(1);continue;}
        else if(dv>110&&!P.z)this.EV.push(['bota',t.x,t.y,dv,P.r>12?'pique_p':'pique']);
      }
      p.vx=v.x;p.vy=v.y;
      if(--p.t<=0)FIN(1);
    }
  }
  paso(m,ev){
    const S=this.S;this.EV=[];S.t++;
    if(ev)for(const e of ev)this.EVEN(e);
    if(S.a>S.aO)S.a=max(S.aO,S.a-.4);
    this.TURNO();
    this.CAMINA(m);
    const Q=S.q;S.q=[];for(const q of Q)if(q.t-->0)S.q.push(q);else this.EMITE(q);
    const A=S.j.map(j=>{if(j.b==null)return null;const b=this.B(j),v=b.linvel();return[v.x,v.y+b.gravityScale()*this.G/60];});
    this.W.step();
    S.j.forEach((j,i)=>{
      if(j.b==null||!A[i])return;const v=this.B(j).linvel(),x=v.x-A[i][0],y=v.y-A[i][1],d=sqrt(x*x+y*y);
      if(d>540&&!j.st.po&&!S.cf[8])this.DA(i,min(40,d*.034),j.ul&&S.t-j.ul[1]<400?j.ul[0]:-1,'caida');else if(d>200&&j.gi)this.EV.push(['bota',j.x,j.y,d,'pique_p']);
    });
    this.PROY();this.ESTADOS();
    return this.EV;
  }
}
