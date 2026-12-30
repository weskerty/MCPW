import json,io,sys,math,os,random
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ropa import T,P,F,E,G,ST,DE,K
from armas import PAPEL
from PIL import Image
import cairosvg
R=sys.argv[1] if len(sys.argv)>1 else 'recursos/'
sin,cos,pi=math.sin,math.cos,math.pi
def SV(a,w,h,z):
    s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-w/2} {-h/2} {w} {h}" width="{round(w*z)}" height="{round(h*z)}">{DE}{a}</svg>'
    return Image.open(io.BytesIO(cairosvg.svg2png(bytestring=s.encode()))).convert('RGBA')
def PO(p):return 'M'+'L'.join(f'{x:.1f},{y:.1f}' for x,y in p)+'Z'
def PUA(r,n,k,s,j=.16):
    a=random.Random(s);return PO([((r if i%2 else r*k)*(1+a.uniform(-j,j))*cos(i*pi/n+a.uniform(-.06,.06)),(r if i%2 else r*k)*(1+a.uniform(-j,j))*sin(i*pi/n)) for i in range(2*n)])
def NUBE(r,s,n=9,t=0):
    a=random.Random(s);l=[]
    for i in range(n):
        g=i*2*pi/n+a.uniform(-.2,.2)+t;d=r*a.uniform(.52,.66);l.append((cos(g)*d,sin(g)*d,r*a.uniform(.36,.5)))
    return l
def puff(l,c,c2,o=1,q=None):
    s=''.join(F(E(x,y,r),q or c2) for x,y,r in l)+F(E(0,0,max(abs(x)+r*.5 for x,_,r in l)*.8),q or c2)
    return f'<g opacity="{o:.2f}">'+s+''.join(F(E(x-r*.08,y-r*.14,r*.86),c) for x,y,r in l)+F(E(0,-1,max(abs(x) for x,_,_ in l)*1.05),c)+'</g>'
def PUNTOS(r,c,s,n=26):
    a=random.Random(s);return ''.join(F(E(cos(g)*d,sin(g)*d,r*.03+r*.035*(1-d/r)),c) for g,d in ((a.uniform(0,2*pi),r*a.uniform(.15,.85)) for _ in range(n)))
