import io,sys,math,os,random
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ropa import T,P,F,E,G,ST,CLIP,DE,K
from armas import PAPEL,B,llam
from PIL import Image,ImageDraw,ImageFilter,ImageChops,ImageEnhance
import cairosvg,numpy as np
R=sys.argv[1] if len(sys.argv)>1 else 'recursos/'
Z=4
FO={'bola_c':13,'bola_m':26,'caja_c':(13,13),'caja_m':(26,26),'caja_g':(50,50),'cuna_c':13.5,'cuna_m':26.5,'bloque_m':(50,26),'bloque_g':(96,26),'tabla_c':(72,15),'tabla_m':(96,15),'tabla_g':(198,15)}
MT={'wood':('tablas',.62,1.2,(52,28,12)),'stone':('roca',.6,1.2,(38,34,32)),'ice':('hielo',.7,1.25,(38,96,140)),'metal':('chapa',.7,1.1,(30,36,44))}
def SV(a,w,h,z=3):
    s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-w/2} {-h/2} {w} {h}" width="{round(w*z)}" height="{round(h*z)}">{DE}{a}</svg>'
    return Image.open(io.BytesIO(cairosvg.svg2png(bytestring=s.encode()))).convert('RGBA')
def OBJ(m,k,n):
    q=FO[k];t,e,br,os_=MT[m];cu=k.startswith('cuna');bo=k.startswith('bola');w,h=(q,q) if not isinstance(q,tuple) else q;W,H=round(2*w),round(2*h);S=(W*Z,H*Z);r=random.Random(k+m)
    M=Image.new('L',S,0);d=ImageDraw.Draw(M)
    if bo:d.ellipse((0,0,S[0]-1,S[1]-1),fill=255)
    elif cu:d.polygon([(0,0),(S[0]-1,0),(0,S[1]-1)],fill=255)
    else:d.rounded_rectangle((0,0,S[0]-1,S[1]-1),(2 if m!='ice' else 5)*Z,fill=255)
    for i in range((0,5,11)[n]):
        L=(S[0]+S[1])*2;p=r.uniform(0,L);x,y=(p,0) if p<S[0] else (S[0],p-S[0]) if p<S[0]+S[1] else (p-S[0]-S[1],S[1]) if p<2*S[0]+S[1] else (0,p-2*S[0]-S[1]);a=r.uniform(3,6.5)*Z*min(1,h/20)
        d.polygon([(x+math.cos(g*1.05)*a*r.uniform(.6,1.1),y+math.sin(g*1.05)*a*r.uniform(.6,1.1)) for g in range(6)],fill=0)
    x=Image.open(f'{R}texturas/{t}.webp').convert('RGB');x=x.resize((round(x.width*e*Z),round(x.height*e*Z)),Image.LANCZOS)
    if m=='wood' and h>w*1.2:x=x.rotate(90,expand=True)
    I=Image.new('RGB',S);ox,oy=r.randrange(x.width),r.randrange(x.height)
    for a in range(-ox,S[0],x.width):
        for b in range(-oy,S[1],x.height):I.paste(x,(a,b))
    if m=='metal':I=Image.blend(I,Image.new('RGB',S,(118,134,152)),.62)
    I=ImageEnhance.Brightness(I).enhance(br);I=ImageEnhance.Color(I).enhance(1.25);D=ImageDraw.Draw(I,'RGBA');c=os_
    def LI(p,g,a=230):D.line([(X*Z,Y*Z) for X,Y in p],fill=c+(a,),width=round(g*Z),joint='curve')
    if m=='wood' and k.startswith('caja'):
        g=max(3.4,w*.17)
        for a in((0,0,W,g),(0,H-g,W,H),(0,0,g,H),(W-g,0,W,H)):D.rectangle([v*Z for v in a],fill=(214,160,92,95))
        LI([(g,g),(W-g,g),(W-g,H-g),(g,H-g),(g,g)],1);
        if w>20:LI([(g,H-g-g*.8),(W-g-g*.8,g)],.9);LI([(g+g*.8,H-g),(W-g,g+g*.8)],.9)
        for X in(g/2,W-g/2):
            for Y in(g/2,H-g/2):D.ellipse([(X-1)*Z,(Y-1)*Z,(X+1)*Z,(Y+1)*Z],fill=(40,30,24,255))
    elif m=='wood' and not bo and not cu:
        for X in(5,W-5):
            for Y in(h*.55,H-h*.55):D.ellipse([(X-1.1)*Z,(Y-1.1)*Z,(X+1.1)*Z,(Y+1.1)*Z],fill=(40,30,24,255))
        LI([(0,h),(W,h)],.8,150)
    elif m=='wood' and bo:
        for v in(.3,.55,.8):D.ellipse([(w-w*v)*Z,(h-h*v)*Z,(w+w*v)*Z,(h+h*v)*Z],outline=c+(130,),width=Z)
    elif m=='metal':
        s=11 if w>20 else 8
        for X in np.linspace(4,W-4,max(2,round(W/s))):
            for Y in(4,H-4):D.ellipse([(X-1.2)*Z,(Y-1.2)*Z,(X+1.2)*Z,(Y+1.2)*Z],fill=(230,236,242,220),outline=c+(255,),width=round(.5*Z))
        if h>20 and not bo and not cu:
            for a in range(-H,W,16):D.polygon([(a*Z,(H-7.6)*Z),((a+8)*Z,(H-7.6)*Z),((a+4)*Z,(H-15)*Z),((a-4)*Z,(H-15)*Z)],fill=(246,190,40,210))
    elif m=='stone' and not bo and not cu and W>60:
        for X in range(33,W-10,33):LI([(X+r.uniform(-3,3),0),(X,H)],1.1,200)
    elif m=='ice':
        for i in range(max(2,W//16)):
            X=r.uniform(2,W-4);Y=r.uniform(2,H*.6);D.line([(X*Z,Y*Z),((X+5)*Z,(Y-5)*Z)],fill=(255,255,255,190),width=round(1.3*Z))
    for i in range((0,3,6)[n]*(1 if W<70 else 2 if W<150 else 4)):
        X,Y=r.uniform(.1,.9)*W,r.choice((0,H));g=r.uniform(.8,2.3)*(1 if Y==0 else -1);p=[(X,Y)]
        for _ in range(4):g+=r.uniform(-.7,.7);X+=math.cos(g)*h*.32;Y+=math.sin(g)*h*.32;p.append((X,Y))
        D.line([(a*Z+Z,b*Z+Z) for a,b in p],fill=(255,255,255,70),width=round(1.2*Z));LI(p,1.2 if n<2 else 1.6,235)
    Q=np.asarray(M).astype(np.float32)/255;pa=np.pad(Q,Z*8)
    BL=lambda s:np.asarray(Image.fromarray((pa*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(s*Z))).astype(np.float32)[Z*8:-Z*8,Z*8:-Z*8]/255
    a=np.asarray(I).astype(np.float32);v=BL(3.4);gy=np.roll(v,-Z*2,0)-np.roll(v,Z*2,0);a=a*np.clip(.5+.62*v,0,1.1)[...,None]+(gy*150)[...,None]
    e=np.clip((.86-BL(.9))*7,0,1)[...,None];a=a*(1-e)+np.array(c,np.float32)*.55*e
    return Image.fromarray(np.dstack([np.clip(a,0,255),Q*255]).astype(np.uint8),'RGBA').resize((W,H),Image.LANCZOS)
GR=['','M-12,-6L-5,1L-9,8M8,-18L4,-11','M-12,-6L-5,1L-9,8L-2,15M8,-18L4,-11L11,-4L6,4M-14,18L-8,13']
def barril(n):
    d=B(-18,-25,36,51,4);return T(d,'#2f6fb0',0,'v')+CLIP(d,F('M-20,-10h40v19h-40z','#f6c21f')+''.join(F(f'M{x},9l8,-19h7l-8,19z','#1c1e24') for x in range(-30,30,15))+P(GR[n],'#0c1a28',1.8))+T(d,'none',1.7,None)+''.join(T(B(-19,y,38,4,2),'#3f86cc',1.1) for y in(-13.6,8.4))+T(B(-16,-27.4,32,4,1.6),'#24527f',1.2)+T(B(4,-29.4,7,3,1),K,.8)+llam(0,17,.6)
def bidon(n):
    d='M-15,-12L-9,-20L15,-20L15,17Q15,20 12,20L-12,20Q-15,20 -15,17Z';return P('M-5,-20L-5,-25L11,-25L11,-20',K,5)+P('M-5,-20L-5,-25L11,-25L11,-20','#c4262a',2.6)+T('M-19,-18L-13,-22.4L-8.6,-18L-14,-12Z','#22242c',1.2)+T(d,'#e03a2c',0)+CLIP(d,T(B(-9,-9,18,20,2),'#f7ecd2',1)+llam(0,2,1.05)+P(GR[n],'#3c0b08',1.8,'transform="scale(.8)"'))+T(d,'none',1.7,None)
def cofre(n):
    d=B(-21,-17,42,34,2.4);return T(d,'#c79a5b',0)+CLIP(d,F('M-5,-20h10v40h-10z','#e8d9b0','opacity=".9"')+F('M-22,-3.4h44v6.8h-44z','#e8d9b0','opacity=".9"')+P('M-21,-17L-14,-10M21,-17L14,-10','#7a5426',1)+P(GR[n],'#3d1f08',1.8,'transform="scale(.9)"'))+T(d,'none',1.7,None)+T(ST(0,0,10.4),'#ff4f8b',1.3)+F('M-2.6,-1.6C-2.6,-5 3,-4.8 2.8,-1.4C2.7,.4 .9,.6 .9,1.8L-1,1.8C-1.2,-.4 .9,-.6 .9,-1.7C.9,-2.7 -.7,-2.7 -.7,-1.6ZM-1.1,2.7L.9,2.7L.9,4.5L-1.1,4.5Z','#fff')
def resorte(n):
    return T(B(-28,6,56,6,2),'#8a5a33',1.4)+''.join(P(f'M{x-6},6L{x+6},2.6L{x-6},-.8L{x+6},-4',K,3.6)+P(f'M{x-6},6L{x+6},2.6L{x-6},-.8L{x+6},-4','#d9dee6',1.8) for x in(-18,-6,6,18))+T(B(-30,-12,60,8.6,4),'#59d0ff',1.6)+CLIP(B(-30,-12,60,8.6,4),''.join(F(f'M{x},-13h6v11h-6z','#f4f0e4') for x in range(-27,30,12)))+T(B(-30,-12,60,8.6,4),'none',1.6,None)
def venti(n):
    return T(B(-26,-6,52,20,3),'#9aa4b3',1.6)+''.join(P(f'M{x},0L{x},10','#4c5563',2) for x in range(-20,22,8))+T(E(0,-6,23,5),'#22242c',1.4)+''.join(G(T('M0,0C5,-3.6 13,-4 19,-1.6C14,1.8 6,2.6 0,0Z','#f6c21f',.8),0,-6,g,1) for g in(6,174))+T(E(0,-6,3.2,2),'#c4262a',1)
RA={'barril':(barril,46,68),'bidon':(bidon,46,60),'cofre':(cofre,50,42),'resorte':(resorte,68,32),'venti':(venti,60,40)}
def ONDA(c,W=404,H=220):
    S=4;I=Image.new('RGBA',(W*S//2,H*S//2),(0,0,0,0));Q=S/2;w=W-4;D=ImageDraw.Draw(I)
    for i,(a,b,co,o) in enumerate(c):
        f=lambda x:o+a*math.sin(2*math.pi*(x/w*b+i*.31))+a*.35*math.sin(2*math.pi*(x/w*b*2+i*.17));p=[(x*Q,f(x)*Q) for x in range(0,W+1,2)]
        D.polygon(p+[(W*Q,H*Q),(0,H*Q)],fill=co)
        D.line(p,fill=(255,253,244,255) if i else (255,253,244,190),width=round((3 if i else 2)*Q),joint='curve')
    return I.resize((W,H),Image.LANCZOS)
if __name__=='__main__':
    for m in MT:
        os.makedirs(f'{R}objetos/{m}',exist_ok=True)
        for k in FO:
            for n in range(3):OBJ(m,k,n).save(f'{R}objetos/{m}/{k}_{n+1}.webp',quality=86,method=6)
    os.makedirs(R+'objetos/raro',exist_ok=True)
    for k,(f,w,h) in RA.items():
        for n in range(3 if k in('barril','bidon','cofre') else 1):PAPEL(SV(f(n),w,h),4).save(f'{R}objetos/raro/{k}_{n+1}.webp',quality=90,method=6)
    os.makedirs(R+'suelo',exist_ok=True);os.makedirs(R+'ui',exist_ok=True)
    for k,c in {'agua':((7,2,(120,205,226,215),12),(6,3,(46,156,196,238),30),(5,2,(22,98,150,255),52)),'lava':((7,2,(255,214,92,255),12),(6,3,(255,140,40,255),30),(5,2,(196,42,20,255),52)),'barro':((5,2,(112,104,92,255),13),(5,3,(78,70,60,255),30),(4,2,(50,44,38,255),52))}.items():ONDA(c).save(f'{R}suelo/{k}.webp',quality=88,method=6)
    d=B(-14,-13,28,27,1.6)
    PAPEL(SV(T(d,'#c79a5b',0)+CLIP(d,F('M-4,-14h8v30h-8z','#ff4f8b')+P('M-14,-6L14,-6','#8f6430',.8)+F('M-14,-13h28v7h-28z','#dcb377')+F('M-4,-14h8v8h-8z','#ff7dab'))+T(d,'none',1.3,None)+T('M0,-13C-10,-22 -13,-13 0,-13C13,-13 10,-22 0,-13Z','#ff4f8b',1.2),34,42,3),3).save(R+'ui/caja.webp',quality=90,method=6)
    PAPEL(SV(P(E(0,0,8.4),K,4)+P('M0,-12.4L0,-5M0,12.4L0,5M-12.4,0L-5,0M12.4,0L5,0',K,4)+P(E(0,0,8.4),'#ff4f8b',2)+P('M0,-12.4L0,-5M0,12.4L0,5M-12.4,0L-5,0M12.4,0L5,0','#ff4f8b',2)+F(E(0,0,1.5),'#ff4f8b'),30,30,2.6),2).save(R+'ui/mira.webp',quality=90,method=6)
