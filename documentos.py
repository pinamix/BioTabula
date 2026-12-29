# Guarda la ayuda en HTML y la convierte en PDF, igual que la guía de las bases.
# La ayuda se compone dos veces: la primera averigua en qué página cae cada apartado y la segunda escribe los números en los índices.
import os,re,json,zlib
from PIL import Image
from pypdf import PdfReader,PdfWriter
from pypdf.generic import ArrayObject,ByteStringObject,NameObject,NumberObject
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.abspath(__file__));pie='<div style="font-size:8px;width:100%;text-align:center;color:#555"><span class="pageNumber"></span> / <span class="totalPages"></span></div>'
def paginas(f):
    r=PdfReader(f);return{k.lstrip('/'):r.get_destination_page_number(d)+1 for k,d in r.named_destinations.items()}
def compacta(f):
    # Las capturas tienen pocos colores: guardadas con paleta ocupan mucho menos y se ven igual
    w=PdfWriter(clone_from=PdfReader(f))
    for o in w._objects:
        if getattr(o,'get',None) and o.get('/Subtype')=='/Image' and o.get('/Filter')=='/FlateDecode' and o.get('/BitsPerComponent')==8 and '/SMask' not in o:
            t=(o['/Width'],o['/Height']);D=o.get_data()
            if len(D)!=3*t[0]*t[1]:continue
            im=Image.frombytes('RGB',t,D);c=im.getcolors(256)
            if not c:continue
            im=im.quantize(len(c),dither=Image.Dither.NONE);pal=bytes(im.getpalette()[:3*len(c)])
            o._data=zlib.compress(im.tobytes(),9);o.pop('/DecodeParms',None);o[NameObject('/ColorSpace')]=ArrayObject([NameObject('/Indexed'),NameObject('/DeviceRGB'),NumberObject(len(c)-1),ByteStringObject(pal)])
    w.add_metadata({'/Title':'Ayuda de BioTabula','/Author':'José Aurelio Pina Romero','/Subject':'Teoría y práctica de la bioestadística, con datos reales'});w.write(f)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox']);g=b.new_page()
    g.goto(f'file://{R}/dist/BioTabula.html');H=R+'/out/Ayuda de BioTabula.html';F=R+'/out/Ayuda de BioTabula.pdf';html=g.evaluate('ayudaHtml()');open(H,'w',encoding='utf8').write(html)
    pag={i:888 for i in re.findall(r'data-p="([^"]+)"',html)}
    # una fórmula más ancha que la caja haría que el navegador encogiera todo el libro
    d=b.new_page(viewport=dict(width=505,height=900));d.emulate_media(media='print');d.set_content(html)
    ancha=d.evaluate("()=>[...document.querySelectorAll('.fm math')].filter(m=>[...m.querySelectorAll('*')].some(e=>e.getBoundingClientRect().right>505)).map(m=>m.closest('.sec').id+': '+m.textContent.slice(0,60))");d.close();assert not ancha,ancha
    for vuelta in range(4):
        d=b.new_page();d.set_content(g.evaluate('p=>ayudaHtml(p)',pag));d.evaluate('document.fonts.ready');d.pdf(path=F,prefer_css_page_size=True,print_background=True,outline=True,tagged=True);d.close()
        n=paginas(F);falta=[i for i in pag if i not in n];assert not falta,falta
        n={i:n[i] for i in pag}
        if n==pag:break
        pag=n
    else:raise SystemExit('los números de página no se estabilizan')
    compacta(F);print('ayuda:',len(PdfReader(F).pages),'páginas,',vuelta+1,'vueltas')
    f='out/bases/Guía de las bases de datos';g.goto(f'file://{R}/{f}.html');g.wait_for_timeout(300)
    g.pdf(path=f'{R}/{f}.pdf',format='A4',prefer_css_page_size=True,display_header_footer=True,header_template='<span></span>',footer_template=pie,margin=dict(top='16mm',bottom='16mm',left='15mm',right='15mm'),outline=True,tagged=True)
    b.close()
