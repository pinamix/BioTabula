# Contrasta los cálculos de la versión 1.14 con scipy y statsmodels
import os
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/..')
import json,subprocess,itertools,math,numpy as np,scipy.stats as st,pandas as pd,warnings,statsmodels.api as sm
from statsmodels.tsa.stattools import acf,pacf,kpss
from statsmodels.tsa.seasonal import seasonal_decompose
from statsmodels.tsa.holtwinters import ExponentialSmoothing as HW
from statsmodels.tsa.statespace.sarimax import SARIMAX
warnings.filterwarnings('ignore')
def P(k,a,b,tol=1e-4):
  a=np.array(a,float).ravel();b=np.array(b,float).ravel();e=np.max(np.abs(a-b)/np.maximum(1e-2,np.abs(b)));print('OK ' if e<tol else 'MAL',k,a[:6].round(5),b[:6].round(5) if e>=tol else '')
def C(k,c,*x):print('OK ' if c else 'MAL',k,*x)
def js(D,cod):
  json.dump(D,open('/tmp/r6.json','w'),default=lambda o:o.tolist());open('/tmp/r6.js','w').write("const R=process.cwd()+'/src/';global.S=require(R+'stats.js');for(const f of['stats2','stats3','stats4','stats5','stats6'])require(R+f+'.js');const D=require('/tmp/r6.json'),o={},T0={},M=(k,f)=>{const t=Date.now();o[k]=f();T0[k]=Date.now()-t;};"+cod+";console.log(JSON.stringify(T0));console.log(JSON.stringify(o,(k,v)=>v instanceof Float64Array?[...v]:v));")
  r=subprocess.run(['node','/tmp/r6.js'],capture_output=True,text=True);print(r.stderr[:1500]);L=r.stdout.strip().split('\n');print(L[0]);return json.loads(L[-1])
B=json.load(open('datos/datos.json'))
def base(k):return pd.DataFrame({v['n']:(z if v['s'] else [float(q) if q else np.nan for q in z.split(',')]) for v,z in zip(B[k]['vars'],B[k]['data'])})
# ---------- series
T=base('trafico');y=T.graves.values;ly=np.log(y);X=T[['ley','gasolina']].values
o=js(dict(y=y,ly=ly,X=X.T,Y=T[['graves','delante','detras','km','gasolina']].values.T),"""M('acf',()=>S.acf(D.y,24,{bart:true}));M('da',()=>S.descomp(D.y,12,false));M('dm',()=>S.descomp(D.y,12,true));M('sp',()=>S.espectro(D.y,{v:'none'}));M('k',()=>S.kpss(D.y));
for(const t in S.ETS)M(t,()=>{const r=S.ets(D.y,12,t);return{...r,f:r.pron(6)};});M('a1',()=>{const r=S.arima(D.ly,{p:1,q:1,P:0,D:1,Q:1,s:12,cte:false,X:D.X});return{...r,f:r.pron(4,D.X.map(x=>[0,0,0,0].map(()=>x[191])))};});M('a2',()=>{const r=S.arima(D.ly,{p:2,d:0,q:0,P:1,s:12});return{...r,f:r.pron(4)};});M('a3',()=>{const y=D.ly.slice();y[50]=y[51]=NaN;const r=S.arima(y,{p:1,d:1,q:1,cte:false});return{...r,f:r.pron(4)};});M('au',()=>S.autoArima(D.ly,12));M('aux',()=>S.autoArima(D.ly,12,D.X));M('mct',()=>{const r=S.mct(D.Y,3);return{M:r.M.map(q=>({sel:q.sel,T:q.T,R:q.f.R2})),f:r.pron(6)};});M('ccf',()=>S.ccf(D.y,D.Y[3],5))""")
P('acf',o['acf']['r'],acf(y,nlags=24)[1:]);P('pacf',o['acf']['pa'],pacf(y,nlags=24,method='ldb')[1:]);q=sm.stats.acorr_ljungbox(y,lags=24);P('ljung',o['acf']['lb'],q.lb_stat);P('ljung p',o['acf']['pl'],q.lb_pvalue)
for k,m in(('da','additive'),('dm','multiplicative')):
  q=seasonal_decompose(y,model=m,period=12);P('desc '+m,o[k]['S'],q.seasonal);P('desc tend',[v for v in o[k]['T'] if v is not None],q.trend[~np.isnan(q.trend)])
