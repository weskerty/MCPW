import re
NB={'c':0,'d':2,'e':4,'f':5,'g':7,'a':9,'b':11}
def NO(t,co):
    r=[];o=0;q=4;d=1.;C=[c.split() for c in t.split('|') if c.strip()]
    for i,c in enumerate(C):
        for x in c:
            n,s,e,l=re.fullmatch(r'([a-gr])([#b]?)(\d?)(?:/([\d.]+))?',x).groups();q=int(e) if e else q;d=float(l) if l else d
            if n!='r':r.append((o,12*(q+1)+NB[n]+{'#':1,'b':-1,'':0}[s],d))
            o+=d
        if abs(o-(i+1)*co)>1e-6:raise ValueError('Error Compas %d %s'%(i+1,' '.join(c)))
    return r,len(C)
P={}
P['can_s1']='a4/2 e5 e f# | e d d f# | g b d6 b5 | b a a/4 | b/2 c#6 c# b5 | a d d f# | f# e f# e | f# e f# e'
P['can_s2']=P['can_s1'].rsplit('|',1)[0]+'| e d d/4'
P['can_t']='f#6/4 d | b5 a | a6/2 e f# g | f# e d/4 | f# d | b5 a | g#/2 a b c#6 | e d d/4'
P['can_f']='d6/2 a5 c#6 a5 | d6 a5 c#6 a5 | d6 a5 c#6 a5 | d6 a5 c#6 a5 | d6/3 d/1 d/3 d/1 | d/3 d/1 d/3 d/1 | d/4 d | r/8'
P['can_u']='g5/8 | a/2 c6 b5 a | d6/4 d | d/2 e b5 c6 | a5/4 a | a/2 c6 b5 a | g g6 f# e | d c b5 a | g/8 | a/2 c6 b5 a | d6/4 d | d/2 e b5 c6 | a5/4 a | a/2 c6 b5 a | g d a b | g/4 d'
P['tur_a']='c5/2 r d/1 c b4 c5 | e/2 r f/1 e d# e | b a g# a b a g# a | c6/4 a5/2 c6 | b5 a g a | b a g a | b a g f# | e/4 b4/1 a g# a'
P['tur_a2']=P['tur_a'].rsplit('|',1)[0]+'| e/4 e/2 f'
P['tur_b']='g5/2 g a/1 g f e | d/4 e/2 f | g g a/1 g f e | d/4 c/2 d | e e f/1 e d c | b4/4 c5/2 d | e e f/1 e d c | b4/4 b/1 a g# a'
P['tur_c']='c5/2 r d/1 c b4 c5 | e/2 r f/1 e d# e | b a g# a b a g# a | c6/4 a5/2 b | c6 b5 a g# | a e f d | c/4 b4/3 a/.5 b | a/4 e5/2 f'
P['tur_c2']=P['tur_c'].rsplit('|',1)[0]+'| a4/4 a5/2 b'
P['tur_r']='c#6/4 a5/2 b | c#6 b5 a g# | f# g# a b | g# e a b | c#6/4 a5/2 b | c#6 b5 a g# | f# b g# e | a/4 a/2 b'
P['tur_r2']=P['tur_r'].rsplit('|',1)[0]+'| a/4 c#6/1 d c# b5'
P['tur_r3']=P['tur_r'].rsplit('|',1)[0]+'| a/4 a/4'
P['tur_m']='a5/1 b a g# f# a g# f# | e# f# g# e# c# d# e# c# | f# e# f# g# a g# a b | c#6 b#5 c#6 b#5 c#6 d c# b5 | a b a g# f# a g# f# | e f# g# e c# d# e c# | d# e f# d# b#4 c#5 d# b#4 | c#5/4 c#6/1 d c# b5'
P['tur_m2']=P['tur_m'].rsplit('|',1)[0]+'| c#5/4 a5/2 b'
P['tur_i']='r/8 | r/4 b4/1 a g# a'
P['mir_a']='d5/1 c# d c# d/2 c# | e d/.5 f# a d6 f#/4 | g/1 f# g f# e d a5 f# | d/4 c#6 | b5/1 b4 b b b/2 a | b5/1 b4 b b b/2 a | d6/1 d5 d d d c# e d | d c# b4 a g5/2 e/.5 c# g4 e'
P['mir_b']='d5/1 c# d c# d/2 c# | e d/.5 f# a d6 f#/4 | g/1 f# g f# e d a5 f# | d/4 c#6 | b5/1 b4 b b b/2 a | d6/1 d5 d d d/2 c# | f#6/1 f#5 f# f# f# e f# e | a g# a g# b a b a'
P['mir_f']=P['mir_a'].split('| d6')[0]+'| d5/2 bb4/.5 d5 e d bb/2 a4/.5 c#5 e c# | a/2 d/.5 f# a d d6/3 d4/1'
P['mir_h']='g4/6 e/2 | b#3 c#4 f#/3 e/1 | e/6 c#/2 | a3 b d4/3 c#/1 | c#/8 | a3/4 e/2 r | r/8 | e4/.5 d c# b3 a g f# e e d c# b2 a g f# e'
P['mir_h2']='b5/1 a b a b a b a |'*4+'b a b4 a b a b a | b a b a b a b c#5 | a4 b b# c#5 a4 b b# c#5 | r/8'
P['mir_m']='f#4/1 f# f# g# a a a b | c#5 c# c# d c# c# c# b4 | a a a b a a a g# | f# f# f# g# f# f# f# g#'
P['mir_m2']=P['mir_m'].rsplit('|',1)[0]+'| f# f# f# g# f# a c#5 e#'
P['cis_a']='r/2 a4 a a a/3 g#/.5 a b/2 a | g# b b b b/3 a/.5 b c#5/2 b4 | a c#5 f# e# c#/8 | c#/2 c# f# e# c#/8'
P['cis_a2']='r/2 f#4 f# f# f#/3 e#/.5 f# g#/2 f# | e# g# g# g# g#/3 f#/.5 g# a/2 g# | f# f# a g# e#/8 | f#/2 f# a g# e#/8'
K='| b4/2 c#5/4 d a#4 b/2 | b/2 b b b b b e5/1 d c# b4 '
P['cis_b']='r/2 c#5 c# c# c# c# f#/1 e d c# '+K+'| a4/2 e5 g#/1 f# e d c#/2 g# b/1 a g# f# | e/2 c# c# c# c# c# f#/1 e d c# '+K+'| a4/2 e c#/1 d# e e# f#/2 c# a3/1 a# b b#'
P['cis_c']='c#4/2 c#5 c# c# c# c# f#/1 e d c# '+K+'| a4/2 e5 g#/1 f# e d c#/2 g# b/1 a g# f# | e/2 c# c# c# c# c# f#/1 e d c# '+K+'| a4/2 f# g#/1 a b b# c#5/2 c#4 d/1 d# e e#'
P['cis_f']='f#4/2 f#5 f# f# f#/8'
P['mon_i']='r/8 | r/8 | r/8 | r/4 e4/2 f#'
M='a4/2 a a a | f# e c# e | a/8 | r/4 a/2 b | c#5 c# c# c# | e c# b4 a | b/8 | r/4 e5/2 e | c# c# c# c# | b4 a a a | d d d d | b a g# f# | e e e e | c#5 b4 f# g# | a/8 | '
P['mon_a']=M+'a/4 e/2 f#'
P['mon_f']=M+'a/8'
P['pue_a']='c5/3 d/1 c/2 bb4 | a bb c5/4 | g4/2 a bb/4 | a/2 bb c5/4 | c/3 d/1 c/2 bb4 | a bb c5/4 | g4/4 c5 | a4/2 f/6'
P['mar_a']='bb3/4 bb/3 bb/1 bb/8 | bb/4 bb/3 bb/1 bb/8 | bb/4 bb/3 bb/1 bb/4 db4/3 c/1 | c/3 bb3/1 bb/3 bb/1 bb/8 | db4/4 db/3 db/1 db/4 f/3 eb/1 | eb/3 db/1 db/3 db/1 db/8 | bb/3 ab/1 gb/3 f/1 f/4 db | bb/3 ab/1 gb/3 f/1 f/4 db'
P['mar_b']='bb3/4 bb/3 bb/1 bb/4 db4/3 c/1 | c/3 bb3/1 bb/3 bb/1 bb/8 | bb5/3 ab/1 gb/3 f/1 f/4 db | bb5/3 ab/1 gb/3 f/1 f/4 db'
P['mar_t']='f5/8 gb/2 f eb db | c/4 bb ab/8 | gb/8 ab/2 gb f eb | db/4 db6 ab5/8 | f/8 gb/2 f eb d | eb d eb f gb bb4 f5 eb | db/6 bb4/2 bb5 ab gb ab4 | eb5/8 db/4 r/4'
P['bod_a']='f4/4 bb/3 bb/1 | bb/6 r/2 | f/4 c5/3 a4/1 | bb/6 r/2 | f/4 bb/3 eb5/1 | eb/4 d/3 c/1 | bb4/4 a/3 bb/1 | c5/6 r/2 | f4/4 bb/3 bb/1 | bb/6 r/2 | f/4 c5/3 a4/1 | bb/6 r/2 | f/4 bb/3 d5/1 | f/4 d/3 bb4/1 | g/4 c5/3 d/1 | bb4/6 r/2'
P['obe_a']='bb4/2 r eb5 r/1 d | c/2 g f bb4 | eb5 d c bb4 | d5/4 c/2 r | bb4 r eb5 r/1 d | c/2 g f bb | g f eb d | c d bb4 r'
P['obe_b']='bb4/1 d5 c bb4 eb5/3 d/1 | c/2 g f/3 d/1 | eb/2 d c bb4 | d5/4 c/2 r | bb4/1 d5 c bb4 eb5/3 d/1 | c/2 g f bb | g f eb d | c d bb4 r'
P['obe_t']='a4/4 bb | b c5 | e d/3 bb4/1 | a/4 g | d5/6 d4/1 e | g f e f bb a g# a | d5/6 d4/1 e | g f e f bb a g# a'
