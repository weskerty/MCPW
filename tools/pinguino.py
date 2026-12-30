import sys,json,cv2,numpy as np
from PIL import Image,ImageDraw,ImageFilter
F,M,R=sys.argv[1:4]
X=(48,423,946,1807)
m=Image.open(F).convert('RGB').crop(X);k=Image.open(M).getchannel('A').crop(X);W,H=m.size
def POL(p,b=1.2,s=(W,H)):
    q=Image.new('L',(s[0]*2,s[1]*2));ImageDraw.Draw(q).polygon([(x*2,y*2) for x,y in p],fill=255);return q.resize(s,Image.LANCZOS).filter(ImageFilter.GaussianBlur(b))
def POR(a,b):return Image.fromarray((np.asarray(a,'f4')*np.asarray(b,'f4')/255).astype('u1'))
k=np.asarray(k).copy();k[np.asarray(POL([(560,5),(640,10),(700,70),(690,110),(640,112),(540,80)]))>40]=255
k=Image.fromarray(k).point(lambda v:max(0,min(255,int((v-50)*1.6))))
a=np.asarray(m,'f4')/255
L=a.mean(2,keepdims=True);a=np.where(L>.42,1-(1-a)*.62,a**.9*1.12);a=np.clip(a+(a-a.mean(2,keepdims=True))*.25,0,1)
P=Image.fromarray((a*255).astype('u1'))
rn=np.random.default_rng(5)
def PLUMA(w,h):
    n=Image.fromarray((rn.random((h//3+2,w//5+2))*255).astype('u1')).resize((w,h),Image.BICUBIC);n=np.asarray(n,'f4')/255
    y=np.linspace(0,1,h)[:,None];x=np.linspace(0,1,w)[None];v=.03+.06*n*n+.03*(1-abs(2*x-.6));c=np.stack([v*.95,v*.98,v*1.12],2);return Image.fromarray((np.clip(c,0,1)*255).astype('u1'))
def CAPA(q,al):q=q.copy();q.putalpha(al);return q
ALA=[(186,612),(196,575),(228,540),(275,545),(300,590),(276,690),(262,760),(246,880),(226,980),(196,1062),(160,1094),(124,1086),(122,1030),(140,900),(150,800),(160,700)]
ala=Image.new('RGB',(W,H));ala.paste(P);ala.paste(PLUMA(W,H),(0,0),POL([(150,480),(330,480),(330,612),(150,600)],14))
al=POR(POL(ALA),Image.fromarray(np.maximum(np.asarray(k),np.asarray(POL([(180,520),(310,520),(310,640),(180,640)])))))
cu=P.copy();cu.paste(PLUMA(W,H),(0,0),POL([(140,470),(318,470),(322,560),(292,650),(272,760),(256,890),(232,1000),(222,1100),(110,1110),(110,700)],7))
lu=np.zeros((H,W),'f4');cu_=np.asarray(cu,'f4');ma=np.asarray(POL([(230,980),(600,980),(520,1130),(340,1240),(230,1190)],30),'f4')[...,None]/255
g=cu_.mean(2,keepdims=True);cu=Image.fromarray(np.clip(cu_*(1-ma)+(g*1.06+np.array([6,4,0]))*ma,0,255).astype('u1'))
cuK=POR(k,POL([(300,215),(420,150),(560,150),(650,230),(720,400),(720,860),(612,1010),(548,1066),(500,1116),(360,1165),(346,1215),(286,1216),(235,1130),(200,1100),(0,1130),(0,1000),(120,1010),(120,560)]))
ca=POR(k,POL([(300,300),(340,150),(520,-20),(900,-20),(900,90),(700,180),(640,215),(645,262),(655,300),(600,330),(480,345),(380,340)],4))
pc=POR(k,POL([(270,1190),(352,1190),(420,1215),(500,1230),(500,1384),(380,1384),(270,1290)]));pl=POR(k,POL([(556,1056),(720,1090),(720,1180),(540,1180),(494,1120)]))
RE={'cabeza':(CAPA(P,ca),(505,262),7.4,.0585,.0585),'cuerpo':(CAPA(cu,cuK),(400,1080),6,.0585,.0405),'ala':(CAPA(ala,al),(236,590),7,.047,.043),'pie':(CAPA(P,pc),(318,1212),7,.062,.05),'pie2':(CAPA(P,pl),(546,1080),7,.062,.056)}
O={}
for n,(q,(px,py),z,sx,sy) in RE.items():
    b=q.getchannel('A').point(lambda v:255*(v>8)).getbbox();q=q.crop(b);w,h=round(q.width*sx*z),round(q.height*sy*z)
    A=np.asarray(q,'f4');pm=A.copy();pm[...,:3]*=A[...,3:]/255
    r=[np.asarray(Image.fromarray(pm[...,i]).resize((w,h),Image.LANCZOS)) for i in range(4)];al_=np.clip(r[3],1e-3,255);q=Image.fromarray(np.dstack([np.clip(c*255/al_,0,255) for c in r[:3]]+[np.clip(r[3],0,255)]).astype('u1'),'RGBA').filter(ImageFilter.UnsharpMask(.8,60,2))
    O[n]=(q,(px-b[0])*sx*z,(py-b[1])*sy*z,z)
    B=10;g=Image.new('L',(w+2*B,h+2*B));g.paste(q.getchannel('A'),(B,B));g=Image.fromarray(cv2.dilate(np.asarray(g),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(13,13)))).filter(ImageFilter.GaussianBlur(1.6)).point(lambda v:max(0,min(255,(v-90)*3)))
    s=Image.new('RGBA',g.size,(250,248,240,0));s.putalpha(g);O['b_'+n]=(s,O[n][1]+B,O[n][2]+B,z)
def ANI(f,z=7.4,r=9):
    s=Image.new('RGBA',(r*8*4,r*8*4));d=ImageDraw.Draw(s);f(d,r*16,z*4);return s.resize((r*8,r*8),Image.LANCZOS),r*4,r*4,z
O['ojo_c']=ANI(lambda d,o,z:(d.ellipse((o-z*1.5,o-z*1.35,o+z*1.5,o+z*1.35),fill=(16,16,20,255)),d.arc((o-z*1.2,o-z*1.5,o+z*1.2,o+z*.8),20,160,fill=(240,240,236,255),width=int(z*.34))))
O['ojo_x']=ANI(lambda d,o,z:[d.ellipse((o-z*1.7,o-z*1.6,o+z*1.7,o+z*1.6),fill=(16,16,20,255))]+[d.line((o-z*1.1*e,o-z*1.1,o+z*1.1*e,o+z*1.1),fill=(255,90,70,255),width=int(z*.55)) for e in(-1,1)])
O['ojo_g']=ANI(lambda d,o,z:(d.ellipse((o-z*1.7,o-z*1.6,o+z*1.7,o+z*1.6),fill=(250,250,246,255)),d.ellipse((o-z*.6,o-z*.7,o+z*.7,o+z*.6),fill=(14,14,18,255))))
T=512;S=Image.new('RGBA',(T,2048));x=y=h=0;f=[];s={}
for n,(q,u,v,z) in sorted(O.items(),key=lambda i:-i[1][0].height):
    if x+q.width+2>T:x=0;y+=h+2;h=0
    S.paste(q,(x,y));s[n]={'q':[len(f)]};f.append([0,x,y,q.width,q.height,round(u,1),round(v,1),z]);x+=q.width+2;h=max(h,q.height)
S=S.crop((0,0,T,y+h));S.save(R+'laminas/pj-0.webp',quality=92,method=6);json.dump({'n':1,'f':f,'s':s},open(R+'laminas/pj.json','w'),separators=(',',':'));print(S.size)