f=np.abs(np.fft.rfft(y-y.mean()))**2*2/len(y);f[-1]/=2;P('periodograma',[q['I'] for q in o['sp']],f[1:]);P('suma del periodograma',sum(q['I'] for q in o['sp']),((y-y.mean())**2).sum());P('kpss',o['k'],kpss(y,nlags=int(4*(192/100)**.25))[0])
for k,a in dict(simple={},holt=dict(trend='add'),damp=dict(trend='add',damped_trend=True),seas=dict(seasonal='add',seasonal_periods=12),wadd=dict(trend='add',seasonal='add',seasonal_periods=12),wmul=dict(trend='add',seasonal='mul',seasonal_periods=12)).items():
  r=HW(y,initialization_method='estimated',**a).fit();C('ets '+k,o[k]['sse']<=r.sse*1.003,round(o[k]['sse']),round(r.sse),[round(z[1],3) for z in o[k]['par']],'pred',np.round(o[k]['f']['m'][:2]),r.forecast(2).round())
def ar(k,z,ex,xf,**a):
  ini=np.array([q['b'] for q in o[k]['reg']]+sum(o[k]['u'],[])+[o[k]['s2']])
  r=SARIMAX(z,exog=ex,simple_differencing=False,**a);r=SARIMAX(z,exog=ex,simple_differencing=True,**a).fit(disp=0,maxiter=500,start_params=ini);C('arima '+k,o[k]['ll']>=r.llf-1e-3,o[k]['ll'],r.llf);print('   ',np.round(sum(o[k]['u'],[])+[q['b'] for q in o[k]['reg']],4),r.params.round(4));print('   ee',np.round([q['se'] for q in o[k]['par']+o[k]['reg']],4),r.bse.round(4))
  g=SARIMAX(z,exog=ex,**a).filter(r.params) if ex is None else SARIMAX(z,exog=ex,**a).filter(r.params);h=g.get_forecast(4,exog=xf);P('   pred',o[k]['f']['m'],h.predicted_mean,2e-3);P('   var pred',np.sqrt(o[k]['f']['v']),h.se_mean,.03)
