import{LA,VS_RO}from'./Lamina.js';
const{sin,cos,PI,min,max,abs}=Math,DU={quieto:51,quieto2:62,quieto3:40,camina:20,salta:18,cae:24,tira:14,duele:14,muere:34,nace:16,gana:48,pierde:60,saluda:44};
const S=(t,a,b)=>{t=max(0,min(1,(t-a)/(b-a)));return t*t*(3-2*t);};
const MU=(m,n)=>[m[0]*n[0]+m[2]*n[1],m[1]*n[0]+m[3]*n[1],m[0]*n[2]+m[2]*n[3],m[1]*n[2]+m[3]*n[3],m[0]*n[4]+m[2]*n[5]+m[4],m[1]*n[4]+m[3]*n[5]+m[5]];
const TR=(x,y,g=0,a=1,b=a)=>{const c=cos(g),s=sin(g);return[c*a,s*a,-s*b,c*b,x,y];};
export const PO_JS=[];
export const PO_HAY=k=>k.split('_')[0]in DU;
export const PO_N=k=>DU[k.split('_')[0]]||1;
const POSE=(a,q,c,x)=>{
  const f=c/24,n=DU[a],u=c/n,w=x.i||0,P={x:0,y:0,g:0,a:1,b:1,h:0,hx:0,hy:0,A:.12,B:-.12,l:[-3,0,0],r:[7,0,0],e:'',t:null},R=sin(u*2*PI),b=sin((x.t||f)*3.1+w);
  P.y=b*.5;P.b=1+b*.018;P.h=sin((x.t||f)*1.3+w*2)*.05;P.A+=b*.04;P.B-=b*.04;if(((x.t||f)*.31+w*.37)%1<.045)P.e='c';
  if(a==='quieto2'){P.h=sin(u*PI*4)*.24*sin(u*PI);P.hx=1.4*sin(u*PI);P.A+=.2*sin(u*PI);}
  else if(a==='quieto3'){P.h=.5*sin(u*PI);P.hy=1.5*sin(u*PI);P.A=.12+.9*sin(u*PI)*abs(sin(c*.5));}
  else if(a==='camina'){P.g=R*.1;P.y=-abs(R)*2.2;P.h=-R*.08;P.A=.35+R*.3;P.B=-.35+R*.3;P.l=[-3+R*5.5,-max(0,cos(u*2*PI))*4.5,-R*.25];P.r=[7-R*5.5,-max(0,-cos(u*2*PI))*4.5,R*.25];}
  else if(a==='salta'){const k=S(u,0,.3);P.b=1+.1*k;P.a=1-.06*k;P.A=.2+2.1*k;P.B=-.2-2.1*k;P.l=[-3,3*k,.5*k];P.r=[7,3*k,.5*k];P.h=-.2*k;P.e='g';}
  else if(a==='cae'){const z=sin((x.t||f)*22);P.A=1.7+z*.5;P.B=-1.7+z*.5;P.l=[-3,1+z,.4+z*.3];P.r=[7,1-z,.4-z*.3];P.e='g';}
  else if(a==='duele'){const k=sin(min(1,u*1.6)*PI);P.g=-.22*k;P.x=-3*k;P.h=-.3*k;P.A=.12+1.2*k;P.B=-.12-1.2*k;P.e='c';P.a=1+.07*k;P.b=1-.09*k;}
  else if(a==='muere'){const k=S(u,0,.42),z=S(u,.7,1);P.g=-PI/2*k;P.x=-9*k;P.y=14*k-10*sin(k*PI);P.A=.12+1.5*k;P.B=-.12-1.1*k;P.l=[-3,0,-.6*k];P.r=[7,0,.5*k];P.e='x';P.a=1-.96*z;P.b=P.a;}
  else if(a==='nace'){const k=S(u,0,.7),j=1+sin(min(1,u*1.3)*PI*2)*.22*(1-u);P.a=k/j;P.b=k*j;P.y=20*(1-k);P.A=1.8*(1-u)+.12;P.B=-P.A;}
  else if(a==='gana'){const h=abs(sin(u*PI*4));P.y=-h*9;P.g=sin(u*PI*4)*.09;P.A=2.4+sin(c*.8)*.35;P.B=-2.4+sin(c*.8)*.35;P.h=-.25;P.e='c';P.b=1-(1-h)*.07;P.a=1+(1-h)*.05;P.l=[-3,h*2,.3*h];P.r=[7,h*2,.3*h];}
  else if(a==='pierde'){P.g=.07;P.h=.62+R*.04;P.hx=1.5;P.hy=2.5;P.A=.02;P.B=.02;P.b=.96;P.e='c';}
  else if(a==='saluda'){P.A=2.3+sin(u*PI*8)*.4;P.g=-.05;P.h=-.1;}
  const o=a==='tira'?sin(min(1,u*1.3)*PI)*(1-u*.4):0,k=q&&(a==='salta'||a==='cae')?.4:1;
  if(q==='al'){P.t=[3-6*o,3];P.A=-.95*k+P.A*(1-k);P.B=-1.15*k+P.B*(1-k);P.g-=.1*o;P.x-=2.5*o;P.h-=.18*o;}
  else if(q==='ac'){P.t=[7-5*o,-3];P.A=-1.25+.25*o;P.g-=.07*o;P.x-=1.5*o;}
  else if(q==='pu'){const z=a==='tira'?sin(min(1,u*1.8)*PI):0;P.t=[4+13*z,-1];P.A=-1.35;P.B=-1.2;P.x+=5*z;P.g+=.12*z;}
  else if(q==='oc'){const z=a==='tira'?S(u,0,.35):0;P.t=[-3+16*z,-24+10*z];P.A=2.75-4.2*z;P.g-=.1-.3*z;P.h-=.1;}
  else if(q==='og'){const z=a==='tira'?S(u,0,.4):0;P.t=[1+14*z,-43+16*z];P.A=2.75-3.6*z;P.B=-2.9+3.2*z*.6;P.g-=.06-.3*z;P.h+=.12;}
  return P;
};
export const PO_PIEZAS=(k,c,ro,gi,x={})=>{
  const[a,q]=k.split('_'),P=POSE(a,q,c,x),L=[],A=(s,m,z,b=1)=>{L.push({l:LA.pj,s,m,z});if(b)L.push({l:LA.pj,s:'b_'+s,m,z:-200});},V=(i,m,z,l)=>{const s=VS_RO(ro,i,l);if(s)L.push({l:LA.ro,s,m,z:s.startsWith('capa_')?-100:z});};
  const R=MU(TR(P.x,P.y+17,P.g),TR(0,0,0,P.a,P.b)),C=TR(P.x,P.y,0,1),PI_=(n,[u,v,g],z,i)=>{const m=a==='muere'||a==='nace'||a==='gana'?MU(R,TR(u,v+3,g)):MU(C,TR(u,v+20-P.y,g));A(n,m,z);V(2,MU(m,TR(3.2,5.4,0,1.02)),z+.2,i);};
  PI_('pie2',P.r,-3,1);PI_('pie',P.l,-2,0);
  const o=MU(R,TR(9.5,-21,P.B));A('ala',MU(o,TR(0,0,0,.92,.92)),-4);
  A('cuerpo',R,0);const t=MU(R,TR(-.6,-23.4));V(1,MU(t,TR(1.2,-.6,.03,1.04,.9)),1);
  const h=MU(R,TR(3.4+P.hx,-32.6+P.hy,P.h));A('cabeza',MU(h,TR(0,0,0,1.06,1.06)),4);const E=MU(h,TR(9.8,-10.8));if(P.e)L.push({l:LA.pj,s:'ojo_'+P.e,m:E,z:4.2});
  const H=MU(h,TR(6.1,-9.4,-.04,1.16));V(3,H,5);V(0,H,6);
  A('ala',MU(R,TR(-8.6,-21.5,P.A)),q==='al'?9:7);
  if(P.t)L.push({t:1,m:gi==null?TR(P.t[0]+P.x,P.t[1]+P.y):TR(P.t[0]+P.x,P.t[1]+P.y,gi),z:q==='og'?3.5:8});
  return L;
};
