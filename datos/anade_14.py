# Añade a datos.json las bases de la versión 1.14. Uso: python3 anade_14.py <carpeta con Seatbelts.csv, coop.csv y hospital_infections.rda>
import csv,json,os,sys
import pyreadr
aq=os.path.dirname(os.path.abspath(__file__));de=sys.argv[1];d=json.load(open(aq+'/datos.json',encoding='utf-8'))
V=lambda n,l,m='scale',dec=0,s=False,e=():dict(n=n,l=l,m=m,d=dec,s=s,e=[list(z) for z in e])
def pon(k,nombre,vs,cols):
  assert len(vs)==len(cols);tx=lambda z:'' if z is None else ('%.10g'%z)
  d[k]=dict(name=nombre,vars=vs,data=[c if v['s'] else ','.join(tx(z) for z in c) for v,c in zip(vs,cols)])
MES=list(enumerate('Enero Febrero Marzo Abril Mayo Junio Julio Agosto Septiembre Octubre Noviembre Diciembre'.split(),1));SN=[(0,'No'),(1,'Sí')]
r=list(csv.DictReader(open(de+'/Seatbelts.csv')));N=range(len(r));f=lambda k:[float(q[k]) for q in r]
pon('trafico','Accidentes de tráfico y cinturón (Reino Unido)',[V('periodo','Periodo','nominal',s=True),V('anio','Año','ordinal'),V('mes','Mes','ordinal',e=MES),V('muertos','Conductores muertos'),V('graves','Conductores muertos o heridos graves'),V('delante','Pasajeros delanteros muertos o graves'),V('detras','Pasajeros traseros muertos o graves'),V('km','Distancia recorrida (km)'),V('gasolina','Precio de la gasolina',dec=4),V('furgonetas','Conductores de furgoneta muertos'),V('ley','Cinturón obligatorio','nominal',e=SN)],
 [['%d-%02d'%(1969+i//12,i%12+1) for i in N],[1969+i//12 for i in N],[i%12+1 for i in N],f('DriversKilled'),f('drivers'),f('front'),f('rear'),f('kms'),[round(z,5) for z in f('PetrolPrice')],f('VanKilled'),f('law')])
h=list(pyreadr.read_r(de+'/hospital_infections.rda').values())[0];h['month']=h.month.astype(str).str[:7];h['hospital']=h.hospital.astype(str);H=sorted(h.hospital.unique());I=['CDI','BAC','UTI']
h=h.sort_values(['month','hospital','infection'],key=lambda s:s.map(I.index) if s.name=='infection' else s)
pon('infecciones','Infecciones hospitalarias en Dinamarca',[V('periodo','Mes','nominal',s=True),V('hospital','Hospital','nominal',s=True),V('infeccion','Tipo de infección','nominal',e=[(1,'Clostridioides difficile'),(2,'Bacteriemia'),(3,'Infección urinaria')]),V('casos','Casos nuevos'),V('dias','Días de estancia en riesgo')],
 [list(h.month),list(h.hospital),[I.index(z)+1 for z in h.infection],[int(z) for z in h.n],[round(float(z)) for z in h.days]])
c=[q for q in csv.DictReader(open(de+'/coop.csv')) if q['Spc']=='S1'];n=range(len(c))
pon('interlab','Ensayo entre seis laboratorios',[V('serie','Serie (laboratorio y lote)','ordinal'),V('laboratorio','Laboratorio','nominal'),V('lote','Lote','nominal'),V('concentracion','Concentración medida',dec=2)],[[i//2+1 for i in n],[int(q['Lab'][1:]) for q in c],[int(q['Bat'][1:]) for q in c],[float(q['Conc']) for q in c]])
for k in('trafico','infecciones','interlab'):print(k,[(v['n'],(z if v['s'] else z.split(','))[:4],len(z if v['s'] else z.split(','))) for v,z in zip(d[k]['vars'],d[k]['data'])])
json.dump(d,open(aq+'/datos.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