ar('a1',ly,X,np.tile(X[-1],(4,1)),order=(1,0,1),seasonal_order=(0,1,1,12));ar('a2',ly,None,None,order=(2,0,0),seasonal_order=(1,0,0,12),trend='c')
z=ly.copy();z[50]=z[51]=np.nan;ar('a3',z,None,None,order=(1,1,1))
print(o['au'],o['aux']);print([[(t['j'],round(t['p'],4)) for t in q['T']] for q in o['mct']['M']]);print(o['mct']['f'][0]);print(o['ccf'])
# ---------- valores perdidos e imputación
r=np.random.default_rng(5);n=400;A=r.normal(size=(n,4))@np.linalg.cholesky(.5*np.eye(4)+.5).T*[2,1,5,1]+[1,2,3,4];F=A.copy();F[r.random(n)<.2,1]=np.nan;F[r.random(n)<.3*(A[:,0]>1),2]=np.nan;F[r.random(n)<.1,3]=np.nan
cat=(A[:,0]+r.normal(size=n)>1).astype(float);cat[r.random(n)<.15]=np.nan
pu=base('pulmon');pc=[c for c in pu.columns if c in('dias','muerte','edad','ecog')];q=pu[pc].dropna();
g1=np.round(r.normal(size=9),1);g2=np.round(r.normal(.8,1.4,size=8),1)
o=js(dict(F=[[None if np.isnan(v) else v for v in c] for c in F.T],cat=[None if np.isnan(v) else v for v in cat],t=q.dias.values,e=(q.muerte==1).astype(int).values,x=q.edad.values,z=q.ecog.values,g1=g1,g2=g2,a=[3,1,2,2,3,1,2,3,3,2],b=[2,1,1,2,2,1,1,3,1,3]),"""M('em',()=>S.emN(D.F));M('mi',()=>{const V=[...D.F.map((x,j)=>({x,pmm:j===2})),{x:D.cat,cat:[0,1]}],r=S.mice(V,{m:20,it:8});return r.D.map(d=>{const f=S.wls(d.X[0],d.X.slice(1),d.X[0].map(()=>1));return{m:S.mean(d.X[2]),v:S.variance(d.X[2])/400,b:f.b[2],s:f.se[2]**2,c:S.mean(d.X[4])};});});o.rm=S.rubin(o.mi.map(q=>q.m),o.mi.map(q=>q.v),399);o.rb=S.rubin(o.mi.map(q=>q.b),o.mi.map(q=>q.s),395);
M('cox',()=>S.coxT(D.t,D.e,[D.x,D.z],[(i,t)=>D.z[i]*Math.log(t)]));M('c0',()=>S.coxT(D.t,D.e,[D.x,D.z],[]));o.c1=S.cox(D.t,D.e,[D.x,D.z]);o.k1=S.ks1(D.g1,S.normCdf);o.k2=S.ks2(D.g1,D.g2);o.ww=S.wwolf(D.g1,D.g2);o.mo=S.moses(D.g1,D.g2);o.h2=S.hl2(D.g1,D.g2);o.h1=S.hl1(D.g1);o.ho=S.homog(D.a,D.b);o.c5=[2,5,10,25].map(S.consR);const G=S.azar(4);o.big=0;{const N=5000,X=[...Array(8)].map(()=>[...Array(N)].map(()=>S.normInv(G())));for(const x of X.slice(1))for(let i=0;i<N;i++){x[i]+=X[0][i];if(G()<.1)x[i]=null;}M('miG',()=>S.mice(X.map(x=>({x,pmm:true})),{m:5}).D.length);M('emG',()=>S.emN(X).it);}""")
# EM: máxima verosimilitud directa
import scipy.optimize as so
from statsmodels.tools.numdiff import approx_hess
def nll(p):
  m=p[:4];L=np.zeros((4,4));L[np.tril_indices(4)]=p[4:];V=L@L.T;s=0
  for k,ix in gr.items():
    w=~np.isnan(F[ix[0]]);s+=-st.multivariate_normal(m[w],V[np.ix_(w,w)]).logpdf(F[np.ix_(ix,np.where(w)[0])]).sum()
  return s
gr={}
for i in range(n):gr.setdefault(tuple(np.isnan(F[i])),[]).append(i)
L0=np.linalg.cholesky(np.array(o['em']['V'])*(n-1)/n);p0=np.r_[o['em']['mu'],L0[np.tril_indices(4)]];ref=so.minimize(nll,p0*1.05,method='BFGS').x;Lr=np.zeros((4,4));Lr[np.tril_indices(4)]=ref[4:];P('EM medias',o['em']['mu'],ref[:4],1e-3);P('EM covarianzas',o['em']['V'],Lr@Lr.T*n/(n-1),1e-3)
x2=0
for k,ix in gr.items():
  w=~np.array(k);d=F[np.ix_(ix,np.where(w)[0])].mean(0)-np.array(o['em']['mu'])[w];x2+=len(ix)*d@np.linalg.solve(np.array(o['em']['V'])[np.ix_(w,w)],d)
P('Little',[o['em']['x2'],o['em']['df']],[x2,sum((~np.array(k)).sum() for k in gr)-4])
print('MI media',o['rm']['q'],o['rm']['se'],'completos',A[:,2].mean(),'| EM',o['em']['mu'][2]);print('MI coef',o['rb'],sm.OLS(A[:,0],sm.add_constant(np.c_[A[:,1:],np.nan_to_num(cat)])).fit().params[2])
t=q.dias.values;e=(q.muerte==1).values;z=q.ecog.values;ed=q.edad.values;U=np.unique(t[e]);sc=np.array([.1,1,1])
def npl(b):
  b=b*sc;s=0
  for u in U:
    I=t>=u;E_=(t==u)&e;h=b[0]*(ed-ed.mean())+b[1]*z+b[2]*z*np.log(u);s-=h[E_].sum()-E_.sum()*np.log(np.exp(h[I]).sum())
  return s
