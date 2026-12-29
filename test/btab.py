# Archivo .btab: se guarda y se abre sin perder nada, se limpia lo que no es dibujo y se abre al arrancar el programa. Uso: python3 test/btab.py [programa de Linux]
import os,sys,json,zipfile,io,subprocess,tempfile,urllib.request
from playwright.sync_api import sync_playwright
F=[]
def ok(n,c,x=''):print('OK ' if c else 'FALLA',n,'' if c else x);c or F.append(n)
T=tempfile.mkdtemp()
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--proxy-bypass-list=127.0.0.1']);c=b.new_context(viewport=dict(width=1280,height=800),accept_downloads=True);E=[]
  def pag(u='file://'+os.getcwd()+'/dist/BioTabula.html'):
    g=c.new_page();g.set_default_timeout(8000);g.on('pageerror',lambda e:E.append(str(e)));g.on('console',lambda m:E.append(m.text) if m.type=='error' else None);g.on('dialog',lambda d:d.accept());g.goto(u);g.evaluate('delete window.showSaveFilePicker;delete window.showOpenFilePicker');return g
  J="()=>JSON.parse(JSON.stringify({ds:{...ds,name:0},b:blocks.map(b=>[b.title,b.items,b.syn,b.pid,b.op]),labels,view}))"
  g=pag()
  # datos con fechas, texto, perdidos, etiquetas de texto, filtro, peso y conjuntos; y un resultado de cada técnica de gráficos
  g.evaluate("""()=>{load(baseReal('regicor'),'mi estudio');addVar('f',{fmt:38,width:10,dec:0},ds.rows.map((_,i)=>i%7?13e9+i*86400:null));addVar('tx',{str:true,fmt:1,width:12,labels:[['a','Sí, «á» <b>']]},ds.rows.map((_,i)=>i%3?'a':'ñ;"\\n'));
   const e=vix('edad');ds.vars[e].miss={d:[99],lo:null,hi:null};ds.vars[e].label='Edad <i>';ds.notes='nota\\ncon ñ';ds.sets={A:['edad','imc']};ds.filter='sexo';ds.split=['sexo'];ds.weight='edad';labels=true;ds.filter=null;ds.split=[];ds.weight=null;
   for(const[id,x]of[['ghist',{v:['imc'],iv:'h',ivh:2.5,ivi:15,normal:true}],['desc',{v:['edad','imc']}],['freq',{v:['sexo','tabaco']}]]){const P=PROCS.list.find(q=>q.id===id),v=Object.assign(defaults(P),x);op_={id,v};const r=runProc(P,v);addBlock(P.title,r.items,r.syn||'',id);}
   for(const id of['mapa','gen','km','arbo']){const P=PROCS.list.find(q=>q.id===id),H=HELP[id];if(!P||!H||!H.s)continue;const o=ds;ds={...emptyDs(),...baseReal(H.s)};try{const r=runProc(P,Object.assign(defaults(P),structuredClone(H.x||{})));addBlock(P.title,r.items,'',id);}catch(e){window.saltado=(window.saltado||'')+id+' '+e.message+'; ';}ds=o;}
   ds.filter='sexo';ds.split=['tabaco'];ds.weight='edad';const t=blocks[1].items.find(i=>i.type==='table');t.st={h:'#123456',fs:14};t.body[0][0].bg='#ffee00';t.body[0][0].b=true;refresh();setView('out');}""")
  print('  saltado:',g.evaluate("window.saltado||'nada'"));A=g.evaluate(J)
  with g.expect_download() as d:g.keyboard.press('Control+s')
  f=T+'/mi estudio.btab';ok('Guardar da un .btab',d.value.suggested_filename=='mi estudio.btab',d.value.suggested_filename);d.value.save_as(f);ok('nombre y sin cambios',g.evaluate("ds.name==='mi estudio.btab'&&!dirty"))
  z=zipfile.ZipFile(f);ok('zip correcto',z.testzip() is None and z.namelist()[0]=='mimetype');D=json.loads(z.read('datos.json'));print('  ',os.path.getsize(f)//1024,'KB; sin comprimir',sum(i.file_size for i in z.infolist())//1024,'KB')
  h=pag();h.set_input_files('#file',f) if False else h.evaluate("async a=>{await openFile(new File([Uint8Array.from(atob(a),c=>c.charCodeAt(0))],'mi estudio.btab'))}",__import__('base64').b64encode(open(f,'rb').read()).decode())
  B=h.evaluate(J);ok('datos iguales',A['ds']==B['ds'],[k for k in A['ds'] if A['ds'][k]!=B['ds'][k]]);ok('vista y etiquetas',A['view']==B['view'] and A['labels']==B['labels'])
  def nor(L):return h.evaluate("L=>L.map(([t,it,s,p,o])=>[t,it.map(i=>i.type==='chart'?{...i,svg:new XMLSerializer().serializeToString(new DOMParser().parseFromString(i.svg,'image/svg+xml'))}:i),s,p,o])",L)
  a,bb=nor(A['b']),nor(B['b']);ok('%d resultados iguales'%len(a),a==bb,[x[0] for x,y in zip(a,bb) if x!=y])
  g.evaluate("$('#out').scrollTop=0");h.evaluate("$('#out').scrollTop=0")
  ok('se ven igual',g.locator('#out .blk').first.screenshot()==h.locator('#out .blk').first.screenshot())
  # repetir con sintaxis lo guardado; añadir; preguntar
  ok('la orden se conserva',h.evaluate("blocks[0].op&&blocks[0].op.v.ivh===2.5"))
  h.evaluate("a=>{window.pr=openFile(new File([Uint8Array.from(atob(a),c=>c.charCodeAt(0))],'otro.btab'));}",__import__('base64').b64encode(open(f,'rb').read()).decode());h.wait_for_selector('.dlg');h.locator('.dlg').screenshot(path='/tmp/bt1.png');h.get_by_role('button',name='Conservarlos').click();h.evaluate('pr');ok('añadir resultados',h.evaluate('blocks.length')==2*len(a) and h.evaluate('dirty'))
  # archivo manipulado
  R=json.loads(z.read('resultados.json'));mal='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 10 10" onload="window.MAL=1"><script>window.MAL=1</script><image href="http://malo.example/x.png" onerror="window.MAL=1"/><foreignObject><img xmlns="http://www.w3.org/1999/xhtml" src="x" onerror="window.MAL=1"/></foreignObject><a xlink:href="javascript:window.MAL=1"><text>x</text></a><style>*{background:url(http://malo.example)}</style><rect fill="url(http://malo.example/a)" onclick="window.MAL=1" width="5" height="5"/><animate attributeName="href" values="javascript:1"/></svg>'
  X='<img src=x onerror="window.MAL=1">';R=[dict(titulo=X,tecnica='"><script>',sintaxis=X,orden=None,elementos=[dict(type='chart',svg=mal,alt=X),dict(type='chart',svg='<svg',alt=''),dict(type='text',text=X),dict(type='raro',html=X),dict(type='table',title=X,head=[[dict(t=X,cs=X,bg='red;background:url(http://malo.example)')]],body=[[dict(t=X,al='" onclick="',rs='2" onclick="window.MAL=1',fg='"><script>')]],notes=[X],st=dict(font='x"><script>window.MAL=1</script>',h='"x',p='"><b>',fs='9"'))])]
  D2=dict(D);D2['variables']=[dict(v) for v in D['variables']];D2['variables'][0].update(name=D2['variables'][0]['name'],label=X,align='"><b>',measure=X,labels=[[1,X],X])
  def haz(M,D,R):
    q=io.BytesIO();w=zipfile.ZipFile(q,'w');[w.writestr(n,json.dumps(x)) for n,x in (('biotabula.json',M),('datos.json',D),('resultados.json',R),('ajustes.json',{}))];w.close();return __import__('base64').b64encode(q.getvalue()).decode()
  AB="async a=>{dirty=false;blocks=[];try{await openFile(new File([Uint8Array.from(atob(a),c=>c.charCodeAt(0))],'x.btab'));return 'abierto'}catch(e){return e.message}}"
  M=dict(programa='BioTabula',formato=1,version='1.19');k=pag();red=[];k.on('request',lambda r:red.append(r.url));print('  ',k.evaluate(AB,haz(M,D2,R)));[(k.evaluate("v=>setView(v)",v),k.wait_for_timeout(200)) for v in('data','vars','out')]
  ok('nada se ejecuta',not k.evaluate('window.MAL') and not k.evaluate("document.querySelectorAll('#out script,#out image,#out foreignObject,#out img,#out a,#out [onclick],#out [onload],#out [onerror]').length"),k.evaluate("$('#out').innerHTML")[:900]);ok('nada se pide fuera',not[u for u in red if 'malo' in u],red)
  for n,x,m in(('versión futura',haz({**M,'formato':9},D,[]),'más reciente'),('otro programa',haz({**M,'programa':'x'},D,[]),'dañado'),('columnas de menos',haz(M,{**D,'columnas':D['columnas'][1:]},[]),'dañado'),('no es zip','aG9sYQ==','dañado')):
    r=k.evaluate(AB,x);ok(n,m in r,r)
  # .sav sigue siendo .sav, y sólo resultados
  k.evaluate("()=>{dirty=false;blocks=[];load(baseReal('regicor'),'a.sav');setView('data')}")
  with k.expect_download() as d:k.keyboard.press('Control+s')
  ok('un .sav se guarda como .sav',d.value.suggested_filename=='a.sav',d.value.suggested_filename)
  if len(sys.argv)>1:
    P=subprocess.Popen([sys.argv[1],f],env={**os.environ,'BIOTABULA_PRUEBA':'1'},stdout=subprocess.PIPE,text=True);U=P.stdout.readline().strip();v=pag(U);v.wait_for_selector('#out .blk');ok('doble clic: se abre al arrancar',v.evaluate("ds.name")=='mi estudio.btab' and v.evaluate('blocks.length')==len(a))
    ok('se entrega una sola vez',urllib.request.build_opener(urllib.request.ProxyHandler({})).open(U+'abrir').status==204);P.kill()
    P=subprocess.Popen([sys.argv[1],'/etc/passwd'],env={**os.environ,'BIOTABULA_PRUEBA':'1'},stdout=subprocess.PIPE,text=True);U=P.stdout.readline().strip();ok('no entrega otros archivos',urllib.request.build_opener(urllib.request.ProxyHandler({})).open(U+'abrir').status==204);P.kill()
  print('ERRORES',[e for e in E if '204' not in e]);print('FALLOS',F);b.close()
sys.exit(bool(F))
