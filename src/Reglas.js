export const RG_ROTAS=[];
export const RG_MAX=8,RG_VIDA=150,RG_G=600,RG_R=22;
export const RG_TURNO=20;
export const RG_RONDAS=n=>[6,6,6,5,4,4,3,3,3][n];
export const RG_TT=[10,15,0,30,45,60],RG_MT=[0,3,5,8,12,20],RG_GR=[1,.5,.28],RG_AG=[0,20,45],RG_C0=[0,0,0,0,0,0,0,0,0],RG_JE=210,RG_LI=[180,180,300,480,720,1200],RG_ES=A=>A.li?60:A.m>=99?42:A.m>2?66:A.m>1?105:160;
export const RG_CF=c=>Array.isArray(c)&&c.length>6&&c.length<10&&c.every(Number.isInteger)&&RG_TT.includes(c[0])&&RG_MT.includes(c[1])&&[0,1,2].includes(c[2])&&(c[3]===0||RG_UNA.includes(RG_LISTA[c[3]-1]))&&[0,1,2].includes(c[4])&&[0,1,2,3,4].includes(c[5])&&[0,1].includes(c[6])&&[0,1].includes(c[7]|0)&&[0,1].includes(c[8]|0)&&(!c[8]||c[7]===1);
const bum=(d,r,i,a,b,o)=>({x:[d,r,i,a,b],...o});
const mis=(s,a,o)=>({s,r:6,d:.05,b:0,g:1,k:'t',t:900,a,...o});
const gra=(s,t,a,o)=>({s,r:7,d:.05,b:.5,g:1,k:'r',t,a,...o});
const zona=(s,t,c,o)=>({s,r:4,d:.02,b:0,g:1,k:'r',t,a:[],z:1,cada:c,...o});
const V=[170,1050],VC=[90,760],FU=zona('fuego',260,{t:26,x:[4,45,0,0,0],st:'fu'}),AC=zona('acido',240,{t:30,x:[4,42,0,0,0],st:'ac'}),GA=zona('gas',330,{t:30,x:[5,85,0,0,0]},{g:.04,b:.4});
const PL=(d,r,n,a)=>({s:'plasma',r:6,d:.02,b:.3,g:.25,k:'b',t:55,tr:'plasma',a:[bum(d,r,220,30,48,{fx:'plasma',so:'plasma'}),...(n?[{h:[{c:2,v:[260,260],f:a,P:n}]}]:[])]});
export const RG_ARMAS={
nuke:{q:'al',t:'p',m:99,so:'cohete',e:[{v:V,P:mis('p_nuke',[bum(42,150,330,58,76)],{tr:'humo'})}]},
puno:{q:'pu',t:'a',m:99,so:'puno',e:[{X:bum(25,40,560,0,0,{am:1,fx:'golpe',so:'puno_g'}),l:42}]},
grana:{q:'oc',t:'p',m:6,so:'lanza',e:[{v:V,P:gra('p_grana',240,[bum(60,175,400,62,82)])}]},
pist:{q:'ac',t:'a',m:6,so:'pistola',e:[{R:900,X:bum(40,24,300,3,6,{fx:'bala',so:'pega'})}]},
roca:{q:'og',t:'p',m:4,so:'piedra',e:[{v:[100,780],P:{s:'p_roca',r:20,d:.12,b:.2,g:1,k:'r',t:420,a:[],dm:.1,golpe:bum(10,70,240,18,26,{fx:'tierra',so:'piedra'})}}]},
mbaz:{q:'al',t:'p',m:3,so:'cohetitos',e:[{c:4,d:18,v:V,f:5,P:mis('p_mbaz',[bum(18,80,190,30,40)],{r:4,tr:'humo'})}]},
esco:{q:'al',t:'a',m:4,so:'escopeta',e:[{c:9,f:16,R:520,X:bum(8,26,85,4,9,{fx:'bala',so:'perdigon'})}]},
fran:{q:'al',t:'a',m:3,so:'franco',e:[{R:2600,le:75,X:bum(50,26,260,4,7,{fx:'bala',so:'pega'})}]},
mini:{q:'al',t:'a',m:3,so:'mini',du:2.15,e:[{c:32,d:4,f:9,z:1,R:900,X:bum(3,18,44,5,10,{fx:'bala',so:'pega'})}]},
dina:{q:'og',t:'p',m:3,so:'mecha',du:4.6,e:[{v:VC,P:gra('p_dina',270,[bum(78,260,500,88,120,{so:'bum_g'})],{b:0,tr:'chispa'})}]},
mort:{q:'al',t:'p',m:2,so:'mortero',e:[{v:[130,1380],P:mis('p_mort',[bum(70,240,430,86,108)],{r:8,tr:'humo'})}]},
pega:{q:'oc',t:'p',m:3,so:'lanza',e:[{v:V,P:gra('p_pega',170,[bum(52,150,330,70,92,{st:'pe'})],{pe:1})}]},
molo:{q:'oc',t:'p',m:3,so:'molotov',e:[{v:V,P:mis('p_molo',[bum(10,60,60,0,0,{st:'fu',fx:'fuego',so:'fuego'}),{h:[{c:6,v:[120,260],f:150,P:FU}]}],{gi:1,tr:'chispa'})}]},
gas:{q:'oc',t:'p',m:3,so:'lanza',e:[{v:V,P:gra('p_gas',180,[bum(5,60,40,0,0,{fx:'gas',so:'gas'}),{h:[{c:6,v:[20,70],f:360,P:GA}]}])}]},
limo:{q:'oc',t:'p',m:3,so:'lanza',e:[{v:V,P:gra('p_limo',180,[bum(22,130,200,0,0,{st:'ac',fx:'acido',so:'limon'}),{h:[{c:8,v:[120,300],f:160,P:AC}]}])}]},
raci:{q:'oc',t:'p',m:2,so:'lanza',e:[{v:V,P:gra('p_raci',180,[bum(34,140,290,64,86),{h:[{c:11,v:[200,430],f:150,P:gra('p_grana',95,[bum(18,105,220,48,64)],{r:4})}]}])}]},
crac:{q:'al',t:'p',m:2,so:'cohete',e:[{v:V,P:mis('p_crac',[bum(28,140,250,64,86),{h:[{c:12,v:[170,420],f:160,ab:1,P:mis('p_crac2',[bum(18,105,210,48,64)],{r:4,tr:'humo'})}]}],{k:'b',t:420,ca:120,tr:'humo'})}]},
frag:{q:'al',t:'p',m:2,so:'cohete',e:[{v:V,P:mis('p_frag',[bum(34,150,290,52,70,{so:'flak'}),{h:[{c:12,v:[420,620],f:200,ab:1,P:mis('p_frag2',[bum(9,26,80,8,14,{fx:'bala',so:'pega'})],{r:3,t:200})}]}],{k:'b',t:420,ca:90,tr:'humo'})}]},
tala:{q:'og',t:'p',m:3,so:'taladro',e:[{v:V,P:mis('p_tala',[bum(44,105,320,45,60)],{r:8,D:{v:125,t:150,c:14,x:[15,48,60,30,38]}})}]},
perf:{q:'al',t:'p',m:2,so:'cohete',e:[{v:V,P:mis('p_perf',[bum(62,170,380,62,80)],{D:{j:1,v:640,t:17,c:3,x:[7,40,60,17,22]},tr:'humo'})}]},
saco:{q:'ac',t:'a',m:3,so:'bolsa',e:[{v:[900,900],P:mis('p_saco',[bum(14,34,900,3,6,{fx:'golpe',so:'bolsa_g'})],{g:.25,t:90,k:'b'})}]},
riel:{q:'ac',t:'a',m:1,so:'riel',e:[{R:3000,pa:1,ra:'riel',X:bum(65,26,330,10,14,{fx:'plasma'})}]},
llam:{q:'al',t:'a',m:2,so:'lanzallamas',e:[{c:20,d:7,v:[480,480],f:10,z:1,P:{s:'fuego',r:4,d:.02,b:0,g:.45,k:'b',t:46,a:[bum(3,34,20,0,0,{st:'fu',fx:'nada'}),{h:[{c:1,v:[0,0],f:0,P:{...FU,t:95,cada:{...FU.cada,am:1}}}]}]}}]},
napa:{q:'og',t:'p',m:2,so:'mecha',du:4.1,e:[{v:VC,P:gra('p_napa',240,[bum(30,140,260,30,42,{st:'fu',fx:'fuego',so:'fuego'}),{h:[{c:10,v:[180,420],f:170,P:FU}]}],{b:0,tr:'chispa'})}]},
cind:{q:'oc',t:'p',m:3,so:'lanza',e:[{v:V,P:gra('p_cind',230,[bum(42,110,280,58,76,{st:'fu'}),{h:[{c:5,v:[150,280],f:140,P:FU}]}],{tr:'chispa'})}]},
beng:{q:'ac',t:'a',m:3,so:'bengala',e:[{v:[620,620],P:gra('p_beng',190,[bum(24,80,130,0,0,{st:'fu',fx:'fuego',so:'fuego'})],{b:.7,g:.5,dm:.02,st:'fu',tr:'chispa'})}]},
impa:{q:'al',t:'a',m:2,so:'impacto',e:[{X:bum(34,55,650,0,0,{am:1,fx:'aire'}),l:50},{X:bum(26,90,560,0,0,{am:1,fx:'aire'}),l:105,w:4},{X:bum(18,120,460,0,0,{am:1,fx:'aire'}),l:180,w:8}]},
vien:{q:'ac',t:'a',m:2,so:'viento',du:2.7,e:[{v:[190,190],P:{s:'p_vien',r:10,d:.02,b:.3,g:0,k:'r',t:150,z2:1,cada:{t:6,x:[0,130,75,0,0],fx:'nada'},a:[bum(34,220,620,0,0,{fx:'aire',so:'viento_g'})]}}]},
gato:{q:'og',t:'p',m:2,so:'gato',e:[{v:V,P:mis('p_gato',[bum(8,85,90,0,0,{st:'ga',fx:'pelos',so:'gato_g'})],{r:12,gi:1})}]},
esba:{q:'al',t:'a',m:3,so:'puno',e:[{X:bum(12,55,820,0,0,{am:1,fx:'golpe',so:'puno_g'}),l:48}]},
niev:{q:'oc',t:'p',m:4,so:'lanza',e:[{v:V,P:mis('p_niev',[bum(32,125,150,0,0,{st:'hi',fx:'nieve',so:'ice_r'})],{r:9})}]},
arti:{q:'al',t:'p',m:2,so:'cohete',e:[{v:V,P:mis('p_arti',[{h:[{c:6,d:13,v:[220,320],f:360,P:{s:'nada',r:3,d:.02,b:0,g:0,k:'b',t:16,a:[bum(24,100,230,26,38,{fx:'fiesta'})]}}]}],{k:'b',t:300,ca:-30,tr:'chispa'})}]},
plas:{q:'ac',t:'a',m:2,so:'plasma',e:[{v:[430,430],P:{...PL(38,100,PL(20,80,PL(12,60),80),90),g:.05,t:300}}]},
pbom:{q:'og',t:'p',m:2,so:'lanza',e:[{v:VC,P:gra('p_pbom',240,[bum(30,170,380,58,74,{fx:'plasma',so:'plasma'}),{h:[{c:4,v:[330,430],f:120,P:PL(18,110)}]}],{b:0})}]},
pmor:{q:'al',t:'p',m:2,so:'mortero',e:[{v:V,P:mis('p_pmor',[bum(26,130,260,46,60,{fx:'plasma',so:'plasma'}),{h:[{c:3,v:[320,400],f:100,P:PL(16,100,PL(10,70),80)}]}],{tr:'plasma'})}]},
lase:{q:'ac',t:'a',m:3,so:'laserc',e:[{c:3,d:9,f:2,z:1,R:1600,ra:'blip',X:bum(16,22,120,5,9,{fx:'plasma'})}]},
mlas:{q:'al',t:'a',m:2,so:'laserm',du:2.1,e:[{c:20,d:6,f:0,R:900,ra:'laser',X:bum(3,30,40,24,32,{fx:'plasma',so:'nada'})}]},
lgra:{q:'al',t:'p',m:2,so:'mortero',e:[{so:'mortero',c:4,d:14,v:V,f:14,P:gra('p_grana',150,[bum(22,110,240,40,54)],{r:5})}]},
huev:{q:'oc',t:'p',m:2,so:'lanza',e:[{v:V,P:gra('p_huev',140,[bum(30,130,280,30,44,{fx:'fiesta'}),{h:[{c:2,v:[260,340],f:70,P:gra('p_huev2',85,[bum(22,110,240,28,40,{fx:'fiesta'}),{h:[{c:2,v:[220,300],f:80,P:gra('p_huev3',65,[bum(14,90,200,24,34,{fx:'fiesta'})],{b:.75})}]}],{b:.75})}]}],{b:.75})}]},
caza:{q:'al',t:'p',m:2,so:'cohete',e:[{v:V,P:mis('p_caza',[bum(58,120,320,52,68)],{g:.25,H:26,t:420,k:'b',tr:'humo'})}]},
glob:{q:'oc',t:'p',m:5,so:'lanza',e:[{v:V,P:mis('p_glob',[bum(16,95,560,0,0,{fx:'agua',so:'agua',apaga:1})],{r:9})}]},
mang:{q:'al',t:'a',m:3,so:'gas',du:2.1,e:[{c:30,d:4,v:[560,560],f:7,z:1,P:mis('p_mang',[bum(1,34,95,0,0,{fx:'gota',so:'nada',apaga:1})],{r:4})}]},
choc:{q:'al',t:'p',m:2,so:'mortero',e:[{v:V,P:mis('p_choc',[bum(46,150,300,0,0,{st:'pe',fx:'chocolate',so:'pegote'})],{r:11})}]},
bomb:{q:'og',t:'o',m:1,so:'lanza',e:[{c:6,d:16,ci:240,v:[520,520],P:mis('p_mort',[bum(24,115,240,42,56)],{tr:'humo'})}]},
gtel:{q:'oc',t:'p',m:3,so:'lanza',e:[{v:V,P:gra('p_gtel',180,[bum(22,120,260,0,0,{fx:'tele',so:'tele',am:1}),{te:1}])}]},
tele:{q:'ac',t:'o',m:2,so:'tele',e:[{T:1}]},
muro:{q:'oc',t:'p',m:3,so:'lanza',e:[{v:V,P:mis('p_muro',[{mu:1}],{r:7})}]},
doom:{q:'og',t:'p',m:1,so:'lanza',e:[{v:V,P:gra('p_doom',150,[bum(38,170,420,84,104,{so:'bum_g'}),{h:[{c:8,v:[520,520],f:360,P:mis('p_doom2',[bum(28,110,270,46,60)],{tr:'humo'})}]}])}]},
mega:{q:'al',t:'p',m:1,so:'cohete',e:[{v:[150,860],P:mis('p_mega',[bum(80,330,640,150,180,{so:'bum_g'})],{r:12,tr:'humo'})}]},
vaci:{q:'al',t:'a',m:1,so:'plasma',e:[{v:[620,620],P:mis('p_vaci',[{h:[{c:1,v:[0,0],f:0,P:{s:'vacio',r:5,d:.02,b:0,g:0,k:'b',t:130,z2:1,va:1,cada:{t:5,x:[1,270,-85,0,0],am:1},a:[bum(62,160,320,70,92,{fx:'plasma',so:'bum_g'})]}}]}],{g:.1})}]},
orbi:{q:'ac',t:'o',m:1,so:'laserm',e:[{c:20,d:3,O:1,X:bum(33,62,150,26,36,{fx:'plasma',so:'nada'})}]},
mina:{q:'oc',t:'p',m:2,so:'lanza',e:[{v:VC,P:gra('p_mina',9e3,[bum(56,150,440,56,74)],{b:0,pe:1,mi:{r:64,e:70}})}]},
abro:{q:'oc',t:'p',m:2,so:'lanza',e:[{c:7,f:26,z:1,v:VC,P:gra('p_abro',4500,[bum(13,34,150,0,0,{fx:'bala',so:'pega',st:'pe'})],{r:5,b:0,pe:1,mi:{r:34,e:40}})}]},
kami:{q:'og',t:'p',m:1,so:'cohete',e:[{v:[250,900],P:mis('p_kami',[bum(84,170,480,66,86,{am:1,so:'bum_g'}),{yo:25}],{r:14,g:.8,ll:1,tr:'humo'})}]},
guad:{q:'og',t:'a',m:2,so:'viento',du:1.6,e:[{v:[720,720],P:{s:'p_guad',r:9,d:.05,b:0,g:0,k:'b',t:200,gi:1,bu:{t:32,d:34},a:[]}}]},
trab:{q:'al',t:'a',m:3,so:'escopeta',e:[{re:380},{c:7,f:30,z:1,v:[760,940],P:mis('p_trab',[bum(12,36,190,12,18,{fx:'bala',so:'perdigon',am:1})],{r:4,t:26,k:'b',g:.6})}]},
goo:{q:'al',t:'p',m:2,so:'mortero',e:[{v:V,P:mis('p_goo',[{h:[{c:1,v:[0,0],f:0,P:{...zona('plaga',160,{t:14,x:[9,62,0,30,40],fx:'plaga'}),r:8}}]}],{gi:1})}]},
hong:{q:'oc',t:'p',m:2,so:'lanza',e:[{v:VC,P:gra('p_hong',9e3,[bum(8,75,740,0,0,{fx:'golpe',so:'salta'})],{r:9,b:0,pe:1,mi:{r:36,e:50,u:3,y:1}})}]},
rayo:{q:'ac',t:'a',m:2,so:'plasma',e:[{R:620,sa:3,ra:'elec',X:bum(40,30,160,0,0,{fx:'plasma',am:1})}]},
espe:{q:'ac',t:'a',m:2,so:'laser',e:[{R:900,rb:6,ra:'espejo',X:bum(30,36,170,16,22,{fx:'plasma',am:1})}]},
conf:{q:'al',t:'a',m:2,so:'mortero',e:[{X:bum(20,60,260,0,0,{am:1,st:'ma',fx:'confeti'}),l:55},{X:bum(16,85,240,0,0,{am:1,st:'ma',fx:'confeti'}),l:130,w:5}]},
camb:{q:'oc',t:'o',m:1,so:'tele',e:[{T:2},{T:3,w:12,X:bum(34,95,260,0,0,{am:1})}]},
escu:{q:'oc',t:'u',m:1,so:'vida',li:1,e:[{U:'es',n:50}]},
cura:{q:'oc',t:'u',m:2,so:'vida',li:1,e:[{U:'v',n:40}]},
sush:{q:'oc',t:'u',m:1,so:'vida',li:1,e:[{U:'fz',n:1}]},
pogo:{q:'oc',t:'u',m:2,so:'salta',li:1,e:[{U:'po',n:1}]},
aire:{q:'oc',t:'p',m:2,so:'lanza',e:[{v:V,P:gra('p_aire',110,[bum(26,130,330,34,48,{st:'fu',so:'bum_g'}),{h:[{c:14,v:[230,560],f:350,P:gra('p_aire2',80,[bum(9,46,70,10,16,{st:'fu',fx:'fuego',so:'nada'})],{r:4,b:.65,tr:'chispa'})}]}])}]},
mfue:{q:'oc',t:'p',m:2,so:'lanza',e:[{v:VC,P:gra('p_mfue',9e3,[bum(20,110,300,0,0,{st:'fu',fx:'fuego',so:'fuego'}),{h:[{c:8,v:[120,340],f:160,P:FU}]}],{b:0,pe:1,mi:{r:64,e:70}})}]},
burr:{q:'oc',t:'a',m:2,so:'gas',du:1.6,e:[{re:480,al:260},{c:5,f:36,z:1,v:[70,210],P:GA}]},
para:{q:'oc',t:'u',m:2,so:'viento',du:1,li:1,e:[{U:'pa',n:1}]}
};
const CJ=(x,y)=>({p:[[-x,-y,x,-y,x,y,-x,y]]}),CU=x=>({p:[[-x,-x,x,-x,-x,x]]}),FO={bola_c:{r:13},bola_m:{r:26},caja_c:CJ(13,13),caja_m:CJ(26,26),caja_g:CJ(50,50),cuna_c:CU(13),cuna_m:CU(26),bloque_m:CJ(50,26),bloque_g:CJ(96,26),tabla_c:CJ(72,15),tabla_m:CJ(96,15),tabla_g:CJ(198,15)};
export const RG_FORMAS=Object.fromEntries(Object.entries({barril:[18,26],bidon:[15,20],cofre:[21,17],resorte:[30,12],venti:[24,14]}).map(([k,[x,y]])=>[k,{d:[k==='resorte'||k==='venti'?40:18,1,k==='resorte'?.7:.1],p:[[-x,-y,x,-y,x,y,-x,y]]}]));
export const RG_RARO={
barril:{v:14,q:'metal',e:[{w:5,l:0,f:0,X:bum(46,165,460,58,76,{so:'bum_g'})}]},
bidon:{v:9,q:'metal',e:[{w:4,l:0,f:0,X:bum(16,90,250,0,0,{st:'fu',fx:'fuego',so:'fuego'})},{c:7,v:[140,340],f:170,P:FU}]},
cofre:{v:16,q:'wood',ca:1},resorte:{v:0,q:'metal'},venti:{v:0,q:'metal'}};
export const RG_LISTA=Object.keys(RG_ARMAS);
export const RG_SON=l=>[...new Set(['bum',...l.flatMap(w=>[...JSON.stringify(RG_ARMAS[w]).matchAll(/"so":"(\w+)"/g)].map(x=>x[1]))])];
export const RG_ROBO=5,RG_FU=420,RG_ORD=(a,b)=>b.pu-a.pu||b.dn-a.dn;
const GRUPO=[[1,['doom','mega','vaci','orbi','bomb','kami','napa','riel']],[1,['tele','gtel','muro','hong','camb','burr']],[4,['pist','esco','fran','mini','saco','llam','beng','impa','vien','esba','lase','mlas','mang','trab','rayo','espe','guad','conf']],[4,null],[2,RG_LISTA.filter(w=>RG_ARMAS[w].li)]];
GRUPO[3][1]=RG_LISTA.filter(w=>!['nuke','puno'].includes(w)&&!GRUPO.some(([,l])=>l?.includes(w)));
export const RG_MOCHILA=RN=>{const r=['nuke','puno'];for(const[n,l]of GRUPO){const q=l.slice();for(let i=0;i<n;i++)r.push(...q.splice(Math.floor(RN()*q.length),1));}return RG_LISTA.filter(w=>r.includes(w));};
export const RG_UNA=RG_LISTA.filter(w=>!RG_ROTAS.includes(w)&&!['tele','gtel','muro','hong','camb','burr'].includes(w)&&!RG_ARMAS[w].li);
export const RG_MO=c=>[8,4,2,3,7,6].find(i=>c[i])||0,RG_PUB=c=>RG_CF(c)&&c.length===9&&!c[0]&&!c[1]&&!c[5]&&(c[8]?!c[2]&&!c[3]&&!c[4]:c.filter(x=>x).length<2);
export const RG_SALE=(n,u)=>{const c=RG_C0.slice(),D=l=>l[Math.random()*l.length|0],p=n>3&&n%2<1,i=Math.random()<.5?D([8,4,2,3,7,...(p?[6]:[])].filter(i=>i!==u)):0;if(i===8){c[7]=1;c[6]=p?D([0,1]):0;}if(i)c[i]=i===3?RG_LISTA.indexOf(D(RG_UNA))+1:i===4?n>3?1:2:i===2?D([1,2]):1;return c;};
export const RG_F={...Object.fromEntries(Object.entries({wood:[20,1,.2],ice:[15,.5,.1],stone:[55,1,.1],metal:[95,.9,.2]}).map(([m,d])=>[m,Object.fromEntries(Object.entries(FO).map(([k,f])=>[k,{d,...f}]))])),raro:RG_FORMAS};
