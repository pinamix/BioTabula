# Versión 1.16: sustituye las bases ajenas a las ciencias de la salud. Uso: python3 anade_16.py <carpeta con thornton_hiv.dta (causaldata), pneumo.csv (VGAM) y glucose2.csv (nlme)>
import json,os,sys
import pandas as pd
aq=os.path.dirname(os.path.abspath(__file__));de=sys.argv[1];d=json.load(open(aq+'/datos.json',encoding='utf-8'))
for k in('cartas','escarabajos','interlab'):d.pop(k,None)
V=lambda n,l,m='scale',dec=0,s=False,e=():dict(n=n,l=l,m=m,d=dec,s=s,e=[list(z) for z in e])
def pon(k,nombre,vs,cols):
  assert len(vs)==len(cols);tx=lambda z:'' if z is None or z!=z else ('%.10g'%z)
  d[k]=dict(name=nombre,vars=vs,data=[','.join(tx(z) for z in c) for c in cols]);print(k,[(v['n'],len(c)) for v,c in zip(vs,cols)])
SN=[(0,'No'),(1,'Sí')]
# el importe viene en dólares: 100 kwachas son 0,9456
t=pd.read_stata(de+'/thornton_hiv.dta');t=t[t.got.notna()&t.tinc.notna()];k=(t.tinc/.009456).round(-1);assert abs(t.tinc-k*.009456).max()<.001 and k.max()==300
g=(k>0).astype(int)+(k>=100)+(k>=200)
pon('vih_malaui','Incentivos para recoger la prueba del VIH (Malaui)',[V('aldea','Aldea','nominal'),V('incentivo','Vale ofrecido','ordinal',e=[(0,'Ninguno (control)'),(1,'Menos de 100 kwachas'),(2,'100 a 199 kwachas'),(3,'200 a 300 kwachas')]),V('importe','Importe del vale (kwachas)'),V('distancia','Distancia al centro (km)',dec=2),V('edad','Edad (años)'),V('vih','Resultado de la prueba del VIH','nominal',e=[(0,'Negativo'),(1,'Positivo')]),V('recogio','Fue a recoger el resultado','nominal',e=SN)],
 [list(t.villnum),list(g),list(k),[round(float(z),3) for z in t.distvct],list(t.age),list(t.hiv2004.where(t.hiv2004>=0)),list(t.got)])
p=pd.read_csv(de+'/pneumo.csv');c=p.mild+p.severe
pon('mineros','Neumoconiosis en mineros del carbón',[V('anos','Años de trabajo en la mina',dec=1),V('mineros','Mineros explorados'),V('sanos','Sin neumoconiosis'),V('leve','Neumoconiosis leve'),V('grave','Neumoconiosis grave'),V('casos','Con neumoconiosis, leve o grave')],[list(p['exposure.time']),list(p.normal+c),list(p.normal),list(p.mild),list(p.severe),list(c)])
q=pd.read_csv(de+'/glucose2.csv').sort_values(['Subject','Date','Time'])
pon('glucosa','Glucosa en sangre después de beber alcohol',[V('persona','Persona','nominal'),V('sesion','Sesión','nominal',e=[(1,'Sin aditivo en la dieta'),(2,'Con aditivo en la dieta')]),V('minuto','Minutos desde que bebió'),V('glucosa','Glucosa en sangre (mmol/l)',dec=1)],[list(q.Subject),list(q.Date),list(q.Time*10),list(q.glucose)])
json.dump(d,open(aq+'/datos.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
