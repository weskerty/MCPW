import{PI_L as L}from'./Piel.js';
const{abs,min,max,sign,hypot}=Math,NB={x:['A','B','X','Y','LB','RB','LT','RT','Vista','Menu','L3','R3'],p:['✕','○','□','△','L1','R1','L2','R2','Share','Options','L3','R3'],n:['B','A','Y','X','L','R','ZL','ZR','-','+','L3','R3']};
const ZM=v=>abs(v||0)<.18?0:sign(v)*(abs(v)-.18)/.82;
export class Mando{
  constructor(pon){this.pon=pon;this.a=[];this.b=[];this.on=false;this.t=0;this.n=NB.x;this.si=L.z!=='0';}
  get puede(){return!!navigator.vibrate||!!this.p?.vibrationActuator;}
  vibra(x){this.si=x;L.z=x?1:0;if(x)this.golpe(.8,200);}
  golpe(f,ms,pa){
    if(!this.si||document.hidden)return;f=min(1,max(.05,f));const v=this.on&&this.p?.vibrationActuator;
    if(v)v.playEffect?.('dual-rumble',{startDelay:0,duration:ms,strongMagnitude:f,weakMagnitude:min(1,f*.6+.2)}).catch(()=>{});
    else navigator.vibrate?.(pa||ms*(.3+f*.7)|0);
  }
  suelta(){if(this.on){this.on=false;this.pon(false);}}
  lee(dt){
    let l=[];try{l=[...(navigator.getGamepads?.()||[])].filter(g=>g?.connected);}catch(e){}
    const V=g=>g.buttons.some(b=>b.pressed)||g.mapping==='standard'&&g.axes.slice(0,4).some(x=>abs(x)>.5),u=l.find(V),p=this.p=u||l.find(g=>g.index===this.i);
    if(!p){this.suelta();return;}
    if(u&&!this.on){this.on=true;this.i=p.index;const d=p.id||'';this.n=NB[/054c|sony|playstation|dual(shock|sense)/i.test(d)?'p':/057e|nintendo|joy-con|switch/i.test(d)?'n':'x'];this.pon(true);}
    this.i=p.index;this.a=this.b;const b=this.b=p.buttons.map(b=>b.pressed||b.value>.45),a=this.a,[x,y,rx,ry]=[0,1,2,3].map(i=>i>1&&p.mapping!=='standard'?0:ZM(p.axes[i])),B=i=>!!b[i],P=i=>!!b[i]&&!a[i];
    let dx=B(15)||x>.5?1:B(14)||x<-.5?-1:0,dy=B(13)||y>.5?1:B(12)||y<-.5?-1:0;if(dx&&dy)abs(x)>abs(y)?dy=0:dx=0;
    const k=dx+','+dy;if(k!==this.k){this.k=k;this.t=.38;}else if((this.t-=dt)<0)this.t=.11;else dx=dy=0;
    return this.on&&{B,P,x,y,rx,ry,dx,dy,r:hypot(rx,ry)};
  }
}
