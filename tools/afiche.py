import io,sys,math,os,random
A=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,A)
from ropa import F,E,G,ST,P
from efectos import PUA,mancha
from armas import PAPEL
from PIL import Image,ImageDraw,ImageFilter,ImageFont,ImageEnhance,ImageChops
import cairosvg,numpy as np
R=sys.argv[1] if len(sys.argv)>1 else 'recursos/'
RO,AM,CE,VE,PA,TI='#ff3d81','#ffd400','#19c2d8','#3ecf6a','#f4efe2','#16161a'
def SV(a,w,h):return Image.open(io.BytesIO(cairosvg.svg2png(bytestring=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{a}</svg>'.encode()))).convert('RGBA')
def PJ(n,h,g=0):
    m=Image.open(f'{A}/afiche/{n}.webp').convert('RGBA');m=m.resize((round(m.width*h/m.height),h),Image.LANCZOS);return m.rotate(g,expand=True,resample=Image.BICUBIC) if g else m
def SOMBRA(S,m,x,y,b=8,o=120,d=(6,10)):
    q=Image.new('RGBA',S.size);k=Image.new('L',S.size);k.paste(m.getchannel('A'),(x+d[0],y+d[1]));q.putalpha(k.filter(ImageFilter.GaussianBlur(b)).point(lambda v:v*o//255));S.alpha_composite(q);t=Image.new('RGBA',S.size);t.paste(m,(x,y));S.alpha_composite(t)
def CHORRO(x,y,r,c,s,g=5):
    a=random.Random(s);return G(mancha(r,c,c,s),x,y)+''.join(F(E(x+math.cos(t)*d,y+math.sin(t)*d,a.uniform(1,r*.05)),c) for t,d in ((a.uniform(0,6.3),r*a.uniform(1,1.7)) for _ in range(40)))+''.join(P(f'M{x+k},{y+r*.4}L{x+k},{y+r*a.uniform(1,1.9)}',c,r*a.uniform(.05,.1)) for k in (a.uniform(-r*.6,r*.6) for _ in range(g)))
def BORDE(w,h,s,j=5,b=9):
    r=np.random.default_rng(s);N=4*(w+h);n=np.convolve(r.normal(0,1,N+40),np.ones(9)/3,'same')[20:N+20]*j*.5+np.convolve(r.normal(0,1,N+40),np.ones(41)/9,'same')[20:N+20]*j*.5;p=[];i=0
    for x in range(b,w-b,3):p.append((x,b+n[i]));i+=1
    for y in range(b,h-b,3):p.append((w-b+n[i],y));i+=1
    for x in range(w-b,b,-3):p.append((x,h-b+n[i]));i+=1
    for y in range(h-b,b,-3):p.append((b+n[i],y));i+=1
    return p
def PAPELON(w,h,s,c=(244,239,226),b=9,j=5):
    Q=2;m=Image.new('L',(w*Q,h*Q));ImageDraw.Draw(m).polygon([(x*Q,y*Q) for x,y in BORDE(w,h,s,j,b)],fill=255);m=m.resize((w,h),Image.LANCZOS)
    i=Image.new('L',(w*Q,h*Q));ImageDraw.Draw(i).polygon([(x*Q,y*Q) for x,y in BORDE(w,h,s+9,j,b+4)],fill=255);i=i.resize((w,h),Image.LANCZOS)
    r=np.random.default_rng(s);n=r.normal(0,2.2,(h,w))+np.asarray(Image.fromarray((r.random((h//9+2,w//9+2))*255).astype('u1')).resize((w,h),Image.BICUBIC),'f4')/255*7-3.5
    k=np.asarray(i,'f4')[...,None]/255;a=(np.array([255,254,250])*(1-k)+np.array(c)*k)+n[...,None]
    return Image.fromarray(np.dstack([np.clip(a,0,255),np.asarray(m)]).astype('u1'),'RGBA')
def ICONO(S,z=1,fo=True):
    T=S*2;I=Image.new('RGBA',(T,T),AM if fo else (0,0,0,0));u=T/512
    I.alpha_composite(SV((f'<rect width="{T}" height="{T}" fill="{AM}"/>'+''.join(F(E(x*u,y*u,(3+y/70)*u),'#f0b400') for x in range(0,520,26) for y in range(13*(x//26%2),520,26)) if fo else '')+f'<g transform="translate({256*u} {262*u}) scale({u*z})">'+F(PUA(236,15,.74,8,.12),TI)+F(PUA(214,15,.74,8,.12),RO)+F(PUA(150,13,.72,3,.12),CE,'opacity=".95"')+'</g>',T,T))
    m=Image.open(A+'/afiche/cabeza.webp').convert('RGBA');m=m.crop((0,0,m.width,round(m.height*.56)));h=round(400*u*z);m=m.resize((round(m.width*h/m.height),h),Image.LANCZOS)
    q=Image.new('RGBA',(T,T));x,y=round(256*u-m.width*.49),round(262*u-h*.5);q.paste(m,(x,y));k=Image.new('L',(T,T));ImageDraw.Draw(k).ellipse((round((256-206*z)*u),round((262-330*z)*u),round((256+240*z)*u),round((262+206*z)*u)),fill=255);q.putalpha(ImageChops.multiply(q.getchannel('A'),k));SOMBRA(I,PAPEL(q,round(7*u)),0,0,round(6*u),150,(round(4*u),round(7*u)))
    return I.resize((S,S),Image.LANCZOS)
def MURO(W,H,s=1):
    t=Image.open(R+'texturas/ladrillo.webp').convert('RGB');t=t.resize((t.width*3//4,t.height*3//4),Image.LANCZOS);I=Image.new('RGB',(W,H))
    for x in range(0,W,t.width):
        for y in range(0,H,t.height):I.paste(t,(x,y))
    I=ImageEnhance.Color(I).enhance(.55);I=ImageEnhance.Brightness(I).enhance(.62).convert('RGBA');M=np.asarray(I,'f4').copy();B=M[...,:3].mean(2,keepdims=True)/90
    def PIN(a,o):
        nonlocal M
        q=np.asarray(SV(a,W,H),'f4');k=q[...,3:]/255*o;M[...,:3]=M[...,:3]*(1-k)+q[...,:3]*np.clip(.35+.65*B,.2,1.15)*k
    PIN(CHORRO(W*.16,H*.3,150,RO,3)+CHORRO(W*.86,H*.22,170,CE,5)+CHORRO(W*.8,H*.86,150,AM,8,0)+CHORRO(W*.1,H*.9,130,VE,2,0),.9)
    PIN(F(ST(W*.5,H*.47,H*.62,5,.46,-84),AM,'opacity=".32"')+P(ST(W*.13,H*.62,74,5,.45,-70),PA,9)+P(f'M{W*.83},{H*.55}l46,-70l46,70M{W*.83+8},{H*.55-14}l76,0',PA,9)+P(f'M{W*.9},{H*.62}c50,-40 90,40 30,70c-60,20 -70,-50 -30,-70',RO,9),.8)
    return Image.fromarray(np.clip(M,0,255).astype('u1'),'RGBA')
if __name__=='__main__':
    os.makedirs(R+'pwa',exist_ok=True)
    for n,s,z in(('icono-512',512,1),('icono-192',192,1),('favicon-48',48,1.12)):
        i=ICONO(max(s,192),z,False).resize((s,s),Image.LANCZOS);i.save(f'{R}pwa/{n}.png',optimize=True)
    ICONO(512,.78).convert('RGB').save(R+'pwa/maskable-512.png',optimize=True);ICONO(360,.94).convert('RGB').resize((180,180),Image.LANCZOS).save(R+'pwa/apple-180.png',optimize=True)
    Image.open(R+'pwa/favicon-48.png').save(R+'../favicon.ico',sizes=[(48,48),(32,32),(16,16)])
    MURO(1280,960).convert('RGB').save(R+'ui/fondo.webp',quality=70,method=6)
    PAPELON(360,360,4).save(R+'ui/papel.webp',quality=82,method=6)
    PAPELON(240,96,6,(255,212,0),6,4).save(R+'ui/etiqueta.webp',quality=82,method=6)
    q=Image.new('RGBA',(150,44));d=ImageDraw.Draw(q);p=[(0,3),(4,8),(0,13),(5,19),(0,25),(4,31),(0,38),(3,43),(147,42),(150,36),(145,30),(150,24),(146,18),(150,12),(146,7),(150,2)];d.polygon(p,fill=(250,240,190,205))
    for x in range(8,146,9):d.line((x,3,x-2,42),fill=(255,255,240,60),width=2)
    q.save(R+'ui/cinta.webp',quality=85)
