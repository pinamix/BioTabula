# Base de secciones censales de la versión 1.18. Uso: python3 anade_18.py C2021_Indicadores.csv  (https://www.ine.es/censos2021/C2021_Indicadores.csv)
import json,os,sys
import pandas as pd
aq=os.path.dirname(os.path.abspath(__file__));d=json.load(open(aq+'/datos.json',encoding='utf-8'));q=pd.read_csv(sys.argv[1],dtype={k:str for k in('ccaa','cpro','cmun','dist','secc')})
PR='Araba/Álava|Albacete|Alicante/Alacant|Almería|Ávila|Badajoz|Balears, Illes|Barcelona|Burgos|Cáceres|Cádiz|Castellón/Castelló|Ciudad Real|Córdoba|Coruña, A|Cuenca|Girona|Granada|Guadalajara|Gipuzkoa|Huelva|Huesca|Jaén|León|Lleida|Rioja, La|Lugo|Madrid|Málaga|Murcia|Navarra|Ourense|Asturias|Palencia|Palmas, Las|Pontevedra|Salamanca|Santa Cruz de Tenerife|Cantabria|Segovia|Sevilla|Soria|Tarragona|Teruel|Toledo|Valencia/València|Valladolid|Bizkaia|Zamora|Zaragoza|Ceuta|Melilla'.split('|')
q['cod']=q.cpro+q.cmun+q.dist+q.secc;q=q.sort_values('cod');pc=lambda s:(s*100,1)
V=[('seccion','Código de la sección censal',(q.cod.astype(int),0),'nominal',[]),('provincia','Provincia',(q.cpro.astype(int),0),'nominal',[[i+1,n] for i,n in enumerate(PR)]),('municipio','Código del municipio',((q.cpro+q.cmun).astype(int),0),'nominal',[]),('personas','Personas',(q.t1_1,0),'scale',[]),
('pct_mujeres','Mujeres (%)',pc(q.t2_1),'scale',[]),('edad_media','Edad media (años)',(q.t3_1,1),'scale',[]),('pct_menor16','Menores de 16 años (%)',pc(q.t4_1),'scale',[]),('pct_mayor64','Mayores de 64 años (%)',pc(q.t4_3),'scale',[]),('pct_extranj','Nacionalidad extranjera (%)',pc(q.t5_1),'scale',[]),
('pct_superior','Estudios superiores (% de 16 o más años)',pc(q.t9_1),'scale',[]),('pct_paro','Paro (% de los activos)',pc(q.t10_1),'scale',[]),('pct_incapac','Pensión de incapacidad (% de 16 o más años)',pc(q.t13_1),'scale',[]),('pct_viudas','Personas viudas (%)',pc(q.t17_3),'scale',[]),('pct_solas','Hogares de una sola persona (%)',pc(q.t22_1/q.t21_1),'scale',[])]
f=lambda s,k:','.join('' if x!=x else ('%.*f'%(k,x)).removesuffix('.0') for x in s)
d['secciones']=dict(name='Secciones censales de España (Censo 2021)',vars=[dict(n=n,l=l,m=m,d=s[1],s=False,e=e) for n,l,s,m,e in V],data=[f(*s) for _,_,s,_,_ in V])
t=json.dumps(d,ensure_ascii=False,separators=(',',':'));open(aq+'/datos.json','w',encoding='utf-8').write(t)
open(aq+'/../src/datos.js','w',encoding='utf-8').write("// Generado por datos/hacer.sh y datos/anade_*.py a partir de los datos originales\nconst DATOS="+t+";\nif(typeof module!=='undefined')module.exports=DATOS;\n");print(len(d),'bases',len(q),'filas',sum(map(len,d['secciones']['data']))>>10,'KB')
