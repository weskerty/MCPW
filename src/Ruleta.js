import{MP_DE,MP_LISTA}from'./Mapas.js';
import{RG_SALE}from'./Reglas.js';
import{VS_IM,VS_HS,VS_FO}from'./Lamina.js';
const{min,max,floor}=Math,W=192,H=108,PA=W+10,IM=new Map();
export const RU_MAPA=(RE,m)=>{const M=MP_DE(RE,m);return m.startsWith('azar-')?'Al azar: '+RE.t[M.t].n:M.n;};
const LAM=(RE,m,foto,li)=>{
  const M=MP_DE(RE,m),T=RE.t[M.t],c=document.createElement('canvas'),g=c.getContext('2d'),z=max(W/M.w,H/M.h);c.width=W;c.height=H;
  const D=i=>{
    g.setTransform(1,0,0,1,0,0);if(i){const w=min(i.width,i.height*W/H);g.drawImage(i,(i.width-w)/2,0,w,i.height,0,0,W,H);}else{const f=g.createLinearGradient(0,0,0,H);T.cielo.forEach((k,i)=>f.addColorStop(i/2,k));g.fillStyle=f;g.fillRect(0,0,W,H);}
    g.setTransform(z,0,0,z,W/2-M.w/2*z,H-M.h*z);g.lineJoin='round';
    for(const e of M.e){const p=new Path2D();for(const q of[e.p,...e.q||[]]){for(let i=0;i<q.length;i+=2)p[i?'lineTo':'moveTo'](q[i],q[i+1]);p.closePath();}g.fillStyle=e.f?'#0a0c1888':T.part[0];g.fill(p,'evenodd');if(!e.f){g.lineWidth=14;g.strokeStyle='#1a1410';g.stroke(p);}}
    g.fillStyle=T.liq[2]+'cc';g.fillRect(-900,M.a,M.w+1800,900);li?.();
  };
  D();const k=foto&&VS_FO(T,VS_HS(M,m),M);if(k){IM.get(k)||IM.set(k,VS_IM('fondos/'+k+'_b.webp').catch(()=>null));IM.get(k).then(i=>i&&D(i));}
  return c;
};
export class Ruleta{
  constructor({EL,RE,so,foto,que}){
    Object.assign(this,{RE,so,foto,que,q:matchMedia('(prefers-reduced-motion:reduce)').matches,c:EL('canvas',{'aria-hidden':'true'}),n:EL('span'),m:EL('b'),v:EL('i',{role:'status'})});this.e=EL('div',{c:'ru'},this.c,EL('div',{'aria-hidden':'true'},this.n,this.m),this.v);
  }
  pon([m,cf],ms,a,b){
    const t=performance.now(),k=''+cf;
    if(this.k!==m){this.k=m;const l=MP_LISTA(this.RE).filter(x=>x[2]&&x[0]!==m).map(x=>x[0]).sort(()=>Math.random()-.5).slice(0,8);this.l=[m,...l].map(x=>[LAM(this.RE,x,this.foto,()=>this.p=-1),RU_MAPA(this.RE,x)]);this.t=[t,max(0,ms-a)];this.z=-1;this.fi=0;}
    if(this.cf!==k){this.cf=k;const x=this.t[0]+this.t[1],i=max(t,x);const o=this.o=[this.que(cf)];while(o.length<18){const q=this.que(RG_SALE(4));if(q!==o[0])o.unshift(q);}this.u=[i,max(0,t+ms-b-i)];this.y=-1;this.fi=0;}
    if(Math.abs(t+ms-this.f)>600&&!this.fi){const T=this.t,U=this.u;if(!this.x)T[1]=max(0,t+ms-a-T[0]);if(!this.x||U[0]>t)U[0]=max(t,T[0]+T[1]);if(!this.w)U[1]=max(0,t+ms-b-U[0]);}
    this.f=t+ms;
    if(!this.vi){this.vi=1;this.F();}
  }
  F(){
    if(!this.vi)return;requestAnimationFrame(()=>this.F());if(!this.c.isConnected||this.fi&&this.p>=0)return;
    const t=performance.now(),E=([i,d])=>d<300||this.q?t>=i+d?1:0:1-(1-min(1,max(0,(t-i)/d)))**3,N=26,x=E(this.t),y=E(this.u),X=x*N,i=floor(X+.5),j=min(17,floor(y*17+.02)),n=this.l.length,r=min(2,devicePixelRatio||1),w=this.c.clientWidth*r|0,h=this.c.clientHeight*r|0,g=this.c.getContext('2d');
    if(this.c.width!==w||this.c.height!==h){this.c.width=w;this.c.height=h;this.p=-1;}
    if(X!==this.p){this.p=X;const z=h/H;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);g.setTransform(z,0,0,z,w/2,0);for(let k=i-3;k<=i+3;k++){g.globalAlpha=x===1&&k!==N?.35:1;g.drawImage(this.l[((k-N)%n+n)%n][0],(k-X)*PA-W/2,0);}}
    if(i!==this.z){this.z=i;this.n.textContent=this.l[((i-N)%n+n)%n][1];if(x&&x<1)this.so.toca('click',.22);}
    if(this.x!==(x===1)){this.x=x===1;this.e.classList.toggle('a',this.x);if(this.x)this.so.toca('ropa',.7);}
    const J=t<this.u[0]?-1:j;if(J!==this.y||this.w!==(y===1)){this.y=J;this.w=y===1;this.m.textContent=J<0?'?':this.o[J];this.e.classList.toggle('b',this.w);if(this.w){this.so.toca('entra',.7);this.v.textContent='Mapa '+this.l[0][1]+'. '+this.o[17];}else if(J>0)this.so.toca('click',.22);}
    this.fi=x===1&&y===1;
  }
  fin(){this.vi=0;this.e.remove();}
}
