import*as PX from '../lib/pixi.mjs';
import'../lib/pixi-csp.mjs';
import{MU_FONDO}from'./Mundo.js';
import*as FN from'./Fondo.js';
import{Agua}from'./Agua.js';
import{RG_ARMAS as AR,RG_R as PR,RG_VIDA,RG_ORD,RG_JE}from'./Reglas.js';
import{PI as PI_}from'./Piel.js';
import{VS_IM as IM,VS_JS,LA,VS_R,VS_HS,VS_FO}from'./Lamina.js';
import{PO_JS,PO_N,PO_HAY,PO_PIEZAS}from'./Pose.js';
export*from'./Lamina.js';
const{Container:CO,Sprite:SP,Graphics:GF,Text:TX,Texture:TE,TilingSprite:TS,Rectangle:RC,Matrix:MX}=PX,{min,max,abs,sin,cos,PI,hypot,floor,atan2}=Math,RN=(a,b)=>a+Math.random()*(b-a),K=8;
export const VS_COL=PI_.col;
export const VS_CSS=VS_COL.map(c=>'#'+c.toString(16).padStart(6,'0'));
const BORDE={wood:'#5c2c36',ice:'#4f9eb2',stone:'#4b3736',desert:'#864e36'};
export const VS_OP={real:true,baja:false};
export async function VS_CARGA(av){
  let h=0;const U=()=>av?.(min(1,++h/PI_.ca)),J=(k,u)=>VS_JS(u).then(d=>{VS_R[k]=d;U();});
  await Promise.all([...PO_JS.map(x=>J(...x)),J('ropa','ropa.json'),J('temas','temas.json'),J('nuevos','nuevos.json'),...(PI_.ex?[J('mapas','mapas.json')]:[]),...['pj','ro','ar','fx'].map(k=>LA[k].carga(k,U))]);
  const X=VS_R.mapas||{m:{},t:{}};VS_R.mapas={m:X.m,t:{...VS_R.temas,...X.t},d:VS_R.nuevos};VS_R.temas=VS_R.mapas.t;
}
const PZ=(g,p)=>{g.save();g.transform(...p.m.slice(0,6));p.l.pinta(g,p.s,p.c||0);g.restore();};
export function VS_PINTA(g,an,t,ro,ar){
  const L=PO_PIEZAS(an,t*24%PO_N(an),ro,null,{t}).flatMap(p=>p.t?ar?[{...p,l:LA.ar,s:'m_'+ar,c:LA.ar.s['m_'+ar].l?.aim??0}]:[]:[p]);L.sort((a,b)=>a.z-b.z).forEach(p=>PZ(g,p));
}
export function VS_EMOTE(g,k,t,z=1){
  if(LA.fx.s['e'+k])return LA.fx.pinta(g,'e'+k,min(59,t*24));
  g.save();g.scale(z,z);g.translate(0,-8-min(1,t*4)*10);g.rotate(sin(t*7)*.14);g.font='26px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(PI_.em[k],0,0);g.restore();
}
class Ave{
  constructor(V,i){
    this.V=V;this.i=i;this.c=new CO();this.g=new CO();this.h=[];this.g.sortableChildren=true;
    this.m=new CO();this.co=VS_COL[V.col(i)];
    this.tx=new TX({text:'',style:{fontFamily:PI_.f1,fontWeight:'600',fontSize:26,fill:0xffffff,stroke:{color:0x10233c,width:6,join:'round'}}});this.tx.anchor.set(.5,1);this.tx.scale.set(.5);this.tx.y=-50;
    this.ba=new GF();this.fl=new GF().poly([-9,0,9,0,0,11]).fill(this.co).stroke({color:0xffffff,width:2});this.fl.visible=false;
    const EJ=()=>{const c=new CO(),s=new SP(),x=new TX({text:'',style:{fontSize:52}});x.anchor.set(.5,.9);x.scale.set(.5);x.y=-28;x.visible=false;c.addChild(s,x);c.s=s;c.x_=x;c.y=-30;c.visible=false;return c;};this.ga=EJ();this.ga.x_.text=PI_.au||'';this.em=EJ();
    this.vo=new TX({text:'🔊',style:{fontSize:26}});this.vo.anchor.set(.5,1);this.vo.scale.set(.5);this.vo.y=-66;this.vo.visible=false;
    this.es=new GF().circle(0,0,34).fill({color:0x6ad8ff,alpha:.22}).stroke({color:0xd8f6ff,width:3,alpha:.85});this.es.visible=false;this.je=new SP(V.tt('jet'));this.je.anchor.set(.5);this.je.zIndex=-999;this.je.position.set(-14,3);this.je.scale.set(.62);this.g.addChild(this.je);this.gs=new GF();this.m.addChild(this.gs,this.es,this.ba,this.tx,this.fl,this.ga,this.em,this.vo);this.c.addChild(this.g);
    this.an='quieto';this.t0=0;this.un=null;this.hp=-1;this.aim=0;V.pin.addChild(this.c);V.mar.addChild(this.m);
  }
  toca(a){this.un=a;this.t0=this.V.t;}
  dice(t){
    this.gl?.destroy({children:true});const c=this.gl=new CO(),x=new TX({text:t,style:{fontFamily:PI_.f1,fontWeight:'500',fontSize:26,fill:0x17324f,wordWrap:true,wordWrapWidth:380,align:'center'}});
    x.scale.set(.5);x.anchor.set(.5,1);x.y=-78;const w=x.width/2+9,h=x.height+10;
    c.addChild(new GF().roundRect(-w,-78-h+5,w*2,h,9).fill(0xffffff).poly([-6,-73,6,-73,0,-65]).fill(0xffffff),x);this.m.addChild(c);c.fin=this.V.t+3+t.length*.06;c.al=h-5;
  }
  emote(k){if(this.me?.vivo())return;this.ek=k;this.et=this.V.t;}
  meme(m){this.sin();this.ek=null;this.em.visible=false;this.me=m;this.ms=new SP(TE.from(m.c,true));this.ms.anchor.set(.5,1);this.ms.y=-67;this.m.addChild(this.ms);}
  sin(){if(!this.me)return;this.me.fin();this.me=null;this.ms.destroy({texture:true,textureSource:true});this.ms=null;}
  tope(v){return max(v?68:40,this.ms?72+this.ms.height:0,this.vo.visible?86:0,this.gl?84+this.gl.al:0,...[this.em,this.ga].map(e=>e.visible?e.x_.visible?98:min(130,32+e.s.anchor.y*e.s.height):0));}
  ver(j,x,y,an){
    const V=this.V,t=V.t,S=V.M.S,T=S.tu,yo=T.f==='libre'?1:T.f==='final'?j.w||j.mk||this.i===V.yo&&T.q<=T.h:T.i===this.i&&(T.f==='turno'||T.f==='cambio'),vi=j.b!=null;
    if(this.gl&&t>this.gl.fin){this.gl.destroy({children:true});this.gl=null;}
    const h=V.hen.has(j.id);this.ga.visible=h;if(h&&!LA.pj.pon(this.ga.s,'ausente',floor(t*24)%28)){this.ga.x_.visible=true;this.ga.x_.y=-28+sin(t*3)*3;}
    if(this.me){const m=this.me;if(!m.vivo())this.sin();else{const s=m.t;if(m.pinta())this.ms.texture.source.update();this.ms.scale.set(min(150,max(86,104/V.cam.z))/256*min(1,s*7)*min(1,max(.05,(4.2-s)*7)));this.ms.rotation=sin(s*5)*.03;}}
    if(this.ek!=null){const s=t-this.et,x=this.em.x_;if(s>3)this.ek=null;else if(x.visible=!LA.fx.pon(this.em.s,'e'+this.ek,min(59,s*24|0))){x.text=PI_.em[this.ek];x.y=-28-min(1,s*4)*8;x.rotation=sin(s*7)*.14;x.scale.set(.5*min(1,s*6)*(1+sin(s*9)*.05));}this.em.visible=this.ek!=null;}
    this.vo.visible=vi&&V.habla(j.id);
    this.m.visible=!j.out;this.m.position.set(x,y);if(!vi&&!this.un){this.c.visible=false;this.ba.visible=this.tx.visible=this.fl.visible=false;return;}
    this.ba.visible=this.tx.visible=vi;this.c.visible=true;this.c.position.set(x,y);
    if(this.nn!==j.n){this.nn=j.n;this.tx.text=j.n;this.tx.style.fill=V.M?.S.cf[6]?this.co:0xffffff;}
    if(this.hp!==j.v){this.hp=j.v;const p=min(1,j.v/RG_VIDA);this.ba.clear().roundRect(-23,-48,46,8,4).fill(0x10233c).roundRect(-21.5,-46.5,43*max(.02,p),5,2.5).fill(p>.6?0x62d63a:p>.3?0xffc528:0xff4a3f);}
    this.gs.visible=vi&&!!S.cf[8]&&this.i===V.yo;this.je.visible=!!S.cf[8];if(this.gs.visible&&this.gn!==j.je){this.gn=j.je;const p=j.je/RG_JE;this.gs.clear().roundRect(-23,-38.5,46,5.5,2.7).fill(0x10233c).roundRect(-21.7,-37.2,43.4*max(.03,p),3,1.5).fill(p>.25?0xffa62b:0xff4a3f);}
    this.es.visible=vi&&j.st.es>0;if(this.es.visible)this.es.scale.set(1+sin(t*5)*.03);
    this.g.alpha=vi&&j.st.pr&&(t*9|0)%2?.35:1;
    this.fl.visible=vi&&!h&&T.i===this.i&&T.f!=='final';this.fl.y=-this.tope(1)-(V.rey===this.i?38:16)+sin(t*6)*4;
    const A=V.arma(j,this.i),D=yo&&vi&&A?AR[A]:null,b=vi?V.M.B(j):null,v=b?b.linvel():{x:0,y:0},q=D?'_'+D.q:'';
    let k='quieto'+q,c,giro=0;
    if(!vi)k='';else if(T.f==='final'&&!T.em&&!yo)k=V.M.GANA().includes(this.i)?'gana':'pierde';
    else if(j.gi>0){k='cae';giro=an;}else if(j.ag)k='cae';else if(j.st.hi)k='quieto';
    else if(!j.su&&(abs(v.y)>70))k=v.y<0?(PO_HAY('salta'+q)?'salta'+q:'salta_ac'):'cae';
    else if(j.su&&abs(v.x)>26&&yo)k='camina'+q;
    else if(!D){const z=(t/5+this.i*1.7)|0;if((z+this.i)%5===0)k='quieto2';else if((z+this.i)%7===0)k='saluda';}
    if(this.un){c=(t-this.t0)*24;if(c>=PO_N(this.un)){this.un=vi||this.un!=='muere'?null:this.un;c=999;}if(this.un)k=this.un;}
    if(!k){this.c.visible=false;return;}
    if(this.an!==k){this.an=k;this.ai=t;}
    c??=(t-(this.ai||0))*24;const n=PO_N(k);c=this.un?min(n-1,c):k==='salta'||k==='cae'?min(n-1,c):c%n;
    const am=D?V.aim(this.i)*PI/18000:0,di=D&&k===`quieto${q}`?cos(am)<0?-1:1:j.dir,ob=D&&D.q[0]==='o',fi=this.un?.startsWith('tira');this.g.scale.x=di;this.g.rotation=giro;
    this.g.tint=j.st.hi?0x7fd0ff:j.st.ac?0xb6ff7a:j.st.fu?0xffb27a:j.st.fz?0xff9a8a:0xffffff;
    let u=0;
    const X={t,v,i:this.i,q:D?.q,su:j.su,je:this.je};if(!vi)Object.assign(X,{o:this,t0:this.t0,G:V.M.G,H:(a,b,c,d,l)=>V.choca(x+a*di,y+b,c*di,d,l,di)});
    for(const p of PO_PIEZAS(k,c,j.ro,D&&!ob?di<0?PI-am:am:null,X)){
      let l=p.l,s=p.s,z=p.c||0;if(p.t){if(!D||fi&&ob)continue;l=LA.ar;s='m_'+A;const e=l.s[s].l;z=e?fi?min(e.out,e.fire+floor((t-this.t0)*24)):e.aim:0;}
      let h=this.h[u];if(!h){h=this.h[u]={c:new CO(),s:new SP()};h.c.addChild(h.s);this.g.addChild(h.c);}if(!l.pon(h.s,s,z))continue;u++;
      const m=p.m;h.c.visible=true;h.c.setFromMatrix(new MX(m[0],m[1],m[2],m[3],m[4],m[5]));h.c.zIndex=p.z;
    }
    for(;u<this.h.length;u++)this.h[u].c.visible=false;
  }
  fin(){this.sin();this.c.destroy({children:true});this.m.destroy({children:true});}
}
export class Vista{
  constructor(){this.t=0;this.hen=new Set();this.habla=()=>false;this.cam={x:0,y:0,z:1,u:1,ox:0,oy:0,suelta:0};this.sa=0;this.ps=[];this.so=()=>{};this.arma=()=>'nuke';this.aim=()=>0;this.puesto=()=>1;this.yo=-1;this.real=VS_OP.real;this.baja=VS_OP.baja;}
  async ini(el){
    PX.Assets.setPreferences({preferWorkers:false});
    const a=this.A=new PX.Application();await a.init({resizeTo:el,antialias:!this.baja,autoDensity:true,resolution:min(this.baja?1:2,devicePixelRatio||1),background:'#8fc8ff',preference:'webgl',autoStart:false,sharedTicker:false});el.prepend(a.canvas);
    this.ci=new SP();this.fo=new CO();this.mu=new CO();a.stage.addChild(this.ci,this.fo,this.mu);
    for(const k of['tex','ter','obj','caj','pin','pro','fx','agu','cli','mar','gui'])this.mu.addChild(this[k]=new CO());this.ter.sortableChildren=true;
    this.cr=new GF().poly([-15,0,-17,-16,-8,-8,0,-20,8,-8,17,-16,15,0]).fill(0xffd23f).stroke({color:0x7a4300,width:3,join:'round'}).rect(-14,-4,28,3).fill(0xff9a1f).circle(-17,-17,3).circle(0,-21,3.4).circle(17,-17,3).fill(0xfff3a8).stroke({color:0x7a4300,width:1.5}).circle(0,-8,2.6).fill(0xff4a5a);this.cr.visible=false;
    this.li=new GF();this.fx.addChild(this.li);this.ry=[];
    this.gu=new GF();this.mi=new SP();this.gui.addChild(this.gu);
    this.TI={};await Promise.all([...PI_.su.flatMap(m=>['base','borde','izq','der','une','trozo_1','trozo_2','trozo_3','trozo_4','trozo_5','cielo'].map(k=>[m+k,`suelo/${m}/${k}.webp`])),...(PI_.su.length?[['grisbase','suelo/gris/base.webp']]:[]),['hielobase','texturas/hielo.webp'],['agua','suelo/agua.webp'],['lava','suelo/lava.webp'],['barro','suelo/barro.webp'],['caja','ui/caja.webp'],['mira','ui/mira.webp']].map(([k,u])=>IM(u).then(i=>this.TI[k]=i)));
    this.TI.aguac=(()=>{const v=document.createElement('canvas'),i=this.TI.agua;v.width=i.width-4;v.height=i.height+2;const g=v.getContext('2d');g.filter='grayscale(1) brightness(1.5)';g.drawImage(i,-2,1);return v;})();for(const[k,a,b]of[['metal','#8d97a3','#5f6873'],['wood','#a5743f','#6f4a26'],['ice','#bfe8ff','#8cc9ee'],['stone','#9a948c','#6b665f']])for(let i=1;i<6;i++)this.TI[k+'trozo_'+i]??=FN.FN_CHISPA(i%2?a:b,i);this.TI.jet=FN.FN_JET();this.TT={};for(const k of['agua','lava','barro']){const i=this.TI[k],v=document.createElement('canvas');v.width=i.width-4;v.height=i.height+2;v.getContext('2d').drawImage(i,-2,1);this.TI[k]=v;}
  }
  tt(k){return this.TT[k]??=TE.from(this.TI[k]);}
  async mundo(M){
    this.cr.removeFromParent();this.cr.visible=false;this.rey=-1;this.crh=68;this.M=M;for(const k of['tex','ter','obj','caj','pin','pro','agu','mar'])this[k].removeChildren().forEach(c=>c.destroy({children:true}));
    this.pg=new Map();this.tv=new Map();this.ov=new Map();this.po=new WeakMap();this.ps.forEach(p=>p.s.destroy());this.ps=[];this.ry=[];this.foco=null;
    const m=M.M,T=VS_R.temas[m.t],tm=T.su||m.t;this.tm=tm;this.cl=T.clima||'';this.lis=null;this.cli.removeChildren().forEach(c=>c.destroy());this.cg=[];
    if(T.x&&!this.TI[tm+'cielo']){this.TI[tm+'cielo']=FN.FN_CIELO(T);for(let i=1;i<6;i++)this.TI[tm+'trozo_'+i]=FN.FN_CHISPA(T.part[i%T.part.length],i);}
    this.hs=VS_HS(m,M.S.m);this.vr=this.real||T.x?T.tx?.[this.hs%T.tx.length]:null;this.ci.visible=true;
    this.ci.texture=this.tt(tm+'cielo');this.liq(m,T);this.paisaje(M,m,T);this.foto();this.foto();this.cam.x=m.w/2;this.cam.y=m.h/2;this.cam.z=this.z0();
    await Promise.all([...new Set(m.e.flatMap(e=>[this.X(e.x),this.Y(e.g)]))].filter(k=>k&&!this.TI[k+'base']).map(k=>IM(`texturas/${k}.webp`).then(i=>this.TI[k+'base']=i).catch(()=>this.TI[k+'base']=this.TI.hielobase)));if(this.M!==M)return;this.lis=M;
    for(const[i,p]of MU_FONDO(m)){const s=new SP(this.arte(m.e[i],{p,c:[0,0]}));s.position.set(s.texture.x0,s.texture.y0);s.tint=0x8a8a9c;this.tex.addChildAt(s,0);}
  }
  X(x){return this.vr?.[x]??x;}
  Y(g){return this.vr?.['g:'+g]??g;}
  liq(m,T){
    this.wa=this.wb=null;const O=T.liq||[T.liv[0],T.liv[1],T.liv[3]];
    if(this.real&&!this.baja&&Agua.va(this.A.renderer)){const L=T.liq?FN.FN_RGB(T.cielo[2]).map(v=>v/255):null;this.wa=new Agua(O[0],O[1],typeof O[2]==='string'?O[2]:'#'+O[2].toString(16).padStart(6,'0'),L,m.w);this.wb=new Agua(O[0],O[1],O[2],L,m.w,1);this.wa.y=this.wb.y=m.a;this.tex.addChild(this.wb);this.agu.addChild(this.wa);return;}
    const[l,ti,c]=T.liq?[['agua','vacio'].includes(T.liq[0])?'aguac':T.liq[0],T.liq[1],T.liq[2]]:T.liv;this.wa=new TS({texture:this.tt(l),width:m.w+6000,height:200});this.wa.position.set(-3000,m.a-34);this.wa.alpha=O[0]==='vacio'?.3:.93;
    this.wb=new TS({texture:this.tt(l),width:m.w+6000,height:36});this.wb.position.set(-3000,m.a-42);this.wb.alpha=O[0]==='vacio'?0:.55;if(T.liq)this.wa.tint=this.wb.tint=ti;this.tex.addChild(this.wb);
    this.agu.addChild(this.wa,new GF().rect(-3000,m.a+164,m.w+6000,3000).fill({color:c,alpha:O[0]==='vacio'?.3:1}));
  }
  async paisaje(M,m,T){
    const f=this.real&&VS_FO(T,this.hs,m);
    if(f){
      const k='foto',i=await IM(`fondos/${f}${this.baja?'_b':''}.webp`).catch(()=>null);if(this.M!==M)return;
      if(i){this.ft='';this.fo.removeChildren().forEach(c=>c.destroy({children:true}));if(this.TI[k])TE.from(this.TI[k]).destroy(true);this.TI[k]=i;this.ci.visible=false;
        const c=new CO(),s=new TS({texture:TE.from(i),width:100,height:i.height-2}),r=new SP(TE.WHITE);r.tint=(T.liq||T.liv)[2];c.addChild(r,s);c.nf=[4,i.height,(T.liq||[])[0]==='vacio'?1.45:1.22];this.fo.addChild(c);return;}
    }
    if(T.fondo){this.ft=m.t;this.fondo(null,m);return this.capas(m,T);}
    if(this.ft!==m.t){this.ft=m.t;const n='f_'+m.t;const L=LA[n]??=await new Lamina().carga(n).catch(()=>null);if(this.M!==M)return;this.fondo(L,m);}else this.fondo(LA['f_'+m.t],m);
  }
  col(i){const S=this.M?.S;return S?.cf[6]&&S.j[i]?S.j[i].eq:i%8;}
  capas(m,T){
    for(const q in this.TI)if(q[0]==='F'&&!q.startsWith('F'+m.t)){TE.from(this.TI[q]).destroy(true);delete this.TI[q];}
    const D=c=>{const s=new SP(TE.from(c));return s;},k='F'+m.t;
    if(T.estrellas){const s=new TS({texture:TE.from(this.TI.estr??=FN.FN_ESTRELLAS()),width:100,height:100});s.nf=[0];this.fo.addChild(s);}
    if(T.sol){const s=D(this.TI[k+'sol']??=FN.FN_SOL(T.sol));s.anchor.set(.5);s.nf=[1];this.fo.addChild(s);}
    if(!T.estrellas&&m.t!=='volcan'){const s=new TS({texture:TE.from(this.TI.nube??=FN.FN_NUBES()),width:100,height:300});s.nf=[2];s.tilePosition.y=-2;s.alpha=.85;s.tint=FN.FN_MEZ(T.cielo[2],'#ffffff',.6);this.fo.addChild(s);}
    T.fondo.forEach(([n,c,v,h],i)=>{const q=this.TI[k+i]??=FN.FN_CAPA(n,c,T.cielo[2],i),g=new CO(),t=new TS({texture:TE.from(q),width:100,height:FN.FN_H});g.addChild(t);if(q.fin){const r=new SP(TE.WHITE);r.tint=q.fin;g.addChild(r);}g.nf=[3,v,h];this.fo.addChild(g);});
  }
  lejano(w,h,zz,L,O,O0){
    const m=this.M.M;for(const s of this.fo.children){const f=s.nf;if(!f)continue;
      if(f[0]===0){s.width=w;s.height=h;s.tilePosition.set(-L*.02*zz,0);}
      else if(f[0]===1){const z=max(w,h)*.62;s.width=s.height=z;s.position.set(w*.76-L*.02*zz,h*.2);}
      else if(f[0]===2){s.width=w;s.y=h*.02+(O0-O)*.04*zz;s.tilePosition.x=-L*.05*zz-this.t*5;}
      else if(f[0]===4){const[r,t]=s.children,H=h*f[2],k=H/f[1],Y=min(0,h*.64-H*.745+(O0-O)*.24*zz);t.width=w;t.tileScale.set(k);t.height=H-2*k;t.tilePosition.set(-L*.11*zz-w*.3,-k);t.y=Y;r.position.set(0,Y+H-3*k);r.width=w;r.height=max(1,h-r.y+4);}
      else{const[t,r]=s.children,H=m.h*f[2]*1.5*zz,k=H/FN.FN_H,Y=(m.a-O0)*zz+(O0-O)*f[1]*zz;t.width=w;t.height=H-4*k;t.tileScale.set(k);t.tilePosition.y=-2*k;t.tilePosition.x=-L*f[1]*zz;t.y=Y-H+2;if(r){r.width=w;r.y=Y-4*k;r.height=max(1,h-r.y+4);}}
    }
  }
  clima(dt){
    const k=this.cl;if(!k)return;const{width:w,height:h}=this.A.screen,c=this.cam,W=w/c.z,H=h/c.z,l=this.cg,X=c.x-W/2-40,Y=c.y-H/2-40,N=(this.baja?.4:1)*(k==='nieve'?90:k==='brasas'?46:k==='polvo'?34:22);
    this.TI['g'+k]??=FN.FN_GOTA(k);
    while(l.length<N){const s=new SP(this.tt('g'+k));s.anchor.set(.5);s.z=RN(.25,.75)*(k==='hojas'||k==='otono'?1.1:.8);s.scale.set(s.z);s.alpha=RN(.45,.95);s.f=RN(0,9);s.position.set(X+Math.random()*(W+80),Y+Math.random()*(H+80));this.cli.addChild(s);l.push(s);}
    for(const s of l){const f=s.z*(this.t+s.f);if(k==='brasas'){s.y-=42*s.z*dt;s.x+=sin(f*3)*22*dt;}else if(k==='polvo'){s.x+=95*s.z*dt;s.y+=sin(f*2)*10*dt;}else{s.y+=(k==='nieve'?70:46)*s.z*dt;s.x+=(sin(f*2)*30-18)*dt;if(k!=='nieve')s.rotation+=dt*(1+s.z);}
      const a=W+80,b=H+80;s.x=X+(((s.x-X)%a)+a)%a;s.y=Y+(((s.y-Y)%b)+b)%b;}
  }
  fondo(L,m){
    this.fo.removeChildren().forEach(c=>c.destroy({children:true}));if(!L)return;
    for(const[x,y,px,py,g,t,ex]of m.l.slice().reverse()){
      const c=new CO();c.px=px;c.py=py;
      const n=t?Math.ceil((m.w+3600)/max(60,g))+1:ex.length,o=t?-Math.ceil(1600/max(60,g)):0;
      for(let i=0;i<n;i++){const s=new SP();if(L.pon(s,ex[((i+o)%ex.length+ex.length)%ex.length],0)){s.position.set(x+(i+o)*(g||0),y);c.addChild(s);}}
      this.fo.addChild(c);
    }
  }
  tinta(x,c){
    const k='t'+x+c;if(this.TI[k])return this.TI[k];const i=this.TI[x+'base'],v=document.createElement('canvas');v.width=i.width;v.height=i.height;const g=v.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);
    if(c.some(z=>z)){const d=g.getImageData(0,0,v.width,v.height),a=d.data;for(let n=0;n<a.length;n+=4)for(let q=0;q<3;q++){const z=c[q];a[n+q]=z<0?a[n+q]*max(.22,(255+z)/255):a[n+q]+z;}g.putImageData(d,0,0);}
    return this.TI[k]=v;
  }
  arte(e,pz){
    let P=pz?pz.p:[[e.p.map(z=>z*K)]],ox=0,oy=0;if(pz?.c){ox=pz.c[0];oy=pz.c[1];}
    let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const p of P)for(let i=0;i<p[0].length;i+=2){const x=p[0][i]/K+ox,y=p[0][i+1]/K+oy;a=min(a,x);b=min(b,y);c=max(c,x);d=max(d,y);}
    const x0=floor(a)-16,y0=floor(b)-20,v=document.createElement('canvas');v.width=max(1,c-x0+18);v.height=max(1,d-y0+18);
    const g=v.getContext('2d');g.translate(-x0,-y0);
    const O=e.p,R=e=>{g.beginPath();for(const p of[e.p,...e.q||[]]){for(let i=0;i<p.length;i+=2)i?g.lineTo(p[i],p[i+1]):g.moveTo(p[i],p[i+1]);g.closePath();}};
    R(e);g.fillStyle=g.createPattern(this.tinta(this.X(e.x),e.c||[0,0,0]),'repeat');g.fill();
    g.save();g.clip();g.lineJoin='round';
    if(!e.f){g.strokeStyle='rgba(20,8,20,.16)';g.lineWidth=46;g.stroke();g.lineWidth=24;g.stroke();}
    const L=(d,w)=>{if(d.o!==0){g.strokeStyle=this.TI[this.X(d.x)+'borde']||d.x==='gris'?BORDE[d.m]||'#444':'rgba(28,16,14,.72)';g.lineWidth=w;g.stroke();}};L(e,e.f?5:9);
    const l=this.M.M.e,n=l.indexOf(e);if(!e.f&&n>=0)for(const d of l.slice(n+1))if(d.f){g.save();R(d);g.clip();g.fillStyle=g.createPattern(this.tinta(this.X(d.x),d.c||[0,0,0]),'repeat');g.fill();L(d,5);g.restore();}
    g.restore();
    const q=this.Y(e.g);if(q)this.TI[q+'borde']?this.pasto(g,O,q):this.manto(g,O,q);
    if(pz?.c){const q=document.createElement('canvas');q.width=v.width;q.height=v.height;const h=q.getContext('2d');h.translate(-x0,-y0);h.beginPath();for(const p of P)for(const r of p){for(let i=0;i<r.length;i+=2)h[i?'lineTo':'moveTo'](r[i]/K+ox,r[i+1]/K+oy);h.closePath();}h.save();h.clip('evenodd');h.drawImage(v,x0,y0);h.strokeStyle='rgba(40,18,14,.55)';h.lineWidth=7;h.stroke();h.restore();const t=TE.from(q);t.x0=x0-ox;t.y0=y0-oy;t.cv=q;t.g=h;return t;}
    const t=new TE({source:new PX.CanvasSource({resource:v})});t.x0=x0;t.y0=y0;t.cv=v;t.g=g;return t;
  }
  pasto(g,p,m){
    const n=p.length/2,P=i=>[p[(i%n)*2],p[(i%n)*2+1]],I=k=>this.TI[m+k],T=I('borde'),h=T.width/2;
    let ar=0;for(let i=0;i<n;i++){const a=P(i),b=P(i+1);ar+=a[0]*b[1]-b[0]*a[1];}const s=ar>0?1:-1;
    const F=(a,b)=>{const x=(b[0]-a[0])*s,y=(b[1]-a[1])*s;return x>0&&abs(y)<x*.65;};
    const D=(i,x,y,a)=>{g.save();g.translate(x,y);g.rotate(a);g.drawImage(i,-i.width/2,-i.height/2);g.restore();};
    for(let i=0;i<n;i++){
      let a=P(i),b=P(i+1);if(!F(a,b))continue;const pr=F(P(i+n-1),a),si=F(b,P(i+2));let ea=!pr,eb=!si;if(s<0){[a,b]=[b,a];[ea,eb]=[eb,ea];}
      const an=atan2(b[1]-a[1],b[0]-a[0]),L=hypot(b[0]-a[0],b[1]-a[1]),k=max(1,Math.round(L/h));
      for(let q=0;q<k;q++){const f=(q+.5)/k;D(T,a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,an);}
      if(ea)D(I('izq'),a[0],a[1],an);else D(I('une'),a[0],a[1],an);if(eb)D(I('der'),b[0],b[1],an);
    }
  }
  manto(g,p,m){
    const n=p.length/2,P=i=>[p[((i%n+n)%n)*2],p[((i%n+n)%n)*2+1]];let ar=0;for(let i=0;i<n;i++){const a=P(i),b=P(i+1);ar+=a[0]*b[1]-b[0]*a[1];}const s=ar>0?1:-1;
    const F=i=>{const a=P(i),b=P(i+1),x=(b[0]-a[0])*s,y=(b[1]-a[1])*s;return x>0&&abs(y)<x*1.05;},R=i=>{const v=sin(i*12.9898)*43758.5453;return v-floor(v);},L=[];
    let k0=0;while(k0<n&&F(k0))k0++;if(k0===n)return;
    for(let q=1;q<=n;q++){const i=k0+q;if(!F(i))continue;const l=[P(i)];while(F(i+l.length-1)&&q+l.length<=n+1){l.push(P(i+l.length));}q+=l.length-2;L.push(s>0?l:l.reverse());}
    const al={pasto:13,nieve:16,arena:11,hojas:12,ceniza:9,asfalto:11,musgo:12}[m]||11,PA=g.createPattern(this.tinta(m,[0,0,0]),'repeat');
    for(const l of L){
      const q=[];for(let i=0;i<l.length-1;i++){const[a,b]=[l[i],l[i+1]],d=hypot(b[0]-a[0],b[1]-a[1]),c=max(1,Math.round(d/7));for(let j=0;j<c;j++)q.push([a[0]+(b[0]-a[0])*j/c,a[1]+(b[1]-a[1])*j/c]);}q.push(l[l.length-1]);if(q.length<2)continue;
      const N=q.length,B=(i,u)=>{const h=R(q[i][0]*.37+u)*.7+R(floor(q[i][0]/26)+u)*.6,z=min(1,min(i,N-1-i)/2+.35);return u?al*(.75+h*.9)*z:-2.5-h*2.2*z;},T=u=>{for(let i=0;i<N;i++)g.lineTo(q[i][0],q[i][1]+B(i,u));};
      g.beginPath();T(0);for(let i=N-1;i>=0;i--)g.lineTo(q[i][0],q[i][1]+B(i,1));g.closePath();g.save();g.shadowColor='rgba(20,8,0,.6)';g.shadowBlur=5;g.shadowOffsetY=3;g.fillStyle=PA;g.fill();g.restore();
      g.lineJoin='round';g.beginPath();T(0);g.strokeStyle=m==='asfalto'?'rgba(255,255,255,.35)':'rgba(255,255,235,.4)';g.lineWidth=2.4;g.stroke();
      if(m==='pasto'||m==='hojas'){for(let i=0;i<N;i++)for(let j=0;j<2;j++){const x=q[i][0]+(j-.5)*4+R(i*3+j)*3,y=q[i][1]+B(i,0)+3,h=4+R(x*.7+j)*7,d=(R(x*1.3)-.5)*7;g.strokeStyle=m==='hojas'?['#a8622a','#d98a2e','#7c4a22'][(R(x)*3)|0]:['#5c8a1e','#82b52e','#3f6a18'][(R(x)*3)|0];g.lineWidth=1.7;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+d*.3,y-h*.6,x+d,y-h);g.stroke();}}
      if(m==='nieve')for(let i=2;i<N-2;i+=5)if(R(q[i][0])<.4){const x=q[i][0],y=q[i][1]+B(i,1)-2;g.fillStyle='#e8f6ff';g.beginPath();g.moveTo(x-3,y);g.lineTo(x+3,y);g.lineTo(x,y+9+R(x)*12);g.fill();}
    }
  }
  muerde(t,q,ox,oy){
    const g=t.g;g.save();const R=()=>{g.beginPath();for(let i=0;i<q.length;i+=2)g[i?'lineTo':'moveTo'](q[i]/K+ox,q[i+1]/K+oy);g.closePath();};
    g.lineJoin='round';R();g.globalCompositeOperation='source-atop';g.strokeStyle='rgba(30,14,10,.28)';g.lineWidth=30;g.stroke();g.strokeStyle='rgba(30,14,10,.6)';g.lineWidth=11;g.stroke();
    g.globalCompositeOperation='destination-out';g.fillStyle='#000';g.fill();g.restore();
  }
  foto(){
    const M=this.M,S=M.S,G=(o,b)=>{const p=b.translation(),a=b.rotation(),q=this.po.get(o);if(!q||hypot(q[3]-p.x,q[4]-p.y)>140)this.po.set(o,[p.x,p.y,a,p.x,p.y,a]);else{q[0]=q[3];q[1]=q[4];q[2]=q[5];q[3]=p.x;q[4]=p.y;q[5]=a;}};
    for(const l of[S.j,S.o,S.c,S.p,S.e])for(const o of l)if(o.b!=null&&(l!==S.e||o.c))G(o,M.B(o));
  }
  en(o,k){const q=this.po.get(o);if(!q)return[0,0,0];let a=q[5]-q[2];if(abs(a)>PI)a=0;return[q[0]+(q[3]-q[0])*k,q[1]+(q[4]-q[1])*k,q[2]+a*k];}
  z0(){const{width:w,height:h}=this.A.screen;return max(.42,min(1.7,max(h/780,w/1650)*(w<900?1.12:1),w/600));}
  P(l,k,x,y,vx,vy,o){
    if(this.ps.length>(this.baja?160:420))return;const s=new SP();if(!l.pon(s,k,0))return s.destroy();s.position.set(x,y);const p={s,l,k,vx,vy,g:0,t:0,v:.6,z:1,dz:0,r:0,a:1,n:l.n(k),...o,bz:s.scale.x};s.scale.set(p.bz*p.z);s.alpha=p.a;if(p.tint!=null)s.tint=p.tint;s.rotation=o?.ro||0;(o?.at?this.tex:this.fx).addChild(s);this.ps.push(p);return p;
  }
  num(x,y,t,c,z){const s=new TX({text:t,style:{fontFamily:PI_.f2,fontSize:44*(z||1),fill:c,stroke:{color:0x2a0d12,width:8,join:'round'}}});s.anchor.set(.5);s.position.set(x,y);s.scale.set(.5);this.mar.addChild(s);this.ps.push({s,vx:RN(-14,14),vy:-62,g:46,t:0,v:1.25,z:1,dz:0,r:0,a:1,n:0,bz:.5});}
  trozos(x,y,m,n,f){for(let i=0;i<n;i++){const s=new SP(this.tt(m+'trozo_'+(1+(Math.random()*5|0))));s.anchor.set(.5);s.position.set(x+RN(-12,12),y+RN(-12,12));this.fx.addChild(s);if(this.ps.length>420){s.destroy();return;}const a=RN(-PI,0),v=RN(80,f);this.ps.push({s,vx:cos(a)*v,vy:sin(a)*v-60,g:720,t:0,v:RN(.6,1.2),z:RN(.4,.9),dz:0,r:RN(-9,9),a:1,n:0,bz:1});}}
  bum(x,y,R,k,c){
    const F=LA.fx,X=(k,n,z,vm,o)=>{for(let i=0;i<n;i++){const a=RN(0,2*PI),v=RN(vm*.3,vm);this.P(F,k+(1+(Math.random()*o.va|0)),x,y,cos(a)*v,sin(a)*v,{v:RN(.4,.9),z:z*RN(.6,1.2),dz:.4,r:RN(-3,3),...o});}};
    if(k==='nada')return;
    if(k==='bum'||k==='fiesta'){
      const z=max(R*1.35,c*2.5)/300;this.P(F,'destello',x,y,0,0,{z:z*2.6,v:.45});this.P(F,k==='fiesta'?'nube_gris':'nube_bum',x,y+110*z,0,0,{z,v:40/30,an:30});
      X('nubec_',7,z*1.6,220*z+40,{va:5,g:-40});if(c>5)this.trozos(x,y,this.tm,min(16,6+c/8|0),260+c*2);
      if(k==='fiesta')X('papel_',22,1.1,260,{va:6,g:320,v:1.3,dz:0});this.sa=min(16,this.sa+c*.11+2);this.luz(x,y,R*.9,0xfff2b0);
    }else if(k==='bala'){this.P(F,'chispa',x,y,0,0,{v:.14,z:.5});this.trozos(x,y,this.tm,2,160);}
    else if(k==='golpe'){this.P(F,'chispa',x,y,0,0,{v:.25,z:1.4});X('estrella_',5,.7,200,{va:2,g:300,v:.6});this.sa+=3;}
    else if(k==='aire'){X('aire_',10,1.3,340,{va:6,v:.45});this.anillo(x,y,R,0xffffff);}
    else if(k==='fuego'){X('llama_',10,1.1,130,{va:4,g:-60,an:24});this.luz(x,y,R,0xff9a3a);}
    else if(k==='gas'){X('veneno_',8,1.2,60,{va:4,v:1.2,g:-14});}
    else if(k==='acido'){X('acida_',12,1,200,{va:2,g:380});this.anillo(x,y,R*.6,0xb6ff3a);}
    else if(k==='plasma'){X('plasma_',8,R/70,120,{va:5});this.luz(x,y,R*.7,0x6ad8ff);this.anillo(x,y,R*.7,0x7fe3ff);if(c>5)this.trozos(x,y,this.tm,4,220);}
    else if(k==='nieve'){for(let i=0;i<20;i++)this.P(F,'copo_'+(1+i%3),x,y,RN(-160,160),RN(-200,60),{z:RN(1.5,3.5),v:.9,g:300});this.anillo(x,y,R*.6,0xd8f6ff);X('nubec_',5,1,90,{va:5,tint:0xcff1ff});}
    else if(k==='agua'){this.agua(x,y,14);this.anillo(x,y,R*.7,0x7fd0ff);}
    else if(k==='gota')X('gota_',2,.5,90,{va:4,g:400,v:.4});
    else if(k==='chocolate'){X('pegote_',16,1.2,240,{va:5,g:500,v:1});this.anillo(x,y,R*.5,0x8a5230);}
    else if(k==='pelos'){X('pelo_',12,1.2,140,{va:4,g:90,v:1});X('zarpa_',4,1.4,90,{va:2});}
    else if(k==='tele'){this.P(F,'portal',x,y,0,0,{v:.8,z:.5,an:38});}
    else if(k==='confeti'){X('papel_',26,1.1,300,{va:6,g:260,v:1.3,dz:0});this.anillo(x,y,R*.6,0xffd23a);}
    else if(k==='plaga'){X('barro_',3,.9,70,{va:3,tint:0xa9b3c0});this.trozos(x,y,this.tm,3,150);}
    else if(k==='tierra'){this.trozos(x,y,this.tm,4,200);X('humo_',2,.8,40,{va:4});}
  }
  vuela(j,x,y){
    const v=document.createElement('canvas');v.width=v.height=150;const g=v.getContext('2d');g.translate(75,75);g.scale(1.7,1.7);VS_PINTA(g,'cae',0,j.ro);
    const T=TE.from(v),s=new SP(T),z=x<this.M.M.w/2?-1:1;s.anchor.set(.5);s.position.set(x,y);this.fx.addChild(s);this.fijo={x,y:y-120,t:this.t+2};this.so('e_8_',x,y,1);
    this.ps.push({s,vx:z*95,vy:-250,g:60,t:0,v:1.15,z:.62,dz:-.6,r:z*17,a:1,q:1,n:0,bz:1,fin:()=>{T.destroy(true);const{x,y}=s;for(const r of[0,PI/4])this.P(LA.fx,'estrella_1',x,y,0,0,{z:3.4-r*2,dz:-3,v:.8,r:3,ro:r});this.luz(x,y,70,0xffffff);this.anillo(x,y,60,0xfff3a8);this.so('vida',x,y,.8);}});
  }
  corona(dt,k){
    const S=this.M.S,l=S.j.map((j,i)=>[j,i]).filter(([j])=>!j.out&&j.pu>0).sort((a,b)=>RG_ORD(a[0],b[0])||a[1]-b[1])[0],c=this.cr,t=this.t;if(c.parent!==this.mar)this.mar.addChild(c);
    if(!l){this.rey=-1;c.visible=false;return;}const[j,i]=l,q=j.b!=null?this.en(j,k):[j.x,j.y],X=q[0],Y=q[1]-(this.crh+=((this.pg.get(i)?.tope(j.b!=null)??68)-this.crh)*(1-1e-5**dt)),f=this.rey===i&&!this.rv?1:1-.004**dt;
    if(!c.visible){c.qx=X;c.qy=Y;this.rv=0;}else if(this.rey!==i)this.rv=1;this.rey=i;c.visible=true;c.qx+=(X-c.qx)*f;c.qy+=(Y-c.qy)*f;if(this.rv&&hypot(X-c.qx,Y-c.qy)<14)this.rv=0;
    c.position.set(c.qx,c.qy-abs(sin(t*3))*4);c.rotation=this.rv?t*9:sin(t*3)*.12;c.scale.set(this.rv?1.3:1);if(Math.random()<dt*(this.rv?24:2.2))this.P(LA.fx,'estrella_'+(1+(Math.random()*2|0)),c.x+RN(-16,16),c.y-RN(0,20),0,-16,{v:.5,z:.55,tint:0xfff3a8});
  }
  anillo(x,y,R,c){this.ry.push({k:'o',x,y,R,c,t:0,v:.35});}
  luz(x,y,R,c){this.ry.push({k:'l',x,y,R,c,t:0,v:.16});}
  agua(x,y,n){const T=VS_R.temas[this.M.M.t],q=T.liq,l=(q||T.liv)[0];if(l==='vacio')return;const c=q&&l!=='lava'?q[1]:l==='lava'?0xff8a2b:l==='barro'?0x4a4a4a:0xffffff;for(let i=0;i<n;i++)this.P(LA.fx,'gota_'+(1+i%4),x+RN(-14,14),y,RN(-90,90),RN(-300,-80),{g:620,z:RN(.3,.8),v:.9,tint:c});}
  ev(l){
    const F=LA.fx,S=this.M.S,so=(...a)=>this.so(...a);
    for(const e of l){
      const[k,a,b,c,d,f,h]=e;
      if(k==='x'){this.bum(a,b,c,d,h);if(d!=='nada'&&d!=='tierra')this.fijo={x:a,y:b,t:this.t+.7};if(f!=='nada'){const g=f||(d==='bum'||d==='fiesta'?'bum':d==='fuego'?'fuego':'');if(g)so(g,a,b,g==='bum'?min(1,.45+c/320):.9);}}
      else if(k==='dano'){const p=this.pg.get(a),q=this.en(S.j[a],1);this.num(q[0],q[1]-34,'-'+b,a===this.yo?0xff6a5a:0xffe14a,min(1.5,.75+b/70));if(p&&S.j[a].b!=null&&!p.un?.startsWith('tira')&&b>7)p.toca('duele');if(b>9||Math.random()<.3)so('duele',q[0],q[1]);}
      else if(k==='muere'){const p=this.pg.get(a);if(d==='fuera')this.vuela(S.j[a],b,min(c,S.a-60));else if(d==='agua'){so('ahoga',b,c);this.agua(b,S.a,10);if(p)p.un=null;}else{so('muere',b,c);p?.toca('muere');}if(h){const q=this.en(S.j[f],1);this.num(q[0],q[1]-58,'+'+h,0xffd23f,1.5);so('punto',q[0],q[1]);}}
      else if(k==='nace'){this.pg.get(a)?.toca('nace');so('nace',b,c,.6);this.P(F,'portal',b,c,0,0,{v:.6,z:.35,an:44});}
      else if(k==='tiro'){const p=this.pg.get(a),A=AR[b];p?.toca('tira_'+A.q);so(A.so,...this.en(S.j[a],1),1,A.du||0);this.u=1;if(A.q[0]==='a'){const q=this.en(S.j[a],1),g=c*PI/18000;this.P(F,'humo_2',q[0]+cos(g)*40,q[1]+sin(g)*40,cos(g)*60,sin(g)*60,{v:.5,dz:1.6,z:.7});}}
      else if(k==='rayo'){if(f==='elec'){const n=max(3,hypot(c-a,d-b)/26|0);let x=a,y=b;for(let i=1;i<=n;i++){const g=i<n?RN(-13,13):0,X=a+(c-a)*i/n+g,Y=b+(d-b)*i/n-g;this.ry.push({k:'y',x,y,X,Y,c:i&1?0xbfeaff:0xfff36a,w:4,t:0,v:.34});x=X;y=Y;}}else this.ry.push({k:'y',x:a,y:b,X:c,Y:d,c:f==='bala'?0xffffff:f==='riel'?0x6ad8ff:f==='orbi'?0xff5a3a:0xff4ad0,w:f==='bala'?1.6:f==='orbi'?22:5,t:0,v:f==='bala'?.09:f==='espejo'?.5:.22});if(f==='blip')so('laserc',a,b,1,0);}
      else if(k==='pum')so(c,a,b,1,0);
      else if(k==='usa'){const q=this.en(S.j[a],1);so(AR[b].so,q[0],q[1]);this.icono(q[0],q[1]-46,b);for(let i=0;i<10;i++)this.P(F,'estrella_'+(1+i%2),q[0],q[1],RN(-120,120),RN(-190,-20),{g:260,z:.6,v:.8,r:RN(-6,6),tint:b==='cura'?0x8dff6a:b==='escu'?0x7fe3ff:0xffd23a});}
      else if(k==='escudo'){const q=this.en(S.j[a],1);this.num(q[0],q[1]-34,'-'+b,0x7fe3ff,.8);this.anillo(q[0],q[1],46,0x7fe3ff);so('ice',q[0],q[1],.5);}
      else if(k==='salta')so('salta',...this.en(S.j[a],1),.5);
      else if(k==='bota')so(d,a,b,min(1,c/500));
      else if(k==='agua'){this.agua(a,b,c?14:6);if(VS_R.temas[this.M.M.t].liq?.[0]!=='vacio')so('agua',a,b,c?1:.6);}
      else if(k==='rompe'){const q={wood:'wood',ice:'ice',stone:'stone'}[c]||'metal';this.trozos(a,b,q,9,280);so(q+'_r',a,b);}
      else if(k==='tele'){this.P(F,'portal',a,b,0,0,{v:.7,z:.4,an:42});this.P(F,'portal',c,d,0,0,{v:.8,z:.5,an:38});so('tele',c,d);}
      else if(k==='resorte'){so('salta',a,b);const o=S.o.find(o=>o.id===c),v=o&&this.ov.get(o);if(v)v.sa=this.t;}
      else if(k==='caja')so('caja',a,0,.7);
      else if(k==='toma'){so(b,d,f);this.num(d,f-20,b==='vida'?'+60':'+'+min(2,AR[c].m),b==='vida'?0x8dff6a:0xffffff,.9);if(b==='muni')this.icono(d,f-46,c);for(let i=0;i<8;i++)this.P(F,'estrella_'+(1+i%2),d,f,RN(-140,140),RN(-200,0),{g:380,z:.6,v:.7,r:RN(-6,6)});}
      else if(k==='pega')so('pegote',a,b);
      else if(k==='muro')so('ice',a,b);
      else if(k==='cajax')this.bum(a,b,30,'golpe',0);
      else if(k==='st'&&b==='hi')so('ice',...this.en(S.j[a],1));
      else if(k==='sigue'){this.cam.suelta=0;this.fijo=null;}
    }
  }
  icono(x,y,i){PX.Assets.load('recursos/iconos/'+i+'.webp').then(t=>{const s=new SP(t);s.anchor.set(.5);s.position.set(x,y);const z=34/max(t.width,t.height);s.scale.set(z);this.mar.addChild(s);this.ps.push({s,vx:0,vy:-46,g:20,t:0,v:1.4,z:1,dz:0,r:0,a:1,n:0,bz:z});}).catch(()=>{});}
  lleva(dx,dy){const c=this.cam;c.suelta=this.t+6;c.x-=dx/c.z;c.y-=dy/c.z;}
  acerca(f){this.cam.u=max(.45,min(2.4,this.cam.u*f));}
  mundoDe(x,y){const{width:w,height:h}=this.A.screen,c=this.cam;return[(x-w/2)/c.z+c.x,(y-h/2)/c.z+c.y];}
  pantallaDe(x,y){const{width:w,height:h}=this.A.screen,c=this.cam;return[(x-c.x)*c.z+w/2,(y-c.y)*c.z+h/2];}
  camara(dt,k){
    const c=this.cam,S=this.M.S,m=this.M.M,T=S.tu,{width:w,height:h}=this.A.screen;
    let x,y,v,f=.09;const P=S.p.filter(p=>!p.P.z&&!p.P.apaga&&!(p.P.mi&&p.pe));
    const lb=T.f==='libre';if(P.length&&T.d&&!lb){const p=P[P.length-1],q=this.en(p,k);x=q[0];y=q[1];f=.16;}
    else if(T.d&&!lb&&T.f!=='final'&&(v=S.j.find(j=>j.b!=null&&!j.ag&&(q=>q[0]<-60||q[0]>m.w+60||q[1]<-160)(this.en(j,k))))){const q=this.en(v,k);x=q[0];y=q[1];f=.16;}
    else if(this.fijo&&this.fijo.t>this.t&&T.f!=='final'&&!lb){x=this.fijo.x;y=this.fijo.y;}
    else{let j=S.j[T.i];if(lb)j=S.j[this.yo]||S.j[0];else if(T.f==='final'||!j)j=T.q<=T.h&&S.j[this.yo]||S.j[this.puesto(null)]||S.j[0];if(j){if(j.b!=null){const q=this.en(j,k);x=q[0];y=q[1]-30;}else{x=j.x;y=j.y;}if(this.mira&&!T.d&&!(c.suelta>this.t)){x+=this.mira[0];y+=this.mira[1];}}else{x=m.w/2;y=m.h/2;}}
    let z=this.z0()*c.u;if(this.al){const[a,b,d,e]=this.al,q=max(.27,min(w*.86/(d-a+90),h*.5/(e-b+90)));if(q<z*.96){z=q;x=(a+d)/2;y=(b+e)/2+h*.07/q;f=.12;}}
    c.z+=(z-c.z)*(1-(1-.12)**(dt*60));f=1-(1-f)**(dt*60);
    if(!(c.suelta>this.t)){c.x+=(x-c.x)*f;c.y+=(y-c.y)*f;}
    if(this.fj){[c.x,c.y,c.z]=this.fj;}else{const hw=w/2/c.z,hh=h/2/c.z,mx=x<-60||x>m.w+60?560:160,ab=m.a+min(190,hh*.55);
    c.x=m.w+mx*2<hw*2?m.w/2:max(hw-mx,min(m.w+mx-hw,c.x));c.y=min(ab-hh,c.y);if(m.a+400<hh*2-0)c.y=max(c.y,ab-hh);else c.y=max(c.y,hh-5400);}
    this.sa*=.86**(dt*60);const sx=c.x+RN(-1,1)*this.sa,sy=c.y+RN(-1,1)*this.sa;
    this.mu.scale.set(c.z);this.mu.position.set(w/2-sx*c.z,h/2-sy*c.z);this.ci.width=w+2;this.ci.height=h+2;
    const zz=max(c.z,this.z0()),h2=h/2/zz,L=sx-w/2/zz,O=min(m.a+min(190,h2*.55)-h2,sy)-h2;const O0=m.a+min(190,h2*.55)-2*h2;this.lejano(w,h,zz,L,O,O0);for(const g of this.fo.children){if(g.nf)continue;g.scale.set(zz);g.position.set((g.px*L-L)*zz,(g.py*O-O)*zz);}
  }
  apunta(o){
    const g=this.gu;g.clear();this.mi.visible=false;this.al=null;if(!o)return;const{width:w,height:h}=this.A.screen,gr=max(1,.75/this.cam.z);if(h>w&&o.al)this.al=this.lejos(o);
    const{x,y,an,p,A,mx,my,no}=o,c=no?0xff5a4a:0xffffff;
    if(A.t==='p'){
      const e=A.e[0],P=e.P,v=e.v[0]+(e.v[1]-e.v[0])*p/100,q=this.M.G*P.g/60;let X=x+cos(an)*33,Y=y-3+sin(an)*33,vx=cos(an)*v,vy=sin(an)*v;
      for(let i=0;i<44;i++){vy+=q;X+=vx/60;Y+=vy/60;if(i%4===3)g.circle(X,Y,(3.4-i*.05)*gr).fill({color:c,alpha:.95-i*.018});}
      for(let i=0;i<10;i++){const r=40+i*9,s=5+i*.8;g.moveTo(x+cos(an)*r-sin(an)*s,y+sin(an)*r+cos(an)*s).lineTo(x+cos(an)*(r+6)-sin(an)*(s+.6),y+sin(an)*(r+6)+cos(an)*(s+.6)).lineTo(x+cos(an)*(r+6)+sin(an)*(s+.6),y+sin(an)*(r+6)-cos(an)*(s+.6)).lineTo(x+cos(an)*r+sin(an)*s,y+sin(an)*r-cos(an)*s).closePath().fill({color:i*10<p?[0x6fe04a,0xb9e23c,0xffd52e,0xff9a2a,0xff4a34][i>>1]:0x10233c,alpha:i*10<p?.9:.28});}
    }else if(A.t==='a')for(let i=0;i<16;i++){const r=44+i*18;g.circle(x+cos(an)*r,y+sin(an)*r,2.6*gr).fill({color:c,alpha:.8-i*.045});}
    else if(A.t==='o')g.circle(mx,my,PR).stroke({color:c,width:3,alpha:.9}).moveTo(mx-34,my).lineTo(mx+34,my).moveTo(mx,my-34).lineTo(mx,my+34).stroke({color:c,width:2,alpha:.7});
    else g.circle(x+cos(an)*40,y+18,6).fill({color:c,alpha:.8});
  }
  choca(x,y,a,b,l,d){const h=this.M.W.castRayAndGetNormal({origin:{x,y},dir:{x:a,y:b}},l,true,undefined,(65535<<16)|3);return h&&[h.timeOfImpact,h.normal.x*d,h.normal.y];}
  lejos({x,y,an,p,A,mx,my}){
    const e=A.e[0],M=this.M,C=cos(an),S=sin(an),b=[x,y,x,y],U=(X,Y)=>{b[0]=min(b[0],X);b[1]=min(b[1],Y);b[2]=max(b[2],X);b[3]=max(b[3],Y);},H=(X,Y,dx,dy,l)=>M.W.castRay({origin:{x:X,y:Y},dir:{x:dx,y:dy}},l,true,undefined,(65535<<16)|3);
    if(A.t==='o'){U(mx,my);return b;}
    if(!e.P){if(!e.R)return null;const l=min(1500,e.R),q=H(x+C*30,y+S*30,C,S,l),r=q?q.timeOfImpact+60:l;U(x+C*r,y+S*r);return b;}
    const v=e.v[0]+(e.v[1]-e.v[0])*p/100,g=this.M.G*e.P.g;let X=x+C*33,Y=y-3+S*33,vx=C*v,vy=S*v;
    for(let i=0;i<70;i++){const dx=vx/15,dy=vy/15,d=hypot(dx,dy);if(d>.1&&H(X,Y,dx/d,dy/d,d))break;X+=dx;Y+=dy;vy+=g/15;U(X,max(Y,y-1100));if(Y>M.M.a||X<-60||X>M.M.w+60)break;}
    return b;
  }
  mide(dt){
    if(this.baja||!this.lento)return;const q=this.md??={n:0,s:0};if(document.hidden||dt>.4||++q.n<90)return;q.s+=dt;if(q.n<330)return;if(q.s/240>1/27)this.lento();this.md=null;
  }
  calidad(b,r){if(this.baja===b&&this.real===r)return;this.baja=VS_OP.baja=b;this.real=VS_OP.real=r;this.md=null;if(!this.A)return;this.A.renderer.resolution=min(b?1:2,devicePixelRatio||1);this.A.resize();if(this.M&&!this.fj){const c={...this.cam};this.mundo(this.M).then(()=>{});Object.assign(this.cam,c);}}
  cuadro(dt,k){
    const M=this.M;this.t+=dt;if(!M)return;this.mide(dt);const S=M.S,t=this.t;
    S.j.forEach((j,i)=>{let p=this.pg.get(i);if(!p)this.pg.set(i,p=new Ave(this,i));const q=j.b!=null?this.en(j,k):[j.x,j.y,0];p.ver(j,q[0],q[1],q[2]);});
    const yw=S.a-M.M.a;this.agu.y=yw;this.wb.y=S.a-(this.wb.U?0:42);this.clima(dt);const Vv=new Set();
    if(this.lis===M)for(const e of S.e){
      Vv.add(e);let v=this.tv.get(e);const o=M.M.e[e.o]||{p:e.p[0][0].map(z=>z/K),x:PI_.mu,m:'ice',g:0,c:[60,70,80]};
      if(!v){v={s:new SP(this.arte(o,e.c?{p:[e.p0],c:e.c}:null)),n:0};v.s.zIndex=e.o<0?999:e.o;this.ter.addChild(v.s);if(!e.c)v.s.position.set(v.s.texture.x0,v.s.texture.y0);else{v.s.pivot.set(-v.s.texture.x0,-v.s.texture.y0);}this.tv.set(e,v);}
      if(v.n<e.q.length){for(;v.n<e.q.length;v.n++)this.muerde(v.s.texture,e.q[v.n],e.c?.[0]||0,e.c?.[1]||0);v.s.texture.source.update();}
      if(e.c){const q=this.en(e,k);v.s.position.set(q[0],q[1]);v.s.rotation=q[2];}
    }
    for(const[e,v]of this.tv)if(!Vv.has(e)){v.s.destroy({texture:true,textureSource:true});this.tv.delete(e);}
    const Ov=new Set(),O=(o,f)=>{Ov.add(o);let v=this.ov.get(o);if(!v)this.ov.set(o,v=f());return v;};
    for(const o of S.o){
      const v=O(o,()=>{const s=new SP();s.anchor.set(.5);s.scale.set(o.m==='raro'?1/3:1);this.obj.addChild(s);return s;}),n=!o.V?1:o.v>o.V*.66?1:o.v>o.V*.33?2:3,q=this.en(o,k);
      if(v.n!==n){v.n=n;const u=`recursos/objetos/${o.m}/${o.s}_${n}.webp`;PX.Assets.load(u).then(t=>{if(!v.destroyed&&v.n===n)v.texture=t;}).catch(()=>{});}
      v.position.set(q[0],q[1]);v.rotation=q[2];
      if(o.s==='resorte'&&v.sa){const f=t-v.sa;v.scale.y=(1+(f<.6?sin(f*26)*(.6-f)*1.1:0))/3;if(f>.6)v.sa=0;}
      if(o.s==='venti'&&abs(q[2])<.6&&Math.random()<dt*(this.baja?7:16))this.P(LA.fx,'aire_'+(1+(Math.random()*6|0)),q[0]+RN(-26,26),q[1]-14,0,RN(-330,-240),{v:RN(.6,1),z:.8,a:.8,ro:-PI/2});
    }
    for(const o of S.c){const v=O(o,()=>{const c=new CO(),s=new SP(this.tt('caja'));s.anchor.set(.5);s.scale.set(.42);const u=new TX({text:o.k==='vida'?'+':'A',style:{fontFamily:PI_.f2,fontSize:34,fill:o.k==='vida'?0x8dff6a:0xffe14a,stroke:{color:0x3a1440,width:6}}});u.anchor.set(.5);u.scale.set(.5);c.addChild(s,u);this.caj.addChild(c);return c;}),q=this.en(o,k);v.position.set(q[0],q[1]);v.rotation=sin(t*2+o.id)*.12;v.scale.set(1+sin(t*4+o.id)*.05);}
    for(const p of S.p){
      const P=p.P,v=O(p,()=>{const s=new SP();this.pro.addChild(s);return s;}),q=this.en(p,k),vv=M.W.getRigidBody(p.b)?.linvel()||{x:0,y:0},z=min(1,p.t/40);
      if(P.s==='fuego'){LA.fx.pon(v,'llama_'+(1+p.id%4),floor(t*24+p.id*7)%50);v.scale.set((P.z?1.05:.8)*z);v.position.set(q[0],q[1]-8);}
      else if(P.s==='gas'){LA.fx.pon(v,'veneno_'+(1+p.id%4),floor(t*8+p.id)%15);v.scale.set(3.2+sin(t*2+p.id)*.3);v.alpha=.5*z;v.position.set(q[0],q[1]);}
      else if(P.s==='acido'){LA.fx.pon(v,'acido',floor(t*24+p.id*5)%34);v.scale.set(2.2*z);v.position.set(q[0],q[1]);if(Math.random()<.08)this.P(LA.fx,'acida_1',q[0],q[1],RN(-20,20),-50,{g:160,z:.6,v:.5});}
      else if(P.s==='plasma'){LA.fx.pon(v,'plasma_1',floor(t*24+p.id*3)%10);v.scale.set(.5+P.r*.09+sin(t*20+p.id)*.06);v.position.set(q[0],q[1]);v.rotation=t*6;}
      else if(P.s==='plaga'){LA.ar.pon(v,'p_goo',0);v.scale.set((.42+sin(t*9+p.id)*.05)*z,(.42-sin(t*9+p.id)*.05)*z);v.position.set(q[0],q[1]);}
      else if(P.s==='vacio'){LA.fx.pon(v,'plasma_1',floor(t*24)%10);v.tint=0x5a2ad0;v.scale.set((1.5+sin(t*18)*.12)*min(1,p.e/14));v.position.set(q[0],q[1]);v.rotation=-t*9;if(Math.random()<dt*26){const a=RN(0,2*PI),d=RN(90,250);this.P(LA.fx,'burbuja_'+(1+(Math.random()*3|0)),q[0]+cos(a)*d,q[1]+sin(a)*d,-cos(a)*d*2.2,-sin(a)*d*2.2,{v:.42,z:.9,tint:0xb48aff});}}
      else if(P.s==='nada')v.visible=false;
      else{
        LA.ar.pon(v,P.s,floor(t*24)%max(1,LA.ar.n(P.s)));v.position.set(q[0],q[1]);const f=this.f3(P.s);if(f)v.anchor.set(.5);
        v.rotation=p.D?atan2(p.D[1],p.D[0])+PI/2:f?atan2(vv.y,vv.x)+PI/2:P.z2?0:P.k==='r'||P.gi?q[2]:0;if(p.D&&P.s==='p_tala')v.x+=sin(t*60)*1.5;if(P.bu)v.rotation=t*22;if(P.s==='p_mina'&&p.pe)v.tint=p.e>P.mi.e&&sin(t*7)>.4?0xff8a7a:0xffffff;if(P.mi?.u&&p.dq)v.scale.y*=1-p.dq*.008;
        if(P.tr&&Math.random()<dt*60*.7)P.tr==='humo'?this.P(LA.fx,'humo_'+(2+(Math.random()*4|0)),q[0],q[1],RN(-14,14),RN(-14,14),{v:.7,z:.35,dz:1.1,a:.75,at:1}):P.tr==='plasma'?this.P(LA.fx,'burbuja_'+(1+(Math.random()*3|0)),q[0],q[1],RN(-20,20),RN(-20,20),{v:.5}):this.P(LA.fx,'estrella_1',q[0],q[1]-8,RN(-50,50),RN(-90,-10),{v:.35,z:.35,g:200,tint:0xffd76a});
        if(P.k==='r'&&!P.z&&!P.z2&&p.t<180&&P.t<400&&(S.tu.d||S.tu.f==='libre')){const n=Math.ceil(p.t/60);if(v.cu!==n){v.cu=n;this.num(q[0],q[1]-22,String(n),0xffffff,.8);}}
      }
    }
    for(const[o,v]of this.ov)if(!Ov.has(o)){v.destroy({children:true});this.ov.delete(o);}
    if(S.j.length)for(const j of S.j){if(j.b==null)continue;const q=this.en(j,k);if(j.st.ma&&Math.random()<dt*8)this.P(LA.fx,'estrella_'+(1+(Math.random()*2|0)),q[0]+cos(t*6)*22,q[1]-30+sin(t*6)*6,0,-14,{v:.5,z:.7});if(j.st.fz&&Math.random()<dt*9)this.P(LA.fx,'llama_1',q[0]+RN(-9,9),q[1]-16,0,-46,{v:.35,z:.4,an:24});if(j.st.fu&&Math.random()<dt*18)this.P(LA.fx,'llama_'+(1+(Math.random()*4|0)),q[0]+RN(-14,14),q[1]+RN(-10,18),0,-50,{v:.5,z:.6,an:24});if(j.st.ac&&Math.random()<dt*10)this.P(LA.fx,'acida_1',q[0]+RN(-12,12),q[1],RN(-20,20),-40,{v:.5,z:.7,g:160});if(j.st.ga&&Math.random()<dt*14)this.P(LA.fx,'zarpa_'+(1+(Math.random()*2|0)),q[0]+RN(-16,16),q[1]+RN(-26,10),0,0,{v:.25,z:1.5});if(j.st.pe&&Math.random()<dt*7)this.P(LA.fx,'pegote_1',q[0]+RN(-12,12),q[1]+18,0,10,{v:.6});}
    let ch=0;S.j.forEach((j,i)=>{if(j.b==null||!j.vo)return;const q=this.en(j,k),v=M.B(j).linvel();ch=max(ch,i===this.yo?1:260/(260+hypot(q[0]-this.cam.x,q[1]-this.cam.y)));for(const x of[-19,-7]){const X=q[0]+x*j.dir;if(Math.random()<dt*50)this.P(LA.fx,'llama_'+(1+(Math.random()*4|0)),X,q[1]+24,RN(-14,14)+v.x*.3,150+v.y*.3,{v:.26,z:.62,dz:-.35,an:24,at:1});if(Math.random()<dt*(this.baja?5:16))this.P(LA.fx,'humo_'+(2+(Math.random()*4|0)),X,q[1]+44,RN(-26,26),RN(60,120),{v:.8,z:.3,dz:1,a:.5,at:1});}});if(ch)this.jet?.(ch);
    for(let i=this.ps.length-1;i>=0;i--){const p=this.ps[i],s=p.s;p.t+=dt;if(p.t>=p.v||s.destroyed){if(!s.destroyed){p.fin?.();s.destroy();}this.ps.splice(i,1);continue;}p.vy+=p.g*dt;s.x+=p.vx*dt;s.y+=p.vy*dt;s.rotation+=p.r*dt;const f=p.t/p.v;if(p.n>1)p.l.pon(s,p.k,p.an?p.t*p.an%p.n:f*p.n);s.scale.set(p.bz*(p.z+p.dz*f));s.alpha=p.a*(f>.6&&!p.q?(1-f)/.4:1);}
    S.j.forEach((j,i)=>{const p=this.pg.get(i),v=j.b!=null&&j.st.pa;if(!v){if(p.pa)p.pa.visible=false;return;}if(!p.pa){p.pa=new SP();p.pa.anchor.set(.5,.95);p.pa.zIndex=99;p.c.addChild(p.pa);PX.Assets.load('recursos/iconos/para.webp').then(t=>{if(!p.pa.destroyed)p.pa.texture=t;});}p.pa.visible=true;p.pa.position.set(8,2);p.pa.rotation=-.25+sin(t*3)*.12;p.pa.scale.set(.52);});
    const g=this.li;g.clear();for(let i=this.ry.length-1;i>=0;i--){const r=this.ry[i];r.t+=dt;const f=r.t/r.v;if(f>=1){this.ry.splice(i,1);continue;}if(r.k==='y')g.moveTo(r.x,r.y).lineTo(r.X,r.Y).stroke({color:r.c,width:r.w*(1-f*.6),alpha:1-f});else if(r.k==='o')g.circle(r.x,r.y,r.R*(.3+f*.7)).stroke({color:r.c,width:8*(1-f)+1,alpha:1-f});else g.circle(r.x,r.y,r.R*(.6+f*.4)).fill({color:r.c,alpha:.5*(1-f)});}
    if(this.wa.U)this.wa.t=this.wb.t=t;else{this.wa.tilePosition.x=t*26;this.wa.y=M.M.a-34+sin(t*1.3)*3;this.wb.tilePosition.x=-t*17;}
    this.corona(dt,k);this.camara(dt,k);this.A.render();
  }
  f3(s){return this.fc?.[s]??((this.fc??={})[s]=/^p_(nuke|mbaz|crac2?|frag2?|perf|arti|mort|caza|mega|doom2|pmor|tala|mang|kami)$/.test(s));}
}
