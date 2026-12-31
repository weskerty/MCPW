export const EO_N=['risa','enojo','llanto','mareo','verguenza','bien','golpe','alivio','susto','ojos','burla','malvado','sueno','fiesta','estrella','duda'];
export const EO_GR=n=>{const s=n.replace(/\.[^.]+$/,'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();return(s.replace(/[ \d]+$/,'')||s).slice(0,24).trim();};
export const EO_VA=x=>typeof x==='string'&&/^(?=.{1,24}$)[a-z0-9]+( [a-z0-9]+)*$/.test(x);
export const EO_T=k=>k[0].toUpperCase()+k.slice(1);
const B=new Map(),DU=4.2,ESPERA=6e3,TARDE=3e3,W=256,U=n=>'emotes/'+encodeURIComponent(n);
const BAJA=u=>{if(!B.has(u))B.set(u,fetch(u).then(async r=>{if(!r.ok)throw 0;const b=new Blob([await r.arrayBuffer()],{type:/webm$/i.test(u)?'video/webm':'video/mp4'});return{u:URL.createObjectURL(b),b};}).catch(()=>{B.delete(u);return null;}));return B.get(u);};
class Meme{
  constructor(E,v,co){this.E=E;this.v=v;this.t0=performance.now();this.q=-1;const c=this.c=document.createElement('canvas'),g=this.g=c.getContext('2d');c.width=W;c.height=W+22;const R=(m,r)=>{g.beginPath();g.roundRect(m,m,W-m*2,W-m*2,r);};g.fillStyle=co;R(0,34);g.fill();g.beginPath();g.moveTo(W/2-20,W-4);g.lineTo(W/2+20,W-4);g.lineTo(W/2,W+22);g.fill();g.fillStyle='#fff';R(6,29);g.fill();R(14,22);g.clip();}
  get t(){return(performance.now()-this.t0)/1000;}
  vivo(){if(this.v&&(this.t>DU||this.v.ended||document.hidden))this.fin();return!!this.v;}
  pinta(){const v=this.v,w=v.videoWidth,h=v.videoHeight,m=Math.min(w,h);if(!m||v.currentTime===this.q)return false;this.q=v.currentTime;this.g.drawImage(v,(w-m)/2,(h-m)/2,m,m,14,14,W-28,W-28);return true;}
  fin(){const v=this.v;if(!v)return;this.v=null;this.E.l.delete(this);v.pause();v.removeAttribute('src');v.load();try{this.s?.stop();}catch(e){}}
}
export class Emotes{
  constructor(so){this.so=so;this.l=new Set();this.h=new Map();this.n=0;}
  lista(){return this.li??=fetch('emotes/emotes.json').then(r=>r.ok?r.json():{}).catch(()=>{this.li=null;return{};});}
  mini(k){return'emotes/mini/'+k.replaceAll(' ','-')+'.webp';}
  async pide(p,k,n,o){
    const L=await this.lista(),l=Object.hasOwn(L,k)&&L[k],t=performance.now();if(!l?.length||document.hidden||t<(this.h.get(p)||0)||this.l.size+this.n>=o.max)return null;this.h.set(p,t+ESPERA);this.n++;
    try{
      const x=await BAJA(U(l[n%l.length]));if(!x||performance.now()-t>TARDE)return null;
      x.d??=this.so.lee(x.b);const a=await x.d;if(!a)x.d=null;
      const v=document.createElement('video');v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.src=x.u;await v.play();const m=new Meme(this,v,o.co);if(performance.now()-t>TARDE*1.5){m.fin();return null;}this.l.add(m);
      m.s=this.so.suena(a,(o.v??1)/Math.sqrt(this.l.size),o.pan||0);return m;
    }catch(e){return null;}finally{this.n--;}
  }
  calla(){for(const m of[...this.l])m.fin();}
}