f=so.minimize(npl,np.zeros(3),method='BFGS',options=dict(gtol=1e-7));P('Cox tiempo',o['cox']['b'],f.x*sc,1e-3);P('Cox tiempo ee',np.sqrt(np.diag(o['cox']['V'])),np.sqrt(np.diag(np.linalg.inv(approx_hess(f.x,npl))))*sc,1e-2)
P('Cox fijo',o['c0']['b']+[o['c0']['ll'],o['c0']['score']],o['c1']['b']+[o['c1']['ll'],o['c1']['score']])
k=st.kstest(g1,'norm');P('ks1',o['k1']['d'],k.statistic);k=st.ks_2samp(g1,g2);P('ks2',o['k2']['d'],k.statistic)
z=np.r_[g1,g2];W=set();u,c=np.unique(z,return_counts=True)
def rach(l):return 1+sum(a!=b for a,b in zip(l,l[1:]))
bl=[[0]*int((g1==v).sum())+[1]*int((g2==v).sum()) for v in u];W=[rach(sum(p,())) for p in itertools.product(*[set(itertools.permutations(b)) for b in bl])];P('rachas',[o['ww']['min']['r'],o['ww']['max']['r']],[min(W),max(W)])
al=[rach([int(i in s) for i in range(17)]) for s in itertools.combinations(range(17),9)];P('rachas exacta',o['ww']['min']['pe'],np.mean(np.array(al)<=min(W)))
rk=st.rankdata(z)[:9];
for h,k in((0,'t'),(1,'r')):
  s=np.sort(rk);sp=math.floor(s[8-h]-s[h]+1.5);D=[c[8-h]-c[h]+1 for c in itertools.combinations(range(17),9)];P('Moses '+k,[o['mo'][k]['s'],o['mo'][k]['p']],[sp,np.mean(np.array(D)<=sp)])
P('HL',o['h2']['e'],np.median(np.subtract.outer(g1,g2)));P('HL1',o['h1']['e'],np.median([(g1[i]+g1[j])/2 for i in range(9) for j in range(i+1)]));print(o['h2'],o['h1'],o['ho'])
P('constantes',[[c['d2'],c['d3'],c['c4']] for c in o['c5']],[[1.128,.853,.7979],[2.326,.864,.94],[3.078,.797,.9727],[3.931,.708,.9896]],2e-3)
# Imputación por emparejamiento con predictores discretos: la varianza entre copias debe ser la de Rubin (m=40) y el sesgo, pequeño
r=np.random.default_rng(3);n=1500;g=(r.random(n)<.3).astype(float);w=np.round(np.clip(r.normal(8,3,n),0,10));y=10+2*g-.3*w+r.normal(size=n)*2;yf=y.copy();yf[r.random(n)<.15+.3*g]=np.nan
o=js(dict(g=g,w=w,y=[None if np.isnan(v) else v for v in yf]),"""for(const[k,p]of[['pmm',true],['nor',false]]){const r=S.mice([{x:D.y,pmm:p},{x:D.g,cat:[0,1]},{x:D.w,pmm:p}],{m:100,it:3});o[k]=S.rubin(r.D.map(d=>S.mean(d.X[0])),r.D.map(d=>S.variance(d.X[0])/1500),1499);}""")
for k in('pmm','nor'):C('MI '+k,abs(o[k]['q']-y.mean())<.12 and o[k]['fmi']<.45,o[k]['q'],o[k]['se'],o[k]['fmi'],'real',y.mean(),y.std()/n**.5)
C('MI mismas varianzas',.6<o['pmm']['B']/o['nor']['B']<1.7,o['pmm']['B'],o['nor']['B'])
