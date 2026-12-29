import math,subprocess,os,glob
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
PET,PET2,OR,W,INK,CL='#1e4f91','#6f97cf','#f3b200','#ffffff','#1b2a4e','#b9cfec'
# B = densidad de dos modas girada sobre su eje. Lienzo 100x100
def g(y,m,s,p=2.5):return math.exp(-abs((y-m)/s)**p)
def dens(y):return 1-(1-.84*g(y,30.5,14.9))*(1-1.0*g(y,67,16.6))
X0,A=33.4,49
def curva(n=120,a=12,b=88):
    P=[(X0+A*dens(a+(b-a)*i/n),a+(b-a)*i/n) for i in range(n+1)]
    return f'M{X0} {a}'+''.join(f'L{x:.2f} {y:.2f}' for x,y in P)+f'L{X0} {b}Z'
def marca(cur,eje,pt,n=5):
    h=(76-2.6*(n-1))/n;s=f'<path d="{curva()}" fill="{cur}"/>'
    for i in range(n):s+=f'<rect x="17" y="{12+i*(h+2.6):.2f}" width="13" height="{h:.2f}" fill="{pt if i==n-2 else eje}"/>'
    return s
def svg(b,w,h,vb=None):return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="{vb or f"0 0 {w} {h}"}">{b}</svg>'
f=TTFont([p for p in ['atkinson-hyperlegible-next-latin-700-normal.woff2']][0]);gs=f.getGlyphSet();cm=f.getBestCmap();upm=f['head'].unitsPerEm
f4=TTFont('atkinson-hyperlegible-next-latin-400-normal.woff2')
def texto(t,x,y,sz,c,tr=0,ff=None):
    f_=ff or f;gs=f_.getGlyphSet();cm=f_.getBestCmap();upm=f_['head'].unitsPerEm
    o='';k=sz/upm
    for ch in t:
        n=cm[ord(ch)];p=SVGPathPen(gs,lambda v:f'{v:.2f}'.rstrip('0').rstrip('.'));gs[n].draw(TransformPen(p,(k,0,0,-k,x,y)));o+=p.getCommands();x+=gs[n].width*k+tr*sz
    return f'<path d="{o}" fill="{c}"/>',x
icono=lambda r=17:f'<rect width="100" height="100" rx="{r}" fill="{PET}"/>'+marca(OR,CL,W)
def hor(cur,eje,pt,tx):
    t,x=texto('BioTabula',92,69,56,tx);return svg(marca(cur,eje,pt)+t,round(x+8-14),100,f'14 0 {x+8-14:.0f} 100')
F={'BioTabula icono.svg':svg(icono(),1024,1024,'0 0 100 100'),'BioTabula símbolo.svg':svg(marca(PET,PET2,OR),1024,1024,'0 0 100 100'),'BioTabula símbolo blanco.svg':svg(marca(OR,W,OR),1024,1024,'0 0 100 100'),
'BioTabula logo.svg':hor(PET,PET2,OR,INK),'BioTabula logo blanco.svg':hor(OR,CL,W,W),'BioTabula logo una tinta.svg':hor('#000','#000','#000','#000')}
os.makedirs('logo',exist_ok=True)
for n,s in F.items():
    open('logo/'+n,'w').write(s);subprocess.run(['rsvg-convert','-h','600' if 'logo' in n else '1024','logo/'+n,'-o','logo/'+n[:-3]+'png'],check=True)
# iconos: a tamaño pequeño, sin puntos y con más margen aprovechado
peq=svg('<rect width="100" height="100" rx="16" fill="%s"/><g transform="translate(-7.5 -7.5) scale(1.15)">%s</g>'%(PET,marca(OR,CL,W,4)),100,100);open('peq.svg','w').write(peq)
for z in(16,20,24,32,40,48,64,128,256,512,1024):subprocess.run(['rsvg-convert','-w',str(z),'-h',str(z),'peq.svg' if z<=24 else 'logo/BioTabula icono.svg','-o',f'i{z}.png'],check=True)
# mac: con el margen que usan sus iconos
open('mac.svg','w').write(svg(f'<g transform="translate(9.8 9.8) scale(.804)">{icono(22.5)}</g>',100,100))
for z in(16,32,64,128,256,512,1024):subprocess.run(['rsvg-convert','-w',str(z),'-h',str(z),'mac.svg','-o',f'm{z}.png'],check=True)
from PIL import Image
import struct
def ico(p,S):
    d=[open(f'i{z}.png','rb').read() for z in S];o=6+16*len(S);h=struct.pack('<HHH',0,1,len(S))
    for z,b in zip(S,d):h+=struct.pack('<BBBBHHII',z%256,z%256,0,0,1,32,len(b),o);o+=len(b)
    open(p,'wb').write(h+b''.join(d))
