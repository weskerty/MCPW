import{Vista}from'./Vista.js';
import{Mundo}from'./Mundo.js';
import{RV_MUNDO}from'./Revisa.js';
const{min,max}=Math;let V=null;
export const RP_ABRE=async({EL,AVISA,BAJA,RE,so,SO,r,n,cierra,graba,carga})=>{
  const X=new Mundo(RE,JSON.parse(r.f)),no=RV_MUNDO(X),de=X.S.j[r.i].n;if(no)throw new Error('datos rechazados');for(const x of r.l)X.paso(x[0],x[1]);if(X.huella()!==r.h)AVISA('El juego cambio desde esta jugada: puede verse distinta');X.libre();
  const c=EL('div',{c:'rc'}),B=(t,c,f)=>EL('button',{c:'bt '+c,textContent:t,onclick:()=>{so.toca('click',.6);f();}}),b=EL('div',{c:'rb'}),e=EL('div',{id:'RP'},c,EL('h3',{textContent:de+' con '+n}),b);document.body.append(e);
  if(!V){V=new Vista();await V.ini(c);}else{c.append(V.A.canvas);V.A.resizeTo=c;}V.A.resize();
  let M=null,i=0,ac=0,t0=0,fin=0,vi=null,ra=0,ci=0;V.aim=()=>r.l[min(i,r.l.length-1)][2];V.arma=()=>r.l[min(i,r.l.length-1)][3];V.so=(k,x,y,v,d)=>SO(k,x,y,v,d,V);
  const PON=async()=>{const v=M;M=new Mundo(RE,JSON.parse(r.f));for(i=0;i<r.t-90;i++)M.paso(r.l[i][0],r.l[i][1]);await V.mundo(M);v?.libre();V.fijo=null;ac=fin=0;t0=0;};
  const BUC=t=>{if(ci)return;ra=requestAnimationFrame(BUC);const dt=t0?min(.1,(t-t0)/1000):0;t0=t;if(!M||fin<0)return;ac+=dt*60;
    while(ac>=1&&i<r.l.length){ac--;const l=M.paso(r.l[i][0],r.l[i][1]);i++;V.foto();V.ev(l);}
    if(i>=r.l.length){ac=min(ac,1);fin+=dt;if(fin>.9){fin=-1;if(vi)vi();else PON();return;}}V.cuadro(dt,min(1,ac));};
  const SALE=()=>{ci=1;cancelAnimationFrame(ra);V.M=null;M?.libre();e.remove();cierra();};
  const BARRA=(...h)=>b.replaceChildren(...h,B('Cerrar','r',SALE));
  const L=(...h)=>BARRA(...h,B('Bajar video','a',G)),G=()=>GRABA().catch(e=>{L();AVISA('Error Video '+(e.message||e));});
  const GRABA=async()=>{
    const T=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'].find(x=>window.MediaRecorder?.isTypeSupported(x));if(!T||!V.A.canvas.captureStream){L();return AVISA('Este navegador no puede grabar video');}
    BARRA(EL('span',{textContent:'Grabando'}));await PON();const s=V.A.canvas.captureStream(30),d=so.c?.createMediaStreamDestination();if(d){so.g.connect(d);s.addTrack(d.stream.getAudioTracks()[0]);}
    const g=new MediaRecorder(s,{mimeType:T,videoBitsPerSecond:4e6}),p=[];g.ondataavailable=e=>e.data.size&&p.push(e.data);
    g.onstop=()=>{if(d)so.g.disconnect(d);s.getTracks().forEach(t=>t.stop());vi=null;if(ci)return;const x=T.includes('mp4')?'mp4':'webm',f=new File([new Blob(p,{type:T.split(';')[0]})],'jugada.'+x,{type:T.split(';')[0]});
      BAJA(f.name,f);L(...navigator.canShare?.({files:[f]})?[B('Compartir video','v',()=>navigator.share({files:[f]}).catch(()=>{}))]:[]);AVISA('Video bajado');PON();};
    vi=()=>g.stop();g.start();
  };
  await Promise.race([carga,new Promise(f=>setTimeout(f,4e3))]);await PON();ra=requestAnimationFrame(BUC);graba?G():L();
};
