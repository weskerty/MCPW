import{Mundo,MU_COMPRIME,MU_ABRE,MU_LISTO}from'./Mundo.js';
import{RG_ARMAS as AR,RG_MAX,RG_CF,RG_C0,RG_ORD,RG_MO,RG_PUB,RG_SALE}from'./Reglas.js';
import{MP_DE,MP_NOM,MP_LISTA,MP_PU}from'./Mapas.js';
import{Bot,BO_N}from'./Bot.js';
import{RV_I,RV_EV,RV_TRAMO,RV_FOTO,RV_MUNDO}from'./Revisa.js';
import{LO_B}from'./Local.js';
import{PU_CADA}from'../lib/Pulso.js';
import{EO_N,EO_VA}from'./Emote.js';
const{floor,min,max,abs}=Math,TZ=12000,JU='duelo1';
export const PA_VR='dev';
export const PA_COD=()=>Array.from(crypto.getRandomValues(new Uint8Array(5)),x=>'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[x%31]).join(''),PA_PU=c=>c.length===6||c==='LOCAL';
const BR=()=>import('../../P2P/1/p2p.js');
export class Partida{
  constructor(o){Object.assign(this,{o,V:o.V,UI:o.UI,red:null,M:null,ep:0,g:0,bu:new Map(),ps:new Map(),ac:0,k:0,ob:[],ev:[],bot:new Bot(),ap:new Map(),ar:new Map(),hs:new Map(),tr:new Map(),man:{m:0,a:0,w:'nuke',p:60},sal:null,ult:0,id:'yo',ti:0,mapas:[],cf:RG_C0,bf:new Map(),ot:new Map(),mu:new Set(),so:null,um:0,vr:o.vr||PA_VR});
    this.V.arma=(j,i)=>i===this.mi?this.man.w:this.M.TL?j.w||'nuke':this.ar.get(j.id)||(j.bot?this.bot.w:'')||'';this.V.aim=i=>i===this.mi?this.man.a:this.va(i);
    this.V.puesto=i=>{const l=this.orden();return i==null?l[0]:l.indexOf(i);};this.V.habla=p=>this.vz?this.vz.habla(p===this.id?'':p):false;
    PU_CADA(()=>this.late(),500);PU_CADA(()=>{if(document.hidden)this.avanza((performance.now()-this.ult)/1000,1);},200);
  }
  get mi(){return this.M?this.M.S.j.findIndex(j=>j.id===this.id):-1;}
  get miTurno(){const M=this.M;return!!M&&M.S.tu.f==='turno'&&M.S.tu.i===this.mi&&this.mi>=0;}
  get libre(){const S=this.M?.S,j=S?.j[this.mi];return!!j&&(S.tu.f==='libre'||S.tu.f==='final'&&S.tu.q>30)&&j.b!=null;}
  get apto(){return this.miTurno?!this.M.S.tu.d:this.libre;}
  va(i){const j=this.M.S.j[i],t=this.M.TL?j?.a||0:j?.bot?this.bot.ap:this.ap.get(j?.id)||0,k='s'+i;let v=this[k]??t,d=((t-v+54000)%36000+36000)%36000-18000;return this[k]=v+d*.25;}
  orden(){return this.M.S.j.map((j,i)=>i).filter(i=>!this.M.S.j[i].out).sort((a,b)=>RG_ORD(this.M.S.j[a],this.M.S.j[b])||a-b);}
  yo(){return{id:this.id,n:this.o.nombre(),ro:this.o.ropa()};}
  get ex(){return Object.keys(this.o.mapas().m).length;}
  get exs(){return!this.red||!this.red.publica&&[...this.ps.values()].every(s=>s.y===this.ex);}
  get raro(){return!!this.M&&Object.hasOwn(this.o.mapas().m,this.M.S.m);}
  mapa(n){let c=this.pra?0:this.cf[5];const X=this.exs&&this.ex;if(c===2&&!X){c=3;this.UI.aviso('Hay gente de la otra web: van los mapas que tienen los dos');}if(!this.red&&MP_DE(this.o.mapas(),this.o.mp||''))return this.o.mp;if(c===4){const l=this.jefe()===this.id?this.o.mios():[],u=this.M?.S.m||'',q=l.filter(x=>x!==u&&!this.mapas.includes(x));if(l.length){const m=(q.length?q:l)[0];this.mapas=[...(q.length?this.mapas:[]),m];return m;}if(u.startsWith('mio-'))return u;}if(c===1||c===4||!c&&Math.random()<.34)return MP_NOM(n<3?Math.random()<.6?1:2:n<6?2:3);const l=MP_LISTA(this.o.mapas()).filter(([,w,z])=>(X||z)&&(n>4?w>=1600:n<3?w<=2000:1)&&(c<2||c===2+z)).map(x=>x[0]),q=l.filter(k=>!this.mapas.includes(k));if(!l.length)return MP_NOM(2);const m=(q.length?q:l)[Math.random()*(q.length||l.length)|0];this.mapas.push(m);if(this.mapas.length>6)this.mapas.shift();return m;}
  sortea(n,l=[]){const s=this.so??=l.find(x=>x[1].z)?.[1].z||null;if(!s||s[1][6]&&(n<4||n%2))this.so=[s?.[0]||this.mapa(n),RG_SALE(n,this.um)];return this.so;}
  async crea(js,mp,cf=this.cf){await MU_LISTO;this.monta(new Mundo(this.o.mapas(),{m:mp||this.mapa(js.length),r:Math.random()*4294967295,j:js,cf:cf.slice()}));}
  monta(M){this.rec=null;const v=this.M;if(M.S.t<60||this.pg!==this.g){this.pg=this.g;this.pk=Date.now().toString(36);this.me=null;}this.M=M;if(M.S.tu.f!=='final')this.so=null;if(this.red?.publica)this.um=RG_MO(M.S.cf)||this.um;this.ac=0;this.ob=[];this.ev=[];this.sal=null;this.bu.clear();this.hs.clear();this.fo=new Map();if(!this.pra)this.bien={t:M.S.t,h:M.huella(),f:M.foto()};this.mm=0;this.mq='';this.bf.clear();this.V.yo=this.mi;this.V.mundo(M);v?.libre();this.mt=performance.now();this.UI.monta();if(this.g)this.UI.espera('');}
  practica(n){this.g=0;this.pra=1;const l=[this.yo()];for(let i=0;i<n;i++)l.push({id:'bot'+i,n:BO_N[(i+this.mapas.length)%8],bot:1,ro:this.o.azar()});return this.crea(l,0,RG_C0);}
  tira(){const v=this.M;this.M=null;v?.libre();}
  hum(){return this.M?this.M.S.j.filter(j=>!j.bot&&!j.out):[];}
  quien(){const S=this.M.S,j=S.j[S.tu.i];return j&&!j.bot&&!j.out?j.id:this.hum()[0]?.id;}
  avanza(dt,oc){
    this.ult=performance.now();const M=this.M;if(!M)return;
    this.ac=min(this.ac+dt*60,oc?120:8);let q=this.quien();
    if(q===this.id){while(this.ac>=1){this.ac--;this.produce();if(this.M!==M)return;if(this.quien()!==this.id){this.suelta();break;}}this.k=min(1,this.ac);return;}
    if(this.libre)this.manda(q);
    let b=this.bu.get(q),n=0;while(b?.has(M.S.t+1+n)&&n<400)n++;
    if(M.S.tu.f==='libre'?n>5:n>14)this.ac+=(n-(n>14?10:3))*.12;if(n>90)this.ac=n;
    while(this.ac>=1){
      const c=this.bu.get(q)?.get(M.S.t+1);if(!c){this.ac=min(this.ac,1);break;}
      this.bu.get(q).delete(M.S.t+1);this.ac--;n--;this.ap.set(q,c[2]);this.ar.set(q,c[3]);this.paso(c[0],c[1],n>40);if(this.M!==M)return;
      const z=this.quien();if(z!==q){q=z;if(q===this.id){this.ac=min(this.ac,1);break;}}
    }
    this.k=min(1,this.ac);
  }
  produce(){
    const M=this.M,S=M.S,j=S.j[S.tu.i];let m=0,ev=this.ob.splice(0);
    if(M.TL){
      ev=ev.concat(this.acc());
      S.j.forEach((j,i)=>{if(!j.bot||j.out)return;let b=this.bf.get(i);if(!b)this.bf.set(i,b=new Bot());const[a,l]=b.mando(M,i);if(a!==b.um){b.um=a;ev.push(['z',i,a]);}for(const v of l)ev.push(['F',i,...v.slice(1)]);});
    }else if(j?.bot){const[a,b]=this.bot.mando(M,S.tu.i);m=a;ev=ev.concat(b);}
    else if(S.tu.i===this.mi&&this.mi>=0){m=S.tu.f==='turno'?this.man.m:0;ev=ev.concat(this.ev.splice(0));}
    if(!this.pra){
      const s=this.sal??={k:'t',e:this.ep,n:S.t+1,i:[],v:[]},l=s.i;if(l.length&&l[l.length-1][0]===m)l[l.length-1][1]++;else l.push([m,1]);s.c=(s.c||0)+1;if(ev.length)s.v.push([s.c-1,ev]);
      s.a=j?.bot?this.bot.ap:this.man.a;s.w=j?.bot?this.bot.w:this.man.w;if(s.c>=(S.tu.f==='libre'?3:4)||ev.length)this.suelta();
    }
    this.paso(m,ev,false);
  }
  acc(){
    const i=this.mi,m=this.man.m,l=[];if(i<0)return l;if(m!==this.mm){this.mm=m;l.push(['z',i,m]);}
    for(const v of this.ev.splice(0))if(v[0]==='f')l.push(['F',i,...v.slice(1)]);return l;
  }
  manda(q){if(q!==this.mq){this.mq=q;this.mm=-1;}const v=this.acc().map(([k,,...r])=>[k,...r]);if(v.length)this.red?.a(q,{k:'z',e:this.ep,v});}
  suelta(){if(this.sal){this.red?.todos(this.sal);this.sal=null;}}
  paso(m,ev,mudo){
    const M=this.M,f=M.S.tu.f,i=M.S.tu.i;if(this.rec&&f!=='final')this.rec.l.push([m,ev,this.V.aim(i)|0,M.S.j[i]?this.V.arma(M.S.j[i],i):'']);const l=M.paso(m,ev);this.V.foto();
    if(!mudo)this.V.ev(l);
    for(const e of l){
      if(e[0]==='sigue'||e[0]==='hito')this.compara();this.graba(e,i);
      this.UI.ev(e);
    }
    this.nu?.();
    if(M.S.tu.f==='final'&&M.S.tu.q<=0&&f==='final'&&this.quien()===this.id&&!this.sig)this.otra();
  }
  graba(e,i){
    const M=this.M,r=this.rec,k=e[0];
    if(k==='tiro'&&r)r.i=i;else if(k==='dano'&&r&&r.i===i&&e[1]!==i&&!(M.S.cf[6]&&M.S.j[e[1]].eq===M.S.j[i]?.eq)){r.d+=e[2];r.da+=e[2];}else if(k==='muere'&&r&&r.i>=0&&e[5]===r.i&&e[1]!==r.i){r.d+=30+e[6]*25;r.el++;}
    else if(k==='sigue'||k==='final'||k==='empate'){
      if(r&&r.i===this.mi&&r.d>(this.me?.d||0)){const t=r.l.findIndex(x=>x[1]?.some(v=>v[0]==='f'));if(t>=0){this.me={...r,t,k:this.pk,h:M.huella(),w:r.l[t][1].find(v=>v[0]==='f')[1]};this.o.jugada?.(this.me);}}
      this.rec=k!=='sigue'?null:{f:this.fo.get(M.S.t)||M.foto(),l:[],d:0,da:0,el:0,i:-1};
    }
  }
  async otra(){
    this.sig=1;const l=this.M.S.j.filter(j=>!j.out&&(j.bot||j.id===this.id||this.red?.gente.some(p=>p.id===j.id))).map(j=>({id:j.id,n:j.n,ro:j.ro,bot:j.bot,wi:j.wi}));
    await this.crea(l,...(this.pra?[0,RG_C0]:this.red?.publica?this.sortea(l.length):[0]));this.sig=0;if(!this.pra)await this.envia();
  }
  async envia(p,sube=1){
    const M=this.M;this.suelta();if(sube){this.ep++;this.sal=null;}
    const e=this.ep,g=this.g,t=M.S.t,f=M.foto(),z=await MU_COMPRIME(f),n=Math.ceil(z.length/TZ),s=Math.random().toString(36).slice(2,8);
    for(let i=0;i<n&&this.red;i++){const d={k:'f',w:this.vr,e,g,s,i,n,x:z.slice(i*TZ,i*TZ+TZ)};p?this.red.a(p,d):this.red.todos(d);if(i%8===7)await new Promise(r=>setTimeout(r,30));}
  }
  async recibe(p,d){
    if(!RV_I(1,120)(d.n)||!RV_I(0,d.n-1)(d.i)||!RV_I(1,1e6)(d.e)||!RV_I(1,2147483647)(d.g)||typeof d.s!=='string'||d.s.length>12||typeof d.x!=='string'||d.x.length>TZ)return;const k=p+d.s,t=this.tr.get(k)||{c:[],h:0,n:d.n};if(t.n!==d.n)return;if(t.c[d.i]==null){t.c[d.i]=d.x;t.h++;}this.tr.set(k,t);
    if(t.h<d.n){if(this.tr.size>20)this.tr.delete(this.tr.keys().next().value);return;}this.tr.delete(k);
    if(this.g===d.g&&(d.e<this.ep||d.e===this.ep&&!this.pide))return;if(this.g&&this.g!==d.g&&!this.cede)return;
    try{
      const o=JSON.parse(await MU_ABRE(t.c.join('')));await MU_LISTO;const no=RV_FOTO(this.o.mapas(),o);if(no)throw new Error('datos rechazados '+no);
      const bu=this.bu,igual=this.g===d.g&&this.ep===d.e;const cf=o.S.cf;if(!RG_CF(cf)||this.red?.publica&&!(RG_PUB(cf)&&MP_PU(this.o.mapas(),o.S.m))||this.g===d.g&&this.M&&o.S.t>30&&''+cf!==''+this.M.S.cf){this.UI.aviso('Partida alterada');this.UI.salir();return;}
      {const N=new Mundo(this.o.mapas(),o),u=this.duda,no=RV_MUNDO(N);if(no){N.W&&N.libre();throw new Error('datos rechazados '+no);}this.duda=null;if(u&&N.huella()!==u.h){this.UI.aviso('Partida alterada');this.UI.salir();return;}this.g=d.g;this.ep=d.e;this.pra=0;this.pide=0;this.cede=0;if(!this.du)this.cf=cf.slice();this.monta(N);}this.UI.espera('');
      if(igual)for(const[q,m]of bu){for(const n of m.keys())if(n<=o.S.t)m.delete(n);this.bu.set(q,m);}
      for(const[q,x]of(this.pen||[]).splice(0))if(x.e===this.ep)this.tramo(q,x);
    }catch(e){this.UI.aviso('Error Partida '+(e.message||e));}
  }
  tramo(p,d){
    if(d.e>this.ep||!this.g){(this.pen??=[]).push([p,d]);if(this.pen.length>600)this.pen.splice(0,200);return;}
    if(d.e!==this.ep)return;
    let b=this.bu.get(p);if(!b)this.bu.set(p,b=new Map());d.l.forEach((m,k)=>{const n=d.n+k;if(n>this.M.S.t&&n<this.M.S.t+20000)b.set(n,[m,(d.v.find(v=>v[0]===k)||[0,null])[1],d.a,d.w]);});
    this.lt=performance.now();
  }
  compara(){if(this.pra||!this.red)return;const t=this.M.S.t,h=this.M.huella();this.fo.set(t,this.M.foto());if(this.fo.size>3)this.fo.delete(this.fo.keys().next().value);this.anota(this.id,t,h);this.red.todos({k:'h',e:this.ep,t,h});}
  anota(p,t,h){
    const m=this.hs.get(t)||new Map(),G=this.red.gente.map(x=>x.id);m.set(p,h);this.hs.set(t,m);if(this.hs.size>12)this.hs.delete(this.hs.keys().next().value);
    const y=m.get(this.id),n=this.hum().filter(j=>j.id===this.id||G.includes(j.id)).length;if(y==null||m.ya)return;const c={};m.forEach(v=>c[v]=(c[v]||0)+1);
    const L=Object.entries(c).sort((a,b)=>b[1]-a[1]),f=m.size<n;if(L.length<2){if(!f&&this.fo.has(t))this.bien={t,h:y,f:this.fo.get(t)};return;}
    if(f&&!m.fz){m.tm??=setTimeout(()=>{m.fz=1;if(this.hs.get(t)===m)this.anota(this.id,t,y);},2500);return;}
    m.ya=1;
    if(L[0][1]===L[1][1]){
      this.UI.aviso('Las jugadas no coinciden, se repite el turno');
      if(this.hum()[0]?.id===this.id){this.monta(new Mundo(this.o.mapas(),JSON.parse(this.bien.f)));this.envia();}else this.duda=this.bien;return;
    }
    const bien=+L[0][0];if(y!==bien){this.pide=performance.now();this.red.a([...m].find(x=>x[1]===bien)[0],{k:'r',e:this.ep});}
    else m.forEach((v,q)=>{if(v!==bien)this.UI.aviso(this.nom(q)+' tenia otra jugada, se corrigio');});
  }
  nom(p){return this.M?.S.j.find(j=>j.id===p)?.n||this.ps.get(p)?.n||'Jugador';}
  dato(p,d){
    if(!d||typeof d!=='object')return;if((d.k==='p'||d.k==='f')&&d.w!==this.vr){if(!this.ot.has(p)){this.ps.delete(p);this.ot.set(p,String(d.n||'Jugador').replace(/[<>]/g,'').slice(0,14));this.UI.vieja();}return;}if(d.k==='p')this.ot.delete(p);if(this.ot.has(p))return;const s=this.ps.get(p);
    if(d.k==='p'){const n=String(d.n||'').replace(/[<>]/g,'').slice(0,14)||'Pico';this.ps.set(p,{n,r:[0,1,2,3].map(i=>RV_I(0,999)(d.r?.[i])?d.r[i]:-1),g:d.g|0,c:d.c|0,o:RG_CF(d.o)?d.o:RG_C0,z:Array.isArray(d.z)&&MP_PU(this.o.mapas(),d.z[0])&&RG_PUB(d.z[1])?d.z.slice(0,2):null,x:!!d.x,y:RV_I(0,999)(d.y)?d.y:0,m:!!d.m,s:min(60000,max(0,d.s|0)),t:performance.now(),l:s?.l||0,u:s?.u||0,r_:s?.r_,w:s?.w});if(!s)this.UI.gente();}
    else if(d.k==='q'){if(this.g&&this.quien()===this.id&&s)this.mete(p);}
    else if(d.k==='t'){const x=RV_TRAMO(d);if(x)this.tramo(p,x);}
    else if(d.k==='f')this.recibe(p,d);
    else if(d.k==='z'){
      if(!this.g||d.e!==this.ep||this.quien()!==this.id||!this.M.TL||!Array.isArray(d.v))return;
      const i=this.M.S.j.findIndex(j=>j.id===p);if(i>=0)for(const v of RV_EV(d.v.slice(0,4).map(v=>Array.isArray(v)&&(v[0]==='z'||v[0]==='F')?[v[0],i,...v.slice(1,6)]:0))||[])if(this.ob.length<40)this.ob.push(v);
    }
    else if(d.k==='h'){if(d.e===this.ep&&this.g&&RV_I(0,1e7)(d.t)&&RV_I(0,4294967295)(d.h))this.anota(p,d.t,d.h);}
    else if(d.k==='r'){const t=performance.now();if(!s||t-(s.r_||-1e9)<1500)return;s.r_=t;if(this.g&&d.e===this.ep)p===this.quien()?this.envia():this.envia(p,0);}
    else if(d.k==='c'||d.k==='m'){if(!s||this.mu.has(p))return;const t=performance.now();const h=d.k==='c'?'l':'u';if(t-s[h]<(h==='l'?350:200))return;s[h]=t;if(d.k==='c')this.UI.dijo(p,this.nom(p),String(d.x||'').slice(0,160));else{const k=EO_VA(d.g)?d.g:EO_N[RV_I(0,15)(d.x)?d.x:-1];if(k)this.UI.gesto(p,k,RV_I(0,999)(d.n)?d.n:0);}}
    else if(d.k==='g'&&s)this.UI.ausente(p,!!d.x);
  }
  mete(p){
    const S=this.M.S,s=this.ps.get(p),j=S.j.find(j=>j.id===p);if(this.raro&&s.y!==this.ex||s.w>performance.now())return;s.w=performance.now()+4000;
    if(!j||j.out){const b=S.j.filter(j=>!j.out);if(b.length>=RG_MAX){const x=b.find(j=>j.bot);if(!x)return;this.ob.push(['-',x.id]);}this.ob.push(['+',{id:p,n:s.n,ro:s.r}]);}
    const t0=S.t;this.nu=()=>{if(this.M.S.t>t0){this.nu=null;this.envia(p,0);}};
  }
  sale(p){
    this.ps.delete(p);this.ot.delete(p);this.UI.ausente(p,false);this.UI.gente();if(!this.g||!this.M)return;
    if(this.quien()===this.id)this.fuera(p);else this.cae=performance.now();
  }
  fuera(p){if(this.M.S.j.some(j=>j.id===p&&!j.out))this.ob.push(['-',p]);}
  late(){
    const R=this.red,t=performance.now();if(!R||!R.sala)return;this.soy();const G=R.gente.map(p=>p.id);
    if(++this.ti%4===0||this.ti<4)R.todos(this.soyyo());
    if(!R.publica){const b=this.ps.get(this.jefe());if(b)this.cf=b.o;}
    this.vz&&G.forEach(p=>this.vz.lugar(p,0,0,0));
    const L=G.map(p=>[p,this.ps.get(p)]).filter(x=>x[1]);
    if(!this.g){
      const g=L.filter(x=>x[1].g).sort((a,b)=>b[1].c-a[1].c)[0];
      if(g?.[1].m&&g[1].y!==this.ex){this.UI.espera('Juegan en un mapa que solo tiene la otra web: entras en la proxima');this.cu=0;return;}
      if(g){this.UI.espera('La partida ya empezo: entrando');if(this.ti%6===0)R.todos({k:'q'});this.cu=0;return;}
      if(L.length){
        const b=this.jefe(),n=L.length,cu=this.cu;
        if(!R.publica)this.cu=0;
        else if(b!==this.id){const s=this.ps.get(b);this.cu=s.s?s.t+s.s:0;this.cn=n;this.so=s.z||this.so;}
        else{const so=this.so,e=cu||max(0,...L.map(([,s])=>s.s&&s.t+s.s));this.cu=e<=t&&!cu?t+10000:n>this.cn?max(e,t+5000):e;if(n+1>=RG_MAX)this.cu=min(this.cu,t+1000);this.cn=n;this.sortea(n+1,L);if(so&&so!==this.so)this.cu=max(this.cu,t+4500);if(this.cu!==cu||so!==this.so)R.todos(this.soyyo());if(t>this.cu)this.empieza();}
        if(R.publica){this.UI.halla(this.cu?n+1:0);this.UI.ruleta(this.cu?this.so:null,this.cu-t,5000,2200);}this.UI.espera(this.cu?'Empieza en '+max(0,Math.ceil((this.cu-t)/1000)):R.publica?'Preparando la partida':b===this.id?'Toca Empezar cuando esten todos':'Espera a que '+this.nom(b)+' empiece');
      }else{this.cu=this.cn=0;this.so=null;this.UI.ruleta();this.UI.halla(0);this.UI.espera(R.publica?'Buscando jugadores':this.ot.size?'Hay otra version del juego en la sala':'Esperando amigos');}
      return;
    }
    {const T=this.M.S.tu,so=this.so;if(R.publica&&T.f==='final'&&!T.em){const q=this.quien();if(q===this.id){this.sortea(this.hum().filter(j=>j.id===q||G.includes(j.id)).length);if(so!==this.so)R.todos(this.soyyo());}else this.so=this.ps.get(q)?.z||so;if(T.q<330)this.UI.ruleta(this.so,T.q/.06,3200,1300);}else this.so=null;}
    const mejor=L.find(([,s])=>s.g&&s.g!==this.g&&(s.c>this.hum().length||s.c===this.hum().length&&s.g<this.g));
    if(mejor){this.cede=1;this.g=0;this.tira();this.UI.espera('Entrando a la partida');return;}
    const H=this.hum(),B=this.M.S.j.some(j=>j.bot&&!j.out);
    if(H.length&&this.quien()===this.id)for(const j of H)if(j.id!==this.id&&!G.includes(j.id)){j.fu=(j.fu||0)+1;if(j.fu>8){j.fu=0;this.fuera(j.id);}}else j.fu=0;
    if(!L.length&&!B){this.UI.aviso('Todos salieron');this.g=0;this.tira();return;}
    const mj=this.M.S.j[this.mi];if((!mj||mj.out)&&this.ti%6===0)R.todos({k:'q'});
    const q=this.quien();if(q!==this.qa){this.qa=q;this.mt=t;}
    if(q!==this.id){
      const lb=this.M.TL,cola=H.map(j=>j.id).filter(p=>p!==q&&(p===this.id||G.includes(p))),n=cola.indexOf(this.id),au=!G.includes(q),es=t-max(this.lt||0,this.mt||0);
      if(n>=0&&es>(au?1500:lb?3500:7000)+n*(lb?1400:3000)&&!this.sig){this.sig=1;this.mt=t;this.rec=null;this.M.EVEN(['-',q]);this.V.ev(this.M.EV);this.M.EV=[];this.UI.aviso(this.nom(q)+' salio');this.envia().finally(()=>this.sig=0);}
    }
  }
  async arma(l,mp,cf){this.g=1+(Math.random()*2147483000|0);this.pra=0;this.ep=1;await this.crea(l,mp,cf);await this.envia(null,1);}
  jefe(){const l=[[this.id,this.du],...(this.red?.gente||[]).filter(p=>!this.ot.has(p.id)).map(p=>[p.id,this.ps.get(p.id)?.x])].sort((a,b)=>a[0]<b[0]?-1:1);return(l.find(x=>x[1])||l[0])[0];}
  soyyo(){return{k:'p',w:this.vr,n:this.o.nombre(),r:this.o.ropa(),g:this.g,c:this.hum().length,o:this.cf,z:this.red?.publica&&this.so||0,x:this.du?1:0,y:this.ex,m:this.raro?1:0,s:this.cu?max(1,this.cu-performance.now()|0):0};}
  pone(i,v){if(this.red?.publica||this.jefe()!==this.id)return;const c=this.cf.slice();c[i]=v;if(!c[7])c[8]=0;if(!RG_CF(c))return;this.cf=c;this.red?.todos(this.soyyo());}
  empieza(bo){
    if(this.g||this.sig||!this.red?.sala||this.jefe()!==this.id)return;
    const l=[this.yo(),...this.red.gente.map(p=>[p.id,this.ps.get(p.id)]).filter(x=>x[1]).slice(0,RG_MAX-1).map(([p,s])=>({id:p,n:s.n,ro:s.r}))];
    if(bo)for(let i=0;l.length<4||!i&&l.length<RG_MAX;i++)l.push({id:'bot'+i,n:BO_N[i],bot:1,ro:this.o.azar()});
    if(l.length<2)return;this.sig=1;this.arma(l,...(this.red.publica?this.sortea(l.length):[])).finally(()=>this.sig=0);
  }
  async conecta(cod,du){
    this.sal_();this.tira();this.du=!!du;this.ln=!!cod&&PA_PU(cod);this.cf=RG_C0;const q=this.qc;let B=LO_B;if(!this.o.local)try{B=await BR();}catch(e){if(q===this.qc){this.UI.aviso('Error Conexion');this.UI.salir();}return;}if(q!==this.qc)return;const V=this.vz=B.VZ1({ctx:()=>{this.o.so.abre();return{c:this.o.so.c,g:this.o.so.z};},on:()=>this.UI.voz(),lejos:1e6,cerca:1e6});
    const R=this.red=B.RD1({j:JU,v:this.vr,max:RG_MAX,ms:15000,entra:p=>{this.soy();this.UI.gente();R.a(p,this.soyyo());},sale:p=>this.sale(p),dato:(p,d)=>this.dato(p,d),conecta:(p,c)=>V.une(p,c),sala:c=>{this.UI.sala(c,R.publica);},lleno:()=>{if(cod&&!this.ln){this.UI.aviso('Sala llena');this.UI.salir();}else this.muda('Sala llena');},aj:p=>this.ot.has(p),ca:()=>this.ln&&this.ot.size});
    try{cod?await R.entrar(cod,this.ln):await R.jugar();if(this.ln&&this.red===R)setTimeout(()=>{if(this.red===R&&!R.gente.length)this.muda('No hay nadie en esa sala');},14000);}catch(e){this.UI.aviso('Error Conexion '+(e.message||e));}
    if(this.red===R)this.soy();
  }
  soy(){const y=this.red?.yo;if(!y||this.id===y)return;const j=this.M?.S.j.find(j=>j.id===this.id);if(j&&this.pra)j.id=y;this.id=y;}
  muda(t){if(this.ln)this.UI.aviso(t+': buscando otra partida');this.ln=false;this.red?.jugar();}
  sal_(){this.qc=(this.qc|0)+1;this.vz?.fin();this.vz=null;this.red?.fin();this.red=null;this.ps.clear();this.ot.clear();this.mu.clear();this.g=0;this.id='yo';this.pen=[];this.cu=this.cn=0;this.so=null;}
  calla(p){for(const s of[this.mu,this.vz?.MU])if(s)s.has(p)?s.delete(p):s.add(p);}
  di(x){this.red?.todos({k:'c',x});this.UI.dijo(this.id,this.o.nombre(),x);}
  gesto(g){const t=performance.now();if(t-(this.ug||-1e3)<400)return;this.ug=t;const n=Math.random()*1000|0;this.red?.todos({k:'m',x:EO_N.indexOf(g),g,n});this.UI.gesto(this.id,g,n);}
  menu(x){this.red?.todos({k:'g',x:x?1:0});this.UI.ausente(this.id,x);}
  dispara(w=this.man.w){const m=this.man;if(!this.apto||this.libre&&this.M.S.j[this.mi].cd>0)return false;const no=this.M.puede(this.mi,w,m.a,m.p,m.x,m.y);if(no)return no;this.ev.push(['f',w,m.a,m.p,m.x|0,m.y|0]);return'';}
}
