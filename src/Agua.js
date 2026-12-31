import*as PX from '../lib/pixi.mjs';
const VE=`in vec2 aPosition;in vec2 aUV;out vec2 vP;
uniform mat3 uProjectionMatrix;uniform mat3 uWorldTransformMatrix;uniform mat3 uTransformMatrix;
void main(){vP=aPosition;gl_Position=vec4((uProjectionMatrix*uWorldTransformMatrix*uTransformMatrix*vec3(aPosition,1.)).xy,0.,1.);}`;
const FR=`precision highp float;
in vec2 vP;out vec4 finalColor;
uniform float uT;uniform float uK;uniform float uF;uniform vec3 uA;uniform vec3 uB;uniform vec3 uC;
float H(vec2 p){p=fract(p*vec2(.1031,.1127));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y);}
void main(){
  float x=vP.x+uF*137.,t=uK>.5?uT*.35:uT,s=sin(x*.0121+t*1.1)*3.2+sin(x*.031-t*1.7)*1.7+sin(x*.073+t*2.6)*.8-uF*11.,d=vP.y-s;
  if(d<0.)discard;
  vec3 c;float a;
  if(uK>2.5){float n=N(vec2(x*.0042+t*.05,d*.006-t*.03)),m=N(vec2(x*.012-t*.07,d*.013+n*2.));c=mix(uB,uA,m)+uC*n*m*.35;a=smoothstep(0.,190.,d)*(.12+.6*m)*(1.-uF);finalColor=vec4(c*a,a);return;}
  if(uK>.5&&uK<1.5){
    vec2 p=vec2(x*.009,d*.016);float n=N(p*1.6+vec2(uT*.09,-uT*.05)),m=N(p*4.+n*2.5-vec2(uT*.12,0.)),v=pow(1.-abs(m*.65+n*.5-.55)*1.7,5.);
    c=mix(vec3(.2,.03,.02),vec3(.72,.13,.03),n);c+=vec3(1.,.52,.1)*max(v,0.)*.95;c=mix(c,vec3(1.,.82,.36),exp(-d*.16)*.9);c*=mix(1.,.42,smoothstep(30.,260.,d));a=.97;
  }else{
    float e=exp(-d*.0115),q=1./(1.+d*.07);
    c=mix(uB,uA,e);
    float w=N(vec2(x*.022+t*.35,d*.13*q*4.-t*.5)),r=N(vec2(x*.05-t*.6,d*.5*q+t*.3)),b=smoothstep(uF>.5?60.:30.,2.,d);
    c=mix(c,uC,b*(.28+.5*smoothstep(.45,.8,w*.6+r*.4)));
    if(uK<.5){float k=N(vec2(x*.038+t*.26,d*.052-t*.14)),l=N(vec2(x*.049-t*.22,d*.067+t*.17)),z=N(vec2(x*.013-t*.08,d*.02));c+=uC*pow(max(0.,1.-abs(k+l-1.)),12.)*exp(-d*.018)*(.12+.42*z);}
    c+=uC*smoothstep(.55,.95,N(vec2(x*.011-d*.0045,t*.12)))*exp(-d*.007)*(uK>1.5?.05:.2);
    float o=smoothstep(4.2,.6,d)*(.55+.45*N(vec2(x*.09,t)));c=mix(c,vec3(1.),uK>1.5?o*.18:o*.8);
    a=uK>1.5?mix(.9,.99,smoothstep(0.,60.,d)):mix(.6,.96,smoothstep(0.,170.,d));
  }
  a*=mix(1.,.85*smoothstep(26.,9.,d),uF);finalColor=vec4(c*a,a);
}`;
const RG=c=>{const n=typeof c==='string'?parseInt(c.slice(1),16):c;return[(n>>16)/255,(n>>8&255)/255,(n&255)/255];},MZ=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
export class Agua extends PX.Container{
  constructor(l,ti,ho,luz,w,F){
    super();const A=RG(ti),B=RG(ho),C=luz||[.85,.94,1],h=F?22:3200,y0=F?-18:-8,p=[],u=[],I=[],n=2;for(let i=0;i<n;i++){const x=-3000+(w+6000)*i;p.push(x,y0,x,h);u.push(i,0,i,1);}I.push(0,1,2,1,3,2);
    this.U=new PX.UniformGroup({uT:{value:0,type:'f32'},uK:{value:l==='lava'?1:l==='barro'?2:l==='vacio'?3:0,type:'f32'},uF:{value:F?1:0,type:'f32'},uA:{value:new Float32Array(MZ(B,A,l==='barro'?.12:.42)),type:'vec3<f32>'},uB:{value:new Float32Array(MZ(B,[0,0,0],.12)),type:'vec3<f32>'},uC:{value:new Float32Array(MZ(C,A,.35)),type:'vec3<f32>'}});
    this.addChild(new PX.Mesh({geometry:new PX.MeshGeometry({positions:new Float32Array(p),uvs:new Float32Array(u),indices:new Uint32Array(I)}),shader:new PX.Shader({glProgram:Agua.G??=new PX.GlProgram({vertex:VE,fragment:FR,name:'agua'}),resources:{agua:this.U}})}));
  }
  static va(r){
    if(Agua.ok!=null)return Agua.ok;const g=r.gl;if(!g)return Agua.ok=false;
    try{const G=Agua.G??=new PX.GlProgram({vertex:VE,fragment:FR,name:'agua'}),p=g.createProgram(),l=[[g.VERTEX_SHADER,G.vertex],[g.FRAGMENT_SHADER,G.fragment]].map(([t,s])=>{const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);g.attachShader(p,h);return h;});g.linkProgram(p);Agua.ok=!!g.getProgramParameter(p,g.LINK_STATUS);l.forEach(h=>g.deleteShader(h));g.deleteProgram(p);}catch(e){Agua.ok=false;}
    return Agua.ok;
  }
  set t(v){this.U.uniforms.uT=v%3600;}
}