ico('app.ico',[16,20,24,32,40,48,64,128,256])
b=b''
for t,z in((b'icp4',16),(b'icp5',32),(b'icp6',64),(b'ic07',128),(b'ic08',256),(b'ic09',512),(b'ic10',1024),(b'ic11',32),(b'ic12',64),(b'ic13',256),(b'ic14',512)):
    x=open(f'm{z}.png','rb').read();b+=t+struct.pack('>I',len(x)+8)+x
open('icon.icns','wb').write(b'icns'+struct.pack('>I',len(b)+8)+b)

# imagen de portada: una tabla cuyas casillas se resumen en la curva
import random
SIM=TTFont('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf')
def portada(w,h):
    random.seed(4);s=f'<defs><linearGradient id="gp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{INK}"/><stop offset="1" stop-color="{PET}"/></linearGradient></defs><rect width="{w}" height="{h}" fill="url(#gp)"/>'
    n=11;c=h/n;cols=8;x1=w*.62
    for j in range(cols):
        for i in range(n):
            y=8+84*(i+.5)/n;v=dens(y);p=v*(.35+.65*(j+1)/cols);on=random.random()<.25+.75*p
            if (4<=i<=7 and j<cols-1) or (i>=8 and j<cols-3):continue
            am=(i,j) in((3,5),(8,6),(1,7));op=1 if am else round(.08+.5*p*((j+1)/cols)**1.5,2) if on else .05
            s+=f'<rect x="{x1-(cols-j)*c+c*.06:.1f}" y="{i*c+c*.06:.1f}" width="{c*.88:.1f}" height="{c*.88:.1f}" rx="5" fill="{OR if am else CL}" opacity="{op}"/>'
    k=' '.join(f'L{x1+c*.12+(w-x1)*.86*dens(8+84*t/120):.1f} {h*t/120:.1f}' for t in range(121))
    s+=f'<path d="M{x1+c*.12:.1f} 0{k}L{x1+c*.12:.1f} {h}Z" fill="{OR}"/>'
    t,x=texto('ESTADÍSTICA PARA CIENCIAS DE LA SALUD',w*.051,h*.405,h*.037,OR,.06);s+=t
    t,x=texto('BioTabula',w*.048,h*.56,h*.165,W,.005);s+=t
    t,x=texto('Datos, análisis y resultados en español.',w*.051,h*.645,h*.043,'#e4ecf7',0,f4);s+=t
    q=w*.05
    for ch in 'μσχρ∑':
        t,e=texto(ch,q,h*.92,h*.13,W,0,SIM);s+=f'<g opacity=".09">{t}</g>';q=e+w*.028
    return s
open('logo/BioTabula portada.svg','w').write(svg(portada(1600,900),1600,900));subprocess.run(['rsvg-convert','logo/BioTabula portada.svg','-o','logo/BioTabula portada.png'],check=True)

import json
mini=lambda b,vb:f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" aria-hidden="true">{b}</svg>'
open('../src/marca.js','w').write('// Logo de BioTabula (se genera con marca/logo.py)\nconst LOGO='+json.dumps({'blanco':mini(marca(OR,CL,W),'14 9 72 82'),'color':mini(marca(PET,PET2,OR),'14 9 72 82'),'portada':mini(portada(1600,900),'0 0 1600 900').replace('aria-hidden="true"','role="img" aria-label="BioTabula, estadística para ciencias de la salud"')},ensure_ascii=False)+';\nif(typeof module!=='+"'undefined'"+')module.exports=LOGO;\n')
subprocess.run('cp app.ico ../app/app.ico;cp icon.icns ../instalador/mac/BioTabula.app/Contents/Resources/icon.icns;cp "logo/BioTabula icono.png" ../icon.png;cp i64.png ../icon64.png;mkdir -p ../out;rm -rf ../out/logo;cp -r logo ../out/logo',shell=True)
