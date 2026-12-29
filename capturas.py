# Hace las capturas de pantalla de la ayuda y las guarda en src/capturas.js.
# Se ejecuta a mano cuando cambia el aspecto del programa o se añade una técnica: node build.js; python3 capturas.py; node build.js
# Con argumentos, repite solo esas capturas: python3 capturas.py d_t2 r_t2 v_datos
import os,sys,io,json,base64,multiprocessing
from PIL import Image
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.abspath(__file__));F=R+'/src/capturas.js';solo=set(sys.argv[1:])
CAP=json.loads(open(F,encoding='utf8').read().split('=',1)[1].rstrip(';\n')) if solo else {}
CSS='''.sola>*:not(.dlg):not(#print){visibility:hidden}.sola{background:#fff!important}.sola .dlg{box-shadow:none!important}
.paso{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;background:#f3b200;color:#1b2a4e;font:700 13px/1 "Atkinson Hyperlegible Next",Arial;margin-right:6px;flex:none;vertical-align:middle}
.sbs>.paso{align-self:flex-start;margin-bottom:-2px}*{caret-color:transparent!important}'''
AYUDAS='''
window.cierra=()=>open_.slice().reverse().forEach(d=>d._close());
window.pon=(e,n)=>{const s=document.createElement('span');s.className='paso';s.textContent=n;e.prepend(s);};
window.abre=k=>{for(const z in mem)delete mem[z];const b=baseReal(k);dirty=false;load(b,b.name);labels=true;refresh();dirty=false;};
window.ejemplo=(id)=>{const p=PROCS.list.find(q=>q.id===id),H=HELP[id];if(H.s)abre(H.s);mem[id]=Object.assign(defaults(p),structuredClone(H.x||{}));analyze(p);return p;};
window.numera=id=>{const p=PROCS.list.find(q=>q.id===id),d=document.querySelector('.dlg'),vis=L=>[...L].find(e=>e.offsetParent&&e.textContent.trim());
  hPasos(p).forEach(([,k],i)=>{if(!k)return;const n=i+1;let e;if(k[1]===':')e=d.querySelector(`.ar[data-t="${k.slice(2)}"]`)?.parentNode.querySelector('label');else if(k==='sub')e=d.querySelector('.sbs');else if(k==='ok')e=d.querySelector('footer .btn.p');
    else{const F=[...d.querySelectorAll('.bd fieldset>legend')].find(l=>/Definir grupos$/.test(l.textContent));if(k==='grp')e=F;else e=vis([...d.querySelectorAll('.bd .op,.bd fieldset>legend')].filter(x=>x!==F&&!(F&&F.parentNode.contains(x))&&!x.closest('.tgt')));}
    if(e)pon(e,n);else console.error('sin sitio para el paso '+n+' de '+id);});};
window.recorta=(b,max)=>{b.style.boxSizing='content-box';b.style.padding='10px 12px 0';let w=600;for(const z of b.querySelectorAll('.item'))for(const y of z.children)if(!y.classList.contains('bar'))w=Math.max(w,y.getBoundingClientRect().width+4);b.style.width=Math.ceil(w)+'px';let h=0,cut=0;const t=b.getBoundingClientRect().top,L=[...b.children];for(let i=0;i<L.length;i++){const z=L[i].getBoundingClientRect().bottom-t;if(i>1&&z>max&&h>max*.35){cut=1;break;}h=z;if(z>max){cut=i<L.length-1?1:cut;break;}}return[Math.ceil(h)+10,cut];};
'''
HECHA={}
def guarda(id,png,cut=0,k=1.5):
    im=Image.open(io.BytesIO(png)).convert('RGB').quantize(80,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE).convert('RGB');b=io.BytesIO();im.save(b,'WEBP',lossless=True,quality=100,method=6)
    HECHA[id]=[round(im.width/k),round(im.height/k),base64.b64encode(b.getvalue()).decode()]+([1] if cut else [])
quiero=lambda id:not solo or id in solo
E=[]
def pagina(b,w,h):
    g=b.new_context(viewport=dict(width=w,height=h),device_scale_factor=1.5,locale='es-ES').new_page();g.set_default_timeout(8000)
    g.on('pageerror',lambda e:E.append(str(e)));g.on('console',lambda m:E.append(m.text) if m.type=='error' else None);g.on('dialog',lambda d:d.accept())
    g.goto(f'file://{R}/dist/BioTabula.html');g.evaluate('delete window.showSaveFilePicker;delete window.showOpenFilePicker');g.add_style_tag(content=CSS);g.add_script_tag(content=AYUDAS);g.evaluate('document.fonts.ready');return g
