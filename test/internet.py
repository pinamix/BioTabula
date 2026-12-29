# Abre datos de internet con el programa en marcha. Uso: python3 test/internet.py ruta_del_programa_de_Linux
import os,subprocess,sys,urllib.request,urllib.error
from playwright.sync_api import sync_playwright
P=subprocess.Popen([sys.argv[1]],env={**os.environ,'BIOTABULA_PRUEBA':'1'},stdout=subprocess.PIPE,text=True);U=P.stdout.readline().strip()
def pide(u,h):
  o=urllib.request.build_opener(urllib.request.ProxyHandler({}))
  try:return o.open(urllib.request.Request(U+'bajar',data=u.encode(),headers=h)).status
  except urllib.error.HTTPError as e:return e.code,urllib.request.unquote(e.headers.get('X-Error',''))
R='https://raw.githubusercontent.com/'
print('sin cabecera',pide(R,{}),'otro origen',pide(R,{'X-BioTabula':'1','Origen':'x','Origin':'http://malo.example'}),'archivo',pide('file:///etc/passwd',{'X-BioTabula':'1'}))
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--proxy-bypass-list=127.0.0.1']);g=b.new_page(viewport=dict(width=1280,height=800));E=[];g.on('pageerror',lambda e:E.append(str(e)));g.goto(U)
  for u in ['https://github.com/mwaskom/seaborn-data/blob/master/penguins.csv',R+'tidyverse/haven/main/tests/testthat/spss/datetime.sav',R+'tidyverse/readxl/main/inst/extdata/deaths.xlsx','https://github.com/mwaskom/seaborn-data',R+'mwaskom/seaborn-data/master/noexiste.csv','hola']:
    g.evaluate('dirty=false');g.click('#menu>.m>button:text-is("Archivo")');g.locator('#menu .m.open .it',has_text='Abrir datos de internet').click();g.locator('.dlg input').fill(u);g.locator('.dlg .btn.p').click()
    for _ in range(80):
      g.wait_for_timeout(150)
      if not g.locator('.dlg').count() or g.locator('.err:visible').count() or g.locator('.dlg').count()>1:break
    if u.endswith('.csv') and 'penguins' in u:g.screenshot(path='/tmp/i1.png')
    if g.locator('.dlg').count()>1:g.locator('.dlg').last.locator('.btn.p').click();g.wait_for_timeout(300)
    print(u.split('/')[-1],'->',g.locator('.err:visible').inner_text() if g.locator('.err:visible').count() else g.inner_text('#dsn')+' | '+g.inner_text('#stat'));[g.keyboard.press('Escape') for _ in range(g.locator('.dlg').count())]
  print('ERRORES',E);b.close()
P.kill()
