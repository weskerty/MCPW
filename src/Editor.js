import{MU_CL as CL}from'./Mundo.js';
import{RG_F}from'./Reglas.js';
import{MP_ARMA,MP_AZAR,MP_VALE,MP_NACE}from'./Mapas.js';
const{abs,max,min,round,hypot,floor}=Math,E=4,NZ=CL.PolyFillType.pftNonZero,TA=[[1250,950],[1700,1080],[2300,1250]];
const OP=(a,b,t)=>{const k=new CL.Clipper(),r=[];k.AddPaths(a,CL.PolyType.ptSubject,true);k.AddPaths(b,CL.PolyType.ptClip,true);k.Execute(t,r,NZ,NZ);return CL.Clipper.CleanPolygons(r,3).filter(p=>p.length>2);};
const UNE=(a,b)=>OP(a,b,CL.ClipType.ctUnion),SACA=(a,b)=>a.length?OP(a,b,CL.ClipType.ctDifference):a;
const TRAZO=(l,r)=>{const c=new CL.ClipperOffset(2,2),o=[],p=l.map(([x,y])=>({X:round(x*E),Y:round(y*E)}));if(p.length<2)p.push({X:p[0].X+1,Y:p[0].Y});c.AddPath(p,CL.JoinType.jtRound,CL.EndType.etOpenRound);c.Execute(o,r*E);return o;};
const EXP=l=>{const k=new CL.Clipper(),t=new CL.PolyTree();k.AddPaths(l,CL.PolyType.ptSubject,true);k.Execute(CL.ClipType.ctUnion,t,NZ,NZ);return CL.JS.PolyTreeToExPolygons(t);};
const PL=p=>p.flatMap(q=>[round(q.X/E),round(q.Y/E)]);
const CAM=p=>{const r=[];for(let i=0;i<p.length;i+=2)r.push({X:p[i]*E,Y:p[i+1]*E});return CL.Clipper.Orientation(r)?r:r.reverse();};
const ALTO=([f,t])=>{const q=RG_F[t][f];return q.r||max(...q.p.flatMap(p=>p.filter((_,i)=>i%2)));};
const ANCHO=([f,t])=>{const q=RG_F[t][f];return q.r||max(...q.p.flatMap(p=>p.filter((_,i)=>!(i%2))));};
export const ED_ABRE=({EL,AVISA,RE,so,d,prueba,cierra,guarda,mios,borra})=>{
  const M={},IM=new Map(),HI=[];let he=0,ta=44,rec=0,of='caja_m',om=0,esp=0,z=1,cx=0,cy=0,tr=null,sp=[],sq=0,ay=1,id='',cam=0;
  const T=()=>RE.t[M.t],c=EL('canvas',{c:'ec'}),g=c.getContext('2d'),nf=EL('div',{c:'en'}),ba=EL('div',{c:'eb'}),ex=EL('div',{c:'ex'}),nm=EL('input',{maxLength:24,placeholder:'Nombre del mapa',oninput(){M.n=this.value.normalize('NFD').replace(/[^ -;=?-~]/g,'').slice(0,24)||'Mi mapa';cam=1;}});
  const TX=k=>{let i=IM.get(k);if(!i){i=new Image();i.src=k.includes('/')?k:'recursos/texturas/'+k+'.webp';i.onload=PIDE;IM.set(k,i);}return i.complete&&i.naturalWidth?i:null;};
  let pe=0;const PIDE=()=>{if(!pe){pe=1;requestAnimationFrame(()=>{pe=0;PINTA();});}};
  const PON=(d,nu)=>{
    const m=MP_ARMA(RE.t[d.t],{...d,s:[]}),X=RE.t[d.t].x;Object.assign(M,{n:d.n,t:d.t,w:m.w,h:m.h,a:m.a,C:[[],[],[],[]],o:m.o.map(([x,y,,f,t])=>[f,t,round(x),round(y)])});
    for(const e of m.e){const p=OP([CAM(e.p)],(e.q||[]).map(CAM),CL.ClipType.ctDifference);if(e.f){M.C[3]=UNE(M.C[3],p);continue;}const i=max(0,X.indexOf(e.x));for(let k=0;k<3;k++)if(k!==i)M.C[k]=SACA(M.C[k],p);M.C[i]=UNE(M.C[i],p);}
    nm.value=M.n;if(!nu){HI.length=0;id='';}ENCAJA();LUG();BARRA();PIDE();
  };
  const VACIO=(t='selva',k=1)=>({n:'Mi mapa',t,w:TA[k][0],h:TA[k][1],a:TA[k][1]-130,e:[{suelo:[-40,TA[k][1]-250,TA[k][0]+40,TA[k][1]-250]}],o:[]});
  const FOTO=()=>{HI.push({C:M.C.slice(),o:M.o.slice()});if(HI.length>40)HI.shift();cam=1;};
  const ATRAS=()=>{const h=HI.pop();if(!h)return;Object.assign(M,h);LUG();PIDE();};
  const SALE=()=>{
    const X=T().x,e=[];for(const k of[3,0,1,2])for(const p of EXP(M.C[k]))if(abs(CL.Clipper.Area(p.outer))>320*E*E)e.push({p:PL(p.outer),...(p.holes.length?{q:p.holes.map(PL)}:{}),x:X[k===3?0:k],...(k===3?{f:1}:k?{m:k===1?'stone':T().mp||'wood'}:{}),...(k===2?{g:0}:{})});
    return{n:M.n,t:M.t,w:M.w,h:M.h,a:M.a,e,o:M.o};
  };
  const LUG=()=>{clearTimeout(sq);sq=setTimeout(()=>{const d=SALE(),v=MP_VALE(RE,d);sp=v?MP_NACE(MP_ARMA(T(),{...v,s:[]})):[];nf.textContent=v?sp.length>7?'':'Lugares para pinguinos: '+sp.length+' de 8. Suma pisos planos.':'Mapa muy detallado: borra algo';PIDE();},220);};
  const ENCAJA=()=>{const r=c.getBoundingClientRect();z=min((r.width-16)/M.w,(r.height-130)/M.h);cx=M.w/2;cy=M.h/2;};
  const RUTA=l=>{const p=new Path2D();for(const q of l){q.forEach((v,i)=>i?p.lineTo(v.X/E,v.Y/E):p.moveTo(v.X/E,v.Y/E));p.closePath();}return p;};
  const PINTA=()=>{
    if(!c.isConnected)return;const r=c.getBoundingClientRect(),D=min(2,devicePixelRatio||1),W=round(r.width*D),H=round(r.height*D);if(c.width!==W||c.height!==H){c.width=W;c.height=H;}
    g.setTransform(1,0,0,1,0,0);g.fillStyle='#0b2747';g.fillRect(0,0,W,H);g.setTransform(z*D,0,0,z*D,W/2-cx*z*D,H/2-cy*z*D);
    const S=T().cielo,f=g.createLinearGradient(0,0,0,M.h);S.forEach((k,i)=>f.addColorStop(i/(S.length-1),k));g.fillStyle=f;g.fillRect(0,0,M.w,M.h);g.save();g.beginPath();g.rect(-60,-200,M.w+120,M.h+260);g.clip();
    const X=T().x;for(const k of[3,0,1,2]){if(!M.C[k].length)continue;const p=RUTA(M.C[k]),i=TX(X[k===3?0:k]);g.fillStyle=i?g.createPattern(i,'repeat'):'#876';g.fill(p,'nonzero');if(k===3){g.fillStyle='#0a0c1899';g.fill(p,'nonzero');}g.lineWidth=k===3?2:4;g.strokeStyle='#1a1410';g.stroke(p);}
    for(const[f,t,x,y]of M.o){const i=TX(`recursos/objetos/${t}/${f}_1.webp`);if(i)g.drawImage(i,x-ANCHO([f,t]),y-ALTO([f,t]),2*ANCHO([f,t]),2*ALTO([f,t]));}
    g.restore();g.fillStyle=T().liq[1]+'aa';g.fillRect(-60,M.a,M.w+120,M.h-M.a);g.strokeStyle='#fff9';g.lineWidth=2/z;g.strokeRect(0,0,M.w,M.h);
    g.fillStyle='#ffe14acc';g.strokeStyle='#10233c';for(const[x,y]of sp){g.beginPath();g.ellipse(x,y+4,13,28,0,0,7);g.fill();g.stroke();}
    if(esp){g.setLineDash([12/z,10/z]);g.strokeStyle='#fffc';g.beginPath();g.moveTo(M.w/2,0);g.lineTo(M.w/2,M.h);g.stroke();g.setLineDash([]);}
    if(tr?.l){g.lineCap=g.lineJoin='round';g.lineWidth=RA()*2;g.strokeStyle=he===4?'#ff5a4fbb':'#ffffffaa';for(const s of esp?[0,1]:[0]){g.beginPath();const q=tr.l;q.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](s?M.w-x:x,y));if(q.length<2)g.lineTo((s?M.w-q[0][0]:q[0][0])+.1,q[0][1]);g.stroke();}}
  };
  const RA=()=>ta/2;
  const HAZ=l=>{
    FOTO();let p=TRAZO(l,RA());if(esp)p=UNE(p,TRAZO(l.map(([x,y])=>[M.w-x,y]),RA()));M.C=M.C.slice();
    if(he===3)M.C[3]=UNE(M.C[3],p);else if(he===4){const q=M.C.slice(0,3).some(k=>OP(k,p,CL.ClipType.ctIntersection).length);for(let k=0;k<3;k++)M.C[k]=SACA(M.C[k],p);if(!q)M.C[3]=SACA(M.C[3],p);M.o=M.o.filter(([,,x,y])=>!l.some(v=>hypot(v[0]-x,v[1]-y)<RA()+16||esp&&hypot(M.w-v[0]-x,v[1]-y)<RA()+16));}
    else{for(let k=0;k<3;k++)M.C[k]=k===he?UNE(M.C[k],p):SACA(M.C[k],p);}
    so.toca(he===4?'click':'ropa',.4);LUG();
  };
  const SUELTA=(x,y)=>{
    const t=OMS()[om],o=[of,t],h=ALTO(o),w=ANCHO(o),P=M.C.slice(0,3).flat(),D=(X,Y)=>P.reduce((n,p)=>{const i=CL.Clipper.PointInPolygon({X:round(X*E),Y:round(Y*E)},p);return i?n+(CL.Clipper.Orientation(p)?1:-1):n;},0)>0;
    if(M.o.length>=40)return AVISA('Hasta 40 objetos');let Y=y;while(Y<M.a&&![-.85,-.4,0,.4,.85].some(q=>D(x+q*w,Y)))Y+=3;for(const[f,k,X,q]of M.o)if(abs(X-x)<(w+ANCHO([f,k]))*.8){const b=q-ALTO([f,k]);if(b>y-h&&b<Y)Y=b;}
    if(Y>=M.a)return AVISA('Ahi no hay donde apoyarlo');FOTO();M.o=[...M.o,[of,t,round(x),round(Y-h-1)],...(esp&&abs(M.w-2*x)>w*2.1?[[of,t,round(M.w-x),round(Y-h-1)]]:[])];so.toca('ropa',.5);LUG();
  };
  const OMS=()=>['wood','stone','ice','metal','raro'],OFS=()=>om===4?Object.keys(RG_F.raro):['caja_m','caja_g','caja_c','bola_m','bloque_m','tabla_m','cuna_m'];
  const XY=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left-r.width/2)/z+cx,(e.clientY-r.top-r.height/2)/z+cy];};
  const DE=new Map();
  c.onpointerdown=e=>{e.preventDefault();c.setPointerCapture(e.pointerId);DE.set(e.pointerId,[e.clientX,e.clientY]);ex.hidden=true;if(DE.size>1){tr={m:1};PIDE();return;}if(e.button||he===6){tr={m:1};return;}tr=he===5?{o:1,x:e.clientX,y:e.clientY}:{l:[XY(e)]};PIDE();};
  c.onpointermove=e=>{
    const v=DE.get(e.pointerId);if(!v||!tr)return;const n=[e.clientX,e.clientY];
    if(tr.m){const o=[...DE].find(([k])=>k!==e.pointerId)?.[1];if(o){const a=hypot(v[0]-o[0],v[1]-o[1]),b=hypot(n[0]-o[0],n[1]-o[1]);ZOOM(b/max(1,a),(n[0]+o[0])/2,(n[1]+o[1])/2);cx-=(n[0]-v[0])/2/z;cy-=(n[1]-v[1])/2/z;}else{cx-=(n[0]-v[0])/z;cy-=(n[1]-v[1])/z;}}
    else if(tr.l){const p=XY(e),u=tr.l[tr.l.length-1];p[0]=max(-50,min(M.w+50,p[0]));p[1]=max(-150,min(M.h+50,p[1]));if(rec||he===2)tr.l=[tr.l[0],p];else if(hypot(p[0]-u[0],p[1]-u[1])>5/min(1,z))tr.l.push(p);}
    DE.set(e.pointerId,n);PIDE();
  };
  c.onpointerup=c.onpointercancel=e=>{const v=tr;DE.delete(e.pointerId);if(DE.size)return;tr=null;if(!v||e.type==='pointercancel')return PIDE();if(v.l)HAZ(v.l);else if(v.o&&hypot(e.clientX-v.x,e.clientY-v.y)<20)SUELTA(...XY(e));PIDE();};
  c.oncontextmenu=e=>e.preventDefault();c.onwheel=e=>{e.preventDefault();ZOOM(e.deltaY<0?1.12:1/1.12,e.clientX,e.clientY);PIDE();};
  const ZOOM=(f,x,y)=>{const e={clientX:x,clientY:y},[a,b]=XY(e);z=max(.12,min(3,z*f));const[u,v]=XY(e);cx+=a-u;cy+=b-v;};
  const B=(t,c,f,o)=>EL('button',{c,textContent:t,onclick:()=>{so.toca('click',.6);f();},...o});
  const BARRA=()=>{
    const X=T().x,H=[['Suelo',X[0]],['Relleno',X[1]],['Tabla',X[2]],['Fondo',X[0]],['Borrar'],['Objetos'],['Mover']];
    ba.replaceChildren(EL('div',{},...H.map(([t,x],i)=>B(t,(he===i?'s ':'')+(i===3?'f':''),()=>{he=i;if(i===2)ta=min(ta,20);else if(i!==5&&ta<24)ta=44;BARRA();},x?{css:`background-image:url(recursos/texturas/${x}.webp)`}:{}))),
      he===5?EL('div',{},...OFS().map(k=>EL('button',{c:of===k?'s':'',title:k,onclick:()=>{of=k;so.toca('click',.6);BARRA();}},EL('img',{src:`recursos/objetos/${OMS()[om]}/${k}_1.webp`,alt:k}))),B(['Madera','Piedra','Hielo','Metal','Especiales'][om],'',()=>{om=(om+1)%5;if(!OFS().includes(of))of=OFS()[0];BARRA();})):
      he<5?EL('div',{},EL('input',{type:'range',min:10,max:160,value:ta,'aria-label':'Grosor',oninput(){ta=+this.value;}}),B('Recta',rec?'s':'',()=>{rec^=1;BARRA();}),B('Espejo',esp?'s':'',()=>{esp^=1;BARRA();PIDE();})):EL('div',{},EL('span',{textContent:'Arrastra para mover. Con dos dedos o la rueda acercas.'}),B('Ver todo','',()=>{ENCAJA();PIDE();})));
  };
  const GUARDA=()=>{const d=SALE(),v=MP_VALE(RE,d);if(!v)return null;id=guarda(id,d);cam=0;return d;};
  const DEJA=f=>{if(cam)GUARDA();f();};
  const TRAE=x=>{let d=null;try{d=JSON.parse(x);if(d.e?.some(e=>!e.p)||!MP_VALE(RE,{...d,o:d.o||[]}))d=RE.t[d.t]?.x&&d.w<2700&&d.h<1500&&d.e.length<200&&typeof d.n==='string'?d:null;if(d)PON({...d,o:d.o||[]});}catch(e){d=null;}if(!d)return AVISA('Error Mapa no valido');cam=1;ex.hidden=true;AVISA('Mapa abierto');};
  const MAS=()=>{
    if(!ex.hidden)return ex.hidden=true;const l=mios(),t=EL('textarea',{placeholder:'Pega aca el texto de un mapa'}),f=EL('input',{type:'file',accept:'.json,application/json',css:'display:none',onchange(){this.files[0]?.text().then(TRAE);}});
    ex.replaceChildren(EL('h3',{textContent:'Ambiente'}),EL('div',{},...Object.keys(RE.t).filter(k=>RE.t[k].x).map(k=>B(RE.t[k].n,k===M.t?'s':'',()=>{M.t=k;cam=1;ex.hidden=true;MAS();BARRA();LUG();PIDE();}))),
      EL('h3',{textContent:'Mapa nuevo'}),EL('div',{},...['Chico','Mediano','Grande'].map((n,i)=>B(n,'',()=>DEJA(()=>{PON(VACIO(M.t,i));ex.hidden=true;}))),B('Al azar','',()=>DEJA(()=>{const m=MP_AZAR(RE,Math.random()*4294967295>>>0,1+Math.random()*3|0);PON({n:'Mi mapa',t:m.t,w:m.w,h:m.h,a:m.a,e:m.e.map(({p,q,x,f,m,g})=>({p,q,x,f,m,g})),o:m.o.map(([x,y,,f,t])=>[f,t,x,y])});cam=1;ex.hidden=true;}))),
      EL('h3',{textContent:'Mis mapas'}),EL('div',{},...(l.length?l.flatMap(([k,d])=>[EL('p',{},B(d.n,k===id?'s':'',()=>DEJA(()=>{PON(d);id=k;ex.hidden=true;})),B('Borrar','r',()=>{if(!confirm('Borrar el mapa '+d.n+'?'))return;borra(k);if(k===id)id='';ex.hidden=true;MAS();}))]):[EL('span',{textContent:'Todavia no guardaste ninguno'})])),
      EL('h3',{textContent:'Compartir'}),EL('div',{},B('Bajar archivo','',()=>{const d=SALE(),a=EL('a',{href:URL.createObjectURL(new Blob([JSON.stringify(d)],{type:'application/json'})),download:(d.n.toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'')||'mapa')+'.json'});a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);}),B('Copiar texto','',()=>navigator.clipboard.writeText(JSON.stringify(SALE())).then(()=>AVISA('Mapa copiado'),()=>AVISA('Error Copiar'))),B('Abrir archivo','',()=>f.click()),f),t,EL('div',{},B('Abrir texto','',()=>TRAE(t.value))));ex.hidden=false;
  };
  ex.hidden=true;ex.onclick=e=>e.stopPropagation();
  const R=()=>{ENCAJA();PIDE();},K=e=>{if(e.target.matches?.('input,textarea'))return;e.stopImmediatePropagation();if((e.ctrlKey||e.metaKey)&&e.key==='z'){e.preventDefault();ATRAS();}};
  const FIN=()=>{removeEventListener('resize',R);removeEventListener('keydown',K,true);removeEventListener('keyup',K,true);root.remove();};
  const root=EL('div',{id:'ED'},c,EL('div',{c:'et'},B('✕','r',()=>{if(cam&&!GUARDA())AVISA('No se guardo: mapa muy detallado');FIN();cierra();},{title:'Cerrar'}),nm,B('↶','',ATRAS,{title:'Deshacer'}),B('☰','',MAS,{title:'Mas opciones'}),B('Probar','v',()=>{if(sp.length<4)return AVISA('Hacen falta mas pisos planos');const d=GUARDA();if(!d)return AVISA('Mapa muy detallado');FIN();prueba(d,id);})),nf,ex,ba);
  document.body.append(root);addEventListener('resize',R);addEventListener('keydown',K,true);addEventListener('keyup',K,true);
  if(d?.id)PON(d.d),id=d.id;else PON(d?.d||VACIO());return FIN;
};
