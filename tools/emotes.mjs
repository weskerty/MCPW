import{execFileSync}from'node:child_process';import{readdirSync,existsSync,statSync,writeFileSync,rmSync,mkdirSync,appendFileSync}from'node:fs';import{EO_N,EO_GR}from'../src/Emote.js';
const D='emotes/',M=D+'mini/',TOPE=4e6,DE='grupo:',CO=(...a)=>execFileSync(...a,{stdio:['ignore','pipe','ignore'],timeout:60000}).toString().trim(),HAY=c=>{try{CO(c,['-version']);return true;}catch(e){return false;}};
export function EMOTES(){
  if(!existsSync(D))return;const ff=HAY('ffmpeg')&&HAY('ffprobe'),G={},mal=[],ojo=[];rmSync(M,{recursive:true,force:true});rmSync(D+'emotes.json',{force:true});
  for(const n of readdirSync(D).filter(n=>n[0]!=='.'&&statSync(D+n).isFile()&&!/\.(md|txt)$/i.test(n)).sort((a,b)=>a.localeCompare(b,'en',{numeric:true}))){
    const k=EO_GR(n),z=statSync(D+n).size;let c='';
    if(!/\.(mp4|webm)$/i.test(n)){mal.push([n,'solo sirven mp4 y webm']);continue;}
    if(!k){mal.push([n,'el nombre no tiene letras ni numeros']);continue;}
    if(z>TOPE){mal.push([n,`pesa ${(z/1e6).toFixed(1)} MB y el tope es ${TOPE/1e6}`]);continue;}
    if(ff){try{c=CO('ffprobe',['-v','error','-show_entries','stream=codec_name','-of','csv=p=0',D+n]);}catch(e){}if(!/h264|hevc|vp8|vp9|av1/.test(c)){mal.push([n,'no se pudo leer como video']);continue;}if(/hevc/.test(c))ojo.push([n,'esta en H.265 y algunos navegadores no lo muestran']);if(!/aac|opus|vorbis|mp3/.test(c))ojo.push([n,'no tiene sonido']);}
    (G[DE+k]??=[]).push(n);
  }
  const O=k=>{const i=EO_N.indexOf(k);return i<0?99:i;},l=Object.keys(G).map(k=>k.slice(DE.length)).sort((a,b)=>O(a)-O(b)||a.localeCompare(b,'en')),J=Object.fromEntries(l.map(k=>[k,G[DE+k]]));
  writeFileSync(D+'emotes.json',JSON.stringify(J));
  if(ff){mkdirSync(M);for(const k of l.filter(k=>!EO_N.includes(k)))try{CO('ffmpeg',['-v','error','-y','-t','4','-i',D+J[k][0],'-vf',"crop='min(iw,ih)':'min(iw,ih)',scale=144:144,thumbnail=60",'-frames:v','1','-quality','72',M+k.replaceAll(' ','-')+'.webp']);}catch(e){ojo.push([J[k][0],'el boton queda sin imagen']);}}
  const T=(t,l)=>l.length?[`\n### ${t}\n`,'| Archivo | Motivo |','|---|---|',...l.map(([n,m])=>`| ${n.replace(/[|`<>\r\n]/g,' ')} | ${m} |`)]:[],r=['## Emotes','',...(ff?[]:['Sin ffmpeg: los botones quedan sin imagen y los videos sin revisar.','']),'| Boton | Videos |','|---|---|',...l.map(k=>`| ${k} | ${J[k].map(n=>n.replace(/[|`<>\r\n]/g,' ')).join(', ')} |`),...T('No entraron',mal),...T('Para mirar',ojo)].join('\n');
  console.log(r);if(process.env.GITHUB_STEP_SUMMARY){appendFileSync(process.env.GITHUB_STEP_SUMMARY,r+'\n');for(const[n,m]of mal)console.log('::warning::Emote afuera: '+n.replace(/[%\r\n]/g,' ')+', '+m);}
}
if(process.argv[1]===new URL(import.meta.url).pathname)EMOTES();