def bum(f,C):
    a,b,c,d,h1,h2=C;s='';e=1-(1-min(1,f/.3))**3
    if f>.16:
        g=(f-.16)/.84;l=NUBE(118*(.62+.5*g**.6),7,11,g*.25);k=max(0,1-g*1.05)
        s+=puff([(x*1.02,y-26*g,r*(.35+.75*k)) for x,y,r in l],h1,h2,min(1,1.5*k))
    if f<.62:
        k=1 if f<.34 else 1-(f-.34)/.28;R_=138*e
        for i,(z,co) in enumerate(((1,a),(.8,b),(.56,c),(.3,d))):
            q=z*(k if i<2 else k**2)
            if q>.03:s+=F(PUA(R_*q,13-i*2,.68,int(f*20)//2*7+i),co)
        if f<.4:s+=PUNTOS(R_*.72*k,a,3)
    return s
def llama(f,s):
    a=random.Random(s);o=[a.uniform(0,6) for _ in range(5)];W=lambda i,k=1:sin(f*2*pi*k+o[i])
    def L(z,dx=0):
        h=25*z;w=16*z
        return f'M0,{21}C{-w*1.35},{21} {-w*1.3},{3+W(0)*3} {-w*.72},{-6*z+W(1)*3}C{-w*.62},{0} {-w*.4},{1} {-w*.3},{-1}C{-w*.66},{-h*.6+W(2)*2} {-w*.1+W(3)*4*z},{-h*.86} {dx+W(3)*5*z},{-h+W(4,2)*2}C{w*.1},{-h*.5} {w*.36},{-h*.5} {w*.4},{-h*.18}C{w*.62},{-h*.2} {w*.66},{-h*.34} {w*.62},{-h*.46+W(1)*2}C{w*1.1},{-4*z} {w*1.35},{21} 0,{21}Z'
    return F(L(1.05),'#d8361a')+F(L(.86),'#ff7a1c')+F(L(.6),'#ffc531')+F(L(.34),'#fff2b8')
def tel(f):
    s=''
    for i in range(5):s+=P(E(0,0,19-i*3.4),('#6a3fe0','#8f6bff','#59d0ff','#c6f3ff','#ffffff')[i],2.6,f'stroke-dasharray="{14-i*2} {5-i*.6}" transform="rotate({(f*360*(1 if i%2 else -1)*(1+i*.0)):.0f})"')
    return F(E(0,0,18),'#1c1440','opacity=".55"')+s
def aire(i):
    a=random.Random(i);w=a.uniform(11,14);h=a.uniform(3,8);return P(f'M{-w},{h*.4}C{-w*.3},{-h} {w*.5},{-h} {w},{-h*.1}C{w*1.05},{h} {w*.3},{h} {w*.45},{h*.1}','#7ea9bd',3.6)+P(f'M{-w},{h*.4}C{-w*.3},{-h} {w*.5},{-h} {w},{-h*.1}C{w*1.05},{h} {w*.3},{h} {w*.45},{h*.1}','#f4fbff',2)
def gota(r,c,c2,l=1.5,g=0):return G(F(f'M0,{-r*l}C{r*.6},{-r*.5} {r},{0} {r},{r*.35}C{r},{r*1.3} {-r},{r*1.3} {-r},{r*.35}C{-r},0 {-r*.6},{-r*.5} 0,{-r*l}Z',c)+F(E(-r*.32,r*.3,r*.22,r*.36),c2),0,0,g)
def mancha(r,c,c2,s):
    a=random.Random(s);return ''.join(F(E(cos(g)*r*.75,sin(g)*r*.75,r*a.uniform(.22,.42)),c) for g in (a.uniform(0,2*pi) for _ in range(7)))+F(E(0,0,r*.8,r*.7),c)+F(E(-r*.25,-r*.25,r*.2,r*.12),c2)
def copo(r):return ''.join(G(P(f'M0,{-r}L0,{r}M{-r*.3},{-r*.78}L0,{-r*.5}L{r*.3},{-r*.78}M{-r*.3},{r*.78}L0,{r*.5}L{r*.3},{r*.78}','#eefaff',max(.5,r*.2)),0,0,g) for g in(0,60,120))
Q={}
def AN(k,n,u,f,w,h,z,b=0,t=0,ax=0,ay=0):Q[k]=([f((i+.5)/u) for i in range(u)],[i*u//n if not t else i//t%u for i in range(n)],w,h,z,b,ax,ay)
def UN(k,a,w,h=None,z=2.6,b=0):Q[k]=([a],[0],w,h or w,z,b,0,0)
FU=('#e2331f','#ff7f1f','#ffc83a','#fff6d8','#efe6d2','#b9ab92');FI=('#7a3fd0','#ff4f8b','#ffc83a','#ffffff','#dff2f7','#8fb4c4')
AN('nube_bum',40,18,lambda f:bum(f,FU),310,310,.72,3,0,0,110);AN('nube_gris',40,18,lambda f:bum(f,FI),310,310,.62,3,0,0,110)
AN('destello',20,8,lambda f:F(PUA(56*(.4+.6*min(1,f*3)),11,.3+.2*f,int(f*8)),'#fff6d0',f'opacity="{1-f*.7:.2f}"')+F(PUA(34*(1-f),8,.5,4),'#ffffff'),120,120,1.3)
for i in range(5):
    r=(19,11,8,18,15)[i];AN(f'nubec_{i+1}',10,5,lambda f,r=r,i=i:puff(NUBE(r*(1-.25*f),i+3,7,f),'#f3ecdc','#bfb199',1-.55*f),r*2.6,r*2.6,1.9)
    if i:UN(f'humo_{i+1}',puff(NUBE(r,i+13,7),'#e9e6e0','#a9a49a',.9),r*2.6,z=2)
    AN(f'plasma_{i+1}',10,5,lambda f,r=r,i=i:F(PUA(r*1.1,9,.62,i*9+int(f*5)),'#5a35d8')+F(PUA(r*.82,8,.6,i*7+int(f*5)+1),'#59d0ff')+F(E(0,0,r*.42),'#f0fdff'),r*2.7,r*2.7,2)
UN('humo_1',puff(NUBE(19,31,7),'#e9e6e0','#a9a49a',.9),50,z=2)
for i in range(4):
    AN(f'llama_{i+1}',50,10,lambda f,i=i:llama(f,i+1),52,60,2.3,0,2)
    r=(18,11,8,17)[i];AN(f'veneno_{i+1}',15,5,lambda f,r=r,i=i:puff(NUBE(r*(.9+.1*sin(f*2*pi)),i+21,7,f*.5),'#b7d255','#6f8f2c',.92)+F(E(-r*.2,r*.1,r*.1),'#e9f7a8')+F(E(r*.3,-r*.2,r*.14),'#e9f7a8'),r*2.7,r*2.7,1.8)
    UN(f'gota_{i+1}',gota((11,9,8,6)[i],'#ffffff','#c9d8e0',1.5,(0,18,-20,8)[i]),36,44)
    UN(f'pelo_{i+1}',(G(F('M-8,0C-4,-4 4,-4 8,0C4,2.4 -4,2.4 -8,0Z','#cfd8c4')+P('M-7,0L7,0','#7d9f8d',.8),0,0,20*i) if i%2 else P('M-7,3L7,-3M-4,-1.6L-2.4,3.4M0,-3L1.4,2M3.6,-4L5,0','#f1ecd8',1.6)),22,20)
UN('acida_1',gota(6,'#9be02e','#f0ffc0',1.7),18,26);UN('acida_2',mancha(9,'#9be02e','#f0ffc0',5),28)
AN('acido',34,9,lambda f:F(E(0,1.4,8+sin(f*2*pi)*.7,6.4),'#5d9a16')+F(E(0,.4,7.4+sin(f*2*pi)*.7,5.6),'#a8e23a')+''.join(F(E(x,y-((f+o)%1)*5,r*(1-((f+o)%1)*.4)),'#ecffb0') for x,y,r,o in((-3,1,1.5,0),(2.6,2,1.9,.4),(.4,0,1.2,.7))),22,20,2.6,0,2)
for i in range(3):
    UN(f'burbuja_{i+1}',F(E(0,0,(7,11,5)[i]),'#7fe3ff','opacity=".45"')+P(E(0,0,(7,11,5)[i]),'#e8fbff',1.4)+F(E(-(7,11,5)[i]*.35,-(7,11,5)[i]*.4,(7,11,5)[i]*.2),'#fff'),28)
    UN(f'copo_{i+1}',copo((2.2,5.6,3.8)[i]),14,z=5);UN(f'barro_{i+1}',mancha((7,10,5)[i],'#7b8592','#c6ced8',i+40),30)
for i in range(6):
    UN(f'papel_{i+1}',G(F(PO([(-4,-3),(3.4,-3.8),(4.4,2.6),(-3.2,3.6)]) if i%2 else PO([(-5,-1.4),(5,-2),(4.6,1.6),(-4.6,2)]),('#e2331f','#ffc83a','#2453b8','#43a85a','#ff4f8b','#59d0ff')[i]),0,0,i*31),14,z=3.4);UN(f'aire_{i+1}',aire(i+1),38,26)
for i in range(5):UN(f'pegote_{i+1}',mancha((14,9,7,13,10)[i],'#b8692a','#f0bd86',i+60),40)
UN('chispa',F(ST(0,0,26,8,.34),'#ffb81f')+F(ST(0,0,17,8,.34),'#fff6c8'),56,z=1.8);UN('estrella_1',T(ST(0,0,12),'#ffd23f',1.6),30,z=2.6,b=2);UN('estrella_2',T(ST(0,0,8.6),'#fff3b0',1.4),24,z=2.6,b=2)
UN('zarpa_1',''.join(P(f'M{x-3},-8C{x+1},-3 {x},3 {x-2},8','#fff',1.8) for x in(-4,1,6)),20,24);UN('zarpa_2',''.join(P(f'M{x+3},-8C{x-1},-3 {x},3 {x+2},8','#ffd9d2',1.8) for x in(-5,0,4)),20,24)
AN('portal',30,10,tel,44,44,2.2)
if __name__=='__main__':
    L=[]
    for k,(fs,q,w,h,z,b,ax,ay) in Q.items():
        for i,a in enumerate(fs):
            m=SV(a,w,h,z);m=PAPEL(m,b) if b else m;x=m.getbbox() or (0,0,1,1);L.append((k,i,m.crop(x),round((w/2+ax)*z)-x[0],round((h/2+ay)*z)-x[1],z))
    L.sort(key=lambda i:-i[2].height);W=1536;x=y=h=0;S=Image.new('RGBA',(W,3000));f=[];I={}
    for k,i,m,u,v,z in L:
        if x+m.width+2>W:x=0;y+=h+2;h=0
        S.paste(m,(x,y));I[k,i]=len(f);f.append([0,x,y,m.width,m.height,u,v,z]);x+=m.width+2;h=max(h,m.height)
    S.crop((0,0,W,y+h)).save(R+'laminas/fx-0.webp',quality=82,method=6);json.dump({'n':1,'f':f,'s':{k:{'q':[I[k,j] for j in q]} for k,(_,q,*_) in Q.items()}},open(R+'laminas/fx.json','w'),separators=(',',':'));print(len(L),W,y+h)
