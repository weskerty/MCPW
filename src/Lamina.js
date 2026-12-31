import{Texture as TE,ImageSource,Rectangle as RC}from'../lib/pixi.mjs';
const{min,max}=Math;
export const VS_IM=u=>new Promise((s,n)=>{const i=new Image();i.onload=()=>s(i);i.onerror=()=>n(new Error('Error Recurso '+u));i.src='recursos/'+u;});
export const VS_HS=(m,k)=>[...(m.n||k)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7),VS_FO=(T,h,m)=>T.fo?.includes(m?.fo)?m.fo:T.fo?.[(Math.imul(h,395)>>>16)%T.fo.length];
export const VS_JS=u=>fetch('recursos/'+u).then(r=>{if(!r.ok)throw new Error('Error Recurso '+u);return r.json();});
export class Lamina{
  async carga(n,av){const d=await VS_JS(`laminas/${n}.json`);this.f=d.f;this.s=d.s;this.im=await Promise.all(Array.from({length:d.n},(_,i)=>VS_IM(`laminas/${n}-${i}.webp`).then(x=>{av?.();return x;})));this.t=[];return this;}
  tex(i){if(!this.t[i]){this.so??=this.im.map(r=>new ImageSource({resource:r}));const f=this.f[i];this.t[i]=new TE({source:this.so[f[0]],frame:new RC(f[1],f[2],f[3],f[4])});}return this.t[i];}
  n(k){return this.s[k]?.q.length||0;}
  pon(sp,k,c){const s=this.s[k];if(!s)return sp.visible=false;const i=s.q[min(s.q.length-1,max(0,c|0))];if(i<0)return sp.visible=false;sp.visible=true;if(sp.kf===i&&sp.kl===this)return true;sp.kf=i;sp.kl=this;const f=this.f[i];sp.texture=this.tex(i);sp.anchor.set(f[5]/f[3],f[6]/f[4]);sp.scale.set(1/f[7]);return true;}
  pinta(g,k,c){const s=this.s[k];if(!s)return;const i=s.q[min(s.q.length-1,max(0,c|0))];if(i<0)return;const[p,x,y,w,h,a,b,z]=this.f[i];g.drawImage(this.im[p],x,y,w,h,-a/z,-b/z,w/z,h/z);}
}
export const LA={pj:new Lamina(),ro:new Lamina(),ar:new Lamina(),fx:new Lamina()},VS_R={},VS_RK=['head','chest','feet','cara'];
export const VS_LR=s=>LA.ro.s[s]?LA.ro:LA.pj;
export const VS_RO=(ro,k,i)=>{const n=VS_R.ropa[VS_RK[k]][ro?.[k]];return n?k===2?n+(i?'_r':'_l'):n:null;};
