import re,json
from playwright.sync_api import sync_playwright as P
with P() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);c=b.new_context(viewport={'width':1280,'height':800},accept_downloads=True);c.grant_permissions(['clipboard-read','clipboard-write']);g=c.new_page();E=[];g.on('pageerror',lambda e:E.append(str(e)));g.on('console',lambda m:E.append(m.text) if m.type=='error' else None)
  g.goto('file://'+__import__('os').getcwd()+'/dist/BioTabula.html');ev=g.evaluate;sh=lambda n:g.screenshot(path=f'/tmp/e_{n}.png')
  # sav por el menú (navegador sin selector de archivos nativo)
  ev("delete window.showOpenFilePicker;window.showOpenFilePicker=undefined;window.showSaveFilePicker=undefined")
  with g.expect_file_chooser() as f: ev("openD(['.sav','.zsav'])")
  f.value.set_files('/usr/share/pspp/examples/personnel.sav');g.wait_for_timeout(300);print('sav',g.inner_text('#stat'),g.inner_text('#dsn'))
  g.click('#menu >> text=Archivo');sh('menu');g.keyboard.press('Escape')
  ev("load(baseReal('regicor'),'r')")
  def run(i,v):ev("([i,v])=>{const P=hP(i),r=runProc(P,{...defaults(P),...v});addBlock(P.title,r.items,r.syn,i)}",[i,v])
  for i in('freq','gsc','gpie','gbox','gbar','ghist','means'):
    ev(f"dirty=false;runExample(hP('{i}'))");g.wait_for_timeout(60);g.locator('.dlg').last.locator('.btn.p').click();g.wait_for_timeout(150)
  print('bloques',ev("blocks.map(b=>b.items.map(i=>i.type).join()).join(' | ')"))
  ch=ev("blocks.map((b,j)=>[j,b.items.findIndex(i=>i.type=='chart')]).filter(x=>x[1]>=0)");print(ch)
  # editar todos los gráficos
  for j,k in ch:
    it=f"#out [data-b='{ev(f'blocks[{j}].id')}'][data-k='{k}']";g.locator(it).dblclick(position={'x':20,'y':12});g.wait_for_timeout(80)
    n=g.locator('.dlg .cpn input[type=color]').count();lab=g.locator('.dlg .cpn fieldset').first.inner_text().replace('\n','/')[:110]
    g.locator('.dlg .pal[title=Vivos]').click();print(j,n,lab);
    if j==0:sh('ed')
    g.locator('.dlg .btn:text-is("Aceptar")').click();g.wait_for_timeout(60)
    svg=ev(f"blocks[{j}].items[{k}].svg");print('  vivo' if '#1b6fe0' in svg.lower() else '  SIN COLOR',re.search(r'width="(\d+)" height="(\d+)"',svg)[0])
  j,k=[x for x in ch if ev(f"blocks[{x[0]}].pid")=='gbar'][0];it=f"#out [data-b='{ev(f'blocks[{j}].id')}'][data-k='{k}']"
  g.locator(it+' .mini:text-is("Editar")').click(force=True);r=g.locator('.dlg .cpv svg rect[data-f]:not([rx])').nth(1);r.click();g.wait_for_timeout(60);
  g.evaluate("(()=>{const i=document.querySelector('.ese input[type=color]');i.value='#ff0000';i.oninput()})()");g.locator('.dlg .tx input[aria-label="Título"]').fill('Mi título nuevo');g.evaluate("(()=>{const i=[...document.querySelectorAll('.rng input')][0];i.value=.8;i.oninput()})()");sh('ed2')
  g.locator('.dlg .btn:text-is("Aceptar")').click();svg=ev(f"blocks[{j}].items[{k}].svg");print('barra roja',svg.count('fill="#ff0000"'),'título','Mi título nuevo' in svg,re.search(r'width="(\d+)" height="(\d+)"',svg)[0])
  g.locator(it).dblclick(position={'x':20,'y':12});g.locator('.dlg .btn:text-is("Volver al original")').click();g.locator('.dlg .btn:text-is("Aceptar")').click();s2=ev(f"blocks[{j}].items[{k}].svg");print('original','#ff0000' not in s2,'#1f7a8c' in s2.lower())
  g.keyboard.press('Control+z');print('deshacer','#ff0000' in ev(f"blocks[{j}].items[{k}].svg"))
  # copiar y pegar gráfico
  n=ev(f"blocks[{j}].items.length");g.locator(it).click(position={'x':20,'y':12});g.keyboard.press('Control+c');g.keyboard.press('Control+v');g.wait_for_timeout(300);print('pegado inmediato',ev(f"blocks[{j}].items.length")-n);g.keyboard.press('Control+z');g.locator(it).click(position={'x':20,'y':12});g.wait_for_timeout(2500);print(ev("navigator.clipboard.read().then(x=>x[0].types)"));g.keyboard.press('Control+v');g.wait_for_timeout(500);print('pegado',ev(f"blocks[{j}].items.length")-n,'editable',ev(f"!blocks[{j}].items[{k+1}].svg.includes('<image')"))
  # imagen ajena
  ev("(async()=>{const c=document.createElement('canvas');c.width=300;c.height=100;c.getContext('2d').fillRect(0,0,50,50);const b=await new Promise(r=>c.toBlob(r));await navigator.clipboard.write([new ClipboardItem({'image/png':b})])})()");g.keyboard.press('Control+v');g.wait_for_timeout(400);print('imagen',ev(f"blocks[{j}].items[{k+2}].alt"),ev(f"png(blocks[{j}].items[{k+2}].svg).then(p=>p.w+'x'+p.h+' '+p.b.size)"))
  # tabla: editar
  t=ev("(()=>{const j=blocks.findIndex(b=>b.pid=='means'),k=blocks[j].items.findIndex(i=>i.type=='table'&&i.body.length>3);return[j,k,blocks[j].id]})()");it=f"#out [data-b='{t[2]}'][data-k='{t[1]}']";print('tabla',t)
  g.locator(it).dblclick(position={'x':30,'y':60});g.wait_for_timeout(60);cel=g.locator('.dlg .tpv td').nth(1);cel.click();cel.fill('999,9');g.locator('.dlg select[aria-label=Estilo]').select_option('zeb');g.evaluate("(()=>{const i=document.querySelector('.cpn input[aria-label=\"Fondo de la cabecera\"]');i.value='#ffd27f';i.oninput();const j=document.querySelector('.cpn select[aria-label=\"Aplicar a\"]');j.value='columna';j.onchange();const z=document.querySelector('.cpn input[aria-label=\"Fondo de la celda\"]');z.value='#d5f5d5';z.oninput()})()")
  nf=g.locator('.dlg .tpv tbody tr').count();nc=g.locator('.dlg .tpv thead tr').first.locator('th').count();g.locator('.dlg .tpv td').nth(0).click();sh('tab')
  g.locator('.dlg .mini:text-is("Quitar la fila")').click();g.locator('.dlg .tpv thead th').last.click();g.locator('.dlg .mini:text-is("Quitar la columna")').click();print('filas',nf,g.locator('.dlg .tpv tbody tr').count(),'col',nc,g.locator('.dlg .tpv thead tr').first.locator('th').count())
  g.locator('.dlg .btn:text-is("Aceptar")').click();g.wait_for_timeout(80);g.locator(it).scroll_into_view_if_needed();sh('out')
  g.locator(it).click(position={'x':30,'y':60});g.locator('.obar .mini:text-is("Copiar")').click();g.wait_for_timeout(100);h=ev("navigator.clipboard.read().then(async x=>(await x[0].getType('text/html')).text())");print('html',h.count('ffd27f') or h.count('255, 210'),len(h));g.locator('.obar .mini:text-is("Pegar")').click();g.wait_for_timeout(150);print('tabla pegada',ev(f"blocks[{t[0]}].items.length"))
  # tabla de Excel
  ev("navigator.clipboard.write([new ClipboardItem({'text/html':new Blob(['<table><tr><td>a</td><td>b</td></tr><tr><td>x<script>alert(1)</scr'+'ipt></td><td>3,5</td></tr></table>'],{type:'text/html'}),'text/plain':new Blob(['a\\tb\\nx\\t3,5'],{type:'text/plain'})})])");g.keyboard.press('Control+v');g.wait_for_timeout(150);print(ev("JSON.stringify(itemSel().i)")[:200])
  g.locator('.obar .mini:text-is("Subir")').click();g.locator('.obar .mini:text-is("Eliminar")').click();g.keyboard.press('Control+z')
  g.locator('.obar .mini:text-is("Añadir texto")').click();g.fill('.dlg textarea','Nota de prueba');g.locator('.dlg .btn:text-is("Aceptar")').click();print(ev("itemSel()?.i.text"))
  # todas las tablas de los ejemplos: el recorte conserva la estructura
  print('estructura',ev("""(()=>{let m=0,n=0;for(const id of Object.keys(HELP)){let L;try{const P=hP(id),H=HELP[id];if(P.nodata||!H.s)continue;load(baseReal(H.s),'x');const v={...defaults(P),...structuredClone(H.x)};L=runProc(P,clean(P,v)).items;}catch(e){continue;}for(const i of L)if(i.type==='table')for(const z of['head','body']){n++;if(JSON.stringify(recorta(JSON.parse(JSON.stringify(i[z])),()=>false,()=>false).R.map(r=>r.map(c=>[c.t,c.cs||1,c.rs||1])))!==JSON.stringify(i[z].map(r=>r.map(c=>[c.t,c.cs||1,c.rs||1]))))m++;}else if(i.type==='chart'){const D=document.importNode(prepSvg(i.svg),true);aplicaE(D,leeE(D));if(!rolesDe(D).length)m+=1000;}}return[n,m]})()"""))
  ev("dirty=false");
  with g.expect_download() as d: ev("exportDocx()")
  d.value.save_as('/tmp/ed.docx')
  with g.expect_download() as d: ev("guardaResultados()")
  d.value.save_as('/tmp/ed.html')
  # bases completas
  g.click('#menu >> text=Archivo');g.click('text=Descargar bases completas');g.wait_for_timeout(150);sh('comp')
  g.select_option('.dlg select[aria-label=Formato]','sav')
  with g.expect_download() as d: g.locator('.cmp tr',has_text='COVID-19 en hospitales').locator('button').click()
  d.value.save_as('/tmp/comp.sav')
  with g.expect_download() as d: g.click('.dlg .btn:text-is("Descargar todas")')
  d.value.save_as('/tmp/comp.zip')
  print('ERRORES',E)
