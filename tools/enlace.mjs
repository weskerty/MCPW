import{registerHooks}from'node:module';
let T=1e12,id=0;const CO=[],real=setTimeout;
Date.now=()=>T;performance.now=()=>T;globalThis.addEventListener=globalThis.removeEventListener=()=>{};
globalThis.setTimeout=(f,d=0,...a)=>{CO.push({i:++id,t:T+d,f:()=>f(...a)});return id;};
globalThis.setInterval=(f,d)=>{CO.push({i:++id,t:T+d,d,f});return id;};
globalThis.clearInterval=globalThis.clearTimeout=i=>{const k=CO.findIndex(c=>c.i===i);if(k>=0)CO.splice(k,1);};
const CORRE=async ms=>{const F=T+ms;while(T<F){T+=50;for(;;){const k=CO.findIndex(c=>c.t<=T);if(k<0)break;const c=CO[k];if(c.d)c.t+=c.d;else CO.splice(k,1);c.f();}await new Promise(r=>real(r,0));}};
const NU=globalThis.NU={sa:new Map(),li:new Set(),of:new Map(),n:0};
const MO=`const N=globalThis.NU,L=(f,d=80)=>setTimeout(f,d);export const SL_MS=()=>Date.now(),SL_NW=()=>Date.now()/1000|0,SL_PV=['x'],SL_N1=async()=>({dec:x=>x}),SL_K1=async(n,k)=>({q:k,p:k}),SL_W1=(n,q,p,c)=>({p,content:c});
export function SL1(o){const me=(++N.n*7919%997+1000+N.n+'').padStart(64,'0'),y={me,o,c:''},H=new Map();N.of.set(me,y);
return{me,P:{o:()=>1,h:k=>H.has(k),s:(k,_,f,cb)=>{const e={p:f()[0]['#p'][0],cb,me};H.set(k,e);N.li.add(e);},p:e=>N.li.forEach(l=>l.p===e.p&&l.me!==me&&L(()=>N.li.has(l)&&l.cb(e)))},
async join(c){y.c=c;const A=()=>{for(const z of N.of.values())if(z.c)L(()=>z.o.on([...N.of.values()].filter(q=>q!==z&&q.c===z.c).map(q=>({pid:q.me}))));};A();},leave(){y.c='';},tx(p,d){const z=N.of.get(p);L(()=>z?.c===y.c&&z.o.m(me,d));},fin(){N.of.delete(me);H.forEach(e=>N.li.delete(e));}};}
export function SL_P1(i,tx,peer){const h={},c={peer,open:false,pc:{createDataChannel:()=>({readyState:'closed'})},on:(k,f)=>h[k]=f,ab(o){c.o=o;c.open=true;h.open?.();},send(d){const o=c.o;if(c.open)L(()=>o.h?.data?.(JSON.parse(JSON.stringify(d))));},close(){if(c.x)return;c.x=1;c.open=false;h.close?.();const o=c.o;if(o)L(()=>o.close());},signal(d){if(d.type==='offer'){N.t.set(d.k,c);tx({type:'answer',k:d.k});}else if(d.type==='answer'){const o=N.t.get(d.k);c.ab(o);o.ab(c);}}};c.h_=h;Object.defineProperty(c,'h',{get:()=>c.z??h,set:v=>c.z=v});N.t??=new Map();if(i){const k=Math.random();setTimeout(()=>tx({type:'offer',k}));}return c;}`.replace('o.h?.data','o.h_?.data');
registerHooks({resolve(s,c,n){return s==='./Salas.js'?{url:'mock:salas',shortCircuit:true}:n(s,c);},load(u,c,n){return u==='mock:salas'?{format:'module',source:MO,shortCircuit:true}:n(u,c);}});
const{RD1,RD_PU}=await import('../lib/Red.js');
const J=(n,o={})=>{const j={n,av:[]};j.R=RD1({j:'t',max:o.max||8,...o,lleno:()=>{j.av.push('llena');j.R.jugar();}});return j;},V=(t,...l)=>console.log(t,l.map(j=>j.n+':'+(j.R.sala||'-')+'/'+(j.R.gente.length+1)+(j.R.publica?'':' privada')).join('  '),l.flatMap(j=>j.av).join());
const A=J('A'),B=J('B');A.R.jugar();await CORRE(4000);A.R.fija();const c=A.R.sala;B.R.jugar();await CORRE(4000);V('sola compartida, llega otra',A,B);console.log(' no se movio',A.R.sala===c,'publica',RD_PU(c));
const C=J('C');C.R.entrar(c,RD_PU(c));await CORRE(6000);V('por enlace',A,B,C);
A.R.fin();B.R.fin();await CORRE(9000);const D=J('D');D.R.jugar();await CORRE(9000);V('se fue quien la abrio, llega uno por busqueda',C,D);
C.R.fin();D.R.fin();await CORRE(1000);const E=J('E'),F=J('F');E.R.jugar();F.R.jugar();await CORRE(45000);V('dos solas a la vez',E,F);
const G=J('G',{max:2}),H=J('H',{max:2}),I=J('I',{max:2});E.R.fin();F.R.fin();await CORRE(1000);G.R.jugar();await CORRE(4000);G.R.fija();H.R.entrar(G.R.sala,true);await CORRE(5000);I.R.entrar(G.R.sala,true);await CORRE(15000);V('llena',G,H,I);process.exit();
