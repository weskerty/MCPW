import{createHash}from'node:crypto';import fs from'node:fs';import path from'node:path';import{fileURLToPath}from'node:url';import{PI}from'../src/Piel.js';
const R=new URL('../',import.meta.url),PROPIO=/__pycache__|^(src\/(Piel|Pose)\.js|src\/estilo\.css|tools\/([a-z]+\.py|afiche\/.+))$/,CARPETAS=['src','lib','mapas','tools','.github','recursos/texturas','recursos/fondos'],SUELTOS=['sw.js','recursos/temas.json','recursos/nuevos.json'];
export const MO_SIM=['src/Mundo.js','src/Reglas.js','src/Mapas.js','src/Partida.js','src/Revisa.js','lib/Red.js','lib/clipper.mjs','lib/earcut.js','lib/rapier/rapier.mjs','recursos/temas.json','recursos/nuevos.json'];
export const MO_LISTA=(r=R)=>[...CARPETAS.filter(d=>fs.existsSync(new URL(d,r))).flatMap(d=>fs.readdirSync(new URL(d+'/',r),{recursive:true,withFileTypes:true}).filter(e=>e.isFile()).map(e=>path.relative(fileURLToPath(r),path.join(e.parentPath||e.path,e.name)))),...SUELTOS.filter(p=>fs.existsSync(new URL(p,r)))].filter(p=>!PROPIO.test(p)).sort();
const H=(b,a='sha256')=>createHash(a).update(`blob ${b.length}\0`).update(b).digest('hex'),MIA=a=>new Map(MO_LISTA().map(p=>[p,H(fs.readFileSync(new URL(p,R)),a)]));
const DIF=(a,b)=>[...new Set([...a.keys(),...b.keys()])].filter(p=>a.get(p)!==b.get(p));
if(process.argv[1]===new URL(import.meta.url).pathname){
  const[,,o,k]=process.argv;
  if(o==='web'){
    const F=async()=>{const r=await fetch(`https://api.github.com/repositories/${PI.otro}/git/trees/main?recursive=1`,{headers:process.env.GH?{authorization:'Bearer '+process.env.GH}:{}});if(!r.ok)throw new Error('Error GitHub '+r.status);const t=(await r.json()).tree.filter(x=>x.type==='blob'),D=p=>(CARPETAS.some(d=>p.startsWith(d+'/'))||SUELTOS.includes(p))&&!PROPIO.test(p);return DIF(MIA(t[0].sha.length>40?'sha256':'sha1'),new Map(t.filter(x=>D(x.path)).map(x=>[x.path,x.sha])));};
    let l=[];for(let i=0;i<16;i++){l=await F();if(!l.length)break;console.log('Distinto del otro juego, espero:',l.length);await new Promise(r=>setTimeout(r,20000));}
    if(l.length){console.log('MAL: el motor no es igual en los dos juegos\n'+l.join('\n'));process.exit(1);}console.log('Motor igual en los dos juegos');
  }else if(o){
    const r=new URL('file://'+fs.realpathSync(o)+'/'),b=new Map(MO_LISTA(r).map(p=>[p,H(fs.readFileSync(new URL(p,r)))])),l=DIF(MIA(),b);
    if(k==='copia')for(const p of l){const d=new URL(p,r);if(fs.existsSync(new URL(p,R))){fs.mkdirSync(new URL('./',d),{recursive:true});fs.copyFileSync(new URL(p,R),d);}}
    console.log(l.length?(k==='copia'?'Copiados':'MAL distintos')+' '+l.length+'\n'+l.slice(0,40).join('\n'):'Motor igual');if(l.length&&k!=='copia')process.exit(1);
  }else console.log('node tools/motor.mjs ../otro [copia]  o  node tools/motor.mjs web');
}
