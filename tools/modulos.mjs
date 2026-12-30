import vm from'node:vm';import fs from'node:fs';
const H=new Map(),A=u=>{if(!H.has(u.href))H.set(u.href,new vm.SourceTextModule(fs.readFileSync(u,'utf8'),{identifier:u.href}));return H.get(u.href);};
const e=A(new URL('../src/Entra.js',import.meta.url));await e.link((s,r)=>A(new URL(s,r.identifier)));
for(const f of['Editor','Repite'])await A(new URL(`../src/${f}.js`,import.meta.url)).link((s,r)=>A(new URL(s,r.identifier)));
console.log('Modulos bien',H.size);
