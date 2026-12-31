import RP from '../lib/rapier/rapier.mjs';
import{RG_ARMAS as AR,RG_LISTA,RG_ROTAS}from'./Reglas.js';
const{abs,cos,sin,atan2,PI,random:RD,round,hypot,max,min}=Math,GR=(65535<<16)|(1|2|16),PG=(65535<<16)|(1|2|4|16);
export const BO_N=['Pluma Fuego','Aleta Loca','Pico Duro','Don Hielo','Nevado','Patin','Copito','Iglu'];
const NB=['nuke','mbaz','mort','crac','frag','perf','molo','niev','gato','choc','pmor','glob','mina','abro','goo','kami','doom','mega','arti','tala','caza','grana','raci','cind','limo','dina','pega','lgra'],NA=['pist','esco','fran','mini','saco','lase','riel','rayo','guad','vaci','llam','plas','espe','beng','conf'];
export class Bot{
  constructor(){this.k='';}
  mando(M,i){
    const r=this.piensa(M,i),S=M.S,j=S.j[i];if(!S.cf[8]||!M.TL||j.b==null)return r;
    const b=M.B(j),p=b.translation(),v=b.linvel(),A=(x,y,d)=>M.W.castRay(new RP.Ray({x:p.x+x,y:p.y},{x:0,y}),d,false,undefined,GR);let E=null,D=1e9;
    S.j.forEach((o,n)=>{if(n===i||o.b==null||M.AL(i,n))return;const q=M.B(o).translation(),d=hypot(q.x-p.x,q.y-p.y);if(d<D){D=d;E=q;}});
    const s=A(0,1,S.a-p.y),vacio=!s&&v.y>-40;if(j.je<30)this.des=1;else if(j.je>130)this.des=0;
    if(vacio){if(!(r[0]&3))r[0]|=p.x<M.M.w/2?2:1;r[0]|=4;}
    else if(!this.des&&E&&!A(0,-1,70)&&(E.y<p.y-70||r[0]&3&&D>330&&(!s||s.timeOfImpact<130))&&v.y>-230)r[0]|=4;
    return r;
  }
  piensa(M,i){
    const S=M.S,T=S.tu,j=S.j[i],F=M.TL,hecho=F?j.cd>0:T.d;if(F){if(j.cd>(this.cd|0))this.k='';this.cd=j.cd;}const k=T.ron+'.'+i+'.'+j.md;if(this.k!==k){this.k=k;this.t=0;this.pl=null;this.m=0;this.an=F?(T.f==='libre'?40+RD()*110:20+RD()*60)|0:70+RD()*90|0;this.w='';this.ap=0;}
    if(j.b==null||T.f!=='turno'&&!F)return[0,[]];
    const t=this.t++,p=M.B(j).translation();let E=null,D=1e9;
    S.j.forEach((o,n)=>{if(n===i||o.b==null||M.AL(i,n))return;const q=M.B(o).translation(),d=max(1,hypot(q.x-p.x,q.y-p.y)-o.pu*70);if(d<D){D=d;E=q;}});
    if(!E)return[0,[]];
    if(t<this.an||hecho){
      if(t%18===0){const s=(hecho?RD()<.5:D<260)?-Math.sign(E.x-p.x):Math.sign(E.x-p.x),h=M.W.castRay(new RP.Ray({x:p.x+s*46,y:p.y-20},{x:0,y:1}),190,false,undefined,GR),ok=h&&p.y-20+h.timeOfImpact<M.S.a-12&&p.x+s*60>30&&p.x+s*60<M.M.w-30;this.m=ok&&(hecho?t<this.an+200&&RD()<.6:1)?(s>0?2:1):0;if(this.m&&this.x!=null&&abs(this.x-p.x)<6)this.m|=4;this.x=p.x;}
      return[this.m,[]];
    }
    if((T.f==='libre'||!F&&!T.li)&&!M.S.cf[3]&&t===this.an){const c=j.v<80&&j.am.cura>0?'cura':j.v<110&&j.am.escu>0&&RD()<.5?'escu':'';if(c)return[0,[['f',c,0,0,0,0]]];}
    if(!this.pl)this.pl={n:0,b:null,s:1e9,ws:this.elige(M,j,p,E)};
    const P=this.pl;
    if(P.ws.a){this.w=P.ws.w;this.ap=P.ws.a;if(P.e??(P.e=t+28),t<P.e)return[0,[]];return[0,[['f',this.w,this.ap,100,P.ws.x|0,P.ws.y|0]]];}
    this.w=P.ws.w;
    if(P.n<18){for(let q=0;q<2&&P.n<18;q++)this.prueba(M,i,p,P,P.n++);if(P.b)this.ap=P.b[0];return[0,[]];}
    if(P.fin==null)P.fin=t+22;if(t<P.fin)return[0,[]];
    const b=P.b||[E.x>p.x?-5000:-13000,60];return[0,[['f',this.w,round(b[0]+(RD()-.5)*760),max(8,min(100,round(b[1]+(RD()-.5)*9))),0,0]]];
  }
  elige(M,j,p,E){
    const ok=w=>j.am[w]>0&&!RG_ROTAS.includes(w),dx=E.x-p.x,dy=E.y-p.y+3,d=hypot(dx,dy),a=round((atan2(dy,dx)+(RD()-.5)*.15)*18000/PI),U=RG_LISTA[M.S.cf[3]-1];
    if(U){const t=AR[U].t;return t==='p'?{w:U}:{w:U,a:a||1,x:max(0,min(M.M.w,round(E.x+(RD()-.5)*120))),y:max(0,round(E.y))};}
    if(d<150&&RD()<.5&&ok('trab'))return{w:'trab',a:a||1};if(d<78&&RD()<.8)return{w:ok('esba')&&RD()<.5?'esba':'puno',a:a||1};
    const h=M.W.castRay(new RP.Ray({x:p.x,y:p.y-3},{x:dx/d,y:dy/d}),d,true,undefined,GR);
    if(!h&&RD()<.55){const l=NA.filter(w=>ok(w)&&(w!=='esco'||d<380)&&(w!=='rayo'||d<600)&&(w!=='guad'||d<330));if(l.length)return{w:l[RD()*l.length|0],a:a||1};}
    const l=NB.filter(w=>ok(w)&&(d>420||w!=='mega')&&(d>200||w!=='kami'));return{w:l[RD()*l.length|0]||'nuke'};
  }
  prueba(M,i,p,P,n){
    const e=AR[this.w].e[0],g=M.G*e.P.g/30,s=n%2?-1:1,A=(-.12-(n>>1)*.17)*1,an=s>0?A:-PI-A;
    for(let w=22;w<=100;w+=6){
      const v=e.v[0]+(e.v[1]-e.v[0])*w/100;let x=p.x+cos(an)*34,y=p.y-3+sin(an)*34,vx=cos(an)*v,vy=sin(an)*v,l=0;
      for(let t=0;t<110;t++){vy+=g;const dx=vx/30,dy=vy/30,d=hypot(dx,dy);if(M.W.castRay(new RP.Ray({x,y},{x:dx/d,y:dy/d}),d,true,undefined,PG)){l=1;break;}x+=dx;y+=dy;if(y>M.S.a||x<-60||x>M.M.w+60)break;}
      if(!l)continue;let c=0;
      M.S.j.forEach((o,k)=>{if(o.b==null)return;const q=M.B(o).translation(),r=hypot(q.x-x,q.y-y);c+=k===i?(r<150?(150-r)*2.4:0):M.AL(i,k)?max(0,120-r):-max(0,170-r);});
      c+=RD()*8;if(c<P.s){P.s=c;P.b=[round(an*18000/PI),w];}
    }
  }
}
