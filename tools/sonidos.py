import sys,os,json,math,zlib
import numpy as np,lameenc
from partituras import P,NO,NB
from multiprocessing import Pool
from scipy.signal import butter,sosfilt,fftconvolve
R=sys.argv[1] if len(sys.argv)>1 else 'recursos/'
SR=44100;TP=2*np.pi
class Z:
    def __init__(s,k):s.r=np.random.default_rng(zlib.crc32(k.encode()))
    def n(s,d):return s.r.normal(0,.33,int(d*SR))
    def u(s,a,b):return s.r.uniform(a,b)
t_=lambda d:np.arange(int(d*SR))/SR
def FI(x,t,f,o=2):
    f=np.clip(np.array(f,float),15,SR*.47);return sosfilt(butter(o,f/(SR/2),t,output='sos'),x)
LP=lambda x,f,o=2:FI(x,'low',f,o);HP=lambda x,f,o=2:FI(x,'high',f,o);BP=lambda x,a,b,o=2:FI(x,'band',(a,b),o)
def EV(d,a=.003,k=None,s=0):
    t=t_(d);e=np.minimum(1,t/max(a,1e-4))*np.exp(-np.maximum(0,t-a)*(k if k else 5/d));f=min(len(t),int(.008*SR));e[-f:]*=np.linspace(1,0,f);return e*(1-s)+s*np.minimum(1,t/max(a,1e-4))*np.minimum(1,(d-t)/.02)
def CU(d,p):t=t_(d)/d;return np.interp(t,[a for a,_ in p],[b for _,b in p])
def GE(d,a,b,k=1):t=t_(d)/d;return a*(b/a)**(t**k)
def OS(f,w='s',ph=0):
    p=np.cumsum(f)/SR+ph
    if w=='s':return np.sin(TP*p)
    q=p%1
    if w=='t':return 4*np.abs(q-.5)-1
    dt=np.maximum(f/SR,1e-6)
    def B(q):
        y=np.zeros_like(q);m=q<dt;x=q[m]/dt[m];y[m]=x+x-x*x-1;m=q>1-dt;x=(q[m]-1)/dt[m];y[m]=x*x+x+x+1;return y
    if w=='z':return 2*q-1-B(q)
    a=.5 if w=='c' else float(w);return np.where(q<a,1.,-1.)+B(q)-B((q+1-a)%1)
def SA(x,g=2):return np.tanh(x*g)/math.tanh(g)
def SU(*l):
    n=max(int(o*SR)+len(x) for o,x in l);y=np.zeros(n)
    for o,x in l:i=int(o*SR);y[i:i+len(x)]+=x
    return y
def RV(x,d=.5,m=.18,s='rv',b=4200):
    z=Z(s);i=LP(z.n(d),b)*np.exp(-t_(d)*6/d);i/=np.sqrt((i**2).sum())+1e-9;w=fftconvolve(x,i);y=w*m;y[:len(x)]+=x;return y
def KS(f,d,z,b=.5,k=.996):
    n=max(2,int(SR/f));l=LP(z.n(n/SR+.001)[:n],2000+8000*b);L=int(d*SR);y=np.zeros(L+n);y[:n]=l-l.mean()
    for i in range(n,L+n,n):
        p=y[i-n:i];q=k*(.5*p+.5*np.concatenate((y[i-n-1:i-n] if i>n else p[-1:],p[:-1])));e=min(n,L+n-i);y[i:i+e]=q[:e]
    return y[:L]
def GR(d,p,z,f=(900,5000),k=60):
    y=np.zeros(int(d*SR)+3000)
    for _ in range(int(p*d)):
        o=int(z.u(0,1)**1.6*d*SR);c=z.u(*f);x=BP(z.n(.05),c*.7,min(20000,c*1.4))*EV(.05,.0005,z.u(k,k*3))*z.u(.2,1);y[o:o+len(x)]+=x[:len(y)-o]
    return y
def BUM(z,d=1.5,f=1,r=1):
    s=OS(GE(d,130*f,30*f,.45))*EV(d,.002,5/d*1.1);n=z.n(d);a=LP(n,420*f)*EV(d,.002,4.2/d)*2.4;b=LP(z.n(d),2600)*EV(d,.001,16/d)*1.1;c=HP(z.n(.05),2500)*EV(.05,.0004,90)
    y=SU((0,SA(s*1.1+a+b,2.2)),(0,c*.8),(.08,GR(d*.8,34*r,z,(500,3600))*.32));return RV(y,.7,.16,'bum')
def VOZ(z,d,p,am=None,ro=0,vb=0,fo=((820,1),(1750,.7),(3100,.35)),so=.12,br=None):
    f=CU(d,p)*(1+vb*np.sin(TP*6.2*t_(d)));f=f*(1+.012*LP(z.n(d),30)*6)
    s=OS(f,'z')*.75+OS(f*1.006,'.3')*.35+z.n(d)*so*2.4
    if ro:s*=1-ro*.5*(1+np.sign(np.sin(TP*np.cumsum(np.full(len(f),br or 33.))/SR)))
    y=sum(BP(s,c*.8,c*1.24,1)*g for c,g in fo)+LP(s,600)*.25
    e=CU(d,am) if am else EV(d,.02,2/d)
    return SA(y*e*2.2,1.6)*np.minimum(1,(d-t_(d))/.03)
def SI(z,d,l,**k):return SU(*[(o,VOZ(z,q,[(0,a),(.5,b),(1,c)],[(0,0),(.12,1),(.7,.85),(1,0)],**k)*g) for o,q,a,b,c,g in l])
def TO(f,d,k=6,h=(1,.5,.25,.1)):t=t_(d);return sum(g*np.sin(TP*f*(i+1)*t)*np.exp(-t*k*(1+i*.6)) for i,g in enumerate(h))*EV(d,.002,.01)
def MA(f,d,z):t=t_(d);return sum(g*np.sin(TP*f*m*t)*np.exp(-t*k) for m,g,k in((1,1,9),(3.93,.5,22),(9.2,.2,40)))+LP(z.n(d),3000)*np.exp(-t*220)*.6
def CO(f,d,k=3.2):t=t_(d);return sum(g*np.sin(TP*f*m*t)*np.exp(-t*k*q) for m,g,q in((1,1,1),(2.01,.6,1.4),(2.99,.35,2),(4.2,.25,3),(5.43,.15,4)))*EV(d,.001,.01)
def MT(f,d,z,k=8):t=t_(d);return sum(z.u(.4,1)*np.sin(TP*f*m*t+z.u(0,6))*np.exp(-t*k*(1+i*.35)) for i,m in enumerate((1,1.51,2.32,2.9,4.1,5.4,6.8)))*.4+HP(z.n(d),3000)*np.exp(-t*90)*.5
N_=lambda s:440*2**((s-69)/12)
def FU(z,d,a=.05,c=900):n=z.n(d);m=1+.6*LP(z.n(d),14)*4;return (LP(n,c)*1.5+BP(z.n(d),300,2600)*.5)*m*CU(d,[(0,0),(a/d,1),(.6,.7),(1,0)])
S={}
def s(k,n=1):
    def D(f):
        for i in range(n):S[k,i]=f
        return f
    return D
@s('bum',5)
def _(z,i):return BUM(z,1.2+i*.12,1.12-i*.07)
@s('bum_g')
def _(z,i):return SU((0,BUM(z,2.6,.72,1.4)),(.11,BUM(z,1.9,.9)*.6),(.25,LP(z.n(2.2),160)*EV(2.2,.05,1.6)*2))
@s('cohete',3)
def _(z,i):
    d=1.5;return SU((0,HP(z.n(.06),1200)*EV(.06,.001,60)),(0,(FU(z,d,.03,1900)+BP(z.n(d),700+i*150,5200)*.6)*EV(d,.02,2.4)*1.3),(0,OS(GE(d,95,48))*EV(d,.004,5)*.7))
