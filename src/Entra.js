import{RG_ARMAS as AR,RG_SON,RG_LISTA,RG_ROTAS,RG_VIDA,RG_TURNO,RG_TT,RG_MT,RG_ES,RG_MAX,RG_UNA}from'./Reglas.js';
import{PI as PIEL,PI_L as L}from'./Piel.js';
import{VS_OP,Vista,VS_CARGA,VS_R,VS_PINTA,VS_EMOTE,VS_CSS,VS_RK,VS_LR}from'./Vista.js';
import{Partida,PA_COD,PA_PU,PA_VR}from'./Partida.js';
import{Sonido}from'./Sonido.js';
import{Emotes,EO_N,EO_T}from'./Emote.js';
import{Mando}from'./Mando.js';
import{Ruleta}from'./Ruleta.js';
import{MP_MIO,MP_VALE}from'./Mapas.js';
import{MU_COMPRIME,MU_ABRE}from'./Mundo.js';
import{RV_JUGADA}from'./Revisa.js';
const Q=s=>document.querySelector(s),{abs,min,max,atan2,hypot,PI,round,floor,cos,sin}=Math;
const EL=(t,o,...h)=>{const e=document.createElement(t);for(const k in o||{})k==='css'?e.style.cssText=o[k]:k==='c'?e.className=o[k]:k in e?e[k]=o[k]:e.setAttribute(k,o[k]);e.append(...h);return e;};
const EM=PIEL.em,IC=w=>'recursos/iconos/'+w+'.webp';
const NM={head:'Cabeza',chest:'Cuerpo',feet:'Pies',cara:'Cara'};
Object.assign(VS_OP,{real:L.fo!=='d',baja:L.q==='b'});
const BAJO=(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=2;
if(!L.q)VS_OP.baja=BAJO;const so=new Sonido(),EO=PIEL.vi&&new Emotes(so),V=new Vista(),UR=new URLSearchParams(location.search),TO=matchMedia('(pointer:coarse)').matches||UR.has('tactil');
let RP_=PIEL.ro||[-1,-1,-1,-1];try{RP_=RP_.map((x,i)=>(JSON.parse(L.r)||[])[i]??x);}catch(e){}
if(!L.n)L.n='Pico'+(100+Math.random()*900|0);
const nombre=()=>UR.get('nombre')?.replace(/[<>]/g,'').slice(0,14)||L.n.slice(0,14),ropa=()=>RP_,azar=()=>VS_RK.map((k,i)=>Math.random()<(i===3?.6:.25)?-1:Math.random()*VS_R.ropa[k].length|0);
const GV=['Normal','Baja','Muy baja'],BR={},PG={ab:'',cod:'',pub:false,chat:[],tec:new Set(),mo:null,arr:null,z:new Map()};
const MIOS=()=>{try{return JSON.parse(L.mm)||[];}catch(e){return[];}},MGUARDA=(k,d)=>{const l=MIOS().filter(x=>x[0]!==k);k||=Date.now().toString(36);l.unshift([k,d]);try{L.mm=JSON.stringify(l.slice(0,30));}catch(e){AVISA('Error Sin lugar para guardar');}return k;};
const JUG=()=>{try{const l=JSON.parse(L.mj);return Array.isArray(l)?l:[];}catch(e){return[];}},JPON=l=>{for(;;l=l.slice(0,-1))try{L.mj=JSON.stringify(l);return;}catch(e){if(!l.length)return;}};
const JGUARDA=async r=>{const M=PA.M.M,x={k:r.k,w:r.w,d:round(r.da),e:r.el,m:(M.n||VS_R.temas[M.t].n).slice(0,24),n:nombre(),h:Date.now(),z:await MU_COMPRIME(JSON.stringify({f:JSON.parse(r.f),l:r.l,i:r.i,t:r.t,h:r.h}))};JPON([x,...JUG().filter(y=>y.k!==x.k)].slice(0,10));};
const BAJA=(n,b)=>{const a=EL('a',{href:URL.createObjectURL(b),download:n});a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000);};
const JVE=async(x,graba)=>{
  if(PG.rp)return;PG.rp=1;const vu=PG.vu,FIN=()=>{PG.rp=0;if(PG.ab==='rep')ABRE('jugadas',vu);};
  try{const r=RV_JUGADA(VS_R.mapas,JSON.parse(await MU_ABRE(x.z)));if(!r)throw 0;const{RP_ABRE}=await import('./Repite.js');CIERRA();PG.ab='rep';await RP_ABRE({EL,AVISA,BAJA,RE:VS_R.mapas,so,SO,r,n:AR[x.w].n,cierra:FIN,graba,carga:so.carga(RG_SON([r.l[r.t]?.[3]||x.w]))});}
  catch(e){FIN();Q('#RP')?.remove();AVISA(e?'Error Repeticion '+(e.message||e):'Esta jugada es de otra version del juego y ya no abre');}
};
const AVI={ok:()=>!!L.av&&globalThis.Notification?.permission==='granted',
  async pide(){if(!globalThis.Notification||!navigator.serviceWorker)return AVISA(/iPhone|iPad/.test(navigator.userAgent)?'En iPhone agrega el juego a inicio para recibir avisos':'Este navegador no permite avisos');const p=await Notification.requestPermission().catch(()=>'');if(p==='granted'){L.av=1;PG.ba?.remove();AVISA('Listo: te avisamos si no estas mirando');}else AVISA(p==='denied'?'El navegador bloqueo los avisos de esta pagina':'Avisos sin activar');},
  da(x){if(PG.hn||!AVI.ok()||!document.hidden&&document.hasFocus())return;PG.hn=1;(navigator.serviceWorker.controller||SW.r?.active)?.postMessage({av:'Partida encontrada',x});},
  quita(){if(!document.hidden)SW.r?.getNotifications?.({tag:'partida'+location.pathname}).then(l=>l.forEach(n=>n.close())).catch(()=>{});}
};
addEventListener('focus',AVI.quita);document.addEventListener('visibilitychange',AVI.quita);
const GO=e=>{e.replaceChildren();return e;};
const AVISA=t=>{const p=EL('p',{textContent:t});Q('#AV').append(p);setTimeout(()=>p.remove(),3600);while(Q('#AV').children.length>3)Q('#AV').firstChild.remove();};
const GRITA=t=>{GO(Q('#GR')).append(EL('span',{textContent:t}));setTimeout(()=>{if(Q('#GR').textContent===t)GO(Q('#GR'));},1500);};
const SO=(k,x,y,v,du,q=V)=>{const c=q.cam,w=innerWidth/2/c.z;so.toca(k,(v??1)*min(1,1.3-Math.abs(x-c.x)/(w*4)),(x-c.x)/w*.6,null,du);};
V.so=(k,x,y,v,d)=>PG.rp||SO(k,x,y,v,d);V.jet=v=>PG.rp||so.chorro(v);
const MD=new Mando(x=>{document.body.classList.toggle('md',x);PG.ay=performance.now()+12000;PG.mk=0;MASC();if(x&&PG.ab)NAVEGA(0,0);AYUDA();});
const FZ=w=>{const e=AR[w].e[0],x=e.X?.x||e.P?.a?.find(a=>a.x)?.x;return min(1,(x?x[2]:120)/500);};
const QUE=c=>[c[8]?'🚀 Jetpack, manten saltar para volar':c[7]?'⚡ Todos a la vez, el suelo no se rompe':c[0]?'Turnos de '+c[0]+' s':'',c[1]?'Partida de '+c[1]+' min':'',c[2]?'🪶 Gravedad '+GV[c[2]].toLowerCase():'',c[3]?'🎯 Solo '+AR[RG_LISTA[c[3]-1]].n:'',c[4]?'🌊 El agua sube':'',c[6]?'🤝 Por equipos':''].filter(x=>x).join(', ');
const UI={
  aviso:AVISA,
  ruleta(s,...t){if(!s){PG.ru?.fin();PG.ru=null;return;}const r=PG.ru??=new Ruleta({EL,RE:VS_R.mapas,so,foto:L.fo!=='d',que:c=>QUE(c).replace(', manten saltar para volar','').replace(', el suelo no se rompe','')||'🐧 Partida normal'});if(!r.e.isConnected){if(PA.M){const f=Q('#FI');if(f.hidden)GO(f);f.hidden=false;f.className='ch';clearTimeout(PG.tf);f.append(r.e);}else if(PG.ab==='busca')PG.bb?.u.append(r.e);}r.pon(s,...t);},
  halla(n){if(!n)PG.hn=0;else AVI.da('Ya son '+n+' y arranca la cuenta. Toca para volver.');},
  monta(){const M=PA.M,nu=PG.bu&&M.S.t>60;UI.ruleta();if(PG.bu&&PG.pub)AVI.da('Ya entraste a la partida. Toca para volver.');PG.bu=PG.hn=0;Q('#H').hidden=false;if(['menu','busca'].includes(PG.ab)||PG.vu==='busca')CIERRA();Q('#FI').hidden=true;PG.ap=null;PG.rl=null;PG.te=0;so.musica('musica');so.ambiente('amb_'+(VS_R.temas[M.M.t].amb||M.M.t));{const l=QUE(M.S.cf),z=M.M.n?M.M.n+': '+VS_R.temas[M.M.t].n:'';if(l&&nu){CARTEL('Partida en curso',EL('p',{textContent:l+(z?' | '+z:'')}));clearTimeout(PG.tf);PG.tf=setTimeout(()=>Q('#FI').hidden=true,5000);}else for(const x of[l,z])x&&AVISA(x);}PG.hj='';PG.ay=performance.now()+12000;AYUDA();LISTA();ARMA(M.S.j[PA.mi]?.am[PA.man.w]>0?PA.man.w:'nuke');so.toca('inicio',.7);so.carga(RG_SON([PA.man.w,...(M.S.cf[3]?[RG_LISTA[M.S.cf[3]-1]]:M.S.k||[])]));},
  espera(t){PG.es=t;const b=PG.ab==='busca'||PG.vu==='busca';if(!t){if(b)CIERRA();return;}if(!b){PG.te||=performance.now();ABRE('busca');}SALA();},
  gente(){PG.hj='';},voz(){Q('#BV').className=PA.vz?.on?'on':'no';},
  sala(c,p){PG.cod=c;PG.pub=p;SALA();history.replaceState(0,'',DIR(c));},
  salir(){SALIR();},
  async vieja(){const n=[...PA.ot.values()].pop();await SW.r?.update().catch(()=>{});setTimeout(()=>{const y=PG.nv||SW.r?.installing||SW.r?.waiting;if(!y&&PA.ln)return PA.muda('La sala usa otra version');AVISA(y?'Tenes una version anterior: toca actualizar para jugar con '+n:n+' tiene otra version del juego: tiene que actualizar');if(PG.ab==='busca'&&PG.bb){PG.bb.k='';SALA();}},800);},
  dijo(p,n,x){if(!x.trim())return;const i=PA.M?PA.M.S.j.findIndex(j=>j.id===p):-1,b=EL('b',{textContent:n+': ',css:'--c:'+(VS_CSS[V.col(i)]||'#fff')}),e=EL('p',{},b,x);Q('#CH').append(e);while(Q('#CH').children.length>30)Q('#CH').firstChild.remove();VERCHAT();setTimeout(()=>{e.vi=1;VERCHAT();},9000);V.pg?.get(i)?.dice(x);if(p!==PA.id)so.toca('pinguino',.5);},
  async gesto(p,k,n=0){
    const A=()=>{const i=PA.M?PA.M.S.j.findIndex(j=>j.id===p):-1;return[V.pg?.get(i),i];};if(!EO){const q=EO_N.indexOf(k);if(!EM[q])return;A()[0]?.emote(q);return so.toca('e_'+q+'_',.8);}
    const r=PA.red,m=await EO.pide(p,k,n,async S=>{for(;S()&&PA.red===r;await new Promise(f=>setTimeout(f,200))){const[a,i]=A(),d=a?(a.m.x-V.cam.x)*V.cam.z*2/innerWidth:0;if(a||p===PA.id)return{co:VS_CSS[V.col(max(0,i))],v:max(.15,min(1,1.3-abs(d)/4)),pan:d*.6};}});
    if(!m)return;if(PA.red!==r)return m.fin();if(p===PA.id)PG.me=m;A()[0]?.meme(m);
  },
  ausente(p,x){x?V.hen.add(p):V.hen.delete(p);},
  ev(e){
    const M=PA.M,S=M.S,[k,a,b]=e,F=S.tu.f==='final'&&!S.tu.em&&k!=='final';
    if(k==='turno'){PG.hj='';if(a===PA.mi){GRITA('Tu turno');so.toca('turno',.9);MD.golpe(.6,180,[45,60,45]);if(!(S.j[a].am[PA.man.w]>0))ARMA('nuke');}else so.toca('cambio',.5);}
    else if(k==='sigue'){PG.hj='';PA.man.m=0;}
    else if(F&&['muere','nulo'].includes(k));
    else if(k==='ronda')!S.tu.L&&AVISA(a===S.tu.R?'Ultima ronda':'Ronda '+a+' de '+S.tu.R);
    else if(k==='nulo')AVISA(a===PA.mi?'No se puede: '+b:'Accion rechazada de '+S.j[a].n+': '+b);
    else if(k==='muere'){const u=e[5],g=e[6],q=e[7],P=n=>n+(n>1?' puntos':' punto'),n=S.j[a].n;AVISA(u>=0&&u!==a?S.j[u].n+(e[4]==='fuera'?' mando a volar a ':' elimino a ')+n+(g?': +'+P(g):', de su equipo'):n+(e[4]==='agua'?' se hundio':e[4]==='fuera'?' salio volando':' se elimino solo')+(q?' y pierde '+P(q):''));}
    else if(k==='entra'){AVISA(S.j[a].n+' entro');so.toca('entra',.6);}
    else if(k==='sale')AVISA(S.j[a].n+' salio');
    else if(k==='toma'&&a===PA.mi){AVISA(b==='muni'?'+'+min(2,AR[e[3]].m)+' '+AR[e[3]].n:'+60 de vida');if(b==='muni')so.carga(RG_SON([e[3]]));}
    else if(k==='final')FINAL();
    else if(k==='empate')so.toca('final'),CARTEL('Desempate',EL('p',{textContent:'Empate en el primer puesto: 20 segundos todos contra todos y cada baja cuenta'}));
    else if(k==='libre'){GRITA('A pelear');so.toca('turno',.9);}
    else if(k==='repone')ARMA(PA.man.w);
    if(['dano','muere','toma','entra','sale','nace','final','empate'].includes(k))PG.hj='';
    if(a===PA.mi){if(k==='tiro')MD.golpe(FZ(b),90+FZ(b)*110);else if(k==='dano')MD.golpe(.25+b/70,120+min(b,80)*4);else if(k==='muere')MD.golpe(1,500,[180,70,220]);}
    if(k==='tiro'||k==='toma'){const j=PA.M.S.j[PA.mi];if(k==='tiro'&&a===PA.mi&&(PA.M.S.tu.f==='libre'||PA.M.S.tu.em)&&j&&!(j.am[PA.man.w]>0))ARMA('nuke');else ARMA(PA.man.w);}
  }
};
const PA=new Partida({V,UI,so,mp:UR.get('mapa'),local:UR.has('local'),mapas:()=>VS_R.mapas,mios:()=>MIOS().map(x=>MP_MIO(x[1])),nombre,ropa,azar,jugada:JGUARDA});
const VERCHAT=()=>{for(const p of Q('#CH').children)p.hidden=!!p.vi&&!Q('#CH').classList.contains('ab');};
const CR=new Map(),CARA=j=>{const k=j.id+j.ro;let c=CR.get(k);if(!c){c=EL('canvas',{width:64,height:64});const g=c.getContext('2d');const[a,b,z]=PIEL.cara||[30,60,1.5];g.translate(a,b);g.scale(z,z);VS_PINTA(g,'quieto',0,j.ro);CR.set(k,c);}return c;};
const LISTA=()=>{
  const M=PA.M;if(!M)return;const S=M.S,o=PA.orden(),k=o.map(i=>{const j=S.j[i];return i+j.n+j.wi+'.'+j.pu+'.'+j.v+(S.tu.i===i);}).join()+S.tu.f;if(k===PG.hj)return;PG.hj=k;
  GO(Q('#HJ')).append(...o.map(i=>{const j=S.j[i];return EL('li',{c:(S.tu.i===i&&S.tu.f!=='final'?'t ':'')+(i===PA.mi?'y ':'')+(j.b==null?'m ':'')+(i===o[0]&&j.pu>0?'rey':''),css:'--c:'+VS_CSS[V.col(i)]},CARA(j),EL('b',{textContent:(j.wi?'★'+j.wi+' ':'')+j.n+(i===PA.mi?' (vos)':'')}),...(S.tu.f==='final'?[EL('small',{textContent:j.mt+' elim.'})]:[]),EL('i',{textContent:j.pu}),EL('u',{css:`width:${min(100,j.v/RG_VIDA*100)}%`}));}));
  const j=S.j[S.tu.i],n=Q('#HN');n.textContent=j&&S.tu.f!=='final'?(S.tu.i===PA.mi?'Tu turno':j.n):'';n.style.setProperty('--c',VS_CSS[V.col(S.tu.i)]||'');
};
Q('#HJ').onclick=()=>{const c=Q('#HJ').classList;clearTimeout(PG.ta);if(c.toggle('ab'))PG.ta=setTimeout(()=>c.remove('ab'),5000);};
const MIN=s=>(s/60|0)+':'+String(s%60|0).padStart(2,'0');
const RELOJ=()=>{const M=PA.M,T=M.S.tu,r=M.queda(),y=M.S.j[PA.mi],cd=(T.f==='libre'||T.em)&&y?y.cd/RG_ES(AR[y.w]||AR.nuke):0;Q('#BW').style.setProperty('--r',min(1,cd).toFixed(2));const h=T.f==='final'?T.em?'Desempate':'Final':M.S.cf[8]?'Jetpack':M.S.cf[7]?'Todos a la vez':T.L?'Partida '+MIN(Math.ceil(r)):'Ronda '+T.ron+'/'+T.R,s=T.f==='turno'||T.f==='final'?Math.ceil(T.q/60):T.f==='libre'?MIN(Math.ceil(r)):'',e=Q('#HS'),x=String(s),n=performance.now()/1000;
  if(Q('#HR').textContent!==h)Q('#HR').textContent=h;
  if(r>0&&r<=12&&T.f!=='ini'&&(!PG.ap||Math.abs(n-PG.ap.t-12+r)>1.3)){PG.ap?.f.then(z=>z?.stop());PG.ap={t:n-12+r,f:so.toca('apura',.9,0,12-r)};so.baja(r+3);}
  const al=T.f==='turno'&&!T.d&&T.q<=365;if(al&&!PG.rl&&!(r<=12))PG.rl=so.toca('reloj',PA.miTurno?1:.35,0,max(0,6.1-T.q/60));else if(!al&&PG.rl){if(T.d)PG.rl.then(z=>z?.stop());PG.rl=null;}
  if(e.textContent===x)return;e.textContent=x;const u=T.f==='turno'&&s<=6;e.className=u?'u':'';};