def limpia(g):g.evaluate("()=>{document.activeElement?.blur();getSelection().removeAllRanges()}")
def tecnica(g,i):
    g.evaluate("()=>{cierra();blocks=[];drawOut();document.body.classList.add('sola')}");g.evaluate('id=>{ejemplo(id)}',i);g.wait_for_timeout(1200 if i in('mapa','gen') else 120)
    limpia(g);g.evaluate("id=>numera(id)",i);guarda('d_'+i,g.locator('.dlg').last.screenshot(animations='disabled'))
    g.evaluate("document.body.classList.remove('sola')");g.locator('.dlg').last.locator('footer .btn.p').click()
    try:g.wait_for_selector('#out .blk',timeout=60000)
    except Exception:E.append('sin resultado: '+i+' '+g.evaluate("document.querySelector('.dlg .err')?.textContent||''"));return
    g.evaluate("$('#out').scrollTop=0");limpia(g);g.mouse.move(2,2);g.wait_for_timeout(60)
    q=g.locator('#out .blk').first;h,cut=q.evaluate('b=>recorta(b,620)');r=q.bounding_box();guarda('r_'+i,g.screenshot(clip=dict(x=r['x'],y=r['y'],width=r['width'],height=min(h,1500-r['y'],860)),animations='disabled'),cut or h>860)