@s('vuela')
def _(z,i):d=3;return FU(z,d,.1,1200)*.8
@s('cohetitos')
def _(z,i):return SU(*[(j*.3,(BP(z.n(.55),900+j*130,5200)*1.4+OS(GE(.55,900+j*90,260))*.22)*EV(.55,.01,8)) for j in range(4)])
@s('lanza',3)
def _(z,i):d=.34;n=z.n(d);return (BP(n,500,1500)*CU(d,[(0,0),(.35,1),(1,0)])+BP(n,1400,3800)*CU(d,[(0,0),(.6,.8),(1,0)]))*1.8+OS(GE(d,260+i*40,520))*.12*EV(d,.05,9)
@s('pique',4)
def _(z,i):return MT(620+i*110,.28,z,22)*.7+LP(z.n(.28),900)*EV(.28,.001,40)
@s('pique_p',3)
def _(z,i):return LP(z.n(.22),520+i*70)*EV(.22,.001,26)*2.6+OS(GE(.22,170,80))*EV(.22,.001,26)
def VID(z,d=.9):return sum(MT(z.u(1900,5200),d,z,z.u(9,24))*.4 for _ in range(6))+HP(z.n(d),4200)*EV(d,.001,22)
@s('molotov')
def _(z,i):return SU((0,VID(z)),(.05,FU(z,1.5,.08,1300)*1.3))
@s('fuego')
def _(z,i):return SU((0,FU(z,1.5,.06,1100)*1.5),(.1,GR(1.3,30,z,(900,4200),90)*.7))
@s('llama')
def _(z,i):return SU((0,FU(z,1.8,.3,700)),(.05,GR(1.6,22,z,(700,3600),90)*.6))
@s('piedra')
def _(z,i):return SU((0,S['lanza',0](z,0)*.6),(.05,LP(z.n(.3),700)*EV(.3,.001,24)*1.6))
def TIRO(z,d,f,b,g=1):return SA(HP(z.n(d),900)*EV(d,.0004,34/d*.4)*b+LP(z.n(d),f)*EV(d,.0006,12/d*.5)*2.6+OS(GE(d,190,46,.5))*EV(d,.001,14)*1.3,2.4)*g
@s('mini')
def _(z,i):return RV(SU(*[(j/15,TIRO(z,.13,1700+z.u(-200,300),1.2,z.u(.75,1))) for j in range(32)]),.35,.12)[:int(2.4*SR)]
@s('pistola')
def _(z,i):return RV(TIRO(z,.34,1500,1.2),.5,.16)
@s('escopeta')
def _(z,i):return SU((0,RV(TIRO(z,.75,1100,1.5),.8,.22)),(.62,MT(900,.12,z,40)*.35),(.78,MT(1250,.12,z,40)*.35))
@s('franco')
def _(z,i):return RV(TIRO(z,.6,1900,1.8),1.5,.3,'eco')
@s('perdigon')
def _(z,i):return GR(.18,60,z,(1400,6200),90)*1.4
@s('pega',2)
def _(z,i):return BP(z.n(.16),900,4200)*EV(.16,.0005,38)*2+OS(GE(.16,2600+i*500,700))*.25*EV(.16,.001,40)
@s('mecha')
def _(z,i):d=4.7;return (HP(z.n(d),3600)*(.55+.45*np.abs(LP(z.n(d),22)*5))*1.2+GR(d,38,z,(3000,9000),160)[:int(d*SR)]*.8)*CU(d,[(0,.2),(.03,.8),(.9,1),(1,1)])
@s('mortero')
def _(z,i):return SU((0,OS(GE(.5,210,58,.4))*EV(.5,.002,9)*1.3+LP(z.n(.5),800)*EV(.5,.001,15)*1.6),(.03,BP(z.n(.35),400,1800)*EV(.35,.02,11)))
@s('gas')
def _(z,i):d=2.4;return (BP(z.n(d),1500,7200)*1.5+LP(z.n(d),500)*.3)*CU(d,[(0,0),(.03,1),(.8,.85),(1,.7)])
@s('plasma')
def _(z,i):d=.8;f=GE(d,1500,140,.6);return SA((OS(f,'z')*.5+OS(f*1.5+60*np.sin(TP*31*t_(d)))*.6)*EV(d,.003,6)+BP(z.n(d),2000,7000)*EV(d,.002,14)*.6,1.6)
@s('puno')
def _(z,i):return BP(z.n(.2),500,2400)*CU(.2,[(0,0),(.6,1),(1,0)])*1.4
@s('puno_g')
def _(z,i):return SA(OS(GE(.3,170,55,.5))*EV(.3,.001,14)*1.6+LP(z.n(.3),1600)*EV(.3,.0005,32)*2,2)
@s('vacio')
def _(z,i):d=2.2;return BP(z.n(d),200,900)*CU(d,[(0,0),(.9,1.6),(1,0)])+OS(GE(d,60,420,2))*CU(d,[(0,0),(.95,.7),(1,0)])+OS(GE(d,90,640,2),'t')*CU(d,[(0,0),(.95,.3),(1,0)])
@s('flak')
def _(z,i):return SU((0,TIRO(z,.4,1300,1.2)),(.05,GR(.45,50,z,(2200,8000),70)))
@s('pegote',2)
def _(z,i):return OS(GE(.26,520-90*i,130))*EV(.26,.004,14)+BP(z.n(.26),300,1500)*EV(.26,.002,20)*1.4+SU((.09,OS(GE(.1,260,620))*EV(.1,.01,30)*.6))[:1]*0
@s('riel')
def _(z,i):d=1.1;return SU((0,OS(GE(.24,300,2600),'z')*CU(.24,[(0,0),(1,.5)])*.5),(.22,SA(TIRO(z,d,2400,1.4)+OS(GE(d,3200,90,.35),'z')*EV(d,.001,7)*.7,1.6)))
@s('bolsa')
def _(z,i):return SA(LP(z.n(.3),700)*EV(.3,.001,20)*3+OS(GE(.3,150,60))*EV(.3,.001,16),1.6)
@s('bolsa_g')
def _(z,i):return LP(z.n(.4),900)*EV(.4,.002,16)*2.2+HP(z.n(.4),4000)*EV(.4,.02,14)*.3
@s('lanzallamas')
def _(z,i):d=2.6;return (LP(z.n(d),1400)*1.6+BP(z.n(d),1500,5200)*.4)*(1+.5*np.sin(TP*17*t_(d)+3*LP(z.n(d),4)))*CU(d,[(0,0),(.04,1),(.88,.9),(1,0)])
@s('taladro')
def _(z,i):d=2.6;f=CU(d,[(0,60),(.08,148),(.85,140),(1,40)]);return SA((OS(f,'z')*.8+OS(f*5.02,'c')*.3+BP(z.n(d),1200,5200)*(.5+.5*OS(f*2))*1.1)*CU(d,[(0,0),(.05,1),(.9,1),(1,0)]),1.7)
@s('tele')
def _(z,i):return RV(SU(*[(j*.045,TO(N_(60+[0,4,7,12,16,19,24,28][j]),.4,11)*.6) for j in range(8)])+0,.9,.35,'tele')
@s('limon')
def _(z,i):d=.9;return SU((0,OS(GE(.2,600,160))*EV(.2,.002,18)),(.03,HP(z.n(d),3000)*EV(d,.02,4.5)*1.3),(.1,GR(.7,40,z,(1500,5000),110)*.5))
@s('impacto')
def _(z,i):d=1;return SA(OS(GE(d,88,34,.6))*EV(d,.002,5)*2+LP(z.n(d),1200)*EV(d,.001,22)*1.6,2.4)
@s('bengala')
def _(z,i):d=1.2;return HP(z.n(d),2300)*EV(d,.02,2.6)*1.2+OS(GE(d,700,1900,.5))*.18*EV(d,.03,3)+SU((0,TIRO(z,.2,900,.7)))[:1]*0
@s('viento')
def _(z,i):
    d=3;n=z.n(d);m=.5+.5*np.sin(TP*1.4*t_(d)-1.3);return (BP(n,300,900)*(1.2-.6*m)+BP(n,900,2300)*m*1.2)*CU(d,[(0,0),(.12,1),(.85,.9),(1,.2)])*1.7
