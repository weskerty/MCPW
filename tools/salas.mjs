import{RE}from'./recursos.mjs';import fs from 'fs';import{Partida}from'../src/Partida.js';import{RG_LISTA,RG_ROTAS,RG_SALE,RG_PUB,RG_MO}from'../src/Reglas.js';import{Mundo,MU_LISTO}from'../src/Mundo.js';import{MP_DE}from'../src/Mapas.js';await MU_LISTO;await new Promise(r=>setTimeout(r,200));
const CON=Object.keys(RE.m).length?RE:{...RE,m:{vieja_a:MP_DE(RE,'plaza'),vieja_b:MP_DE(RE,'oasis')}},SIN={m:{},t:Object.fromEntries(Object.entries(RE.t).filter(([,t])=>t.x)),d:RE.d};
let T=0,id=0;const CO=[],real=setTimeout.bind(globalThis);
globalThis.performance={now:()=>T};Date.now=()=>1e12+T;
globalThis.setTimeout=(f,d=0,...a)=>{CO.push({i:++id,t:T+d,f:()=>f(...a)});return id;};
globalThis.setInterval=(f,d)=>{const i=++id;CO.push({i,t:T+d,d,f});return i;};
globalThis.clearInterval=globalThis.clearTimeout=i=>{const k=CO.findIndex(c=>c.i===i);if(k>=0)CO.splice(k,1);};
globalThis.document={hidden:false,addEventListener(){},removeEventListener(){}};globalThis.addEventListener??=()=>{};globalThis.MediaStream=class{};
const CH=new Map();
globalThis.BroadcastChannel=class{constructor(n){this.n=n;(CH.get(n)||CH.set(n,new Set()).get(n)).add(this);}postMessage(m){const s=JSON.stringify(m);for(const c of CH.get(this.n))if(c!==this)setTimeout(()=>c.onmessage?.({data:JSON.parse(s)}),5+Math.random()*40);}close(){CH.get(this.n).delete(this);}};
const L=[],ERR=[];process.on('unhandledRejection',e=>ERR.push(e.stack));
const q=process.argv[2];let PUB=q==='busca';const NU=(n,modo)=>{
  const av=[],V={foto(){},ev(){},mundo(){},hen:new Set()},UI={aviso:t=>av.push(t),monta(){},espera(t){P.es=t;},halla(n){if(n&&!P.ha)av.push('hallada '+n);P.ha=n;},gente(){},voz(){},sala(){},ruleta(s,q){P.ru=s;P.rq=q;},salir(){P.fuera_=1;},vieja(){av.push('otra version '+[...P.ot.values()]);},dijo(){},gesto(){},ausente(){},ev(e){if(e[0]==='nulo')av.push('nulo '+e[2]);}};
  const P=new Partida({V,UI,so:{},mapas:()=>n[0]==='S'?SIN:n[0]==='X'?CON:RE,nombre:()=>n,ropa:()=>[-1,-1,-1],azar:()=>[-1,-1,-1],jugada:r=>P.ul=r,local:1,vr:q==='version'&&n==='V'?'otra':''});P.av=av;P.n=n;P.viva=1;L.push(P);if(modo!=='practica')P.conecta(PUB?'':'TEST',!L[1]);return P;
};
const JUEGA=P=>{if(!P.miTurno&&!P.libre)return;const S=P.M.S;P.man.m=Math.random()<.02?Math.random()*8|0:P.man.m;if(P.apto&&Math.random()<.02){const l=RG_LISTA.filter(w=>!RG_ROTAS.includes(w)&&S.j[P.mi].am[w]>0);Object.assign(P.man,{w:l[Math.random()*l.length|0],a:-(Math.random()*18000|0),p:40+Math.random()*60|0,x:Math.random()*P.M.M.w|0,y:200});P.dispara();}};
const CORRE=async(ms,fn)=>{const F=T+ms;while(T<F){T+=16;for(;;){let k=-1;for(let i=0;i<CO.length;i++)if(CO[i].t<=T&&(k<0||CO[i].t<CO[k].t))k=i;if(k<0)break;const c=CO[k];if(c.d)c.t+=c.d;else CO.splice(k,1);c.f();}for(const P of L)if(P.viva&&P.M){JUEGA(P);P.avanza(.016);}fn?.();if(T%64===0)await new Promise(r=>real(r,0));}};
const VER=t=>{const A=L.filter(P=>P.viva&&P.g),m=new Map();for(const P of A)(m.get(P.g+'.'+P.ep)||m.set(P.g+'.'+P.ep,[]).get(P.g+'.'+P.ep)).push(P.n+'@'+P.M.S.t);
  console.log((T/1000|0)+'s',t,'| partidas',m.size,'| activos',A[0]?.M.S.j.filter(j=>!j.out).map(j=>j.n).join(),'| turno',A[0]?.M.S.j[A[0].M.S.tu.i]?.n,'| ronda',A[0]?.M.S.tu.ron,'|',[...m].map(x=>x[0].split('.')[1]+':'+x[1].join(' ')).join(' / '));};