const ARMA=w=>{const j=PA.M?.S.j[PA.mi];if(j&&PA.M.S.cf[3])w=RG_LISTA[PA.M.S.cf[3]-1];PA.man.w=w;Q('#WI').src=IC(w);const m=j?.am[w]??AR[w].m;Q('#WM').textContent=m>=99?'∞':m;Q('#WN').textContent=AR[w].n;Q('#BP').hidden=!PA.miTurno;};
const DIR=c=>{const u=new URL(location);u.searchParams.delete('sala');u.hash=c||'';return u;},SALAU=()=>{const c=(location.hash.slice(1)||new URL(location).searchParams.get('sala')||'').toUpperCase();return/^[A-Z0-9]{4,8}$/.test(c)?c:'';};
const INVITA=()=>{
  if(!PG.cod)return AVISA('Conectando');const u=location.origin+location.pathname+'#'+PG.cod;if(PG.pub)PA.red?.fija();
  Promise.resolve(navigator.clipboard?.writeText(u).then(()=>1)).catch(()=>0).then(k=>AVISA(k?'Enlace copiado':u));
  navigator.share?.({title:PIEL.n,url:u}).catch(()=>{});
};
const MUDOS=()=>{
  const l=(PA.red?.gente||[]).filter(p=>PA.ps.has(p.id));if(!l.length)return[];
  return[EL('h3',{textContent:'Jugadores'}),EL('p',{textContent:'Toca un nombre para silenciar su voz, chat y emotes. Solo cambia para vos.',css:'font-size:13px;text-align:center;margin:0 0 6px'}),EL('div',{c:'mj'},...l.map(p=>{
    const b=EL('button',{onclick(){so.toca('click',.6);PA.calla(p.id);D();}}),D=()=>{const m=PA.mu.has(p.id);b.className=m?'m':'';b.textContent=(m?'🔇 ':'🔊 ')+PA.nom(p.id);b.setAttribute('aria-pressed',m);};D();return b;
  }))];
};
const PINTOR=(c,z,f)=>{const r=min(2,devicePixelRatio||1),w=c.clientWidth||+c.width,h=c.clientHeight||+c.height;c.width=w*r;c.height=h*r;z=min(z,h/84);const g=c.getContext('2d');const t0=performance.now();(function F(){if(!c.isConnected)return;const t=(performance.now()-t0)/1000;g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,h);g.translate(w/2,h*.58);g.scale(z,z);f(g,t);requestAnimationFrame(F);})();};
const ANIMA=(c,z,o={})=>setTimeout(()=>PINTOR(c,z,(g,t)=>{const ks=['quieto','quieto2','quieto','saluda','quieto3'],k=o.k||ks[(t/3|0)%5];VS_PINTA(g,k,k==='saluda'?t%3:t,ropa());if(PG.me?.vivo()){PG.me.pinta();g.drawImage(PG.me.c,20,-48,52,56);}else if(PG.em!=null&&performance.now()-PG.et<2600){g.save();g.translate(4,-26);VS_EMOTE(g,PG.em,(performance.now()-PG.et)/1000);g.restore();}else if(o.h)PIEL.falta?.(g,t);}));
const BT=(t,c,f)=>EL('button',{c:'bt '+c,textContent:t,onclick:()=>{so.abre();so.toca('click',.6);f();}});
const CIERRA=()=>{if(PG.ab==='juego')PA.menu(false);document.body.classList.remove('lo');PG.vu='';PG.bb=null;PG.ab='';Q('#P').hidden=true;Q('#P').className='';GO(Q('#P'));};
const PANEL=(t,...h)=>EL('div',{c:'pa'},EL('button',{c:'x',textContent:'✕',onclick:()=>{so.toca('click',.6);PG.vu?ABRE(PG.vu):CIERRA();}}),EL('h2',{textContent:t}),...h);
const EMOTES=(f,c='')=>{
  const d=EL('div',{c:'gd e'+c}),B=(k,n,...h)=>EL('button',{title:n,onclick:()=>f(k)},...h),I=u=>EL('img',{src:u,alt:'',loading:'lazy',onerror(){this.remove();}});
  if(!EO)d.append(...EM.map((n,i)=>B(EO_N[i],n,I('recursos/emotes/'+i+'.webp'))));
  else EO.lista().then(l=>{d.append(...Object.keys(l).map(k=>{const e=EM[EO_N.indexOf(k)],n=EO_T(k),b=e?B(k,n,e):B(k,n,I(EO.mini(k)),EL('span',{textContent:n}));if(!e)b.className='vi';return b;}));if(!d.firstChild)d.append('No hay videos en la carpeta emotes');});return d;
};
const TIEMPOS=()=>{
  const j=PA.jefe()===PA.id,N=(l)=>[l.map((_,i)=>i),i=>l[i]],R=()=>PG.tm.replaceWith(PG.tm=TIEMPOS()),a=RG_LISTA[PA.cf[3]-1];
  const z=PA.cf[7],F=[[7,'Modo',...N(['Por turnos','Todos a la vez'])],...(z?[[8,'Jetpack',...N(['No','Si'])]]:[[0,'Turno',RG_TT,v=>(v||RG_TURNO)+' s']]),[1,'Partida',z?RG_MT.slice(1):RG_MT,v=>v?v+' min':'Rondas'],[5,'Mapas',[0,1,2,3,4].filter(i=>i!==2||PIEL.ex||PA.cf[5]===2),i=>['Todos','Al azar',PIEL.ex?'Clasicos':'De la otra web','Nuevos','Propios'][i]],[6,'Equipos',...N(['No','Si'])],[2,'Gravedad',...N(GV)],[4,'Agua que sube',...N(['No','Lento','Rapido'])]];
  return EL('div',{c:'ti'},...F.flatMap(([i,t,l,f])=>[EL('span',{textContent:t}),EL('div',{},...l.map(v=>EL('button',{c:(PA.cf[i]|0)===v||z&&i===1&&!PA.cf[1]&&v===3?'s':'',textContent:f(v),disabled:!j,onclick:()=>{so.toca('click',.6);if(i===5&&v===4&&!MIOS().length)return AVISA('Primero crea un mapa en Crear mapa');PA.pone(i,v);R();}})))]),
    EL('span',{textContent:'Armas'}),EL('div',{},EL('button',{c:a?'':'s',textContent:'Al azar',disabled:!j,onclick:()=>{so.toca('click',.6);PA.pone(3,0);R();}}),EL('button',{c:a?'s':'',textContent:a?'Solo '+AR[a].n:'Una sola',disabled:!j,onclick:()=>{so.toca('click',.6);ABRE('una',PG.ab);}})));
};
const SALA=()=>{
  const b=PG.bb;if(!b||PG.ab!=='busca')return;const l=[[PA.id,{n:nombre(),r:ropa()}],...(PA.red?.gente||[]).map(p=>[p.id,PA.ps.get(p.id)]).filter(x=>x[1])].slice(0,RG_MAX).map(([i,p])=>[i,p.n,p.r]),j=PA.jefe()===PA.id,k=JSON.stringify([l,j,PG.pub,PA.cf]);
  b.t.textContent=PG.es||'Conectando';b.r.textContent=MIN((performance.now()-PG.te)/1000)+(PG.pub?' buscando, ':' esperando, ')+l.length+' de '+RG_MAX;b.h.textContent=PG.pub?'Buscando partida':'Sala '+(PG.cod||'');
  if(b.k===k)return;if(b.n&&l.length>b.n)so.toca('entra',.8);b.k=k;b.n=l.length;
  GO(b.g).append(...Array.from({length:RG_MAX},(_,i)=>{const p=l[i];if(!p)return EL('button',{c:'li',textContent:'Invitar',onclick:()=>{so.toca('click',.6);INVITA();}});const c=EL('canvas');setTimeout(()=>PINTOR(c,1,(g,t)=>VS_PINTA(g,'quieto',t+i,i?p[2]:ropa())));return EL('div',{c:'s',css:'--c:'+VS_CSS[i]},c,EL('span',{textContent:p[1]+(i?'':' (vos)')}));}));
  b.v.hidden=!(PG.nv&&PA.ot.size);
  if(!PG.pub){PG.tm.replaceWith(PG.tm=TIEMPOS());b.e.disabled=!j||l.length<2;b.o.disabled=!j;}
};
const CARTEL=(t,...h)=>{const e=Q('#FI');PG.hj='';if(['juego','armas','emotes'].includes(PG.ab))CIERRA();GO(Q('#AV'));GO(e).append(EL('h2',{textContent:t}),...h);e.className='';e.hidden=false;clearTimeout(PG.tf);PG.tf=setTimeout(()=>e.className='ch',3400);};
const FINAL=()=>{
  const S=PA.M.S,o=PA.orden(),ga=PA.M.GANA(),g=ga.includes(PA.mi);so.toca('final');so.toca(g?'fin1':'fin2',.8);
  CARTEL(!ga.length?'Empate':S.cf[6]?(g?'Gano tu equipo':'Gana el equipo '+(S.j[ga[0]].eq?'rojo':'azul')):g?'Ganaste':'Gana '+(S.j[ga[0]].n),EL('div',{c:'ba'},...ga.slice(0,4).map(i=>{const c=EL('canvas');setTimeout(()=>PINTOR(c,3,(x,t)=>VS_PINTA(x,'gana',t+i*.3,S.j[i].ro)));return EL('div',{css:'--c:'+VS_CSS[V.col(i)]},c,EL('b',{textContent:S.j[i].n}));})),EL('p',{textContent:'Todos contra todos, ya no suma puntos'}));
};
const SW={ya(){navigator.serviceWorker.oncontrollerchange=()=>location.reload();const w=SW.r.waiting;if(!w)return location.reload();AVISA('Actualizando');so.musica('');navigator.serviceWorker.controller?.postMessage('basta');w.postMessage('ya');setTimeout(()=>location.reload(),8000);}};
const NUEVA=()=>BT('Version nueva lista: actualizar','nv',()=>SW.ya());
(async()=>{
  const S=navigator.serviceWorker;if(!S)return;const r=SW.r=await S.register('sw.js',{updateViaCache:'none'}).catch(()=>null);if(!r)return;
  const f=()=>{if(!r.waiting||!S.controller||PG.nv)return;PG.nv=1;if(PG.ab==='menu')ABRE('menu');else if(PG.ab==='busca'&&PG.bb){PG.bb.k='';SALA();}};
  r.onupdatefound=()=>{const w=r.installing;w.onstatechange=()=>w.state==='installed'&&setTimeout(f);};f();
  await S.ready;if(!navigator.connection?.saveData)setTimeout(()=>r.active?.postMessage('todo'),9000);
})();
const PAN={
  menu(){
    const c=EL('canvas'),n=EL('input',{c:'in',value:nombre(),maxLength:14,placeholder:'Tu nombre',oninput(){L.n=this.value.replace(/[<>]/g,'').trim().slice(0,14)||'Pico';}});
    const h=EL('h1',{},...PIEL.h.flatMap(t=>[EL('span',{textContent:t}),' ']));
    ANIMA(c,2.6);
    return EL('div',{id:'MM'},h,c,EL('div',{},...(PG.nv?[NUEVA()]:[]),n,BT('Jugar','v ju',()=>{so.toca('cola',.8);ENTRA();}),EL('div',{c:'fi'},BT('Con amigos','a',()=>ABRE('sala')),BT('Practicar','a',()=>{CIERRA();PA.sal_();PG.cod='';PG.pub=false;PA.practica(1);})),EL('div',{c:'fi'},BT('Mejores jugadas','a',()=>ABRE('jugadas','menu')),BT('Crear mapa','a',()=>EDITA())),EL('div',{c:'fi'},BT('Ropa','',()=>ABRE('ropa','menu')),BT('Opciones','',()=>ABRE('opc','menu')))),EL('small',{},PIEL.cr,EL('a',{href:PIEL.url,target:'_blank',rel:'noopener',textContent:'Creditos y codigo'})));
  },
  sala(){
    const i=EL('input',{c:'in',placeholder:'Codigo',maxLength:8,css:'text-transform:uppercase'}),f=()=>{const c=i.value.toUpperCase().replace(/[^A-Z0-9]/g,'');if(c.length<4)return AVISA('Codigo incompleto');ENTRA(c);};PG.vu='menu';
    return PANEL('Jugar con amigos',BT('Crear sala privada','v',()=>ENTRA(PA_COD(),1)),EL('p',{textContent:'Adentro elegis tiempos, mapas, equipos y modos especiales.',css:'font-size:14px;text-align:center;margin-top:6px'}),EL('h3',{textContent:'Tengo un codigo'}),EL('div',{c:'fi'},i,EL('button',{c:'bt a',css:'margin:0;flex:0 0 110px',textContent:'Entrar',onclick:f})));
  },
  busca(){
    const b=PG.bb={v:NUEVA(),h:EL('h2'),t:EL('h4'),u:EL('div'),g:EL('div',{c:'ge'}),r:EL('p'),e:BT('Empezar','v',()=>PA.empieza()),o:BT('Con bots','a',()=>PA.empieza(1))};PG.tm=EL('div');setTimeout(SALA);
    return EL('div',{c:'pa bu'},b.h,b.t,b.u,b.v,b.r,b.g,...(PG.pub?[...(AVI.ok()?[]:[PG.ba=BT('Activar notificacion al encontrar partida','nv',()=>AVI.pide())]),EL('p',{textContent:'Toca un cuadro libre para invitar a un amigo a esta sala. Con 2 arranca la cuenta de 10 segundos y con 8 empieza al toque. El mapa y el modo salen al azar.'})]:[PG.tm,EL('div',{c:'em'},b.e),EL('div',{c:'fi'},b.o,BT('Invitar','a',INVITA))]),EL('div',{c:'fi'},BT('Ropa','',()=>ABRE('ropa','busca')),BT('Cancelar','r',SALIR)));
  },
  armas(){
    const j=PA.M?.S.j[PA.mi],d=EL('div',{id:'WD',textContent:AR[PA.man.w].n}),t={p:'Potencia con la distancia',a:'Apunta directo',o:'Elegi el lugar'},USA=(w,A)=>{const r=PA.apto?PA.dispara(w):PA.M?.S.cf[7]?'espera a volver':'espera tu turno';if(r!=='')return d.textContent=A.n+': '+(r==='turno'?'una ayuda por turno':r||'espera');so.toca(A.so,.8);CIERRA();};
    const K=PA.M?.S.k,G=l=>EL('div',{c:'gd'},...l.filter(w=>!K||K.includes(w)||j?.am[w]>0).map(w=>{const A=AR[w],m=j?.am[w]??A.m,r=RG_ROTAS.includes(w);return EL('button',{c:(r?'r ':m<=0?'n ':'')+(w===PA.man.w?'s':''),title:A.n,onmouseenter:()=>d.textContent=A.n+(r?': demasiado fuerte, no se usa':': '+(A.d||t[A.t])),onfocus(){this.onmouseenter();},onclick:()=>{if(r){d.textContent=A.n+': demasiado fuerte, no se usa';return so.toca('click',.4);}if(m<=0){d.textContent=A.n+': sin municion';return;}if(A.li)return USA(w,A);ARMA(w);if(A.d)AVISA(A.n+': '+A.d);so.toca(A.q[0]==='a'?'saca_g':'saca',.7);CIERRA();}},EL('img',{src:IC(w),alt:A.n,loading:'lazy'}),EL('b',{textContent:r?'':m>=99?'∞':m}));}));return PANEL('Armas',...(K?[EL('small',{c:'yu',textContent:'Cada partida trae otras armas, las mismas para todos. Las cajas dan sorpresas.'})]:[]),EL('small',{c:'yu',textContent:PA.M?.S.cf[7]?'Ayudas: no gastan el tiro':'Ayudas: una por turno, no gastan el tiro'}),G(RG_LISTA.filter(w=>AR[w].li)),G(RG_LISTA.filter(w=>!AR[w].li)),d);
  },
  jugadas(){
    const b=EL('div',{c:'jg'}),F=x=>EL('div',{},EL('button',{title:'Ver',onclick:()=>{so.toca('click',.6);JVE(x);}},EL('img',{src:IC(x.w),alt:''}),EL('span',{},EL('b',{textContent:AR[x.w].n}),EL('small',{textContent:x.d+' de dano'+(x.e?', '+x.e+(x.e>1?' eliminados':' eliminado'):'')+' en '+x.m+', '+new Date(x.h).toLocaleDateString('es',{day:'numeric',month:'numeric'})}))),BT('Bajar','a',()=>JVE(x,1)),BT('Borrar','r',()=>{JPON(JUG().filter(y=>y.k!==x.k));D();}));
    const D=()=>{const l=JUG();GO(b).append(...(l.length?l.map(F):[EL('p',{textContent:'Todavia no hay jugadas. En cada partida se guarda sola tu jugada con mas dano.'})]));};D();
    return PANEL('Mejores jugadas',EL('p',{textContent:'Quedan tus 10 ultimas, una por partida. Toca una para verla, o Bajar para tener el video.',css:'font-size:14px;text-align:center;margin-bottom:8px'}),b);
  },
  una(){return PANEL('Una sola arma',EL('div',{c:'gd'},...RG_UNA.map(w=>EL('button',{c:PA.cf[3]===RG_LISTA.indexOf(w)+1?'s':'',title:AR[w].n,onclick:()=>{so.toca('saca',.7);PA.pone(3,RG_LISTA.indexOf(w)+1);ABRE(PG.vu);}},EL('img',{src:IC(w),alt:AR[w].n,loading:'lazy'})))),BT('Armas al azar','a',()=>{PA.pone(3,0);ABRE(PG.vu);}));},
  emotes(){return PANEL('Emotes',EMOTES(k=>{PA.gesto(k);CIERRA();}),...(EO?[EL('p',{textContent:PIEL.vi,css:'font-size:11px;text-align:center;opacity:.75;margin:10px 0 0'})]:[]));},
  juego(){
    PA.menu(true);const c=EL('canvas',{c:'mp',css:'width:280px'});ANIMA(c,1.55,{h:1});
    return PANEL('Menu',c,EMOTES(k=>{if(!EO){PG.em=EO_N.indexOf(k);PG.et=performance.now();}PA.gesto(k);},EO?' gr':''),...(PIEL.ga?[EL('img',{c:'ga',css:'margin:12px 0 2px',src:PIEL.ga,alt:''})]:[]),BT('Seguir jugando','v',CIERRA),...MUDOS(),
      EL('div',{c:'fi'},BT('Ropa','',()=>ABRE('ropa','juego')),BT('Opciones','',()=>ABRE('opc','juego'))),...(PG.cod&&!PG.pub?[EL('h3',{textContent:'La proxima partida'}),PG.tm=TIEMPOS()]:[]),...(PG.cod?[BT('Invitar a la sala '+PG.cod,'a',INVITA)]:[]),...(JUG().length?[BT('Mejores jugadas','a',()=>ABRE('jugadas','juego'))]:[]),...(PG.ed?[BT('Volver al editor','a',()=>EDITA(PG.ed))]:PA.M?.S.m.startsWith('mio-')&&!MIOS().some(x=>MP_MIO(x[1])===PA.M.S.m)?[BT('Guardar este mapa','a',()=>{const d=MP_VALE(VS_R.mapas,JSON.parse(PA.M.S.m.slice(4)));MGUARDA('',d);AVISA('Mapa guardado: '+d.n);CIERRA();})]:[]),BT('Salir de la partida','r',SALIR));
  },
  ropa(){
    const c=EL('canvas',{c:'mp'}),b=EL('div');ANIMA(c,1.6);
    let q=0;const D=()=>{const k=VS_RK[q];GO(b).append(EL('div',{c:'fi pe'},...VS_RK.map((k,i)=>BT(NM[k],i===q?'v':'a',()=>{q=i;D();b.scrollIntoView({block:'nearest'});}))),EL('div',{c:'gd e gr'},...[-1,...VS_R.ropa[k].keys()].map(i=>{const v=EL('canvas',{width:88,height:88}),n=VS_R.ropa[k][i],g=v.getContext('2d');
      if(n){const s=q===2?n+'_l':n,l=VS_LR(s),f=l.f[l.s[s].q[0]],z=min(2.4,78/max(f[3],f[4]));g.drawImage(l.im[f[0]],f[1],f[2],f[3],f[4],44-f[3]*z/2,44-f[4]*z/2,f[3]*z,f[4]*z);}else{g.font='40px sans-serif';g.textAlign='center';g.fillStyle='#0a4684';g.fillText('✕',44,58);}
      return EL('button',{c:RP_[q]===i?'s':'',title:n?.replace(/^(n._|capa_)/,'').replace(/_(head|chest|feet)$/,'').replaceAll('_',' ')||'nada',onclick:()=>{RP_=RP_.slice();RP_[q]=i;L.r=JSON.stringify(RP_);so.toca('ropa',.7);const y=b.querySelector('.gd').scrollTop;D();b.querySelector('.gd').scrollTop=y;}},v);})));};D();
    return PANEL('Ropa',c,b,EL('div',{c:'fi'},BT('Al azar','a',()=>{RP_=azar();L.r=JSON.stringify(RP_);D();}),BT('Listo','v',()=>PG.vu?ABRE(PG.vu):CIERRA())));
  },
  opc(){
    const R=(t,v,f)=>EL('label',{},t,EL('input',{type:'range',min:0,max:1,step:.05,value:v,oninput(){f(+this.value);}})),A=EL('div',{c:'ay'});
    for(const[k,t]of MD.on?MANDOS(MD.n):TO?[['◀ ▶','Caminar'],['▲','Saltar. Con jetpack, mantener para volar'],['◀ ▶ + arriba','Deslizar el dedo salta o vuela'],['Arrastrar','Apuntar, y soltar para disparar'],['Volver','Achicar el arrastre cancela'],['Dos dedos','Mover y acercar la camara']]:[['A D','Caminar, o flechas'],['W','Saltar, o espacio. Con jetpack, mantener para volar'],['Mouse','Apuntar, lejos es mas potencia'],['Clic','Disparar'],['R F','Subir o bajar la mira'],['T G','Mas o menos potencia'],['X','Disparar'],['Q','Armas'],['E','Emotes'],['Enter','Chat'],['V','Voz'],['Rueda','Acercar'],['Clic der.','Mover la camara']])A.append(EL('b',{textContent:k}),t);
    const E=(t,l,v,f)=>EL('label',{},t,EL('select',{c:'in',onchange(){f(this.value);}},...l.map(([k,n])=>EL('option',{value:k,textContent:n,selected:k===v})))),K=()=>V.calidad(L.q?L.q==='b':BAJO,L.fo!=='d');
    return PANEL('Opciones',E('Graficos',[['','Automatico'+(L.q?'':V.baja?': livianos':': completos')],['a','Completos'],['b','Livianos']],L.q||'',v=>{L.q=v;K();}),E('Fondos',[['','Fotos reales'],['d','Dibujados']],L.fo||'',v=>{L.fo=v;K();}),R('Sonidos',so.v,v=>so.vol(v,so.m)),R('Musica',so.m,v=>so.vol(so.v,v)),...(MD.puede?[EL('label',{},'Vibracion',EL('input',{type:'checkbox',checked:MD.si,onchange(){MD.vibra(this.checked);}}))]:[]),EL('h3',{textContent:MD.on?'Controles del mando':'Controles'}),A,EL('h3',{textContent:'Como se gana'}),EL('div',{textContent:'Eliminar da 1 punto y te llevas los del eliminado, hasta 5. Si caes, volves a aparecer pero sin puntos. Gana quien tiene mas al terminar; si empatan, hay 20 segundos de desempate donde las bajas cuentan. La corona marca al que va primero.',css:'font-size:14px'}),EL('div',{textContent:'Version '+PA_VR,css:'font-size:12px;opacity:.7;margin-top:10px'}));
  }
};
const ABRE=(k,vu)=>{if(PG.ab==='juego'&&k!=='juego')PA.menu(false);PG.vu=vu||'';PG.ab=k;PG.em=null;const p=Q('#P');const lo=k==='busca';p.className=['menu','busca'].includes(k)||['menu','busca'].includes(vu)||k==='sala'?'mn':'';document.body.classList.toggle('lo',lo);if(lo){Q('#H').hidden=false;so.musica(PG.pub?'busca':'espera');so.ambiente('');}GO(p).append(PAN[k]());p.hidden=false;p.scrollTop=0;if(k==='menu'){if(performance.now()-(SW.t||0)>6e5){SW.t=performance.now();SW.r?.update().catch(()=>{});}Q('#H').hidden=true;so.musica('menu');}};
const ENTRA=(c,d)=>{CIERRA();PG.cod=c||'';PG.pub=!c||PA_PU(c);PG.te=0;PG.bu=1;PG.hn=0;if(d)sessionStorage[PIEL.id+'_s']=c;UI.espera('Conectando');PA.conecta(c,c&&sessionStorage[PIEL.id+'_s']===c);};
const EDITA=async d=>{const{ED_ABRE}=await import('./Editor.js').catch(()=>({}));if(!ED_ABRE)return AVISA('Error Editor sin conexion');SALIR();CIERRA();PG.ab='editor';ED_ABRE({EL,AVISA,RE:VS_R.mapas,so,d,mios:MIOS,guarda:MGUARDA,borra:k=>L.mm=JSON.stringify(MIOS().filter(x=>x[0]!==k)),cierra:()=>ABRE('menu'),prueba:(d,id)=>{CIERRA();PG.ed={d,id};PA.o.mp=MP_MIO(d);PA.practica(1);}});};
const SALIR=()=>{CIERRA();UI.ruleta();PG.ed=null;PA.o.mp=UR.get('mapa');PA.sal_();PG.cod='';PG.pub=false;PG.te=0;UI.espera('');so.ambiente('');history.replaceState(0,'',DIR());UI.voz();ABRE('menu');};
const CHAT=x=>{const f=Q('#CF');f.hidden=!x;Q('#CH').classList.toggle('ab',x);VERCHAT();if(x){Q('#CI').focus();Q('#CH').scrollTop=1e6;}else Q('#CI').blur();};
const VOZ=async()=>{if(!PA.red)return AVISA('La voz funciona en una sala');if(PA.vz.on)PA.vz.calla();else{const r=await PA.vz.abre();if(r===false)AVISA('Error Microfono sin permiso');else if(r)AVISA('Te escuchan todos');}UI.voz();};
const ACC={BV:VOZ,BC:()=>CHAT(Q('#CF').hidden),BM:()=>ABRE('juego'),BW:()=>ABRE('armas'),BE:()=>ABRE('emotes'),BP:()=>{if(PA.miTurno)PA.ev.push(['s']);}};
for(const k in ACC)Q('#'+k).onclick=e=>{e.currentTarget.blur();so.abre();so.toca('click',.5);ACC[k]();};
Q('#CF').onsubmit=e=>{e.preventDefault();const x=Q('#CI').value.trim();Q('#CI').value='';if(x)PA.di(x);CHAT(false);};
Q('#P').onclick=e=>{if(e.target===Q('#P')&&PG.ab&&!['menu','sala','busca'].includes(PG.ab)&&PG.vu!=='menu'){PG.vu?ABRE(PG.vu):CIERRA();}};
const TEC={KeyA:1,ArrowLeft:1,KeyD:2,ArrowRight:2,KeyW:4,ArrowUp:4,Space:4};
const TA={KeyR:[-1,0],KeyF:[1,0],KeyT:[0,1],KeyG:[0,-1]};
const MASC=()=>{let m=PG.mk|0;PG.tec.forEach(k=>m|=k);PA.man.m=m;};
addEventListener('keydown',e=>{
  if(e.target.tagName==='INPUT'){if(e.key==='Escape')CHAT(false);return;}if(Q('#H').hidden)return;if(!PA.M){if(e.key==='Enter'&&PG.ab==='busca'){e.preventDefault();CHAT(true);}return;}
  const m=TEC[e.code];if(m&&!PG.ab){PG.tec.add(m);MASC();e.preventDefault();return;}
  const ta=TA[e.code];if(ta&&!PG.ab){const n=PA.man,z=cos(n.a*PI/18000)<0?-1:1;PG.mo=null;PG.kb=1;n.a+=ta[0]*z*150;n.p=max(0,min(100,n.p+ta[1]*2));return;}if(e.repeat)return;if(e.code==='KeyX'&&!PG.ab)return FUEGO();
  if(e.key==='Escape')PG.ab?CIERRA():ABRE('juego');else if(e.key==='Enter'){e.preventDefault();CHAT(true);}
  else if(e.code==='KeyQ')PG.ab==='armas'?CIERRA():!PG.ab&&ABRE('armas');else if(e.code==='KeyE')PG.ab==='emotes'?CIERRA():!PG.ab&&ABRE('emotes');else if(e.code==='KeyV')VOZ();
});
addEventListener('keyup',e=>{const m=TEC[e.code];if(m){PG.tec.delete(m);MASC();}});
addEventListener('blur',()=>{PG.tec.clear();MASC();});
for(const[b,m]of[['TA',1],['TD',2],['TJ',4]]){const e=Q('#'+b),f=x=>v=>{v.preventDefault();x?PG.tec.add(m):PG.tec.delete(m);MASC();};e.onpointerdown=v=>{f(1)(v);e.setPointerCapture(v.pointerId);};e.onpointerup=e.onpointercancel=e.onpointerleave=v=>{f(0)(v);PG.tec.delete(4.5);MASC();};if(m<4)e.onpointermove=v=>{if(!PG.tec.has(m))return;PG.tec[v.clientY<e.getBoundingClientRect().top-8?'add':'delete'](4.5);MASC();};}
const YO=()=>{const j=PA.M?.S.j[PA.mi];if(!j||j.b==null)return null;const q=V.en(j,PA.k);return[q[0],q[1]-3];};
const FIJA=(dx,dy,l)=>{PA.man.a=round(atan2(dy,dx)*18000/PI);PA.man.p=max(0,min(100,round(l)));};
const RATON=(x,y)=>{PG.mo=[x,y];PG.kb=0;};
const APUNTA=()=>{
  const m=PA.man,A=AR[m.w];V.mira=null;if(!PA.apto||PG.ab){V.apunta(null);return;}
  const y=YO();if(!y){V.apunta(null);return;}
  if(PG.arr){const{x,y:Y,X,Z}=PG.arr;if(A.t==='o'){const[a,b]=V.mundoDe(X,Z-60);m.x=round(a);m.y=round(b);FIJA(a-y[0],b-y[1],100);}else{const l=hypot(X-x,Z-Y);if(l<22){V.apunta(null);return;}FIJA(X-x,Z-Y,(l-22)/1.5);V.mira=[cos(m.a*PI/18000)*m.p*1.6,sin(m.a*PI/18000)*m.p*1.6];}}
  else if(!TO&&PG.mo){const[a,b]=V.mundoDe(...PG.mo);FIJA(a-y[0],b-y[1],(hypot(a-y[0],b-y[1])-34)/2.7);m.x=round(a);m.y=round(b);V.mira=[(PG.mo[0]-innerWidth/2)/V.cam.z*.42,(PG.mo[1]-innerHeight/2)/V.cam.z*.42];}
  else if(!PG.kb){V.apunta(null);return;}else if(MD.on){const o=A.t==='o';if(o&&hypot(m.x-y[0],m.y-y[1])>1500){m.x=round(y[0]);m.y=round(y[1]-150);}V.mira=o?[(m.x-y[0])*.7,(m.y-y[1])*.7]:[cos(m.a*PI/18000)*m.p*1.6,sin(m.a*PI/18000)*m.p*1.6];}
  V.apunta({al:TO||!PG.mo||!!PG.arr,x:y[0],y:y[1],an:m.a*PI/18000,p:m.p,A,mx:m.x,my:m.y,no:A.t==='o'&&!!PA.M.puede(PA.mi,m.w,m.a,m.p,m.x,m.y)});
};
const FUEGO=()=>{const r=PA.dispara();if(r)AVISA('No se puede: '+r);};
const NAVEGA=(dx,dy)=>{
  const l=[...Q('#P').querySelectorAll('button,input,a')].filter(e=>{if(e.disabled||!e.offsetParent)return false;const g=e.closest('.gr');if(!g||g.contains(document.activeElement))return true;const a=g.getBoundingClientRect(),b=e.getBoundingClientRect();return b.bottom>a.top+9&&b.top<a.bottom-9;}),C=e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r.width/2,r.height/2];};
  let f=l.includes(document.activeElement)&&document.activeElement;if(!f&&PG.fo&&(dx||dy))f=l.map(e=>{const c=C(e);return[hypot(c[0]-PG.fo[0],c[1]-PG.fo[1]),e];}).sort((a,b)=>a[0]-b[0])[0]?.[1];
  if(f?.type==='range'&&dx){f.value=+f.value+dx*.05;f.dispatchEvent(new Event('input'));return;}
  let o=null,m=1e9;const p=f?C(f):PG.fo;
  if(!f)for(const e of l){const c=C(e),d=p?hypot(c[0]-p[0],c[1]-p[1]):e.classList.contains('v')?0:e.classList.contains('x')?2:e.classList.contains('li')?3:1;if(d<m){m=d;o=e;}}
  else if(dx||dy)for(const e of l){if(e===f)continue;const c=C(e),v=(c[0]-p[0])*dx+(c[1]-p[1])*dy,u=dx?max(0,abs(c[1]-p[1])-c[3]-p[3]+4):max(0,abs(c[0]-p[0])-c[2]-p[2]+4),d=max(0,v-(dx?c[2]+p[2]:c[3]+p[3]))+u*4+(dx?abs(c[1]-p[1]):abs(c[0]-p[0]))*.3;if(v>6&&d<m){m=d;o=e;}}
  if(o){o.focus({preventScroll:true});o.scrollIntoView({block:'nearest'});PG.fo=C(o);if(dx||dy)so.toca('click',.3);}
};
const AYUDA=()=>{
  const n=MD.n,e=GO(Q('#MA')),x=MD.on&&performance.now()<PG.ay;e.hidden=!x;if(x)for(const[k,t]of MANDOS(n).slice(0,8))e.append(EL('span',{},EL('b',{textContent:k}),t));
};
const MANDOS=n=>[[n[0],PA.M?.S.cf[8]?'Saltar y volar':'Saltar'],[n[7],'Disparar'],['Der.','Apuntar'],['↕','Potencia'],[n[4]+' '+n[5],'Cambiar arma'],[n[3],'Armas'],[n[2],'Emotes'],[n[8],'Terminar turno'],['Izq.','Caminar'],['↔','Ajuste fino'],[n[6]+' + Der.','Mover la camara'],[n[6]+' + ↕','Acercar'],[n[10],'Voz'],[n[9],'Menu'],[n[1],'Volver']];
const MANDO=dt=>{
  const g=MD.lee(dt);if(!g)return;const{B,P,x,y,rx,ry,r}=g,m=PA.man;
  if(PG.ay&&performance.now()>PG.ay){PG.ay=0;AYUDA();}
  let k=0;if(PG.ab){PG.sa=1;
    if(P(0)||P(3))so.abre();if(g.dx||g.dy)NAVEGA(g.dx,g.dy);
    if(P(0)){if(PG.fo&&!Q('#P').contains(document.activeElement))NAVEGA(0,0);const f=document.activeElement;if(Q('#P').contains(f)&&f!==Q('#P')){PG.fo=null;const c=f.getBoundingClientRect();PG.fo=[c.left+c.width/2,c.top+c.height/2];const a=PG.ab;f.click();if(PG.ab!==a)PG.fo=null;if(PG.ab)NAVEGA(0,0);}else NAVEGA(0,0);}
    else if(P(1)||P(9)&&PG.ab==='juego'){const e=Q('#P .x');PG.fo=null;if(e)e.click();else Q('#P .bt.r')?.focus();if(PG.ab)NAVEGA(0,0);}
  }else if(PA.M&&!Q('#H').hidden){
    k=(x<-.3?1:0)|(x>.3?2:0)|(B(0)&&!PG.sa||y<-.6&&PA.M.S.cf[8]?4:0);if(!B(0))PG.sa=0;const o=AR[m.w].t==='o';
    if(r>.3||P(7)||[12,13,14,15].some(B)){PG.mo=null;PG.kb=1;}
    if(B(6)){V.lleva(-rx*900*dt,-ry*900*dt);if(B(12)||B(13))V.acerca(1+(B(12)?1:-1)*dt*1.4);}
    else{
      if(o){m.x=round(m.x+(rx*900+((B(15)?1:0)-(B(14)?1:0))*160)*dt);m.y=round(m.y+(ry*900+((B(13)?1:0)-(B(12)?1:0))*160)*dt);}
      else{if(r>.6)m.a=round(atan2(ry,rx)*18000/PI);m.a+=round(((B(15)?1:0)-(B(14)?1:0))*2500*dt);m.p=max(0,min(100,m.p+((B(12)?1:0)-(B(13)?1:0))*45*dt));}
    }
    if(P(7)){m.p=round(m.p);FUEGO();}
    if(P(4)||P(5)){const j=PA.M.S.j[PA.mi],l=RG_LISTA.filter(w=>!AR[w].li&&!RG_ROTAS.includes(w)&&(j?.am[w]??1)>0),i=l.indexOf(m.w);ARMA(l[(i+(P(5)?1:-1)+l.length)%l.length]);so.toca('click',.4);}
    const a={2:'BE',3:'BW',8:'BP',9:'BM',10:'BV'};for(const i in a)if(P(i)){ACC[a[i]]();if(PG.ab){PG.fo=null;NAVEGA(0,0);if(PG.ab==='armas')Q('#P button.s')?.focus();}}
  }
  if(k!==(PG.mk|0)){PG.mk=k;MASC();}
};
const J=Q('#J'),PT=new Map();
J.addEventListener('contextmenu',e=>e.preventDefault());
J.addEventListener('pointerdown',e=>{
  so.abre();if(document.activeElement?.tagName==='INPUT')CHAT(false);PT.set(e.pointerId,[e.clientX,e.clientY]);J.setPointerCapture?.(e.pointerId);RATON(e.clientX,e.clientY);
  if(PT.size===2){PG.arr=null;const[a,b]=[...PT.values()];PG.pz=hypot(a[0]-b[0],a[1]-b[1]);return;}
  const pu=PA.apto;
  if(e.pointerType==='mouse'&&!TO){if(e.button===0&&pu){APUNTA();FUEGO();}else PG.pan=1;}
  else if(pu)PG.arr={x:e.clientX,y:e.clientY,X:e.clientX,Z:e.clientY};else PG.pan=1;
});
J.addEventListener('pointermove',e=>{
  const p=PT.get(e.pointerId),x=e.clientX,y=e.clientY;RATON(x,y);if(!p)return;const dx=x-p[0],dy=y-p[1];PT.set(e.pointerId,[x,y]);
  if(PT.size===2){const[a,b]=[...PT.values()],d=hypot(a[0]-b[0],a[1]-b[1]);if(PG.pz)V.acerca(d/PG.pz);PG.pz=d;V.lleva(dx/2,dy/2);return;}
  if(PG.arr){PG.arr.X=x;PG.arr.Z=y;}else if(PG.pan)V.lleva(dx,dy);
});
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!J.contains(e.target))RATON(e.clientX,e.clientY);});
const SUBE=e=>{
  PT.delete(e.pointerId);if(PG.arr&&e.type==='pointerup'){const a=PG.arr,o=AR[PA.man.w].t==='o';APUNTA();PG.arr=null;if(o||hypot(a.X-a.x,a.Z-a.y)>=22)FUEGO();}PG.arr=null;if(!PT.size)PG.pan=0;
};
J.addEventListener('pointerup',SUBE);J.addEventListener('pointercancel',SUBE);
J.addEventListener('wheel',e=>{e.preventDefault();V.acerca(e.deltaY<0?1.1:.9);},{passive:false});
addEventListener('pointerdown',()=>{so.abre();MD.suelta();},{capture:true});
for(const k of['error','unhandledrejection'])addEventListener(k,e=>AVISA('Error '+(e.reason?.message||e.message||k)));
let T0=performance.now();
const CICLO=t=>{
  requestAnimationFrame(CICLO);const dt=min(.1,max(0,(t-T0)/1000));T0=t;MANDO(dt);if(!PA.M||Q('#H').hidden)return;
  PA.avanza(dt);if(!PA.M)return;APUNTA();PG.rp||V.cuadro(dt,PA.k);LISTA();RELOJ();const b=!PA.miTurno;if(Q('#BP').hidden!==b)Q('#BP').hidden=b;
};
(async()=>{
  if(TO)document.body.classList.add('to');let n=0;
  try{
    await Promise.all([VS_CARGA(p=>{Q('#CB i').style.width=p*100+'%';}),so.ini(),document.fonts.load('600 20px "'+PIEL.f1+'"'),document.fonts.load('20px "'+PIEL.f2+'"')]);
    await V.ini(J);self.JU_OK=1;delete sessionStorage['r'+location.pathname];V.lento=()=>{if(L.q)return;V.baja=false;V.calidad(true,V.real);AVISA('Graficos livianos, para que ande fluido');};Q('#C').style.opacity=0;setTimeout(()=>Q('#C').remove(),400);
    UI.voz();ABRE('menu');requestAnimationFrame(CICLO);if(EO)setTimeout(()=>EO.previa(),1500);
    const c=SALAU();if(c)ENTRA(c);addEventListener('hashchange',()=>{const c=SALAU();if(c&&c!==PG.cod)ENTRA(c);});
  }catch(e){Q('#CP').textContent=e.message||'Error Carga '+e;console.error(e);}
})();