@s('viento_g')
def _(z,i):d=.9;return BP(z.n(d),250,2400)*EV(d,.05,5)*2.4+OS(GE(d,120,50))*EV(d,.005,7)
@s('gato')
def _(z,i):return SU((0,S['lanza',0](z,1)),(.12,LP(z.n(.2),900)*EV(.2,.002,22)*1.2))
@s('gato_g')
def _(z,i):return SU((0,S['pegote',0](z,0)*1.2),(.06,SA(LP(z.n(.35),1100)*EV(.35,.001,18)*2.4,1.6)),(.2,OS(GE(.2,300,120))*EV(.2,.01,16)*.6))
@s('laser')
def _(z,i):d=.6;f=GE(d,3200,300,.5);return (OS(f,'.3')*.5+OS(f*2.01)*.3)*EV(d,.001,8)
@s('laserc')
def _(z,i):d=.24;return OS(GE(d,2600,520,.6),'.4')*EV(d,.001,18)*.6
@s('laserm')
def _(z,i):d=2.4;return SA((OS(GE(d,212,196),'z')*.5+OS(GE(d,425,392),'c')*.25+BP(z.n(d),3000,8000)*.35)*(1+.35*OS(np.full(int(d*SR),20.)))*CU(d,[(0,0),(.02,1),(.92,1),(1,0)]),1.5)
@s('saca')
def _(z,i):return SU((0,BP(z.n(.09),1200,5000)*EV(.09,.01,40)),(.07,MT(1500,.12,z,45)*.7))
@s('saca_g')
def _(z,i):return SU((0,MT(760,.12,z,40)*.8),(.1,MT(1080,.14,z,36)))
@s('camina',2)
def _(z,i):return LP(z.n(.07),900+200*i)*EV(.07,.002,60)*1.4
@s('duele',4)
def _(z,i):a=(620,760,540,690)[i];return SI(z,.3,[(0,.26,a,a*1.35,a*.8,1)],ro=.3)
@s('salta')
def _(z,i):return OS(CU(.3,[(0,190),(.25,430),(1,760)]))*EV(.3,.004,9)*.7+OS(CU(.3,[(0,380),(1,1500)]),'t')*EV(.3,.004,14)*.2
@s('turno',4)
def _(z,i):q=[(0,4,7,12),(0,7,5,12),(7,5,9,12),(0,5,9,14)][i];return RV(SU(*[(j*.09,(OS(np.full(int(.3*SR),N_(67+n)),'.25')*.35+TO(N_(67+n),.3,9)*.6)*EV(.3,.004,10)) for j,n in enumerate(q)]),.4,.15)
@s('nace')
def _(z,i):return SU((0,OS(GE(.24,180,720))*EV(.24,.01,8)*.6),(.12,GR(.3,40,z,(2500,8000),80)*.5),(.16,TO(N_(79),.35,9)*.5))
@s('muere',4)
def _(z,i):a=(720,620,820,560)[i];return VOZ(z,1-.08*i,[(0,a),(.15,a*1.25),(1,a*.32)],[(0,0),(.05,1),(.7,.8),(1,0)],ro=.45,br=24+i*3,vb=.03)
@s('ahoga')
def _(z,i):return SU((0,LP(z.n(.7),1500)*EV(.7,.01,6)*1.8),*[(.2+j*.13+z.u(0,.04),OS(GE(.12,z.u(260,420),z.u(600,900)))*EV(.12,.01,22)*.7) for j in range(7)])
@s('pinguino',6)
def _(z,i):
    a=(430,520,380,600,470,560)[i];n=(3,2,4,1,3,2)[i];return RV(SI(z,.3,[(j*.21,.17 if n>1 else .5,a*(1+.05*j),a*1.3,a*.9,1-.12*j) for j in range(n)],ro=.5,br=30),.4,.1)
@s('fin1')
def _(z,i):
    M=[(0,67),(.15,67),(.3,67),(.45,72),(.8,71),(.95,72),(1.1,76)];return RV(SU(*[(o,BR(N_(n),.32 if j<6 else 1.3)+BR(N_(n-5),.32 if j<6 else 1.3)*.6) for j,(o,n) in enumerate(M)],*[(o,TB('kick',z)) for o in(0,.45,.8,1.1)],*[(o,TB('snare',z)*.7) for o in(.3,.95,1.1)],(1.1,TB('plato',z))),.8,.2)
@s('fin2')
def _(z,i):return RV(SU(*[(j*.42,BR(N_(n)*(1),.5 if j<3 else 1.3,.02 if j<3 else .06)) for j,n in enumerate((62,61,60,59))]),.7,.18)
@s('final')
def _(z,i):return RV(SU((0,CO(196,2.6,2)*.8),(0,CO(294,2.4,2.4)*.5),(.28,CO(196,2.6,2)*.8),*[(.56+j*.08,BR(N_(60+n),1.1)*.5) for j,n in enumerate((0,4,7,12))]),.9,.2)
@s('cambio')
def _(z,i):return SU((0,MA(N_(76),.2,z)*.6),(.08,MA(N_(71),.25,z)*.6))
@s('entra')
def _(z,i):return SU((0,MA(N_(72),.22,z)*.7),(.09,MA(N_(79),.35,z)*.7))
@s('cola')
def _(z,i):return SU((0,HP(z.n(.35),3500)*CU(.35,[(0,0),(.1,.6),(.8,.5),(1,0)])),(.1,MT(2100,.08,z,60)*.4),(.22,MT(2300,.08,z,60)*.4),(.42,TB('snare',z)*.6),(.42,BR(N_(67),.3)*.5),(.6,BR(N_(72),.5)*.6))
@s('reloj')
def _(z,i):return SU((6.09,np.zeros(400)),*[(j+.1-(.1 if j==0 else 0),(MA(1500 if j%2 else 1150,.12,z))*(.45+.09*j)) for j in range(6)],*[(4.6+j,MA(1500,.1,z)*.7) for j in(0,1)])
@s('apura')
def _(z,i):
    l=[(j,MA(1000,.12,z)*(.35+.035*j)) for j in range(12)]+[(j+.5,MA(1300,.1,z)*(.2+.05*(j-5))) for j in range(6,12)]+[(9+j*.25,MA(1700,.08,z)*.4) for j in range(12) if j%2]
    return SU(*l,*[(j*.5,OS(GE(.3,70+j*1.2,44))*EV(.3,.003,12)*(.3+.02*j)) for j in range(24)],(12,CO(330,2.6,2.2)*.8),(12,CO(247,2.6,2)*.6),(12.25,CO(330,2.6,2.2)*.7))