const AV=()=>{for(const P of L)if(P.av.length)console.log('  ',P.n,[...new Set(P.av)].slice(-6).join(' | ')),P.av.length=0;};
if(q==='sigue'){
  for(const modo of['practica','publica','privada']){
    L.length=0;PUB=modo==='publica';const N=modo==='practica'?1:3;for(let i=0;i<N;i++)NU('ABC'[i],modo);
    if(N===1)await L[0].practica(3);else{await CORRE(3000);if(!PUB)L.find(P=>P.jefe()===P.id).empieza();await CORRE(12000);}
    const vi=L.map(()=>[]),G=L.map(()=>null);let mal='';
    for(let v=0;v<900&&vi.some(l=>l.length<4)&&!mal;v++){await CORRE(4000,()=>L.forEach((P,i)=>{if(P.M&&P.M!==G[i]){if(P.M.S.m!==vi[i].at(-1)?.[0])vi[i].push([P.M.S.m,0,P.M.S.j.map(j=>j.id).sort().join()]);G[i]=P.M;}}));if(L.some(P=>P.M?.S.tu.f==='final'&&(P.fi_=(P.fi_||0)+1)>8))mal='no sale del final';else L.forEach(P=>{if(P.M?.S.tu.f!=='final')P.fi_=0;});if(L.some(P=>P.fuera_))mal='expulsado';}
    if(!mal&&vi.some(l=>l.length<4))mal='pocas partidas';
    if(!mal&&N>1&&new Set(vi.map(l=>JSON.stringify(l.slice(0,4)))).size>1)mal='salas distintas '+JSON.stringify(vi.map(l=>l.map(x=>x.slice(0,2))));
    if(!mal&&new Set(L.map(P=>P.red?.sala||'')).size>1)mal='sala distinta';
    let me=0;if(!mal)for(const P of L){const r=P.ul;if(!r)continue;const M=new Mundo(RE,JSON.parse(r.f));let d=0,q=0;for(const[m,e]of r.l)for(const x of M.paso(m,e)){if(x[0]==='tiro')q=1;if(!q)continue;if(x[0]==='dano'&&x[1]!==r.i&&!(M.S.cf[6]&&M.S.j[x[1]].eq===M.S.j[r.i].eq))d+=x[2];if(x[0]==='muere'&&x[5]===r.i&&x[1]!==r.i)d+=30+x[6]*25;}me=r.d;if(M.S.j[r.i].id!==P.id&&M.S.j[r.i].bot)mal='tiro ajeno';if(d<r.d-1e-6||M.huella()!==r.h)mal='repeticion distinta '+d+' '+r.d;}
    console.log('sigue',modo,mal?'MAL '+mal:'bien',(T/1000|0)+'s','mejor tiro '+me.toFixed(0),vi[0].map(x=>x[0]).join(' > '));if(mal||ERR.length){console.log(ERR[0]||'');process.exit(1);}
    for(const P of L){P.viva=0;P.sal_();}await CORRE(5000);
  }
  process.exit();
}
if(q==='mixta'){
  const FALLA=t=>{console.log('mixta MAL',t,ERR[0]||'');process.exit(1);},IG=l=>new Set(l.map(P=>P.g+'.'+P.ep+P.M?.S.m)).size===1&&l[0].M,FIN=async()=>{for(const P of L){P.viva=0;P.sal_();}await CORRE(4000);L.length=0;};
  PUB=true;NU('X1');NU('S1');NU('S2');await CORRE(20000);if(!IG(L))FALLA('no se juntan en la busqueda');
  const vi=new Set();for(let v=0;v<400&&vi.size<5;v++){await CORRE(4000);for(const P of L)if(P.M){vi.add(P.M.S.m);if(P.raro)FALLA('mapa de una sola web en publica '+P.M.S.m);}}if(vi.size<5)FALLA('pocas partidas');if(new Set(L.map(P=>P.g)).size>1)FALLA('se separaron');if(L.some(P=>P.av.some(a=>/no coinciden|corrigio|alterada|Error/.test(a))))FALLA(L.map(P=>P.av.join()).join(' / '));await FIN();
  PUB=false;const A=NU('X1');NU('X2');await CORRE(3000);const J=L.find(P=>P.jefe()===P.id);J.pone(5,2);J.pone(1,1);await CORRE(1500);J.empieza();await CORRE(4000);if(!IG(L)||!A.raro)FALLA('las dos con originales no los usan');
  const S=NU('S1');await CORRE(15000);if(S.M||!/solo tiene la otra web/.test(S.es))FALLA('no explica el mapa ajeno: '+S.es);for(let v=0;v<120&&!S.M;v++)await CORRE(4000);if(!S.M||A.raro||S.M.S.m!==A.M.S.m)FALLA('no entra en la proxima');await CORRE(9000);if(!IG(L))FALLA('quedan separados');
  if(ERR.length)FALLA('');console.log('mixta bien',(T/1000|0)+'s',[...vi].join(' > '));process.exit();
}
if(q==='ruleta'){
  const FALLA=t=>{console.log('ruleta MAL',t,ERR[0]||'');process.exit(1);},Z=P=>JSON.stringify(P.ru||0),U=()=>new Set(L.filter(P=>P.viva&&P.ru).map(Z)),MO=(P,s)=>P.M&&P.M.S.m===s[0]&&''+P.M.S.cf===''+s[1],X=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  for(let v=0;v<+(process.argv[3]||7);v++){
    PUB=true;L.length=0;const n=v%7===5?4:+process.argv[4]||2+v%5;for(let i=0;i<n;i++)NU((i%2?'S':'X')+i);let s=null,cu=0,p=0;const w=new Set();
    await CORRE(30000,()=>{if(v%7===3&&!p&&L[0].cu&&L[0].cu-T<4000){p=1;NU('X9');}if(v%7===5&&!p&&L[0].cu&&L[0].cu-T<4000){p=1;const J=L.find(P=>P.jefe()===P.id);J.viva=0;J.red.fin();}for(const P of L)if(P.viva&&!P.g&&P.ru){s=P.ru;w.add(Z(P));cu=Math.max(cu,P.rq);}});
    const V=L.filter(P=>P.viva);if(!s||cu<8000)FALLA('no hubo ruleta '+cu);if(w.size>1&&!JSON.parse([...w][0])[1][6])FALLA('cambio sola '+[...w]);if(V.some(P=>!P.M))FALLA('no arranca '+v);if(new Set(V.map(P=>P.M.S.m+P.M.S.cf)).size>1)FALLA('distintas');if(!MO(V[0],s))FALLA('jugo otra cosa '+JSON.stringify(s)+' '+V[0].M.S.m+' '+V[0].M.S.cf);if(!RG_PUB(V[0].M.S.cf)||V[0].M.S.cf[6]&&V.length%2)FALLA('modo '+V[0].M.S.cf);
    console.log('ruleta',V.length,'jugadores',p?v%7===3?'entro uno':'se fue el jefe':'',s[0],V[0].M.S.cf.join(''));
    if(v%5===0){const m=V[0].M,k=V.map(P=>P.um);let f=null;for(let i=0;i<300&&V[0].M===m;i++)await CORRE(1500,()=>{for(const P of V)if(P.M===m||P.M?.S.tu.f==='final')if(P.ru&&P.M.S.tu.f==='final'&&P.M.S.tu.q)f=P.ru;});await CORRE(3000);if(!f||!V.every(P=>MO(P,f)))FALLA('la siguiente no coincide '+JSON.stringify(f)+V.map(P=>P.M?.S.m+P.M?.S.cf));const a=RG_MO(f[1]);if(a&&a===k[0])FALLA('repite modo');console.log('   siguiente',f[0],f[1].join(''));}
    if(V.some(P=>P.av.some(a=>/alterada|Error|no coinciden/.test(a))))FALLA(V.map(P=>P.av.join()).join('/'));for(const P of L){P.viva=0;P.sal_();}await CORRE(6000);
  }
  {const c={0:0};let r=0;for(let i=0;i<4e4;i++){const n=2+i%7,x=RG_SALE(n,4),k=RG_MO(x);if(!RG_PUB(x)||k===4||x[6]&&(n<4||n%2))r++;c[k]=(c[k]||0)+1;}if(r||Math.abs(c[0]/4e4-.5)>.02)FALLA('reparto '+r+JSON.stringify(c));for(const x of[[0,0,1,0,1,0,0,0,0],[10,0,0,0,0,0,0,0,0],[0,0,0,0,0,2,0,0,0],[0,0,0,0,0,0,0,0,1],[0,0,1,0,0,0,0,1,1],[0,0,0,0,0,0,0,0],0])if(RG_PUB(x))FALLA('acepta '+x);console.log('reparto',JSON.stringify(c));}
  if(ERR.length)FALLA('');console.log('ruleta bien',(T/1000|0)+'s');process.exit();
}
if(q==='libre'){
  const N=+process.argv[3]||8;while(L.length<N)NU('ABCDEFGH'[L.length]);await CORRE(6000);const J=L.find(P=>P.jefe()===P.id);J.pone(7,1);J.pone(8,process.env.JET?1:0);J.pone(1,3);J.pone(6,+process.argv[4]||0);await CORRE(1500);J.empieza();await CORRE(5000);let mal='',re=[],es=new Map(),mm=new Map(),fi={},S0=()=>L.filter(P=>P.viva&&P.M);
  const MI=()=>{for(const P of S0()){const j=P.M.S.j[P.mi];if(!j||!P.M.TL)continue;if(P.man.m!==mm.get(P)){mm.set(P,P.man.m);es.set(P,[P.man.m,T]);}const e=es.get(P);if(e&&j.mk===e[0]){if(P.quien()!==P.id)re.push(T-e[1]);es.delete(P);}if(P.M.S.tu.f==='final'&&!P.M.S.tu.em)fi[P.n]=P.M.S.j.map(j=>j.id.slice(0,4)+j.pu).join();}};
  await CORRE(40000,MI);console.log('   fase',S0().map(P=>P.M.S.tu.f+' '+P.M.S.tu.q).join(' | '));
  const X=L.find(P=>P.quien()===P.id),t0=T;X.viva=0;X.red?.fin?.();await CORRE(1);let pa=0;const Y=L.find(P=>P.viva),k0=Y.M.S.t;while(Y.M.S.t<k0+30&&T-t0<20000)await CORRE(100,MI);if(process.argv[5])console.log(T-t0,L.filter(P=>P.viva).map(P=>P.n+' t'+P.M?.S.t+' ep'+P.ep+' quien '+(P.M&&L.find(x=>x.id===P.quien())?.n)+' lt'+((T-P.lt)|0)+' mt'+((T-P.mt)|0)+' sig'+P.sig+' '+P.av.slice(-2)).join('\n'));pa=T-t0;console.log('   se fue el que simulaba: sigue en',pa,'ms, ahora simula',L.find(P=>P.viva&&P.quien()===P.id)?.n,'quedan',Y.M.S.j.filter(j=>!j.out).length);
  if(process.argv[5]==='corto')process.exit();await CORRE(190000,MI);re.sort((a,b)=>a-b);console.log('   demora de los demas: mitad',re[re.length>>1],'ms, peor 5%',re[re.length*.95|0],'de',re.length);const F=Object.entries(fi).filter(x=>x[0]!==X.n);console.log('   finales',F.length,new Set(F.map(x=>x[1])).size===1?'todos con el mismo resultado':'MAL '+JSON.stringify(F));VER('otra partida');AV();if(ERR.length)console.log('ERRORES',ERR[0]);process.exit();
}
NU('A');NU('B');await CORRE(3000);if(PUB){for(let i=0;i<4;i++){await CORRE(2500);console.log((T/1000).toFixed(1),L.map(P=>P.n+': '+P.es+(P.M?' jugando '+P.M.S.j.map(j=>j.n):'')).join(' | '));if(i===1)NU('C');}}else{if(q==='tiempos'){L[0].pone(0,15);L[0].pone(1,3);L[1].pone(0,60);await CORRE(3000);console.log('elegido',L.map(P=>P.cf.join('/')).join(' '));}L[1].empieza();const x=L[1].g;L[0].empieza();if(x)console.log('MAL empezo otro');}await CORRE(8000);VER('dos');
if(q==='version'){NU('V');await CORRE(20000);VER('con uno de otra version');AV();console.log('  V ve:',L[2].es,'mundo',!!L[2].M,'jefe',L[2].jefe()===L[2].id);L.pop();await CORRE(20000);}
if(q==='entra'){for(const n of'CDEFGH'){NU(n);await CORRE(9000);}VER('ocho');NU('Z');await CORRE(15000);VER('noveno afuera');L.pop();await CORRE(90000);VER('sigue');AV();}
if(q==='cae'){NU('C');NU('D');await CORRE(12000);VER('cuatro');for(let v=0;v<2;v++){const d=L.find(P=>P.viva&&P.miTurno)||L[0];d.viva=0;d.red.fin();console.log('  corta',d.n);await CORRE(16000);VER('tras corte');}AV();const s=L.find(P=>P.viva&&P.miTurno)||L.find(P=>P.viva);s.viva=0;console.log('  se cuelga',s.n);await CORRE(20000);s.viva=1;await CORRE(20000);VER('vuelve');AV();}
if(q==='trampa'){NU('C');await CORRE(12000);const X=L[1];
  let n=0;await CORRE(60000,()=>{if(X.miTurno&&!X.M.S.tu.d&&n<4){n++;X.ev.push(['f','mega',-4500,90,0,0],['f','nuke',-4500,900,0,0],['f','tele',0,0,-900,0]);}});VER('disparo prohibido');AV();
  X.M.S.j[X.mi].v=9999;X.M.S.j[X.mi].pu=900;await CORRE(45000);VER('vida cambiada');console.log('   vida',L.map(P=>P.n+':'+P.M.S.j.find(j=>j.id===X.id).v+'/'+P.M.S.j.find(j=>j.id===X.id).pu).join(' '));AV();}
