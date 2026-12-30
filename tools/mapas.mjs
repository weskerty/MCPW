import fs from'node:fs';import{RE}from'./recursos.mjs';import{MP_DE}from'../src/Mapas.js';import{RG_F}from'../src/Reglas.js';import{Mundo,MU_LISTO}from'../src/Mundo.js';
await MU_LISTO;let mal=0;const SI=process.argv[2];
const T=new Set(fs.readdirSync(new URL('../recursos/texturas/',import.meta.url)).map(f=>f.replace('.webp',''))),SU=['wood','ice','stone','desert','gris'];
for(const k of Object.keys(RE.d)){
  if(SI&&SI!==k)continue;const d=RE.d[k],E=[],V=(c,t)=>c||E.push(t);
  V(/^[a-z0-9_]{2,24}$/.test(k),'el nombre del archivo va en minuscula, con letras, numeros o _');V(d.n&&!/[^\x20-\x7e]/.test(d.n),'n sin acentos');V(RE.t[d.t]?.x,'t tiene que ser un tema de recursos/temas.json con x');
  V(d.w>=1000&&d.w<=2600,'w entre 1000 y 2600');V(d.h>=700&&d.h<=1400,'h entre 700 y 1400');V(d.a>=d.h-220&&d.a<=d.h-90,'a entre h-220 y h-90');
  if(!E.length)try{
    const m=MP_DE(RE,k);V(m.s.length>=8,'solo '+m.s.length+' lugares para aparecer: hacen falta 8 pisos planos y separados');V(m.e.length<=140,'demasiadas formas');V(m.o.length<=40,'demasiados objetos');
    for(const e of m.e){V(e.p.every(Number.isFinite),'forma con numeros malos');V(T.has(e.x)||SU.includes(e.x),'textura '+e.x);V(!e.g||T.has(e.g)||SU.includes(e.g),'borde '+e.g);V(SU.slice(0,4).includes(e.m),'material '+e.m);}
    for(const[,,,f,t]of m.o)V(RG_F[t]?.[f],'objeto '+t+' '+f);
    if(!E.length){
      const A=new Mundo(RE,{m:k,r:5,j:Array.from({length:8},(_,i)=>({id:'p'+i,n:'P'+i}))}),p0=A.S.j.map(j=>({...A.B(j).translation()})),o0=A.S.o.map(o=>({...A.B(o).translation()}));for(const o of A.S.o)A.B(o).wakeUp();for(let i=0;i<150;i++)A.paso(0,[]);
      A.S.j.forEach((j,i)=>{const p=j.b!=null&&A.B(j).translation();V(p&&Math.hypot(p.x-p0[i].x,p.y-p0[i].y)<90,'el lugar '+i+' ('+p0[i].x+','+p0[i].y+') no es estable');});
      const mv=A.S.o.filter((o,i)=>{const p=A.B(o).translation();return o0[i]&&Math.hypot(p.x-o0[i].x,p.y-o0[i].y)>60;}).length;V(A.S.o.length===o0.length&&mv<=Math.max(1,o0.length*.25),'objetos que se caen solos: '+(mv+o0.length-A.S.o.length)+' de '+o0.length);
    }
  }catch(e){E.push(e.message);}
  if(E.length)mal++;console.log(k,E.length?'MAL '+[...new Set(E)].join('; '):'bien');
}
if(!SI)fs.writeFileSync(new URL('../recursos/nuevos.json',import.meta.url),JSON.stringify(RE.d));
process.exit(mal?1:0);