@s('click')
def _(z,i):return MA(900,.07,z)*.6+HP(z.n(.07),3000)*EV(.07,.0005,120)*.4
@s('ropa',2)
def _(z,i):return BP(z.n(.24),900+300*i,5200)*CU(.24,[(0,0),(.2,1),(.45,.3),(.65,.9),(1,0)])
@s('caja')
def _(z,i):return SU((0,LP(z.n(.2),800)*EV(.2,.001,30)*2+OS(GE(.2,190,90))*EV(.2,.001,24)),(.06,BP(z.n(.2),1500,5000)*EV(.2,.02,18)*.5))
@s('vida',2)
def _(z,i):return RV(SU(*[(j*.07,TO(N_(72+n+2*i),.4,8)*.55) for j,n in enumerate((0,4,7,12))]),.5,.2)
@s('muni')
def _(z,i):return SU((0,MT(900,.12,z,40)),(.1,MT(1300,.16,z,32)),(.2,TO(N_(76),.25,12)*.5))
@s('punto',3)
def _(z,i):return RV(SU((0,TO(N_(76+2*i),.18,12)*.7),(.08,TO(N_(83+2*i),.5,7)*.7)),.4,.15)
@s('crece')
def _(z,i):return OS(GE(.6,120,520))*CU(.6,[(0,0),(.8,.7),(1,0)])
@s('wood',5)
def _(z,i):f=210+i*46;return (TO(f,.2,26,(1,.6,.5,.3))+BP(z.n(.2),700,2600)*EV(.2,.0006,45)*1.3)
@s('wood_r',2)
def _(z,i):return SU((0,S['wood',0](z,0)),(0,GR(.55,55,z,(500,3200),45)*1.3),(.03,LP(z.n(.3),1500)*EV(.3,.001,16)))
@s('ice',5)
def _(z,i):return MT(1700+i*260,.24,z,24)*.7+HP(z.n(.24),3500)*EV(.24,.0005,50)*.6
@s('ice_r',3)
def _(z,i):return SU((0,VID(z,.8)),(0,GR(.6,60,z,(2200,8000),60)))
@s('stone',5)
def _(z,i):return LP(z.n(.2),800+i*140)*EV(.2,.0006,34)*2.4+BP(z.n(.2),1600,4200)*EV(.2,.0005,60)*.6
@s('stone_r',3)
def _(z,i):return SU((0,LP(z.n(.5),1100)*EV(.5,.001,12)*2),(.02,GR(.7,50,z,(400,2400),40)*1.4))
@s('metal',5)
def _(z,i):return MT(340+i*95,.5,z,8)
@s('metal_r')
def _(z,i):return SU((0,MT(260,.9,z,5)),(.06,MT(480,.6,z,8)*.7),(.02,GR(.5,30,z,(1500,6000),50)))
@s('agua',4)
def _(z,i):return SU((0,LP(z.n(.6),1500+i*250)*EV(.6,.015,8)*1.8),(.04,HP(z.n(.5),2600)*EV(.5,.03,9)*.8),*[(.12+j*.1,OS(GE(.09,z.u(400,700),z.u(800,1300)))*EV(.09,.005,34)*.35) for j in range(3)])
@s('inicio')
def _(z,i):return RV(SU((0,TB('snare',z)*.6),(.12,TB('snare',z)*.7),(.24,TB('kick',z)),(.24,BR(N_(64),.7)),(.24,BR(N_(71),.7)*.7),(.24,BR(N_(76),.7)*.6),(.24,TB('plato',z)*.7)),.7,.2)
H=lambda z,l,**k:RV(SI(z,.3,l,**k),.4,.08)
@s('e_0_')
def _(z,i):return H(z,[(j*.17,.13,560-28*j,690-36*j,430-20*j,1-.07*j) for j in range(8)],ro=.3)
@s('e_1_')
def _(z,i):return VOZ(z,1,[(0,230),(.4,300),(1,170)],[(0,0),(.1,1),(.8,.9),(1,0)],ro=.8,br=27,so=.3)
@s('e_2_')
def _(z,i):return H(z,[(0,.8,520,640,360,1),(.9,.35,480,560,380,.7),(1.3,.8,540,620,320,1)],ro=.25,vb=.05)
@s('e_3_')
def _(z,i):d=1.7;return VOZ(z,d,[(j/10,480+(110 if j%2 else -90)*(1-j/14)) for j in range(11)],[(0,0),(.1,1),(.8,.7),(1,0)],vb=.03)
@s('e_4_')
def _(z,i):return SU((0,SA(BP(z.n(.14),700,3800)*EV(.14,.0005,40)*3)),(.25,VOZ(z,.8,[(0,430),(1,240)],[(0,0),(.1,.9),(1,0)],ro=.4)))
@s('e_5_')
def _(z,i):return H(z,[(0,.14,480,520,480,.8),(.18,.4,700,760,700,1)])
@s('e_6_')
def _(z,i):return VOZ(z,.55,[(0,700),(.2,1050),(1,520)],[(0,0),(.05,1),(.6,.7),(1,0)],vb=.02)
@s('e_7_')
def _(z,i):return BP(z.n(1),500,2200)*CU(1,[(0,0),(.12,1),(1,0)])*1.7+VOZ(z,1,[(0,330),(1,210)],[(0,0),(.1,.35),(1,0)])
@s('e_8_')
def _(z,i):return VOZ(z,1.3,[(0,700),(.15,1150),(.8,1080),(1,640)],[(0,0),(.05,1),(.85,.95),(1,0)],vb=.045,ro=.2,br=45)
@s('e_9_')
def _(z,i):return VOZ(z,.8,[(0,410),(.3,400),(1,250)],[(0,0),(.1,.9),(.8,.8),(1,0)],ro=.55,br=26)
@s('e_10_')
def _(z,i):return H(z,[(j*.24,.2,f,f*1.06,f*.98,1) for j,f in enumerate((587,494,659,587,494))],fo=((1100,1),(2300,.8),(3300,.4)))
@s('e_11_')
def _(z,i):return H(z,[(j*.16,.13,250+10*j,310+16*j,220,.7+.07*j) for j in range(6)],ro=.6,br=36)
@s('e_12_')
def _(z,i):return VOZ(z,1.9,[(0,300),(.4,520),(.6,500),(1,170)],[(0,0),(.3,.9),(.7,.8),(1,0)],so=.25)
@s('e_13_')
def _(z,i):return SU((0,H(z,[(0,.2,560,700,620,1),(.22,.6,760,900,700,1)],vb=.03)),(.3,OS(CU(.8,[(0,420),(.1,520),(1,500)]),'.2')*(1+.5*np.sin(TP*28*t_(.8)))*CU(.8,[(0,0),(.05,.3),(.9,.3),(1,0)])),(.2,GR(.7,40,z,(2500,8000),60)*.5))
@s('e_14_')
def _(z,i):return VOZ(z,.9,[(0,330),(.55,820),(1,560)],[(0,0),(.15,1),(.8,.8),(1,0)],vb=.015)
@s('e_15_')
def _(z,i):return VOZ(z,.6,[(0,400),(.4,430),(1,840)],[(0,0),(.1,.9),(.8,1),(1,0)])
def CIC(x,d):n=int(d*SR);f=len(x)-n;w=np.linspace(0,1,f);y=x[:n].copy();y[:f]=y[:f]*np.sqrt(w)+x[n:]*np.sqrt(1-w);return y
def AMB(z,d,f):return CIC(f(d+3),d)
@s('amb_bosque')
def _(z,i):
    def f(d):t=t_(d);return BP(z.n(d),160,700)*(.6+.4*np.sin(TP*t/9))+LP(z.n(d),1100)*np.clip(np.sin(TP*t/5.3+2*np.sin(TP*t/17)),0,1)**2*.5
    return AMB(z,26,f)
@s('amb_frio')
def _(z,i):
    def f(d):t=t_(d);n=z.n(d);m=.5+.5*np.sin(TP*t/7.3+np.sin(TP*t/13));return BP(n,220,620)*(1.2-m*.7)+BP(n,600,1300)*m*.9+BP(z.n(d),1300,1800)*m**3*.5
    return AMB(z,26,f)
@s('amb_roca')
def _(z,i):
    def f(d):
        y=LP(z.n(d),130)*2.2*(.7+.3*np.sin(TP*t_(d)/8));l=[(0,y)]+[(z.u(0,d-1.5),RV(OS(GE(.07,z.u(900,1700),z.u(700,900)))*EV(.07,.002,50)*z.u(.06,.2),1.2,.6,'cueva')) for _ in range(18)];return SU(*l)[:int(d*SR)]
    return AMB(z,26,f)
@s('amb_seco')
def _(z,i):
    def f(d):t=t_(d);return BP(z.n(d),180,700)*(.7+.3*np.sin(TP*t/6))*.7
    return AMB(z,26,f)
def BR(f,d,b=0):
    n=int(d*SR);t=t_(d);q=f*(1+.004*np.sin(TP*5.3*t)*np.minimum(1,t*3)-b*t/d-.02*np.exp(-t*40));y=OS(q,'z')+OS(q*1.004,'z')+OS(q*.5,'c')*.25;return LP(y*.4,min(9000,f*5.5+900))*CU(d,[(0,0),(min(.4,.02/d),1),(.75,.8),(1,0)])
TC={}
def TB(k,z=None):
    if k in TC:return TC[k]
    z=Z('tb'+k)
    y={'kick':lambda:SA(OS(GE(.32,150,46,.35))*EV(.32,.001,9)*1.5+HP(z.n(.32),2500)*EV(.32,.0004,200)*.3,1.8),
    'snare':lambda:HP(z.n(.24),1300)*EV(.24,.0008,17)*1.2+OS(GE(.24,230,165))*EV(.24,.001,24)*.7,
    'palma':lambda:SU(*[(o,BP(z.n(.2),900,3600)*EV(.2,.0006,26 if o>.02 else 120)*1.3) for o in(0,.011,.023)]),
    'hat':lambda:BP(z.n(.06),3000,6000)*EV(.06,.001,95)*.55,'hatb':lambda:HP(z.n(.25),7000)*EV(.25,.0005,13)*.8,
    'plato':lambda:HP(z.n(1.5),4200)*EV(1.5,.001,2.6)*.8,
    'conga':lambda:OS(GE(.24,330,250,.3))*EV(.24,.001,17)+BP(z.n(.24),800,2400)*EV(.24,.0005,70)*.4,
    'congab':lambda:OS(GE(.3,215,170,.3))*EV(.3,.001,13)+LP(z.n(.3),900)*EV(.3,.0005,60)*.4,
    'cen':lambda:(OS(np.full(int(.14*SR),845.),'c')+OS(np.full(int(.14*SR),562.),'c'))*EV(.14,.0005,30)*.3,
    'gl':lambda:SU(*[(j*.0135,BP(z.n(.012),1300,3000)*EV(.012,.001,130)*(.5+.05*j)) for j in range(13)]),
    'gc':lambda:SU(*[(j*.010,BP(z.n(.010),1500,3200)*EV(.010,.001,150)*.8) for j in range(5)])}[k]()
    TC[k]=y;return y
