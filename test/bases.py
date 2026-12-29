import pyreadstat,glob,openpyxl,os
B='./out/bases/'
for f in sorted(glob.glob(B+'SAV/*.sav')):
    d,m=pyreadstat.read_sav(f);n=os.path.basename(f)[:-4];w=openpyxl.load_workbook(B+'Excel/'+n+'.xlsx',read_only=True).active;c=open(B+'CSV/'+n+'.csv',encoding='utf-8-sig').read().strip().split('\n')
    assert len(d)==len(c)-1==sum(1 for _ in w.iter_rows())-1,n
    print(n,d.shape,'sin etiqueta:',[a for a,b in m.column_names_to_labels.items() if not b], len(m.variable_value_labels))
