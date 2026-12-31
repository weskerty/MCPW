export const EO_N=['risa','enojo','llanto','mareo','verguenza','bien','golpe','alivio','susto','ojos','burla','malvado','sueno','fiesta','estrella','duda'];
export const EO_GR=n=>{const s=n.replace(/\.[^.]+$/,'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();return(s.replace(/[ \d]+$/,'')||s).slice(0,24).trim();};
export const EO_VA=x=>typeof x==='string'&&/^(?=.{1,24}$)[a-z0-9]+( [a-z0-9]+)*$/.test(x);
export const EO_T=k=>k[0].toUpperCase()+k.slice(1);
const B=new Map(),LI=new Map(),DU=4.2,W=256,U=n=>'emotes/'+encodeURIComponent(n),P=(t,v)=>new Promise(r=>setTimeout(r,t,v));
const BAJA=(u,pr)=>{if(!B.has(u))B.set(u,(async()=>{for(const e of[1e3,3e3,0]){try{const r=await fetch(u,{priority:pr?'low':'high'});if(r.ok){const b=new Blob([await r.arrayBuffer()],{type:/webm$/i.test(u)?'video/webm':'video/mp4'}),x={u:URL.createObjectURL(b),b};LI.set(u,x);return x;}if(r.status<500)break;}catch(e){}if(e)await P(e);}B.delete(u);return null;})());return B.get(u);};
class Meme{
  constructor(E,v,co,ma){this.E=E;this.v=v;this.ma=ma;this.t0=performance.now();this.q=-1;E.l.add(this);setTimeout(()=>this.fin(),DU*1e3+300);const c=this.c=document.createElement('canvas'),g=this.g=c.getContext('2d');c.width=W;c.height=W+22;const R=(m,r)=>{g.beginPath();g.roundRect(m,m,W-m*2,W-m*2,r);};g.fillStyle=co;R(0,34);g.fill();g.beginPath();g.moveTo(W/2-20,W-4);g.lineTo(W/2+20,W-4);g.lineTo(W/2,W+22);g.fill();g.fillStyle='#fff';R(6,29);g.fill();R(14,22);g.clip();}
  get t(){return(performance.now()-this.t0)/1000;}
  vivo(){const v=this.v;if(v&&(this.t>Math.min(DU,this.ma?v.duration||DU:DU)||v.ended||document.hidden))this.fin();return!!this.v;}
  pinta(){const v=this.v;if(!v)return;const w=v.videoWidth,h=v.videoHeight,m=Math.min(w,h);if(m&&v.readyState>1&&v.currentTime!==this.q&&!(this.ma&&v.seeking)){this.q=v.currentTime;this.g.drawImage(v,(w-m)/2,(h-m)/2,m,m,14,14,W-28,W-28);}if(this.ma&&!v.seeking)v.currentTime=this.t;}
  fin(){const v=this.v;if(!v)return;this.v=null;this.E.l.delete(this);v.pause();v.removeAttribute('src');v.load();try{this.s?.stop();}catch(e){}}
}
export class Emotes{
  constructor(so){this.so=so;this.l=new Set();this.h=new Map();this.m=new Map();this.n=0;}
  lista(){return this.li??=fetch('emotes/emotes.json').then(r=>{if(!r.ok)throw 0;return r.json();}).catch(()=>{this.li=null;return{};});}
  mini(k){return'emotes/mini/'+k.replaceAll(' ','-')+'.webp';}
  async previa(){
    const L=await this.lista(),l=[],T=navigator.connection?.saveData?1.5e6:15e6;let z=0;for(let i=0,n=1;n;i++){n=0;for(const k in L)if(L[k][i]){l.push(U(L[k][i]));n=1;}}
    for(const u of l){for(let i=0;i<30&&this.n;i++)await P(250);z+=(await BAJA(u,1))?.b.size||0;if(z>T)break;}
  }
  async elige(l,S){
    const t=performance.now();for(let i=0;S()&&i<l.length;){const x=await Promise.race([BAJA(l[i]),P(250,0)]);if(x)return x;if(x===null)i++;else if(performance.now()-t>1500){const u=l.find(u=>LI.has(u));if(u)return LI.get(u);}}
    return null;
  }
  async pide(p,k,n,D){
    if(document.hidden)return null;const y={},t=performance.now(),mal=new Set(),S=()=>this.h.get(p)===y&&performance.now()-t<6e4;this.h.set(p,y);this.n++;
    try{
      while(S()){
        const L=await this.lista(),q=Object.hasOwn(L,k)?L[k]:[],i=n%q.length,l=[...q.slice(i),...q.slice(0,i)].map(U).filter(u=>!mal.has(u));if(!l.length&&Object.keys(L).length)return null;
        const x=await this.elige(l,S);if(!S())return null;if(!x){await P(2e3);continue;}
        const o=await D(S);if(!o||!S())return null;
        const v=document.createElement('video');v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.src=x.u;
        const r=await Promise.race([v.play().then(()=>1,e=>e.name==='NotAllowedError'?2:0),P(4e3,0)]);if(!r||!S()){v.removeAttribute('src');v.load();if(!r)mal.add(l.find(u=>LI.get(u)===x));continue;}
        this.m.get(p)?.fin();const m=new Meme(this,v,o.co,r>1);this.m.set(p,m);
        x.d??=this.so.lee(x.b);Promise.resolve(x.d).then(a=>{if(!a)x.d=null;else if(m.v)m.s=this.so.suena(a,(o.v??1)/Math.sqrt(this.l.size),o.pan||0,m.t);});return m;
      }
    }finally{this.n--;}
    return null;
  }
  calla(){this.h.clear();for(const m of[...this.l])m.fin();}
}
