# Intervalos del histograma frente a numpy: amplitud, número, límites, Sturges, Scott, Freedman-Diaconis y el extremo incluido
import os,sys,numpy as np
from playwright.sync_api import sync_playwright
F=[]
def ok(n,a,b):
  o=len(a)==len(b) and np.allclose(a,b);print('OK ' if o else 'FALLA',n,list(a)[:12]);o or F.append((n,list(b)))
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page();g.goto('file://'+os.getcwd()+'/dist/BioTabula.html')
  x=np.array(g.evaluate("()=>{load(baseReal('regicor'),'r');const j=vix('imc');return ds.rows.map(r=>r[j]).filter(z=>z!=null)}"));n=len(x)
  I=lambda o:g.evaluate("([x,o])=>{const r=G.intervalos(x,o);return[r.L,r.cu(x).c]}",[x.tolist(),o])
  der=lambda L:[int(((x>=a)&(x<c)).sum()) for a,c in zip(L,L[1:])];izq=lambda L:[int(((x>a)&(x<=c)).sum()) for a,c in zip(L,L[1:])]
  def c(nom,o,L=None,cd=False):
    l,f=I(o)
    if L is not None:ok(nom+', límites',l,L)
    # el primer límite y el último se cuentan siempre
    d2=(izq if cd else der)(l)
    if cd:d2[0]+=int((x==l[0]).sum())
    else:d2[-1]+=int((x==l[-1]).sum())
    ok(nom+', frecuencias',f,d2);return l
  l=c('amplitud 2,5 desde 15',dict(iv='h',h=2.5,ini=15));assert l[0]==15 and abs(l[1]-17.5)<1e-9
  l=c('ocho intervalos',dict(iv='k',k=8));assert len(l)==9
  c('límites desiguales',dict(iv='c',ct='15; 18,5; 25; 30; 60'),[15,18.5,25,30,60]);c('límite superior incluido',dict(iv='c',ct='15; 18,5; 25; 30; 60',cd='d'),[15,18.5,25,30,60],True)
  s=x.std(ddof=1);q=np.subtract(*np.percentile(x,[75,25]))
  for k,h in(('sc',3.49*s*n**(-1/3)),('fd',2*q*n**(-1/3))):
    l=c(k,dict(iv=k));print('   amplitud de la regla',round(h,3),'usada',round(l[1]-l[0],3))
  l=c('Sturges',dict(iv='st'));print('   intervalos',len(l)-1,'regla',int(np.ceil(1+np.log2(n))))
  b.close()
print('FALLOS',F);sys.exit(bool(F))
