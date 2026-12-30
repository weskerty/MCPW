import{RE}from'./recursos.mjs';import{execFileSync}from'node:child_process';
for(const f of['Bot','Mando','Mundo','Partida','Sonido','Vista'])for(const c of fs.readFileSync(new URL(`../src/${f}.js`,import.meta.url),'utf8').split(/^export class /m).slice(1)){const v=new Set();for(const m of c.split(/^}/m)[0].matchAll(/^  (?:async |static )?((?:get |set )?[A-Za-z_]\w*)\s*\(/gm)){if(v.has(m[1]))throw new Error('Error Metodo repetido '+f+' '+m[1]);v.add(m[1]);}}
for(const f of fs.readdirSync(new URL('../src/',import.meta.url)).filter(f=>f.endsWith('.js')))execFileSync(process.execPath,['--input-type=module','--check'],{input:fs.readFileSync(new URL('../src/'+f,import.meta.url))});
for(const f of fs.readdirSync(new URL('../src/',import.meta.url)).filter(f=>f.endsWith('.js'))){const s=fs.readFileSync(new URL('../src/'+f,import.meta.url),'utf8'),m=new Set([...s.matchAll(/^  (?:async |\*)?([a-zA-Z]\w*)\(/gm)].map(a=>a[1])),a=[...s.matchAll(/\bthis\.(\w+)=[^=]/g)].map(a=>a[1]).filter(k=>m.has(k)&&!s.includes(`this.${k}=this.${k}.bind`));if(a.length)throw new Error('Metodo pisado '+f+' '+a);}
if(!process.argv[4]&&process.argv[3]!=='0')for(const q of['sigue','mixta','ruleta'])console.log(execFileSync(process.execPath,[new URL('./salas.mjs',import.meta.url).pathname,q],{encoding:'utf8'}).trim());
if(process.argv[2]==='sigue')process.exit();
import fs from 'fs';import{Mundo,MU_LISTO}from'../src/Mundo.js';import{RG_LISTA,RG_ROTAS,RG_ARMAS,RG_UNA}from'../src/Reglas.js';import{MP_NOM}from'../src/Mapas.js';
await MU_LISTO;
const n=+process.argv[2]||4,T=+process.argv[3]||6000,maps=process.argv[4]?process.argv[4].split(','):[...Object.keys(RE.m),...Object.keys(RE.d),...Array.from({length:12},(_,i)=>MP_NOM(1+i%3,i*7919+3))];let mm=-1;const UN=RG_UNA.map(w=>RG_LISTA.indexOf(w)+1);let s=7;const RN=()=>(s=(s*1103515245+12345)&0x7fffffff)/0x7fffffff;
for(const m of maps){
  const J=Array.from({length:n},(_,i)=>({id:'p'+i,n:'P'+i})),cf=++mm%3?[0,0,mm%3,mm%4?0:UN[mm%UN.length],mm>>1&1?2:0,0,mm&1]:undefined,A=new Mundo(RE,{m,r:99,j:J,cf});let B=null,C=null,k=0,t0=performance.now(),mx=0,ev={},mal='',f=0;
  B=new Mundo(RE,JSON.parse(A.foto()));
  for(let i=0;i<T&&A.S.tu.f!=='final';i++){
    const T=A.S.tu,E=[];if(i%40===0)k=[0,1,2,2,1,6,5][Math.floor(RN()*7)];
    if(T.f==='turno'&&!T.d&&RN()<.012){const l=RG_LISTA.filter(w=>!RG_ROTAS.includes(w)&&A.S.j[T.i].am[w]>0),w=l[Math.floor(RN()*l.length)];E.push(['f',w,Math.floor(18000+RN()*18000),Math.floor(30+RN()*70),Math.floor(RN()*A.M.w),100]);}
    if(i===1500)E.push(['+',{id:'nuevo',n:'Nuevo'}]);if(i===3000)E.push(['-','p1']);
    const a=performance.now();for(const e of A.paso(k,E))ev[e[0]]=(ev[e[0]]||0)+1;mx=Math.max(mx,performance.now()-a);
    B.paso(k,E);if(C)C.paso(k,E);
    if(i===2000){f=A.foto().length;C=new Mundo(RE,JSON.parse(A.foto()));}
    if(i%60===0&&(A.huella()!==B.huella()||C&&A.huella()!==C.huella())){mal='DISTINTO en '+i+(A.huella()!==B.huella()?' B':' C');break;}
  }
  console.log(m,mal||'igual',A.S.cf.join(''),A.S.t,'ms/paso',((performance.now()-t0)/A.S.t/3).toFixed(2),'max',mx.toFixed(0),'foto',f>>10,'KB',JSON.stringify(ev),A.S.j.map(j=>j.pu+'/'+j.md).join(' '));
}
