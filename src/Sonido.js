import{PI_L as L}from'./Piel.js';
const{min,max}=Math,PRE=['reloj','apura','final','cambio','inicio','entra'];
export class Sonido{
  constructor(){this.v=+(L.v??.7);this.m=+(L.m??.35);this.b={};this.u={};this.n={};this.l={};this.j={};}
  async ini(){this.n=await fetch('recursos/sonidos.json').then(r=>r.json());}
  nodo(v){const g=this.c.createGain();g.gain.value=v;g.connect(this.c.destination);return g;}
  abre(){
    if(!this.c){this.c=new(window.AudioContext||webkitAudioContext)();this.g=this.nodo(this.v);this.z=this.nodo(1);this.h=this.nodo(this.m);PRE.forEach(k=>this.buf(k+0));}
    if(this.c.state!=='running')this.c.resume();for(const k in this.l){const p=this.l[k];if(!p.a)this.pon(k);else if(p.a.paused)p.a.play().catch(()=>{});}
  }
  vol(v,m){this.v=v;this.m=m;L.v=v;L.m=m;if(this.c){this.g.gain.value=v;this.h.gain.cancelScheduledValues(0);this.h.gain.value=m;}}
  buf(k){return this.b[k]??=fetch(`recursos/sonidos/${k}.mp3`).then(r=>r.arrayBuffer()).then(a=>this.c.decodeAudioData(a)).catch(()=>this.b[k]=null);}
  async carga(l){for(const k of l)for(let i=0;i<(this.c&&this.n[k]||0);i++)await this.buf(k+i);}
  async toca(k,v=1,pan=0,of,du){
    const n=this.n[k];if(!n||!this.c||!this.v||document.hidden)return;const t=performance.now();if(t-(this.u[k]||0)<45)return;this.u[k]=t;
    const b=await this.buf(k+(Math.random()*n|0)),d=(performance.now()-t)/1000;if(!b||of==null&&d>(du==null?.9:3))return;
    const[s,g]=this.cable(b,v,pan);if(of==null)s.playbackRate.value=.95+Math.random()*.1;s.start(0,min(b.duration,max(0,of==null?0:of+d)));if(du){const e=this.c.currentTime+max(.4,du-d);s.loop=b.duration<du;g.gain.setValueAtTime(v,e-.15);g.gain.linearRampToValueAtTime(0,e);s.stop(e);}return s;
  }
  cable(b,v,pan){const s=this.c.createBufferSource(),g=this.c.createGain(),p=this.c.createStereoPanner();s.buffer=b;g.gain.value=v;p.pan.value=max(-.8,min(.8,pan));s.connect(g).connect(p).connect(this.g);return[s,g];}
  lee(b){return this.c?b.arrayBuffer().then(a=>this.c.decodeAudioData(a)).catch(()=>null):null;}
  suena(b,v,pan,of=0){if(!b||!this.c||!this.v)return;const[s]=this.cable(b,v,pan);s.start(0,of>.15?of:0);return s;}
  chorro(v){
    const c=this.c;if(!c||!this.v)return;
    if(!this.x){const n=c.sampleRate*2,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0),s=c.createBufferSource(),f=c.createBiquadFilter();for(let i=0,u=0;i<n;i++){u=u*.94+(Math.random()*2-1)*.3;d[i]=u*(1+.35*Math.sin(i/c.sampleRate*2*Math.PI*31));}s.buffer=b;s.loop=true;f.type='lowpass';f.frequency.value=900;this.x=this.nodo(0);this.x.disconnect();s.connect(f).connect(this.x).connect(this.g);s.start();}
    const g=this.x.gain,t=c.currentTime;g.cancelScheduledValues(t);g.setTargetAtTime(v*.32,t,.05);g.setTargetAtTime(0,t+.12,.07);
  }
  pista(q,k,v){const p=this.l[q];if(p?.k===k)return;p?.a?.pause();p?.g?.disconnect();delete this.l[q];if(!k)return;this.l[q]={k,v};if(this.c)this.pon(q);}
  pon(q){
    const p=this.l[q],k=p.k,n=this.n[k]||1,a=p.a=new Audio(),s=()=>{if(this.l[q]!==p)return;const i=this.j[k];this.j[k]=(i==null?Math.random()*n:(i+1+Math.random()*(n-1))%n)|0;a.src=`recursos/sonidos/${k}${this.j[k]}.mp3`;a.play().catch(()=>{});};
    a.loop=n<2;a.onended=s;a.onerror=()=>setTimeout(s,3000);p.g=this.c.createGain();p.g.gain.value=p.v;this.c.createMediaElementSource(a).connect(p.g).connect(this.h);s();
  }
  musica(k){this.pista('m',k,1);}
  ambiente(k){this.pista('a',k,.8);}
  baja(s){if(!this.c)return;const g=this.h.gain,t=this.c.currentTime;g.cancelScheduledValues(t);g.setTargetAtTime(this.m*.25,t,.2);g.setTargetAtTime(this.m,t+s,.6);}
}
