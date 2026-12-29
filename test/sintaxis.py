# La sintaxis de cada ejemplo, guardada y vuelta a ejecutar, debe dar los mismos resultados. También los cambios en los datos.
import os,json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);c=b.new_context(viewport=dict(width=1280,height=800),accept_downloads=True);c.set_default_timeout(6000);g=c.new_page();E=[]
  g.on('pageerror',lambda e:E.append(str(e)));g.on('dialog',lambda d:d.accept());g.goto('file://'+os.getcwd()+'/dist/BioTabula.html');g.evaluate("delete window.showSaveFilePicker;delete window.showOpenFilePicker")
  print(json.dumps(g.evaluate("""async()=>{const M=[],J=b=>JSON.stringify(b.map(x=>[x.title,x.items,x.syn]));let n=0;for(const id in HELP){const H=HELP[id],P=hP(id);if(H.s)load(baseReal(H.s),baseReal(H.s).name);const v=Object.assign(defaults(P),structuredClone(H.x||{}));blocks=[];X.setSeed(5);try{replay_={id,v};await analyze(P);}catch(e){M.push([id,'1',e.message]);continue;}finally{replay_=null;}const a=J(blocks),L=leeSin(textoSin(blocks).replace(/\\n/g,'\\r\\n'));if(L.length!==1||L[0].e){M.push([id,'lee',L.map(x=>x.e)]);continue;}if(H.s)load(baseReal(H.s),baseReal(H.s).name);blocks=[];X.setSeed(5);const r=await ejecutaSin(L);if(r.F.length)M.push([id,r.F]);else if(J(blocks)!==a)M.push([id,'distinto']);else n++;}return[n,M]}"""),ensure_ascii=False))
  # con los cuadros de diálogo de verdad
  def menu(*L):
    g.click(f'#menu>.m>button:text-is("{L[0]}")')
    for i,l in enumerate(L[1:]):
      q=g.locator('#menu .m.open .it:visible').filter(has_text=l).first;(q.hover if i<len(L)-2 else q.click)()
  ok=lambda:g.locator('.dlg').last.locator('.btn.p').click()
  def mv(var,t):g.locator('.dlg .vl div',has_text=var).last.click();g.click(f'.dlg .ar[data-t="{t}"]')
  g.evaluate("dirty=false;blocks=[];load(baseReal('nhanes'),'nhanes')")
  menu('Transformar','Calcular variable');g.locator('.dlg input').first.fill('imc2');g.locator('.dlg textarea').fill('peso/(talla/100)**2');ok()
  menu('Transformar','Recodificar en distintas');mv('[edad]','v');g.locator('.dlg input[type=text]').nth(0).fill('edad65');ok();g.get_by_text('Rango: del menor hasta A').click();d=g.locator('.dlg').last;d.locator('input[type=text]').nth(0).fill('64');d.locator('input[type=text]').nth(2).fill('0');d.get_by_text('Añadir').click();g.get_by_text('Todos los demás').click();d.locator('input[type=text]').nth(2).fill('1');d.get_by_text('Añadir').click();ok()
  menu('Datos','Ordenar');mv('[edad]','v');ok();menu('Datos','Segmentar');mv('[sexo]','v');ok()
  menu('Datos','Seleccionar casos');g.fill('.dlg textarea','edad65 = 1');ok()
  menu('Analizar','Estadísticos descriptivos','Descriptivos…');mv('imc2','v');ok();menu('Gráficos','Histograma');g.screenshot(path='/tmp/g0.png');mv('imc2','v');ok();g.wait_for_timeout(200)
  menu('Archivo','Generar sintaxis');g.wait_for_timeout(200);g.screenshot(path='/tmp/x1.png');print(g.locator('.sli label').all_inner_texts())
  with g.expect_download() as D:g.click('.dlg .btn:has-text("Guardar archivo")')
  D.value.save_as('/tmp/s.sps');g.keyboard.press('Escape');a=g.evaluate("JSON.stringify([blocks.map(b=>[b.title,b.items,b.syn]),ds.rows,ds.vars.map(v=>v.name)])");print(open('/tmp/s.sps',encoding='utf-8-sig').read()[:900])
  g.evaluate("dirty=false;blocks=[];load(baseReal('nhanes'),'nhanes')")
  with g.expect_file_chooser() as F:menu('Archivo','Abrir sintaxis')
  F.value.set_files('/tmp/s.sps');g.wait_for_timeout(200);ok();g.wait_for_timeout(500);print('abierta y ejecutada, igual:',a==g.evaluate("JSON.stringify([blocks.map(b=>[b.title,b.items,b.syn]),ds.rows,ds.vars.map(v=>v.name)])"),g.locator('.dlg').count())
  # con otros datos, texto cambiado y archivo ajeno
  g.evaluate("dirty=false;blocks=[];load(baseReal('bcg'),'bcg');sintaxisD(textoSin([{title:'T',syn:'A.',op:{id:'desc',v:{v:['imc2']}}}]))");ok();print(g.locator('.err').last.inner_text());g.keyboard.press('Escape')
  print(g.evaluate("[leeSin(textoSin([{title:'T',syn:'A b.',op:{id:'desc',v:{v:['x']}}}]).replace('A b.','A c.'))[0].e,leeSin('FREQUENCIES VARIABLES=a.\\n').map(x=>x.e),leeSin('* @bt1 {mal}.').map(x=>x.e)]"));print('ERRORES',E)
