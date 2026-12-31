import{RE}from'./recursos.mjs';import fs from'node:fs';import{Mundo,MU_LISTO,MU_COMPRIME,MU_ABRE}from'../src/Mundo.js';import{Bot}from'../src/Bot.js';import{MP_LISTA,MP_NOM,MP_DE,MP_MIO,MP_VALE}from'../src/Mapas.js';import{RG_CF}from'../src/Reglas.js';import{Partida}from'../src/Partida.js';import{RV_FOTO,RV_MUNDO,RV_EV,RV_TRAMO,RV_JUGADA}from'../src/Revisa.js';
await MU_LISTO;let mal=0;const MAL=(...a)=>{mal++;if(mal<20)console.log('MAL',...a);},SI=(n,x)=>x||MAL(n);
const L=n=>fs.readFileSync(new URL('../'+n,import.meta.url),'utf8'),N8=n=>Array.from({length:n},(_,i)=>({id:'bot'+i,n:'B'+i,bot:1,ro:[i,2,3,4]}));
{
  for(const f of fs.readdirSync(new URL('../src/',import.meta.url)).filter(f=>f.endsWith('.js'))){const s=L('src/'+f);for(const r of[/innerHTML|outerHTML|insertAdjacentHTML|document\.write/,/\beval\(|new Function/,/import\(?\s*['"`]https?:/])if(r.test(s))MAL('codigo',f,r);}
  const c=/Content-Security-Policy" content="([^"]+)/.exec(L('index.html'))?.[1]||'';SI('falta politica',c&&!/'unsafe-(eval|inline)'|\*/.test(c));for(const u of L('lib/Salas.js').match(/SL_PV=\[(.*?)\]/)[1].match(/[a-z.]+\.[a-z]+/g))SI('politica sin '+u,c.includes('wss://'+u));if(/https?:\/\/(?!cheagana\.com\/cdn-cgi)/.test(L('lib/Salas.js')+L('lib/Red.js')))MAL('direccion externa en lib');console.log('pagina revisada');
}
for(const[m]of[...MP_LISTA(RE),...Array.from({length:30},(_,i)=>[MP_NOM(1+i%3,i*331+9)])]){const M=new Mundo(RE,{m,r:9,j:N8(8)});for(let i=0;i<3;i++){const o=JSON.parse(M.foto()),k=RV_FOTO(RE,o);if(k)MAL('inicio rechazado',m,k);else{const W=new Mundo(RE,o),w=RV_MUNDO(W);if(w)MAL('inicio rechazado',m,w);W.libre();}for(let t=0;t<100;t++)M.paso(0,null);}M.libre();}
const FT=[];let n=0,mx=0;
for(const[m]of[...MP_LISTA(RE),...Array.from({length:9},(_,i)=>[MP_NOM(1+i%3,i*991+5)])].filter((_,i)=>process.argv[2]==='todo'||i%6===0)){
  const M=new Mundo(RE,{m,r:n*77+3,j:N8(2+n%7),cf:n%3?[0,0,n%3,0,n%2*2,0,n>>1&1]:undefined}),b=new Bot(),bs=new Map();n++;
  for(let t=0;t<14000&&!(M.S.tu.f==='final'&&M.S.tu.q<9);t++){
    const S=M.S,j=S.j[S.tu.i];let a=0,e=[];if(S.tu.f==='final')S.j.forEach((j,i)=>{let b=bs.get(i);if(!b)bs.set(i,b=new Bot());const[z,l]=b.mando(M,i);e.push(['z',i,z],...l.map(v=>['F',i,...v.slice(1)]));});else if(j)[a,e]=b.mando(M,S.tu.i);
    if(t===900)e=[...e,['+',{id:'a'.repeat(64),n:'Nuevo',ro:[1,1,1,1]}]];if(t===2500)e=[...e,['-','bot1']];
    if(e.length&&JSON.stringify(RV_EV(e))!==JSON.stringify(e))MAL('orden cambiada',e,RV_EV(e));M.paso(a,e);
    if(t%97===0){const f=M.foto(),o=JSON.parse(f);mx=Math.max(mx,f.length);const k=RV_FOTO(RE,o);if(k)MAL('foto buena rechazada',m,t,k,JSON.stringify(k.split('.').reduce((a,x)=>Array.isArray(a)?a.map(y=>y[x]).slice(0,9):a?.[x],o.S))?.slice(0,300));else{const w=RV_MUNDO({...{}, __proto__:Mundo.prototype,W:M.W,S:M.S});if(w)MAL('mundo bueno rechazado',m,t,w);}if(t%1067===0||S.p.length>3&&FT.length<9)FT.push(f);}
  }
}
console.log('fotos buenas',n,'mapas, la mas grande',mx>>10,'KB');
const PRB=[null,'x',-1,1e9,1.5,[],{},'__proto__',"<img src=x onerror=1>",true,{length:9},[[[]]]],V=[];let re=0,ok=0;
const RU=(o,r=[])=>{if(o&&typeof o==='object'&&r.length<7)for(const k of Object.keys(o).slice(0,Array.isArray(o)?3:99)){V.push([...r,k]);RU(o[k],[...r,k]);}};
for(const f of FT.slice(0,14)){
  V.length=0;RU(JSON.parse(f));
  for(const r of V)for(const x of PRB){
    if(Math.random()>.12&&process.argv[2]!=='todo')continue;const o=JSON.parse(f);let a=o;for(const k of r.slice(0,-1))a=a[k];a[r.at(-1)]=x;
    let k;try{k=RV_FOTO(RE,o);}catch(e){MAL('la revision se cae',r.join('.'),JSON.stringify(x),e.message);continue;}if(k){re++;continue;}
    let W;try{try{W=new Mundo(RE,o);}catch(e){re++;continue;}if(RV_MUNDO(W)){re++;continue;}ok++;const c=W.S.j.length;for(let i=0;i<40;i++)W.paso(i%8,i===3?[['f','nuke',-4500,50,0,0]]:null);if(W.S.j.length!==c)MAL('jugadores');}catch(e){MAL('entro y rompe',r.join('.'),JSON.stringify(x),e.message);}finally{try{W?.libre();}catch(e){}}
  }
}
console.log('datos cambiados: rechazados',re,'inofensivos',ok);
{
  const o=JSON.parse(FT[0]);o.S.e[0].truco=1;SI('campo extra',RV_FOTO(RE,o));const q=JSON.parse(FT[0]);q.w=btoa('x'.repeat(900));if(!RV_FOTO(RE,q)){let m='';try{m=RV_MUNDO(new Mundo(RE,q));}catch(e){m='x';}SI('mundo basura',m);}
  const z=await MU_COMPRIME('a'.repeat(3e7));let r='';try{await MU_ABRE(z);}catch(e){r=e.message;}SI('bomba',r.includes('grandes'));console.log('bomba de',z.length>>10,'KB cortada:',r);
  SI('foto entera',await MU_ABRE(await MU_COMPRIME(FT[0]))===FT[0]);SI('cf',!RG_CF(['0',0,0,'1',0,0,0]));
  for(const d of['{"n":"<b>x</b>"}','[]','null','{"__proto__":{"t":"selva"}}','{"t":"constructor","n":"a"}'])SI('mapa malo '+d,!MP_DE(RE,'mio-'+d));
  const b=JSON.parse(L('mapas/arco.json'));SI('mapa con campo raro',!MP_VALE(RE,{...b,n:'a"><script>'}));
  for(const d of[{},{e:1,n:1,i:[[1,1e9]],v:[]},{e:1,n:1,i:[7],v:[]},{e:1,n:1,i:Array(999).fill([1,1]),v:[]},{e:'1',n:1,i:[],v:[]}])SI('tramo '+JSON.stringify(d).slice(0,50),!RV_TRAMO(d));
  SI('orden',!RV_EV([['f','constructor',0,1,0,0],['f','nuke',1.5,1,0,0],['+',{id:'<b>',n:'a',ro:[]}],['-',{}],['F','length','nuke',1,1],['z','__proto__',1],7,null,{}]));
}
{
  globalThis.document??={hidden:false};const av=[],V={foto(){},ev(){},mundo(){},hen:new Set()},UI=new Proxy({aviso:t=>av.push(t),dijo:(p,n,x)=>{if(typeof x!=='string'||x.length>160)MAL('chat');}},{get:(t,k)=>t[k]||(()=>{})});
  const P=new Partida({V,UI,so:{},mapas:()=>RE,mios:()=>[],nombre:()=>'Yo',ropa:()=>[-1,-1,-1,-1],azar:()=>[-1,-1,-1,-1],vr:'x'}),p='b'.repeat(64),q='c'.repeat(64),T=[];P.id=q;P.red={yo:q,sala:'TESTX',publica:false,gente:[{id:p}],todos(d){T.push(d);},a(_,d){T.push(d);}};
  P.dato(p,{k:'p',w:'x',n:'<b>Malo',r:[9e9,'x',null,{}],g:0,c:0});SI('nombre',P.ps.get(p).n==='bMalo'&&P.ps.get(p).r.every(x=>x===-1));
  do await P.arma([P.yo(),{id:p,n:'bMalo',ro:P.ps.get(p).r}],'arco');while(P.quien()!==q);SI('partida propia',!RV_FOTO(RE,JSON.parse(P.M.foto())));const h=P.M.huella(),B=[undefined,null,0,-1,1e308,1.5,'x','x'.repeat(5e3),[],[[]],{},{length:1e9},Array(500).fill([1,9e9]),'__proto__',true];
  const K={p:['w','n','r','g','c','o','x','s','z'],q:[],t:['e','n','i','v','a','w'],f:['w','e','g','s','i','n','x'],z:['e','v'],h:['e','t','h'],r:['e'],c:['x'],m:['x'],g:['x']},t0=performance.now();let c=0;
  for(const k in K)for(let i=0;i<900;i++){const d={k,w:'x',e:P.ep,g:P.g};for(const a of K[k])if(Math.random()<.7)d[a]=B[Math.random()*B.length|0];c++;try{P.dato(p,d);}catch(e){MAL('mensaje',k,JSON.stringify(d)?.slice(0,160),e.message);}}
  for(const x of B)try{P.dato(p,x);}catch(e){MAL('mensaje entero',e.message);}
  await new Promise(r=>setTimeout(r,300));for(let i=0;i<200;i++)P.avanza(.017);SI('la partida sigue',P.M&&P.M.S.t>50&&P.M.S.j.length===2);console.log('mensajes malos',c,'en',(performance.now()-t0|0)+'ms, la partida sigue en',P.M?.S.t);
  const M=JSON.parse(P.M.foto());M.S.p.push({id:1,P:{s:'../../x',a:[]},u:0,t:9,b:0,vx:0,vy:0,e:0});const z=await MU_COMPRIME(JSON.stringify(M)),g0=P.M;av.length=0;await P.recibe(p,{k:'f',w:'x',e:P.ep+1,g:P.g,s:'a',i:0,n:1,x:z.slice(0,12000)});const zz=Math.ceil(z.length/12000);for(let i=0;i<zz;i++)await P.recibe(p,{k:'f',e:P.ep+1,g:P.g,s:'b',i,n:zz,x:z.slice(i*12000,i*12000+12000)});SI('partida con arma inventada',P.M===g0&&av.some(a=>a.includes('rechazados')));console.log('arma inventada:',av.at(-1));
  {const mio=MP_MIO({n:'a',t:'selva',w:1600,h:1000,a:870,e:[{p:[0,700,1600,700,1600,1100,0,1100],x:'musgo'}],o:[]});SI('mapa propio valido',MP_DE(RE,mio));P.red.publica=true;const o=JSON.parse(g0.foto());for(const[n,c,m]of[['dos modos',[0,0,1,0,1,0,0,0,0]],['turnos',[10,0,0,0,0,0,0,0,0]],['jet solo',[0,0,0,0,0,0,0,0,1]],['mapa propio',[0,0,0,0,0,0,0,0,0],mio]]){o.S.cf=c;if(m)o.S.m=m;const z=await MU_COMPRIME(JSON.stringify(o)),q=Math.ceil(z.length/12000);av.length=0;for(let i=0;i<q;i++)await P.recibe(p,{k:'f',e:P.ep+1,g:P.g,s:'p'+n,i,n:q,x:z.slice(i*12000,i*12000+12000)});SI('publica con '+n,P.M===g0&&/alterada|rechazados/.test(av.at(-1)));}for(const z of[['../x',[0,0,0,0,0,0,0,0,0]],['arco',[0,3,0,0,0,0,0,0,0]],[mio,[0,0,0,0,0,0,0,0,0]],'arco',[]]){P.dato(p,{k:'p',w:'x',z});SI('ruleta mala',!P.ps.get(p).z);}P.dato(p,{k:'p',w:'x',z:['arco',[0,0,1,0,0,0,0,0,0]]});SI('ruleta buena',P.ps.get(p).z);P.red.publica=false;}
}
{
  const M=new Mundo(RE,{m:'arco',r:5,j:N8(3)}),b=new Bot();for(let i=0;i<260;i++)M.paso(0,null);const f=M.foto(),l=[];for(let i=0;i<900;i++){const[a,e]=b.mando(M,M.S.tu.i);l.push([a,e.length?e:null,0,'nuke']);M.paso(a,e);}
  const o={f:JSON.parse(f),l,i:0,t:9,h:M.huella()},c=JSON.parse(await MU_ABRE(await MU_COMPRIME(JSON.stringify(o)))),r=RV_JUGADA(RE,c);SI('jugada buena',r);if(r){const W=new Mundo(RE,JSON.parse(r.f));for(const[a,e]of r.l)W.paso(a,e);SI('jugada igual',W.huella()===r.h);}
  for(const x of[null,{},{...c,l:[]},{...c,l:[[9,null,0,'nuke']]},{...c,l:[[0,null,0,'../x']]},{...c,t:5e3},{...c,i:9},{...c,f:'x'}])SI('jugada mala',!RV_JUGADA(RE,x));console.log('jugadas revisadas');
}
console.log(mal?'MAL '+mal:'todo bien');process.exit(mal?1:0);