def BA(f,d):t=t_(d);return SA((OS(np.full(len(t),f))*1+OS(np.full(len(t),f),'z')*.35)*EV(d,.004,2.2/d),1.5)
def OR(f,d):t=t_(d);v=1+.0035*np.sin(TP*6.4*t);return (OS(f*v)*.6+OS(2*f*v)*.4+OS(3*f*v)*.25+OS(4*f*v)*.12)*CU(d,[(0,0),(min(.3,.008/d),1),(.85,.9),(1,0)])
def LE(f,d,g=None):
    n=int(d*SR);t=t_(d);q=np.full(n,f,float);
    if g:q=f+(g-f)*np.exp(-t*38)
    q*=1+.009*np.sin(TP*5.8*t)*np.clip((t-.12)*6,0,1);return LP(OS(q,'.32')*.5+OS(q*1.005,'z')*.35,3600)*CU(d,[(0,0),(min(.3,.01/d),1),(.8,.8),(1,0)])
def PL(f,d,z,b=.5):return KS(f,d,z,b)*EV(d,.001,1.2/d)*2.2
ES={'m':(0,2,3,5,7,8,10),'M':(0,2,4,5,7,9,11)}
def PE(Y,i,x,p):
    L=Y.shape[1]
    while len(x):
        m=min(len(x),L-i);Y[0,i:i+m]+=x[:m]*math.cos((p+1)*math.pi/4)*1.41;Y[1,i:i+m]+=x[:m]*math.sin((p+1)*math.pi/4)*1.41;x=x[m:];i=0
