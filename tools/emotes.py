import sys,os,subprocess as sp,wave,math
import numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont
from concurrent.futures import ProcessPoolExecutor as PP
from scipy.signal import resample_poly
from sonidos import SR,TP,t_,Z,LP,HP,BP,EV,CU,GE,OS,SA,SU,RV,KS,GR,VOZ,SI,TO,MA,CO,MT,N_,S,BR,TB
W=320;F=24;A=sys.argv[1] if len(sys.argv)>1 else 'fotos';O=sys.argv[2] if len(sys.argv)>2 else 'emotes';LE=sys.argv[3] if len(sys.argv)>3 else 'Bungee-Regular.ttf'
G=lambda x,a,b:min(1,max(0,(x-a)/(b-a)))
E=lambda x:x*x*(3-2*x)
def GOLPES(t,l,k=9):return sum(math.exp(-(t-a)*k)*min(1,(t-a)*40) for a in l if t>=a)
def BALIDO(z,d,f,b=9,h=1):t=t_(d);return VOZ(z,d,[(0,f*.9),(.15,f*1.08),(1,f*.84)],[(0,0),(.08,1),(.8,.9),(1,0)],so=.2,fo=((700*h,1),(1500*h,.9),(2900,.5)))*(.45+.55*np.abs(np.sin(TP*b*.5*t)))
def CHANCHO(z,d):t=t_(d);return SA((BP(z.n(d),260,1500)*2+LP(OS(np.full(len(t),88.),'z'),900)*.8)*(np.sin(TP*31*t+2*np.sin(TP*5*t))>-.1)*CU(d,[(0,0),(.12,1),(.7,.8),(1,0)]),2)
def RONCA(z,d):t=t_(d);return LP(OS(np.full(len(t),74.),'z')*.9+z.n(d)*1.8,760)*(.25+.75*np.maximum(0,np.sin(TP*27*t)))*CU(d,[(0,0),(.5,.8),(.85,1),(1,0)])*2.2
RI=lambda z,n,p,f,k=1,**o:SI(z,.3,[(j*p,p*.78,f*(1-.03*j)*(1.1 if j%2 else 1),f*1.28,f*.78,1-.04*j) for j in range(n)],**o)
def LLANTO(z):return SU((0,VOZ(z,1.15,[(0,480),(.25,690),(1,360)],[(0,0),(.1,1),(.8,.8),(1,0)],vb=.07)),*[(1.25+j*.2,VOZ(z,.15,[(0,520),(1,640-30*j)],[(0,0),(.2,.8),(1,0)])) for j in range(3)],(1.9,VOZ(z,1.1,[(0,620),(.2,720),(1,330)],[(0,0),(.08,1),(.8,.8),(1,0)],vb=.08)))
def SILBO(z,d,l):f=CU(d,l);return OS(f*(1+.012*np.sin(TP*6*t_(d))))*.6*CU(d,[(0,0),(.04,1),(.92,1),(1,0)])+BP(z.n(d),1200,4200)*.05
C={
'risa2':dict(d=3,c=(335,425),w=(580,470),j=(350,470,95),tx='JA JA JA',ag=[.05+i*.17 for i in range(16)],s=lambda z:RV(RI(z,16,.17,560,ro=.35),.4,.08)),
'risa3':dict(d=3.2,c=(400,420),w=(640,520),o=[(495,255)],j=(352,520,130),tx='JE JE JE',ag=[.15+i*.42 for i in range(7)],s=lambda z:RV(RI(z,7,.42,215,ro=.5,br=24),.7,.15)),
'llanto2':dict(d=3.1,c=(376,300),w=(640,520),o=[(235,215),(517,218)],ob=.5,la=[(235,250),(517,252)],tx='BUAAA',tr=.6,ag=[1.25,1.45,1.65],s=lambda z:RV(LLANTO(z),.8,.18)),
'mareo2':dict(d=3.2,c=(262,660),w=(470,440),gi=1,es=1,tx='AY AY AY',s=lambda z:SU((0,SILBO(z,3.1,[(j/12,760+(330 if j%2 else -240)*(1-j/16)) for j in range(13)])),*[(j*.37+.1,OS(GE(.09,2300,3400))*EV(.09,.004,30)*.35) for j in range(8)])),
'verguenza2':dict(d=2.9,c=(590,612),w=(860,520),tx='QUE VERGUENZA',tb=.62,s=lambda z:RV(SU(*[(j*.42,BR(N_(n),.5 if j<3 else 1.3,.02 if j<3 else .07)) for j,n in enumerate((58,57,56,53))]),.7,.18)),
'bien2':dict(d=2.4,c=(441,425),w=(760,500),j=(433,470,60),tx='BIEN AHI',ag=[.25,.55],br=1,s=lambda z:RV(SU((0,MA(N_(79),.5,z)),(.12,MA(N_(84),.9,z)),(.25,SI(z,.3,[(0,.14,480,540,500,.8),(.3,.45,700,790,720,1)]))),.5,.15)),
'alivio2':dict(d=3,c=(353,374),w=(560,470),tx='UFFF',le=1,s=lambda z:SU((0,BP(z.n(.7),900,3800)*CU(.7,[(0,0),(.8,.6),(1,0)])),(.75,BP(z.n(1.9),380,2100)*CU(1.9,[(0,0),(.1,1),(1,0)])*1.9+VOZ(z,1.9,[(0,300),(1,150)],[(0,0),(.08,.6),(1,0)])))),
'ojos2':dict(d=2.9,c=(474,387),w=(520,400),j=(445,470,60),tx='AJA... SEGURO',mj=(.5,1.9),s=lambda z:RV(SU((.45,BALIDO(z,1.35,300,8,.9)),(2.1,TB('kick',z)*.7),(2.22,TB('snare',z)*.6),(2.4,TB('plato',z)[:int(.45*SR)]*.6)),.4,.08)),
'burla2':dict(d=2.8,c=(455,520),w=(660,560),j=(355,620,110),tx='BEEEEE',tr=.35,mj=(.1,2.4),tl=1,s=lambda z:RV(BALIDO(z,2.5,470,13),.35,.08)),
'burla3':dict(d=2.6,c=(440,350),w=(640,430),o=[(428,423)],ob=.55,og=[.1,.65,1.2,1.5,1.8],tx='OINK OINK',ag=[.1,.65,1.2,1.5,1.8],s=lambda z:RV(SU(*[(a,CHANCHO(z,b)) for a,b in((.1,.42),(.65,.42),(1.2,.24),(1.5,.24),(1.8,.6))]),.3,.06)),
'malvado2':dict(d=3.3,c=(507,335),w=(640,250),br_=1,os=1,o=[(422,343),(584,340)],ob=.25,go=[(422,343),(584,340)],tx='YA VAS A VER',tb=.6,ag=[.05,.5,.95],s=lambda z:RV(SU(*[(o,(BR(N_(n),d)+BR(N_(n-12),d)+BR(N_(n+6),d)*.7)*.8+0) for o,n,d in((.05,43,.32),(.5,43,.32),(.95,42,1.6))],(1.6,RI(z,7,.2,190,ro=.6,br=36)*1.1)),1.1,.25)),
'sueno2':dict(d=3.6,c=(512,430),w=(720,560),re=1,zz=1,s=lambda z:RV(SU((0,RONCA(z,1.15)),(1.2,SILBO(z,.55,[(0,900),(.3,1500),(1,700)])*.35),(1.85,RONCA(z,1.15)),(3.05,SILBO(z,.5,[(0,900),(.3,1500),(1,700)])*.35)),.4,.08)),
'estrella2':dict(d=2.8,c=(545,285),w=(570,470),o=[(415,220),(717,225)],ob=.75,op=(.3,.9),br=1,tx='GUAAAU',ag=[.9],s=lambda z:RV(SU((0,VOZ(z,1.5,[(0,300),(.5,820),(1,430)],[(0,0),(.15,1),(.8,.8),(1,0)],vb=.015)),*[(.5+j*.11,TO(N_(84+n),.6,7)*.4) for j,n in enumerate((0,4,7,12,16,19,24,19,24,28))]),.8,.25)),
'duda2':dict(d=2.9,c=(742,345),w=(760,430),o=[(660,305),(811,305)],ob=.3,op=(1.1,1.5),in_=1,tx='MMM...?',s=lambda z:RV(SU((.05,KS(N_(45),.6,z)*.8),(.4,KS(N_(48),.6,z)*.8),(.75,KS(N_(44),.7,z)*.8),(1.15,VOZ(z,1.1,[(0,260),(.45,240),(1,470)],[(0,0),(.12,1),(.85,.9),(1,0)],fo=((420,1),(900,.35),(2300,.1)),so=.05))),.5,.12)),
'susto3':dict(d=2.6,c=(367,441),w=(760,210),o=[(304,436),(428,439)],ob=.6,op=(.35,.6),sa=(.35,.6),tr=1.2,tx='AAAAAH',ta=.55,s=lambda z:RV(SU((0,KS(N_(33),.4,z)),(.42,sum(OS(np.full(int(1.6*SR),N_(n)*1.),'z') for n in(88,89,94))*.22*CU(1.6,[(0,0),(.01,1),(.5,.7),(1,0)])*(1+.4*np.sin(TP*13*t_(1.6)))),(.5,VOZ(z,1.5,[(0,820),(.12,1250),(.8,1150),(1,700)],[(0,0),(.04,1),(.85,.95),(1,0)],vb=.05))),.6,.18)),
}
def TXT(t,m):
    z=60
    while True:
        f=ImageFont.truetype(LE,z);b=f.getbbox(t,stroke_width=max(3,z//9))
        if b[2]-b[0]<=m or z<14:return f,z,b
        z-=1
def ESTRELLA(d,x,y,r,a,c):d.polygon([(x+(r if i%2==0 else r*.42)*math.cos(a+i*math.pi/5),y+(r if i%2==0 else r*.42)*math.sin(a+i*math.pi/5)) for i in range(10)],fill=c,outline=(40,25,0,255))
def HACE(k):
    q=C[k];D=q['d'];I=cv2.imread(f'{A}/{k}.jpg').astype('f4');h,w=I.shape[:2];z=Z('emo'+k);X,Y=np.meshgrid(np.arange(W,dtype='f4'),np.arange(W,dtype='f4'));S_=2
    X=np.arange(W*S_,dtype='f4')/S_;X,Y=np.meshgrid(X,X);T=TXT(q['tx'],W-16) if q.get('tx') else None;ga=[(z.u(0,1),z.u(-6,6)) for _ in range(12)]
    p=sp.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{W}','-r',str(F),'-i','-','-an','-c:v','libx264','-qp','0','-preset','ultrafast',f'/tmp/{k}_v.mp4'],stdin=sp.PIPE)
    for n in range(int(D*F)):
        t=n/F;u=E(G(t,0,D*.8));ag=GOLPES(t,q.get('ag',[]),7)
        if 'sa' in q:u=E(G(t,*q['sa']))
        zo=q['w'][0]+(q['w'][1]-q['w'][0])*u;zo*=1-.07*ag
        if q.get('re'):zo*=1+.03*math.sin(TP*t/1.85-1)
        an=0
        if q.get('gi'):an=.5*math.sin(t*3.1)+t*.35
        if q.get('in_'):an=-.42*E(G(t,1.05,1.5))
        if k in('risa2','risa3'):an=.1*math.sin(t*TP/(.34 if k=='risa2' else .84))
        if q.get('tl'):an=.12*math.sin(t*11)
        tr=q.get('tr',0)*(G(t,*q['sa']) if 'sa' in q else 1)*zo/W*2;cx=q['c'][0]+tr*math.sin(t*61);cy=q['c'][1]+tr*math.cos(t*73)-ag*zo*.02
        a=(X-W/2)*zo/W;b=(Y-W/2)*zo/W;mx=cx+a*math.cos(an)-b*math.sin(an);my=cy+a*math.sin(an)+b*math.cos(an)
        if q.get('gi'):
            r=np.sqrt((X-W/2)**2+(Y-W/2)**2)/W;g=1.1*math.sin(t*2.4)*np.clip(1-r*1.9,0,1)**2;dx,dy=mx-cx,my-cy;mx=cx+dx*np.cos(g)-dy*np.sin(g);my=cy+dx*np.sin(g)+dy*np.cos(g)
        if 'j' in q:
            jx,jy,jr=q['j'];m=ag*.5 if 'mj' not in q else (G(t,q['mj'][0],q['mj'][0]+.1)*(1-G(t,q['mj'][1]-.15,q['mj'][1]))*(.6+.4*math.sin(t*TP*(8 if k=='ojos2' else 13))));m=min(1,m)*jr*.5
            yy=my-jy;f=np.exp(-((mx-jx)/jr)**2)*np.where(yy>0,np.exp(-(yy/(jr*1.5))**2),np.exp(-(yy/(jr*.25))**2));my=my-m*f
        B=q.get('ob',.4)*(E(G(t,*q['op'])) if 'op' in q else GOLPES(t,q['og'],6) if 'og' in q else E(G(t,0,.6)) if 'o' in q else 0);ro=zo*.13 if len(q.get('o',[]))>1 else zo*.17
        for ox,oy in q.get('o',[]):
            dx,dy=mx-ox,my-oy;f=np.exp(-(dx*dx+dy*dy)/(ro*ro));e=1-min(.8,B)*f*.62;mx=ox+dx*e;my=oy+dy*e
        m=cv2.remap(I,mx.astype('f4'),my.astype('f4'),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT_101);m=cv2.resize(m,(W,W),interpolation=cv2.INTER_AREA)
        if q.get('os'):m=m*(1-.45*u)*np.array([.85,.8,1.12],'f4')
        if q.get('br'):m=m*(1+.12*ag)
        if q.get('os') or 'sa' in q:
            r=((np.arange(W)-W/2)/W)**2;m*=(1-1.1*(u if 'sa' in q or 1 else 0)*(r[:,None]+r[None])[...,None])
        im=Image.fromarray(np.clip(m,0,255).astype('u1')[...,::-1]).convert('RGBA').resize((W*2,W*2));L=Image.new('RGBA',im.size);d=ImageDraw.Draw(L)
        def P(x,y):
            dx,dy=(x-cx)*W/zo,(y-cy)*W/zo;return((W/2+dx*math.cos(an)+dy*math.sin(an))*2,(W/2-dx*math.sin(an)+dy*math.cos(an))*2)
        for ox,oy in q.get('la',[]):
            x,y=P(ox,oy)
            for i,(f,v) in enumerate(ga[:7]):
                g=((t*1.15+f+i/7)%1);R=13+9*g;yy=y+g*330;xx=x+v*2+(x-W)*.25*g
                if t>.25:d.polygon([(xx,yy-R*2),(xx+R,yy),(xx-R,yy)],fill=(120,205,255,235));d.ellipse((xx-R,yy-R*.7,xx+R,yy+R*1.3),fill=(120,205,255,235));d.ellipse((xx-R*.5,yy-R*.1,xx-R*.05,yy+R*.5),fill=(255,255,255,235))
        if q.get('go'):
            v=E(G(t,.9,1.4))
            for ox,oy in q['go']:
                x,y=P(ox,oy)
                for R,al in((62,30),(42,45),(26,70)):d.ellipse((x-R,y-R*.7,x+R,y+R*.7),fill=(255,40,30,int(al*v)))
        if q.get('es'):
            for i in range(5):
                g=t*4+i*TP/5;x=W+math.cos(g)*W*.8;y=95+math.sin(g)*46;ESTRELLA(d,x,y,30+8*math.sin(g),g*1.5,(255,215,50,255))
        if q.get('br') and k=='estrella2':
            for i,(f,v) in enumerate(ga):
                g=(t*1.4+f)%1;x=(i*97+31)%600+20;y=(i*163+47)%430+30;R=30*math.sin(g*math.pi)*G(t,.4,.9)
                if R>3:ESTRELLA(d,x,y,R,f*6,(255,240,150,240))
        if q.get('zz'):
            f=ImageFont.truetype(LE,1)
            for i in range(4):
                g=((t/1.85+i/4)%1);R=int(34+62*g);f=ImageFont.truetype(LE,R);d.text((330+150*g+18*math.sin(g*9+i),330-300*g),'Z',font=f,fill=(255,255,255,int(255*min(1,(1-g)*3,g*6))),stroke_width=max(2,R//10),stroke_fill=(20,30,70,int(255*min(1,(1-g)*3,g*6))))
        if q.get('le') and t>.75:
            for i,(f,v) in enumerate(ga[:6]):
                g=((t-.75)*.9+f)%1;x=W+(1 if i%2 else -1)*(70+g*230);y=370+v*9;R=16+40*g;d.ellipse((x-R,y-R*.7,x+R,y+R*.7),fill=(255,255,255,int(150*(1-g))))
        if T and t>=q.get('ta',.12):
            f,s,bb=T;e=t-q.get('ta',.12);sc=2*min(1,.4+e*6)*(1+.09*ag+.12*math.exp(-e*9)*math.sin(e*40));f=ImageFont.truetype(LE,max(8,int(s*sc)));mv=q.get('tr',0)*5
            d.text((W+mv*math.sin(t*50),W*2-34+mv*math.cos(t*57)),q['tx'],font=f,anchor='ms',fill=(255,255,255,255),stroke_width=max(4,int(s*sc/9)),stroke_fill=(0,0,0,255))
        im.alpha_composite(L);p.stdin.write(np.asarray(im.convert('RGB').resize((W,W),Image.LANCZOS))[...,::-1].tobytes())
    p.stdin.close();p.wait()
    y=q['s'](z);y=np.concatenate((y,np.zeros(int(D*SR))))[:int(D*SR)];y*=np.minimum(1,(len(y)-np.arange(len(y)))/(.12*SR));y/=np.abs(y).max()/.9
    with wave.open(f'/tmp/{k}.wav','wb') as f:f.setnchannels(1);f.setsampwidth(2);f.setframerate(SR);f.writeframes((y*32767).astype('<i2').tobytes())
    sp.run(['ffmpeg','-v','error','-y','-i',f'/tmp/{k}_v.mp4','-i',f'/tmp/{k}.wav','-c:v','libx264','-profile:v','main','-pix_fmt','yuv420p','-preset','veryslow','-crf','27','-af','loudnorm=I=-15:TP=-1.5:LRA=11,aresample=44100','-c:a','aac','-ac','1','-b:a','72k','-map_metadata','-1','-movflags','+faststart',f'{O}/{k}.mp4'],check=True);return k
if __name__=='__main__':
    os.makedirs(O,exist_ok=True)
    with PP(4) as p:print(*p.map(HACE,sys.argv[4:] or C))
