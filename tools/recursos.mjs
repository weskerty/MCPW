import fs from'node:fs';
const J=u=>JSON.parse(fs.readFileSync(new URL('../'+u,import.meta.url)));
const X=fs.existsSync(new URL('../recursos/mapas.json',import.meta.url))?J('recursos/mapas.json'):{m:{},t:{}};
export const RE={m:X.m,t:{...J('recursos/temas.json'),...X.t},d:Object.fromEntries(fs.readdirSync(new URL('../mapas/',import.meta.url)).filter(f=>f.endsWith('.json')).sort().map(f=>[f.slice(0,-5),J('mapas/'+f)]))};