if(q==='trampa2'){const X=L.find(P=>P.M.S.j[0].id===P.id);await CORRE(30000);X.M.S.j[X.mi].v=9999;X.M.S.j[X.mi].pu=500;await CORRE(45000);VER('dos, jefe tramposo');console.log('   puntos',L.map(P=>P.n+':'+P.M?.S.j.find(j=>j.id===X.id)?.pu+'/'+P.M?.S.j.find(j=>j.id===X.id)?.v).join(' '));AV();}
if(q==='tiempos'){await CORRE(60000);NU('C');await CORRE(9000);console.log('tarde',L.map(P=>P.M.S.cf.join('/')+' queda '+P.M.queda().toFixed(0)).join(' | '));let f=0,t0=0;await CORRE(140000,()=>{if(!f&&L[0].M.S.tu.f==='final'){f=1;console.log('  final en tick',L[0].M.S.t,'ronda',L[0].M.S.tu.ron);}});console.log('final visto',f);VER('otra');AV();}
if(q==='busca'){await CORRE(9000);VER('tres');const X=L[1];X.viva=0;X.red.fin();L[2].viva=0;L[2].red.fin();await CORRE(20000);console.log('queda solo',L[0].es,'mundo',!!L[0].M);NU('D');await CORRE(18000);VER('vuelve a empezar');AV();}
if(q==='final'){NU('C');const g=L[0].M;let pu='',n=0,mo={},v=0;await CORRE(420000,()=>{for(const P of L){const S=P.M?.S;if(!S)continue;if(S.tu.f==='final'&&!S.tu.em){const k=P.n+S.m,x=S.j.map(j=>j.pu+','+j.mt+','+j.md).join(' ');if(!mo[k]){mo[k]=x;if(P===L[0])pu=x;}else if(mo[k]!==x)console.log('MAL puntaje cambio',mo[k],x);if(P===L[0]){n+=P.M.EV.filter(e=>e[0]==='tiro').length;v+=P.M.EV.filter(e=>e[0]==='muere').length;}const s=S.tu.q;if(s)(mo['h'+S.m+s]??={})[P.n]=P.M.huella();const z=Object.values(mo['h'+S.m+s]||{});if(new Set(z).size>1&&!mo.d){mo.d=1;console.log('MAL distinto en el final',s);}}}});console.log('   tiros en finales',n,'muertes',v,'puntos',pu);VER('fin y otra');console.log('   mapa nuevo',L.every(P=>P.M!==g),L.map(P=>P.M.S.m).join());AV();}
await CORRE(1);const h=L.filter(P=>P.viva&&P.g).map(P=>P.hs);const t=[...h[0].keys()].reverse().find(t=>h.every(m=>m.has(t)));const v=t&&h.map((m,i)=>m.get(t).get(L.filter(P=>P.viva&&P.g)[i].id));console.log(q,'huellas',v&&new Set(v).size===1?'iguales':'DISTINTAS '+v,ERR.length?'ERRORES '+[...new Set(ERR)].slice(0,2).join('\n'):'sin errores');process.exit();