def TEMA(k,bpm,ton,ac,bas,bat,gui,mel,le=LE,gan=(1,1,1,1),vu=1):
    z=Z(k);q=60/bpm/4;C=len(ac);L=int(C*16*q*SR);Y=np.zeros((2,L))
    PO=lambda o,x,g=1,p=0:PE(Y,int(o*q*SR)%L,x*g,p)
    gr=lambda n,o=0:ton+12*((n-1)//7+o)+ES['m'][(n-1)%7]
    for c,a in enumerate(ac):
        ma=a.endswith('+');a=int(a.rstrip('+'));T=[gr(a),gr(a+2)+(1 if ma else 0),gr(a+4)]
        for i,x in enumerate(bas[c%len(bas)]):
            if x in '.-':continue
            d=1
            while i+d<16 and bas[c%len(bas)][i+d]=='-':d+=1
            n={'1':T[0],'3':T[1],'5':T[2],'8':T[0]+12,'4':T[2]-12,'7':T[0]-2}[x];PO(c*16+i,BA(N_(n-24+(12 if n-24<28 else 0)),d*q*.95),.62*gan[0])
        for (b,g,p),pt in bat.items():
            r=pt[c%len(pt)] if isinstance(pt,(list,tuple)) else pt
            for i,x in enumerate(r):
                if x!='.':PO(c*16+i+(z.u(-.04,.04) if x!='X' else 0),TB(b),g*(1 if x=='X' else .62)*gan[1],p)
        r=gui[1][c%len(gui[1])]
        for i,x in enumerate(r):
            if x in '.-':continue
            d=1
            while i+d<16 and r[i+d]=='-':d+=1
            v=[t+12*(0 if t>ton+7 else 1) for t in T]
            for j,n in enumerate(v):
                if gui[0]=='or':PO(c*16+i,OR(N_(n),d*q*.9),.13*gan[2],-.35)
                elif gui[0]=='pl':PO(c*16+i+j*.05,PL(N_(n),max(.14,d*q*1.1),z,.6),.3*gan[2],.35)
                else:PO(c*16+i,BR(N_(n),d*q*.92),.2*gan[2],.3)
    an=None
    for o,n,d in mel:
        if n is None:an=None;continue
        f=N_(gr(n)+12+(1 if isinstance(n,float) and n%1 else 0)) if not isinstance(n,str) else N_(int(n));y=le(f,d*q*.94,an) if le is LE else le(f,d*q*.94);an=f
        PO(o,y,.34*gan[3],.05);PO(o+3,y,.09*gan[3],-.6);PO(o+6,y,.045*gan[3],.6)
    return np.stack([LP(SA(HP(c,30)*vu*.8,1.25),3000,1) for c in Y])
def FR(b,l):
    r=[];o=b*16
    for n,d in l:
        if n:r.append((o,n,d))
        o+=d
    return r
CB={('kick',1,0):('x...x...x...x...',),('gl',.42,.5):('X...X...X...X...',),('gc',.34,.5):('..x.x...',)}
def CUM(f=0):
    b={('kick',.95,0):['X.......X.......','X.......X.....x.'],('gl',.34,.5):['X...X...X...X...'],('gc',.3,.5):['..X...X...X...X.'],('conga',.42,-.4):['......x.......x.','......x...x...x.'],('congab',.45,-.4):['....X.......X...','....X.......X..x'],('cen',.3,.3):['X...X...X...X...']}
    if f:b[('snare',.4,0)]=['............X...','........X...X.xx']
    return b
M1=lambda b:FR(b,[(5,2),(5,1),(6,1),(5,2),(3,2),(1,4),(None,2),(1,1),(2,1)])+FR(b+1,[(3,2),(3,1),(4,1),(3,2),(2,2),(7-7,0) if 0 else (2,4),(None,4)])
def P1():
    A=FR(0,[(None,2),(5,2),(6,2),(5,2),(3,3),(1,1),(2,2),(3,2)])+FR(1,[(2,3),(4,1),(4,4),(None,2),(4,2),(3,2),(2,2)])+FR(2,[(1,3),(3,1),(3,2),(5,2),(6,4),(5,2),(3,2)])+FR(3,[(5,6),(None,2),(7,2),(6,2),(5,2),(4,2)])
    B=FR(4,[(8,3),(7,1),(8,2),(10,2),(8,4),(7,2),(5,2)])+FR(5,[(7,3),(6,1),(7,2),(9,2),(7,4),(None,4)])+FR(6,[(6,3),(5,1),(6,2),(8,2),(6,2),(5,2),(4,2),(3,2)])+FR(7,[(2,4),(4,4),(5,8)])
    return A+B
def DES(l,b):return [(o+b*16,n,d) for o,n,d in l]
MUS={}
def m(k):
    def D(f):MUS[k]=f;return f
    return D
@m('menu0')
def _():
    p=P1();return TEMA('menu0',98,57,['1','7','6','5+','1','7','6','5+']*2+['4','1','5+','1','4','1','5+','5+'],['1...--5.8...5...','1-....5.8.5.....'],CUM(1),('or',['..x...x...x...x.','..x.x.x...x.x.x.']),p+DES(p,8)[:0]+DES([(o,n+2 if n in(1,3,5,8) else n,d) for o,n,d in p],8)+DES(FR(0,[(8,2),(8,2),(6,2),(8,2),(11,4),(10,2),(8,2)])+FR(1,[(10,4),(8,2),(7,2),(5,6),(None,2)])+FR(2,[(9,2),(9,2),(7,2),(9,2),(11,4),(9,2),(7,2)])+FR(3,[(8,10),(None,6)])+FR(4,[(8,2),(8,2),(6,2),(8,2),(11,4),(12,2),(11,2)])+FR(5,[(10,4),(8,2),(10,2),(12,6),(None,2)])+FR(6,[(11,2),(9,2),(7,2),(9,2),(7,2),(6,2),(5,2),(4,2)])+FR(7,[(5,8),(7,4),(9,4)]),16))
@m('menu1')
def _():
    q=FR(0,[(1,2),(3,2),(5,2),(8,4),(7,2),(5,4)])+FR(1,[(6,2),(5,2),(3,2),(5,8),(None,2)])+FR(2,[(4,2),(6,2),(8,2),(6,4),(5,2),(4,4)])+FR(3,[(5,4),(7,4),(9,4),(7,4)])
    r=FR(0,[(10,4),(8,2),(7,2),(8,4),(5,4)])+FR(1,[(8,3),(7,3),(6,2),(5,8)])+FR(2,[(6,3),(5,3),(4,2),(6,4),(8,4)])+FR(3,[(7,6),(5,2),(8,8)])
    return TEMA('menu1',92,50,['1','6','4','5+','1','6','4','5+','3','7','6','5+','1','6','5+','1'],['1.....5.1.5.8...','1.....5.1...7...'],CUM(),('or',['..x...x...x...x.']),q+DES(r,4)+DES(q,8)[:0]+DES([(o,n+2,d) for o,n,d in q],8)+DES(r,12),gan=(1,1,1.1,1))
RO_={('kick',1,0):['X.....X...X.....','X.....X.X.....x.'],('snare',.7,0):['....X.......X...','....X.......X..x'],('hat',.26,.35):['X.x.X.x.X.x.X.x.','X.xxX.x.X.xxX.x.'],('palma',.35,-.3):['....X.......X...'],('plato',.3,0):['X...............']+['................']*7}
@m('musica0')
def _():
    r=FR(0,[(1,1),(1,1),(3,1),(4,1),(5,2),(4,1),(3,1),(1,4),(None,4)])+FR(1,[(1,1),(1,1),(3,1),(4,1),(5,2),(7,2),(8,4),(None,4)]);r2=FR(0,[(8,3),(7,1),(5,4),(7,3),(5,1),(4,4)])+FR(1,[(5,3),(4,1),(3,4),(1,8)])
    L=[]
    for b in(2,6,18,22):L+=DES(r,b)
    for b in(8,10,12,14,24,26):L+=DES(r2 if b%4==0 else [(o,n+2 if n<8 else n,d) for o,n,d in r2],b)
    L+=FR(28,[(12,2),(11,2),(10,2),(8,2),(7,2),(8,2),(10,2),(7,2)])+FR(29,[(8,8),(None,8)])+FR(30,[(12,2),(11,2),(10,2),(8,2),(10,2),(11,2),(12,2),(14,2)])+FR(31,[(15,12),(None,4)])
    return TEMA('musica0',124,52,(['1','1','1','1','6','7','1','1']+['4','4','1','1','6','7','1','1'])*2,['1.1.8.1.1.8.7.8.','1.1.8.1.5.8.3.5.'],RO_,('br',['x.....x.........','......x...x.x...']),L,le=lambda f,d:LE(f,d)*.9,gan=(1.05,1,1.1,1))
@m('musica1')
def _():
    b=CUM(1);b[('hat',.22,.35)]=['X.X.X.X.X.X.X.X.'];b[('plato',.28,0)]=['X...............']+['................']*7
    q=FR(0,[(8,2),(None,1),(8,1),(7,2),(8,2),(5,4),(None,4)])+FR(1,[(6,2),(None,1),(6,1),(5,2),(6,2),(3,4),(None,4)])+FR(2,[(4,2),(5,2),(6,2),(8,2),(7,2),(6,2),(5,2),(4,2)])+FR(3,[(5,6),(None,2),(5,2),(6,2),(7,2),(9,2)])
    r=FR(0,[(10,2),(9,2),(8,4),(None,2),(8,2),(9,2),(10,2)])+FR(1,[(8,6),(6,2),(8,8)])+FR(2,[(9,2),(8,2),(7,4),(None,2),(7,2),(8,2),(9,2)])+FR(3,[(7,4),(5,4),(9,4),(7,4)])
    return TEMA('musica1',112,55,['1','6','4','5+']*2+['1','6','7','5+']*2+['1','6','4','5+']*2+['6','7','1','1','6','7','5+','5+'],['1..1..5.8..8..5.','1..1..5.8.5.3.1.'],b,('pl',['..x...x...x...x.','..x.x.x...x.x...']),DES(q,2)[:0]+q+DES(q,4)+DES(r,8)+DES(r,12)+DES([(o,n+2 if n in(3,5,8) else n,d) for o,n,d in q],16)+DES(q,20)+DES(FR(0,[(6,4),(8,4),(10,8)])+FR(1,[(7,4),(9,4),(11,8)])+FR(2,[(8,2),(10,2),(12,4),(10,2),(8,2),(7,2),(5,2)])+FR(3,[(8,12),(None,4)])+FR(4,[(6,4),(8,4),(10,8)])+FR(5,[(7,4),(9,4),(11,8)])+FR(6,[(9,2),(9,2),(11,2),(12,2),(11,2),(9,2),(7,2),(6,2)])+FR(7,[(5,8),(7,4),(9,4)]),24))
@m('busca')
def _():
    b={('kick',1,0):['X......x..X.....','X......x..X...x.'],('palma',.55,0):['....X.......X...'],('hat',.22,.4):['X.x.X.xxX.x.X.x.','X.x.X.x.X.xxXxxx'],('cen',.16,-.5):['..........x.....','................']}
    q=FR(0,[(5,1),(None,1),(5,1),(None,1),(3,2),(None,2),(4,1),(None,1),(3,2),(1,4)])+FR(1,[(None,8),(1,1),(3,1),(4,2),(5,4)])+FR(2,[(6,1),(None,1),(6,1),(None,1),(5,2),(None,2),(4,2),(3,2),(4,4)])+FR(3,[(5,4),(None,12)])
    return TEMA('busca',90,53,['1','1','6','5+']*3,['1-----..5.1...7.','1-----..1.3.5...'],b,('pl',['x.....x...x.....','x.....x.......x.']),q+DES([(o,n+7,d) for o,n,d in q],8),le=lambda f,d:PL(f,max(d,.3),Z('b'),.9)*.8,gan=(1.05,.9,1,1.2))
@m('espera')
def _():
    b={('kick',.9,0):['........X.......'],('snare',.4,0):['........X.......','........X.....x.'],('hat',.2,.4):['X.x.X.x.X.x.X.x.'],('conga',.28,-.5):['...x..x....x..x.']}
    q=FR(0,[(5,4),(6,2),(5,2),(3,6),(None,2)])+FR(1,[(4,4),(5,2),(4,2),(2,6),(None,2)])+FR(2,[(3,4),(4,2),(3,2),(1,4),(3,4)])+FR(3,[(2,8),(None,8)])
    return TEMA('espera',78,57,['3','7','1','5']*3,['1-....1.5-..1...','1-....5.1-..3...'],b,('or',['....x.......x...','....x.x.....x.x.']),q+DES([(o,n+2,d) for o,n,d in q],4),le=OR,gan=(1.15,1,1.5,1.1))
def FL(f,d):t=t_(d);q=f*(1+.004*np.sin(TP*5.2*t)*np.clip(t*5-.6,0,1));return (OS(q)+OS(2*q)*.22+OS(3*q)*.07+LP(Z('fl').n(d),2200)*.05*np.exp(-t*30))*CU(d,[(0,0),(min(.3,.02/d),1),(.8,.85),(1,0)])*.75
def PA(f,d,z,b=.4):r=f*(int(SR/f)+.5)/SR;y=PL(f,d*r+.01,z,b);n=int(d*SR);return np.interp(np.arange(n)*r,np.arange(len(y)),y)
INS={'br':(BR,.3,.92),'le':(LE,.34,.9),'or':(OR,.24,.9),'fl':(FL,.36,.95),'pl':(lambda f,d:PA(f,max(d,.35),Z('pl%d'%f)),.42,1),'ma':(lambda f,d:MA(f,.45,Z('ma%d'%f)),.42,1)}
BT={'galop':{('kick',.8,0):'X...X...',('snare',.34,.1):'..x...x.',('hat',.2,.35):'..X...X.'},'galop2':{('kick',.95,0):'X...X...',('snare',.5,.1):'..X...X.',('palma',.3,-.3):'..X...X.',('hat',.22,.35):'x.X.x.X.'},
'marcha':{('kick',.85,0):'X...x...',('snare',.34,.1):'..x.x.xx',('conga',.24,-.4):'....X...'},'marcha2':{('kick',.95,0):'X...X...',('snare',.46,.1):'..X.xxX.',('cen',.2,.4):'X...X...'},
'suave':{('kick',.5,0):'X.......',('hat',.2,.35):'..X...X.',('conga',.2,-.4):'......x.'},'suave2':{('kick',.7,0):'X...x...',('hat',.22,.35):'x.X.x.X.',('conga',.28,-.4):'..x...x.',('palma',.2,.2):'....X...'},
'cumbia':{('kick',.85,0):'X...X...',('gl',.3,.5):'X...X...',('gc',.26,.5):'..X...X.',('conga',.32,-.4):'......xx',('congab',.36,-.4):'....X...'},'ska':{('kick',.85,0):'X...X...',('snare',.42,.1):'....X...',('hat',.24,.35):'..X...X.'},
'dub':{('kick',.95,0):'........X.......',('snare',.4,.1):'........X.......',('hat',.22,.35):'X.x.X.x.X.x.X.xx',('conga',.26,-.4):'...x..x.......x.'},'cisne':{('kick',.65,0):'X.......X.......',('conga',.28,-.4):'....x.......x...',('hat',.2,.35):'..x...x...x...x.'},'cisne2':{('kick',.8,0):'X.......X.....x.',('palma',.26,.2):'....X.......X...',('congab',.32,-.4):'......x.......x.',('hat',.2,.35):'..X...X...X...X.'}}
AC={'':(0,4,7),'m':(0,3,7),'7':(0,4,7,10),'m7':(0,3,7,10),'o':(0,3,6,9)}
def CLA(k,bpm,co,ss,gan=(1,1,1),vu=1):
    z=Z(k);q=60/bpm/4;ss=[(s,[(i,g,p,t,NO(P[n],co)) for i,g,p,t,n in s[0]]) for s in ss];C=[max([v[4][1] for v in m]+[len(s[1].split('|'))]) for s,m in ss];Y=np.zeros((2,int((sum(C)*co*q+2)*SR)));B=0
    PO=lambda o,x,g,p:PE(Y,int(o*q*SR),x*g,p)
    for (s,m),c in zip(ss,C):
        ac=s[1].split('|');fi=c==1
        for i,g,p,t,(l,n) in m:
            f,v,e=INS[i]
            for o,a,d in l:
                y=f(N_(a+t),d*q*e)*(1+.12*(o%4==0));PO(B+o,y,v*g*gan[2],p)
                if i in('le','fl','br') and d>=2:PO(B+o+3,y,v*g*.16,-p-.4)
        for b in range(c):
            r=ac[b%len(ac)].split();h=co//len(r)
            for i,x in enumerate(s[2]):
                if x in '.-':continue
                d=1
                while i+d<co and s[2][i+d]=='-':d+=1
                a=r[i//h];w=2 if a[1:2] in('#','b') and a[1:] else 1;n=(NB[a[0].lower()]+{'#':1,'b':-1}.get(a[1:2],0))%12;T=AC[a[w:]];n=n+36 if n>=4 else n+48
                if x in '158O':PO(B+b*co+i,BA(N_(n+(T[2]-12 if x=='5' and n+T[2]>50 else T[2] if x=='5' else 12 if x=='8' else 0)),d*q*.92),.6*gan[0],0)
                if x not in '158':
                    for j,u in enumerate(T):
                        u=(n+u-55)%12+55;PO(B+b*co+i,OR(N_(u),d*q*.7) if x in 'oO' else BR(N_(u),d*q*.8) if x=='b' else PA(N_(u),.32,z),{'o':.11,'O':.13,'b':.13}.get(x,.24)*gan[1],-.35 if j%2 else .4)
            for (u,g,p),t in BT.get(s[3],{}).items():
                for i,x in enumerate(t):
                    if x!='.':PO(B+b*co+i,TB(u),g*(1 if x=='X' else .6),p)
            if len(s)>4 and b==c-1:
                for i,x in enumerate('x.xxX.XX'):
                    if x!='.':PO(B+b*co+co-8+i,TB('snare'),.38*(1 if x=='X' else .6),.1)
        B+=c*co
    for i in(0,1):y=RV(Y[i],.9,.13,'cl%d'%i,3000);Y[i]=y[:Y.shape[1]]
    Y[:,-int(.8*SR):]*=np.linspace(1,0,int(.8*SR));return np.stack([LP(SA(HP(c,30)*vu*.8,1.25),3000,1) for c in Y])
OP='1.o.5.o.';MD='1.p.5.p.'
@m('musica2')
def _():
    s='A7|D|G|D|A7|D|E7|A7';s2='A7|D|G|D|A7|D|A7|D';t='D|G|A7|D|D|G|E7 A7|D';u='G|D|G|G|D|D|G|D|G|D|G|G|D|D|G D|G';v='D|A7|D|D|A7|A7|D|A7|D|A7|D|D|A7|A7|D A7|D'
    f=lambda a,b,o=-12:[('br',1,.05,o,a),('fl',.5,-.3,o+12 if b else o,a)]
    return CLA('musica2',138,8,[([],'D|D|A7|A7',OP,'galop',1),(f('can_s1',0),s,OP,'galop'),(f('can_s2',0),s2,OP,'galop',1),(f('can_t',0,-24),t,OP,'galop'),(f('can_t',0,-24)+[('ma',.6,.4,-12,'can_t')],t,OP,'galop2'),(f('can_f',0),'D|D|D|D|D|D|D|D7',OP,'galop2',1),
    ([('le',.9,.05,-12,'can_u'),('or',.5,-.3,-24,'can_u')],u,OP,'galop2'),([('br',1,.05,-12,'can_u'),('ma',.7,.4,0,'can_u'),('le',.5,-.3,-12,'can_u')],u,'1.b.5.b.','galop2',1),([('br',1,.05,-5-12,'can_u'),('le',.7,-.2,-5-12,'can_u'),('fl',.4,.3,-5,'can_u')],v,'1.b.5.b.','galop2',1),(f('can_t',0,-24),t,'1.b.5.b.','galop2',1),(f('can_f',0),'D|D|D|D|D|D|D|D','1.b.1.b.','galop2')],gan=(1,.95,1.45))
@m('musica3')
def _():
    a='Am|Am|Am|Am|Em|Em|Em B7|Em';b='C|G|C|G|Am|E|Am|E';c='Am|Am|Am|F|E|Am Dm|Am E|Am';r='A|A|D|E|A|A|D E|A';m='F#m|C#7|F#m|C#7|F#m|A E|G#7|C#7'
    A=lambda i,g=1:[(i,g,.05,-12,'tur_a')];R=lambda n,o=0:[('br',1,.05,-12,n),('le',.6,-.3,-24,n)]+([('fl',.4,.35,0,n)] if o else [])
    return CLA('musica3',122,8,[([('pl',1,.05,0,'tur_i')],'Am|Am','1.p.p.p.','suave'),(A('pl',1.2),a,'1.p.p.p.','suave'),([('le',.9,.05,-12,'tur_a2'),('ma',.6,.35,0,'tur_a2')],a,'1.p.p.p.','marcha'),([('or',1,-.1,-12,'tur_b'),('ma',.5,.35,0,'tur_b')],b,OP,'marcha'),([('le',.9,.05,-12,'tur_c')],c,'1.p.p.p.','marcha'),([('fl',.9,-.1,0,'tur_b'),('ma',.6,.35,0,'tur_b')],b,OP,'marcha'),([('le',.9,.05,-12,'tur_c2'),('ma',.6,.35,0,'tur_c2')],c,'1.p.p.p.','marcha',1),
    (R('tur_r'),r,'1.b.5.b.','marcha2'),(R('tur_r2',1),r,'1.b.5.b.','marcha2',1),([('pl',1.2,.05,0,'tur_m')],m,'1.p.p.p.','suave'),([('pl',1,.05,0,'tur_m2'),('ma',.7,-.3,-12,'tur_m2')],m,'1.p.p.p.','marcha',1),(R('tur_r'),r,'1.b.5.b.','marcha2'),(R('tur_r3',1),r,'1.b.5.b.','marcha2',1),([],'A','1.b.1...','')])
@m('musica4')
def _():
    a='D|D|D|Gm A7|Em D|Em D|Gm E7|A7';b='D|D|D|Gm A7|Em D|E#o F#m|Bm A7|F#m A7';e='D|D|D|Gm A7|Em D|Em D|Gm A7|D';m='F#m|F#m|F#m|F#m';L=lambda o:[('fl',1,.05,o,'%s'),('ma',.55,-.35,o,'%s')]
    f=lambda n,o=-12:[(i,g,p,t,n) for i,g,p,t,_ in L(o)]
    M=lambda n,o:[('br',1,.05,o,n),('or',.5,-.3,o,n)]
    return CLA('musica4',88,8,[([],'D|D',MD,'suave'),(f('mir_a'),a,MD,'suave'),(f('mir_b'),b,MD,'suave'),([('br',.9,-.1,0,'mir_h'),('ma',.4,.35,-12,'mir_h2')],'A7',"1...p...",'suave2'),(f('mir_a'),a,MD,'suave2'),(f('mir_f'),e,MD,'suave2',1),(M('mir_m',0),m,'1..b1..b','marcha'),(M('mir_m2',0),m,'1..b1..b','marcha'),(M('mir_m',0)+[('le',.5,.3,-12,'mir_m')],m,'1..b1..b','marcha2'),(M('mir_m2',0)+[('fl',.4,.3,12,'mir_m2')],m,'1..b1..b','marcha2',1),(f('mir_a')+[('pl',.5,.35,-12,'mir_a')],a,MD,'suave2'),(f('mir_f')+[('pl',.5,.35,-12,'mir_f')],e,MD,'suave2')])
@m('musica5')
def _():
    a='F#m|F#m|F#m|F#m';p='1.5.1.5.1.5.1.5.';b='F#m Bm F#7 F#m|Bm Em Bm F#7|Bm Bm E7 E7|A|F#m F#m F#7 F#7|Bm Em Bm F#7|Bm Bm E7 E7|A C#7';c=b.rsplit('|',1)[0]+'|F#m C#7';w='1.p.1.p.1.p.1.p.'
    return CLA('musica5',104,16,[([],'F#m',p,'cisne'),([('pl',1.1,.05,0,'cis_a'),('ma',.7,-.3,0,'cis_a2')],a,p,'cisne'),([('fl',.7,.05,0,'cis_a'),('ma',.8,.3,0,'cis_a'),('fl',.5,-.3,0,'cis_a2')],a,p,'cisne2'),([('le',.9,.05,0,'cis_b')],b,w,'cisne'),([('le',.8,.05,0,'cis_c'),('ma',.7,.35,0,'cis_c')],c,w,'cisne2',1),([('or',1,.05,0,'cis_a'),('or',.7,-.3,0,'cis_a2')],a,p,'cisne2'),([('br',.8,.05,0,'cis_a'),('br',.5,-.3,0,'cis_a2'),('ma',.6,.35,12,'cis_a')],a,p,'cisne2',1),([('ma',1,.05,0,'cis_f')],'F#m','1.5.1.5.1.......','')])
@m('musica6')
def _():
    c='A|A|A|A|A|A|E7|E7|A|A7|D|Bm|E7|E7|A|A';w='1.p.5.p.';b='1.b.5.b.';V=lambda *l:[(i,g,p,o,n) for i,g,p,o,n in l]
    return CLA('musica6',112,8,[(V(('pl',1.6,0,0,'mon_i')),'A',w,'galop'),(V(('pl',2,.05,0,'mon_a')),c,w,'galop'),(V(('le',1,.05,0,'mon_a'),('pl',1,-.35,0,'mon_a')),c,w,'galop2',1),(V(('br',1,.05,0,'mon_a'),('or',.6,-.3,0,'mon_a')),c,b,'ska'),(V(('br',1,.05,0,'mon_f'),('le',.6,-.3,-12,'mon_f'),('ma',.7,.35,12,'mon_f')),c,b,'galop2',1),([],'A','1.b.1...','')])
@m('musica7')
def _():
    c='F|F|C7|F|F|F|C7|F';d='Am Gm|Dm|Gm|Dm Am|Am Gm|Dm|C7|Dm';s='1.o.5.o.';b='1.b.5.b.';G='G|G|D7|G|G|G|D7|G'
    return CLA('musica7',104,8,[([],'F|C7',s,'ska',1),([('or',1.2,.05,0,'pue_a')],c,s,'ska'),([('br',1,.05,0,'pue_a'),('ma',.6,.35,12,'pue_a')],c,b,'ska',1),([('fl',.9,.05,0,'pue_a'),('pl',.6,-.35,-12,'pue_a')],d,'1.p.5.p.','cumbia'),([('le',.9,.05,0,'pue_a'),('fl',.5,.3,0,'pue_a')],d,'1.p.5.p.','cumbia',1),([('br',1,.05,2,'pue_a'),('or',.6,-.3,2,'pue_a')],G,b,'ska'),([('br',1,.05,2,'pue_a'),('le',.6,-.3,-10,'pue_a'),('ma',.7,.35,14,'pue_a')],G,b,'galop2',1),([],'G','1.b.1...','')])
@m('musica8')
def _():
    a='Bbm Gb Bbm Gb';w='O...O...O...O...';d='O..o..o.O..o..o.';A=lambda *l:[(i,g,p,o,n) for i,g,p,o,n in l];t='Db|Ab7|Ab7|Db|Db Bb7|Ebm Ebm Gb Gb|Eo Ab7|Ab7 Db'
    return CLA('musica8',76,16,[(A(('br',1,.05,0,'mar_a')),a,w,''),(A(('br',1,.05,0,'mar_b'),('or',.6,-.3,-12,'mar_b')),a,d,'dub'),(A(('fl',1,.05,-12,'mar_t'),('ma',.5,.35,0,'mar_t')),t,'1.p.p.p.1.p.p.p.','dub'),(A(('le',.8,.05,0,'mar_a'),('or',.8,-.3,0,'mar_a')),a,d,'dub',1),(A(('br',1,.05,0,'mar_b'),('br',.5,-.3,-12,'mar_b')),a,'1..b..b.1..b..b.','dub')],gan=(1.05,1.7,.9))
@m('musica9')
def _():
    a='Bb|Bb|Bb F7|Bb|Bb|Eb Bb|Bb F7|F7|Bb|Bb|Bb F7|Bb|Bb|Bb Gm|Cm7 F7|Bb';g='Gm|Gm|Gm D7|Gm|Gm|Eb Bb|Bb F7|F7|Bb|Bb|Bb F7|Bb|Bb|Bb Gm|Cm7 F7|Bb'
    return CLA('musica9',96,8,[([],'Bb|F7',OP,'cumbia',1),([('or',1.2,.05,0,'bod_a')],a,OP,'cumbia'),([('br',1,.05,0,'bod_a'),('ma',.6,.35,12,'bod_a')],g,'1.b.5.b.','cumbia',1),([('le',.8,.05,0,'bod_a'),('br',.7,-.3,0,'bod_a'),('fl',.5,.35,12,'bod_a')],a,'1.b.5.b.','galop2',1),([],'Bb','1.b.1...','')])
@m('musica10')
def _():
    a='Bb Eb|F7 Bb|Eb Bb|C7 F7|Bb Eb|F7 Bb|Eb Bb|F7 Bb';t='F|F|Bb|D7 C7|C7|F|C7|F';w='1.p.5.p.'
    T=[([('pl',1,.05,0,'obe_a'),('fl',.7,-.2,0,'obe_a')],a,w,'suave'),([('ma',1,.05,0,'obe_b'),('fl',.6,-.25,0,'obe_b')],a,w,'suave2',1)]
    return CLA('musica10',112,8,[([],'Bb|F7',w,'suave'),*T,([('le',.8,.05,0,'obe_t')],t,w,'suave'),([('fl',.8,.05,12,'obe_t'),('le',.6,-.3,0,'obe_t')],t,'1.o.5.o.','suave2',1),([('br',.9,.05,0,'obe_a'),('ma',.7,.35,0,'obe_a')],a,'1.b.5.b.','suave2'),([('br',.8,.05,0,'obe_b'),('ma',.9,.35,0,'obe_b')],a,'1.b.5.b.','galop2',1),([],'Bb','1.b.1...','')])
def MP3(k,y,mus=0):
    y=np.atleast_2d(y);y=y-y.mean(1,keepdims=True);p=np.abs(y).max()
    if mus:g=min(.97/p,10**(-17/20)/np.sqrt((y**2).mean()))
    else:
        e=np.sqrt(np.convolve((y**2).mean(0),np.ones(2205)/2205,'same').max());g=min(.86/p,.3/e) if not k.startswith('amb') else min(.8/p,.06/np.sqrt((y**2).mean()))
    y=np.clip(y*g,-1,1)
    if not mus and not k.startswith('amb'):
        i=np.where(np.abs(y).max(0)>.002)[0];y=y[:,:min(y.shape[1],i[-1]+200)]
        if y.shape[1]<2600:y=np.pad(y,((0,0),(0,2600-y.shape[1])))
    c=lameenc.Encoder();c.set_channels(len(y));c.set_in_sample_rate(SR);c.set_bit_rate(112 if mus else 56 if k.startswith('amb') else 80);c.set_quality(2);b=c.encode((y.T*32767).astype('<i2').tobytes())+c.flush();open(f'{R}sonidos/{k}.mp3','wb').write(b);return k,len(b),y.shape[1]/SR,float(20*np.log10(np.sqrt((y**2).mean())+1e-9)),float(np.abs(y).max())
def TA(a):
    if a in MUS:return MP3(a if a[-1].isdigit() else a+'0',MUS[a](),1)
    k,i=a;return MP3(k+str(i),S[a](Z(k+str(i)),i))
if __name__=='__main__':
    os.makedirs(R+'sonidos',exist_ok=True);q=sys.argv[2].split(',') if len(sys.argv)>2 else None;l=[*MUS,*S];l=[a for a in l if not q or (a if a in MUS else a[0]) in q]
    with Pool(4) as p:
        for r in p.imap_unordered(TA,l):
            if q or r[2]>2.5:print('%s %d KB %.2f s %.1f dB %.2f'%(r[0],r[1]//1024,r[2],r[3],r[4]))
    n={}
    for k,_ in S:n[k]=n.get(k,0)+1
    n.update(menu=2,musica=11,busca=1,espera=1);json.dump(n,open(R+'sonidos.json','w'),separators=(',',':'))
