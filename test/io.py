import pyreadstat,pandas as pd,numpy as np,subprocess,json,openpyxl,datetime
df=pd.DataFrame({'edad':[30.5,np.nan,999,41,-2]*40,'sexo':[1.,2,1,2,1]*40,'nombre_largo_ñandú':['Ana','José María Ñíguez','','x','y']*40,'txt':['a'*300,'b','','é'*260,'z']*40,'f':[datetime.date(2020,3,5)]*200})
lab=dict(column_labels=['Edad en años','Sexo','','',''],variable_value_labels={'sexo':{1:'Hombre',2:'Mujer'},'nombre_largo_ñandú':{'José María Ñíguez':'Pepe'}},missing_ranges={'edad':[{'lo':998,'hi':999}]},variable_measure={'sexo':'nominal','edad':'scale'})
for n,c in(('b',False),('z',True)):pyreadstat.write_sav(df,f'/tmp/{n}.sav',compress=c,**lab)
subprocess.run(['pspp','-e','/dev/null','-o','/tmp/o.txt','/dev/stdin'],input="GET FILE='/tmp/b.sav'.\nSAVE OUTFILE='/tmp/p.sav' /COMPRESSED.\nSAVE OUTFILE='/tmp/u.sav' /UNCOMPRESSED.\n",text=True)
wb=openpyxl.Workbook();w=wb.active;w.append(['Edad (años)','sexo','Fecha','3x']);w.append([3.5,'H',datetime.date(2021,2,3),1]);w.append([None,'M & <c>',datetime.date(2022,2,3),2]);wb.create_sheet('Otra').append(['q']);wb.save('/tmp/i.xlsx')
js='''const IO=require('./src/io.js'),fs=require('fs');(async()=>{const R={};for(const n of 'bzpu'){const d=await IO.readSav(fs.readFileSync('/tmp/'+n+'.sav').buffer.slice?new Uint8Array(fs.readFileSync('/tmp/'+n+'.sav')):0);R[n]=d;}
const s=j=>JSON.stringify([j.rows.map(r=>r.slice()),j.vars.map(v=>[v.name,v.label,v.labels,v.miss,v.measure])]);const A=s(R.b);for(const n in R)console.log(n,R[n].rows.length,s(R[n])===A);const v=R.b;console.log(JSON.stringify(v.rows.slice(0,4)).replace(/a{20,}/,'aaa').replace(/é{20,}/,'ééé'),v.rows[0][3].length,v.rows[3][3].length);console.log(JSON.stringify(v.vars));
v.weight='sexo';fs.writeFileSync('/tmp/w.sav',IO.writeSav(v));const w=await IO.readSav(new Uint8Array(fs.readFileSync('/tmp/w.sav')));console.log(w.weight,JSON.stringify(w.vars.map(q=>[q.name,q.labels,q.miss])));
const x=await IO.readXlsx(new Uint8Array(fs.readFileSync('/tmp/i.xlsx')));console.log(x.map(q=>q.name));const d=IO.fromTable(await x[0].load());console.log(JSON.stringify(d.rows),d.vars.map(v=>v.name+v.fmt));fs.writeFileSync('/tmp/o.xlsx',IO.writeXlsx(d));
fs.writeFileSync('/tmp/o.docx',IO.writeDocx([{type:'h',level:1,text:'H'},{type:'table',title:'T',head:[[{t:'a',rs:2},{t:'b',cs:2}],[{t:'c'},{t:'d'}]],body:[[{t:'x',rs:2},{t:'1',num:1},{t:'2'}],[{t:'3'},{t:'4'}]],notes:['n']}]));
console.log(JSON.stringify(IO.fromTable(IO.parseCsv('a;b;c\\n1,5;x;\\n2;"y;z";3')).rows))})()'''
open('/tmp/t.js','w').write(js);print(subprocess.run(['node','/tmp/t.js'],capture_output=True,text=True))if 0 else subprocess.run(['node','/tmp/t.js'])
d,m=pyreadstat.read_sav('/tmp/w.sav',user_missing=True);print(d.head(4).to_string(max_colwidth=12));print(m.variable_value_labels,m.missing_ranges,m.column_names_to_labels,m.variable_measure)
print(subprocess.run(['pspp','-O','format=txt'],input="GET FILE='/tmp/w.sav'.\nDISPLAY DICTIONARY.\nFREQ sexo.",text=True,capture_output=True).stdout[-2600:])
print([[c.value for c in r] for r in openpyxl.load_workbook('/tmp/o.xlsx').active.rows]);import docx;t=docx.Document('/tmp/o.docx').tables[0];print([[c.text for c in r.cells] for r in t.rows])
