import{MO_SIM}from'./motor.mjs';import{createHash}from'node:crypto';import{readFileSync,writeFileSync,readdirSync}from'node:fs';
const H=(l,n)=>{const h=createHash('sha256');for(const f of l)h.update(readFileSync(f));return h.digest('hex').slice(0,n);};
const V=H(MO_SIM,8);
const s=readFileSync('src/Partida.js','utf8'),r=s.replace("PA_VR='dev'",`PA_VR='${V}'`);if(r===s)throw new Error('Error Version');writeFileSync('src/Partida.js',r);
const L={};for(const d of['src','lib','fuentes','recursos'])for(const n of readdirSync(d,{recursive:true}).sort()){const p=d+'/'+n.replaceAll('\\','/');if(/\.(css|js|mjs|json|png|webp|mp3|ttf|woff2)$/.test(p)&&!p.startsWith('recursos/pwa/'))L[p]=H([p],16);}
L['index.html']=H(['index.html'],16);L['app.json']=H(['app.json'],16);writeFileSync('lista.js','self.LS='+JSON.stringify(L));console.log(V,Object.keys(L).length);