# ---------- ventanas y cuadros del programa
def ventanas(b,k,m):
    g=pagina(b,1000,620)
    def menu(*L):
        g.click(f'#menu>.m>button:text-is("{L[0]}")')
        for i,l in enumerate(L[1:]):
            q=g.locator('#menu .m.open .it:visible').filter(has_text=l).first;(q.hover if i<len(L)-2 else q.click)()
    def abierto(l,sub=None):
        g.click(f'#menu>.m>button:text-is("{l}")')
        if sub:g.locator('#menu .m.open .it:visible').filter(has_text=sub).first.hover()
    def mv(v,t):g.locator('.dlg').last.locator('.vl div',has_text=f'[{v}]').first.click();g.locator('.dlg').last.locator(f'.ar[data-t="{t}"]').click()
    ok=lambda:g.locator('.dlg').last.locator('.btn.p').click()
    def foto(id):g.mouse.move(700,615);limpia(g);g.wait_for_timeout(150);guarda(id,g.screenshot(animations='disabled'))
    def cuadro(id):
        g.evaluate("document.body.classList.add('sola')");g.mouse.move(2,2);limpia(g);g.wait_for_timeout(150);guarda(id,g.locator('.dlg').last.screenshot(animations='disabled'));g.evaluate("document.body.classList.remove('sola')")
    abre=lambda k='regicor':g.evaluate("k=>{cierra();shut();blocks=[];drawOut();setView('data');abre(k);setView('data')}",k)
    def v_inicio():g.evaluate("()=>{load(emptyDs(),'Sin título');iniOff=false;refresh()}");g.set_viewport_size(dict(width=1000,height=790));foto('v_inicio');g.set_viewport_size(dict(width=1000,height=620))
    def v_datos():
        abre();g.evaluate("()=>{pon(document.querySelector('#menu>.m>button'),1);pon(document.querySelector('#tool button'),2);pon(document.querySelector('#tabs button'),4);pon(document.querySelector('#stat'),5);const t=document.querySelector('#grid').getBoundingClientRect(),s=document.createElement('span');s.className='paso';s.textContent=3;s.style.cssText=`position:fixed;z-index:9;left:${t.left+6}px;top:${t.top+4}px`;document.body.append(s)}");foto('v_datos')
    def v_menu():abre();abierto('Analizar','Comparar medias');foto('v_menu')
    def v_vars():abre();g.evaluate("setView('vars')");foto('v_vars')
    def v_etiq():abre();g.evaluate("setView('vars');labD(ds.vars.findIndex(v=>v.labels.length>2))");cuadro('v_etiq')
    def v_perd():abre();g.evaluate("setView('vars');missD(vix('talla'))");g.get_by_text('Valores perdidos discretos').click();g.locator('.dlg input[type=text]').nth(0).fill('998');g.locator('.dlg input[type=text]').nth(1).fill('999');cuadro('v_perd')
    def v_out():
        abre();g.evaluate("()=>{const P=PROCS.list.find(p=>p.id==='desc'),v=defaults(P),t=P.targets[0].id;v[t]=['edad','imc','pas'];op_={id:P.id,v};addBlock(P.title,runProc(P,v).items,'',P.id);const Q=PROCS.list.find(p=>p.id==='gbar'),w=Object.assign(defaults(Q),structuredClone(HELP.gbar.x));op_={id:Q.id,v:w};addBlock(Q.title,runProc(Q,w).items,'',Q.id);$('#out').scrollTop=0}");foto('v_out')
    def v_edgraf():v_out();g.locator('#out .item:has(svg)').first.dblclick();g.wait_for_timeout(300);cuadro('v_edgraf')
    def v_edtab():v_out();g.locator('#out .item:has(table)').first.dblclick();g.wait_for_timeout(300);cuadro('v_edtab')
    def v_ctx():v_out();g.locator('#out .item:has(table)').first.click(button='right',position=dict(x=200,y=60));g.wait_for_timeout(100);guarda('v_ctx',g.screenshot(animations='disabled'))
    def v_guardar():v_out();menu('Archivo','Guardar resultados como');cuadro('v_guardar')
    def v_sint():v_out();menu('Archivo','Generar sintaxis');g.wait_for_timeout(200);cuadro('v_sint')
    def v_archivo():abre();abierto('Archivo','Importar datos');foto('v_archivo')
    def v_internet():abre();menu('Archivo','Abrir datos de internet');cuadro('v_internet')
    def v_guardacomo():abre();menu('Archivo','Guardar como');cuadro('v_guardacomo')
    def v_bases():abre();menu('Archivo','Bases de datos reales');cuadro('v_bases')
    def v_compl():abre();menu('Archivo','Descargar bases');cuadro('v_compl')
    def v_muestra():abre();menu('Datos','Muestra aleatoria');cuadro('v_muestra')
    def v_sel():abre();menu('Datos','Seleccionar casos');g.fill('.dlg textarea','edad >= 65 & sexo = 2');cuadro('v_sel')
    def v_filtro():abre();menu('Datos','Seleccionar casos');g.fill('.dlg textarea','edad >= 65 & sexo = 2');ok();g.wait_for_timeout(200);g.evaluate("setView('data')");foto('v_filtro')
    def v_pond():abre('esofago');menu('Datos','Ponderar');mv('personas','v');cuadro('v_pond')
    def v_segm():abre();menu('Datos','Segmentar');mv('sexo','v');cuadro('v_segm')
    def v_orden():abre();menu('Datos','Ordenar');mv('edad','v');cuadro('v_orden')
    def v_calc():abre();menu('Transformar','Calcular variable');g.locator('.dlg input').first.fill('imc2');g.locator('.dlg textarea').fill('peso / (talla/100)**2');cuadro('v_calc')
    def v_recod():abre();menu('Transformar','Recodificar en distintas');mv('edad','v');g.locator('.dlg input[type=text]').nth(0).fill('edad_65');cuadro('v_recod')
    def v_reglas():
        abre();menu('Transformar','Recodificar en distintas');mv('edad','v');g.locator('.dlg input[type=text]').nth(0).fill('edad_65');ok();d=g.locator('.dlg').last;d.get_by_text('Rango: del menor hasta A').click();d.locator('input[type=text]').nth(0).fill('64');cuadro('v_reglas')
    def v_visual():
        abre();menu('Transformar','Agrupación visual');mv('edad','v');g.get_by_text('Los que yo escriba').click();g.locator('.dlg input[placeholder="18; 40; 65"]').fill('45; 55; 65');g.keyboard.press('Tab');g.wait_for_timeout(300);g.set_viewport_size(dict(width=1000,height=900));g.evaluate("document.querySelector('.dlg .bd').scrollTop=0;document.querySelector('.dlg').style.top='10px'");cuadro('v_visual')
    def v_optima():abre();menu('Transformar','Agrupación óptima');mv('edad','v');mv('hta','g');cuadro('v_optima')
    def v_transf():abre();abierto('Transformar','Asistente para fecha');foto('v_transf')
    def v_edad():abre();menu('Transformar','Asistente para fecha','Tiempo entre dos');cuadro('v_edad')
    def v_contar():abre();menu('Transformar','Contar valores');mv('hta','v');mv('fumador','v');g.locator('.dlg input[type=text]').nth(0).fill('riesgos');g.locator('.dlg input[type=text]').nth(2).fill('1');cuadro('v_contar')
    def v_huecos():abre();menu('Transformar','Reemplazar valores');mv('colesterol','v');cuadro('v_huecos')
    def v_categ():abre();menu('Analizar','Tablas','Definir orden');mv('tabaco','v');g.locator('.dlg input[type=text]').last.fill('1; 3; 2');g.wait_for_timeout(200);cuadro('v_categ')
    def v_conj():abre('covid_bcn');g.set_viewport_size(dict(width=1000,height=900));menu('Analizar','Respuesta múltiple','Definir conjuntos');g.locator('.dlg input[type=text]').first.fill('enfermedades');g.locator('.dlg').get_by_text('Añadir conjunto').click();[g.locator('.dlg label',has_text=t).first.click() for t in('Diabetes','Hipertensión')];cuadro('v_conj')
    def v_util():abre();menu('Utilidades','Variables…');cuadro('v_util')
    def v_ver():abre();abierto('Ver');foto('v_ver')
    def v_dist():menu('Bioestadística','Calculadora de distribuciones');g.wait_for_timeout(200);cuadro('v_dist')
    def v_secc():
        g.set_viewport_size(dict(width=1366,height=790));abre('secciones');menu('Gráficos','Mapas');g.select_option('#v_m','secc');g.wait_for_selector('#v_mun');g.select_option('#v_terr','secc46');g.wait_for_timeout(900);g.select_option('#v_k','seccion');g.select_option('#v_terr','secc46');g.wait_for_timeout(900);g.select_option('#v_v','pct_solas');g.wait_for_timeout(900);guarda('v_secc',g.locator('.dlg').last.screenshot(animations='disabled'));g.locator('.dlg button',has_text='Aceptar').last.click();g.wait_for_timeout(900);guarda('v_seccr',g.locator('#out .item:has(svg)').first.screenshot(animations='disabled'));g.set_viewport_size(dict(width=1000,height=620))
    def v_ayuda():abre();g.evaluate("helpD('t2')");g.wait_for_timeout(300);foto('v_ayuda')
    j=-1
    for f in(v_inicio,v_datos,v_menu,v_vars,v_etiq,v_perd,v_out,v_edgraf,v_edtab,v_ctx,v_guardar,v_sint,v_archivo,v_internet,v_guardacomo,v_bases,v_compl,v_muestra,v_sel,v_filtro,v_pond,v_segm,v_orden,v_calc,v_recod,v_reglas,v_visual,v_optima,v_transf,v_edad,v_contar,v_huecos,v_categ,v_conj,v_util,v_ver,v_dist,v_secc,v_ayuda):
        n=f.__name__;j+=1
        if j%m==k and quiero(n):
            try:f()
            except Exception as e:E.append(n+': '+str(e)[:300]);g.screenshot(path=f'/tmp/fallo_{n}.png')
            g.evaluate("()=>{cierra();shut();document.body.classList.remove('sola');document.querySelectorAll('.paso,.ctx').forEach(x=>x.remove())}");g.set_viewport_size(dict(width=1000,height=620))
def parte(L):
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox'])
        ventanas(b,*L);g=pagina(b,1240,1500)
        for i in g.evaluate('PROCS.list.map(p=>p.id)')[L[0]::L[1]]:
            if quiero('d_'+i) or quiero('r_'+i):tecnica(g,i)
        b.close()
    return HECHA,E
if __name__=='__main__':
    n=os.cpu_count() or 2
    with multiprocessing.get_context('spawn').Pool(n) as q:
        for C,e in q.imap(parte,[(k,n) for k in range(n)]):
            CAP.update(C);E+=e
    CAP=dict(sorted(CAP.items()));open(F,'w',encoding='utf8').write('// Capturas de pantalla de la ayuda: [ancho, alto, WebP, incompleta]. Se generan con capturas.py\nconst CAP='+json.dumps(CAP,separators=(',',':'))+';\n')
    print(len(CAP),'capturas,',os.path.getsize(F)//1024,'KB');print('ERRORES',E)
