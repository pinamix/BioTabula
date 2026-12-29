# Contrasta los cálculos de la versión 1.13 con scipy, scikit-learn y statsmodels
import os
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/..')
import json,subprocess,itertools,numpy as np,scipy.stats as st,scipy.optimize as so,statsmodels.api as sm,pandas as pd,warnings
from sklearn.cross_decomposition import PLSRegression
from sklearn.metrics import silhouette_samples
from sklearn.neighbors import KNeighborsClassifier
from sklearn.tree import DecisionTreeClassifier,DecisionTreeRegressor
from sklearn.isotonic import IsotonicRegression
warnings.filterwarnings('ignore');rng=np.random.default_rng(8)
n=200;X=rng.normal(size=(n,4));X[:,3]+=X[:,0];z=np.exp(rng.normal(size=n)*.4);y=1+X@[.8,0,.5,-.3]+rng.normal(size=n)*z**.75
u=rng.normal(size=n);Z=rng.normal(size=(n,3));e1=Z@[.6,.4,.3]+u+rng.normal(size=n);y2=1+.7*e1+.5*X[:,0]-u+rng.normal(size=n)
tt=np.linspace(0,10,60);yn=5*np.exp(-.4*tt)+1+rng.normal(size=60)*.1
dos=np.array([1.,2,4,8,16,32]);m=np.full(6,40);r=np.array([1,5,12,22,34,39]);yb=(rng.random(n)<st.norm.cdf(.3+X[:,0]*.7)).astype(int)
Y2=np.c_[y,X[:,1]-X[:,2]+rng.normal(size=n)]
o3=np.array([12,5,9,14,20,7,8,16,11,6,13,18,9,22,15,10,7,21]) # 2x3x3
g=rng.integers(0,3,n);Xk=X+np.outer(g,[1.5,1,0,0]);yo=np.digitize(y,[-.5,.8,1.8]);cat=rng.integers(0,4,n)
lik=np.clip(np.round(3+X[:,[0]]*.9+rng.normal(size=(n,5))*.8),1,5).astype(int)
P2=rng.normal(size=(9,2));DM=np.sqrt(((P2[:,None]-P2[None])**2).sum(-1));DN=DM**1.5+.3;np.fill_diagonal(DN,0)
S1=rng.normal(size=(14,2));O1=rng.normal(size=(6,2));RE=np.sqrt(((S1[:,None]-O1[None])**2).sum(-1))
D=dict(X=X.T,z=z,y=y,e1=e1,y2=y2,Z=Z.T,tt=tt,yn=yn,ld=np.log10(dos),m=m,r=r,yb=yb,Y2=Y2.T,o3=o3,g=g,Xk=Xk.T,yo=yo,cat=cat,lik=lik.T,DM=DM,DN=DN,RE=RE)
json.dump(D,open('/tmp/r5.json','w'),default=lambda o:o.tolist())
js="""const R=process.cwd()+'/src/';global.S=require(R+'stats.js');for(const f of['stats2','stats3','stats4','stats5'])require(R+f+'.js');const D=require('/tmp/r5.json'),o={},T0={};const M=(k,f)=>{const t=Date.now();o[k]=f();T0[k]=Date.now()-t;};
M('wls',()=>S.wls(D.y,D.X,D.z.map(v=>v**-1.5)));M('tsls',()=>S.tsls(D.y2,[D.e1,D.X[0]],[...D.Z,D.X[0]]));M('nls',()=>S.nls(D.yn,b=>D.tt.map(t=>b[0]*Math.exp(-b[1]*t)+b[2]),[1,.1,0]));M('pro',()=>S.binreg(D.r,D.m,[D.ld]));M('lgt',()=>S.binreg(D.yb,D.yb.map(()=>1),D.X,'logit'));M('prb',()=>S.binreg(D.yb,D.yb.map(()=>1),D.X));o.fi=S.fieller(o.pro.b[0],o.pro.b[1],o.pro.V[0][0],o.pro.V[0][1],o.pro.V[1][1],0,1.959963985);
M('pls1',()=>S.pls([D.y],D.X,2));M('pls2',()=>S.pls(D.Y2,D.X,3));M('best',()=>S.autoLin(D.y,D.X,[[0],[1],[2],[3]],'best'));M('fw',()=>S.autoLin(D.y,D.X,[[0],[1],[2],[3]],'fw'));M('mono',()=>S.mono(D.y,D.z));
M('ipf',()=>S.ipf(D.o3,[2,3,3],[[0,1],[1,2]]));M('ll',()=>S.loglin(D.o3,[2,3,3],[[0],[1],[2],[0,1],[1,2]]));M('hi',()=>S.hilog(D.o3,[2,3,3],3,.05));
M('sil',()=>S.silueta(D.Xk,D.g,3));M('knn',()=>S.vecinos(D.Xk,[...Array(150).keys()],[...Array(50).keys()].map(i=>i+150),7));
const V=D.Xk.map(x=>({x,t:'c'}));const I=D.y.map((_,i)=>i);M('cart',()=>{const a=S.arbol(D.g,3,V,I,{met:'cart',mp:3,mn:10,mc:5,mg:0});return[a.nod.map(q=>q.n),I.map(i=>a.baja(i).p)];});M('cartr',()=>{const a=S.arbol(D.y,0,V,I,{met:'cart',mp:3,mn:10,mc:5,mg:0});return I.map(i=>a.baja(i).p);});
M('chaid',()=>{const a=S.arbol(D.yo,4,[{x:D.cat,t:'n',m:4},{x:D.X[0],t:'c'},{x:D.lik[0].map(v=>v-1),t:'o',m:5}],I,{met:'chaid',mp:3,mn:40,mc:15,am:.05,as:.05,bo:true});return a.nod.map(q=>[q.n,q.s&&q.s.j,q.s&&q.s.pa,q.s&&q.s.e]);});
M('cnu',()=>S.catreg(D.y,'nu',D.X.map(x=>({x,n:'nu'}))));M('cno',()=>S.catreg(D.y,'nu',[{x:D.lik[0],n:'no'},{x:D.cat,n:'no'}]));M('cor',()=>S.catreg(D.yo,'or',[{x:D.lik[0],n:'or'},{x:D.lik[1],n:'or'},{x:D.X[2],n:'nu'}]));
M('pnu',()=>S.catpca(D.lik.map(x=>({x,n:'nu'})),2));M('pmn',()=>S.catpca(D.lik.map(x=>({x,n:'mn'})),2));M('por',()=>S.catpca(D.lik.map(x=>({x,n:'or'})),2));M('pno',()=>S.catpca(D.lik.map(x=>({x,n:'no'})),2));
for(const t of['ratio','int','ord']){M('sm'+t,()=>S.smacof(D.DM,2,{tr:t}));M('sn'+t,()=>S.smacof(D.DN,2,{tr:t}));M('al'+t,()=>S.alscal(D.DN,2,{tr:t}));}M('un',()=>S.unfold(D.RE,2));M('unf',()=>S.unfold(D.RE.map((r,i)=>r.map(v=>v*(1+i%3))),2,{fil:true}));
M('bi',()=>S.bietapico(D.Xk,[D.g],{}));M('bi5',()=>{const r=S.azar(3),N=5000,X=[0,1,2].map(()=>Array.from({length:N},(_,i)=>(i%4)*4*(1)+S.normInv(r())));const q=S.bietapico(X,[X[0].map((_,i)=>i%2)],{});return[q.k,q.N];});
const tr=I.slice(0,140),te=I.slice(140),Y=[0,1,2].map(c=>D.g.map(v=>+(v===c))),xs=D.Xk.map(S.z01);M('mlp',()=>{const m=S.mlp(xs,Y,tr,te,{h:[4]});return te.filter(i=>{const p=m.pred(m.fila(i));return p.indexOf(Math.max(...p))===D.g[i];}).length/60;});M('mlp2',()=>{const m=S.mlp([S.z01(D.tt)],[S.z01(D.yn)],[...Array(60).keys()],[],{h:[3,2],cl:false,dec:0});return m.err([...Array(60).keys()])*2/60;});M('rbf',()=>{const m=S.rbf(xs,Y,tr,te,{h:6});return te.filter(i=>{const p=m.pred(m.fila(i));return p.indexOf(Math.max(...p))===D.g[i];}).length/60;});
M('mlpbig',()=>{const r=S.azar(3),N=3000,X=Array.from({length:12},()=>Array.from({length:N},()=>S.normInv(r()))),y=X[0].map((v,i)=>+(v*X[1][i]+X[2][i]>0)),J=[...Array(N).keys()],m=S.mlp(X,[y.map(v=>1-v),y],J.slice(0,2100),J.slice(2100),{h:[6]});return[m.it,J.slice(2100).filter(i=>(m.pred(m.fila(i))[1]>.5)===!!y[i]).length/900];});
console.log(JSON.stringify(T0));console.log(JSON.stringify(o,(k,v)=>v instanceof Float64Array?[...v]:v));"""
open('/tmp/r5.js','w').write(js);r_=subprocess.run(['node','/tmp/r5.js'],capture_output=True,text=True);print(r_.stderr[:1500]);L=r_.stdout.strip().split('\n');print(L[0]);o=json.loads(L[-1])
def P(k,a,b,tol=1e-4):
  a=np.array(a,float).ravel();b=np.array(b,float).ravel();e=np.max(np.abs(a-b)/np.maximum(1e-2,np.abs(b)));print('OK ' if e<tol else 'MAL',k,a[:6].round(5),b[:6].round(5) if e>=tol else '')
A=sm.add_constant(X);f=sm.WLS(y,A,weights=z**-1.5).fit();P('wls',[*o['wls']['b'],*o['wls']['se'],o['wls']['ll'],o['wls']['F'],o['wls']['R2']],[*f.params,*f.bse,f.llf,f.fvalue,f.rsquared])
H=np.c_[np.ones(n),e1,X[:,0]];W=np.c_[np.ones(n),Z,X[:,0]];PH=W@np.linalg.solve(W.T@W,W.T@H);b=np.linalg.solve(PH.T@H,PH.T@y2);e=y2-H@b;s=np.sqrt(np.diag(np.linalg.inv(PH.T@PH))*(e@e)/(n-3));eh=W@np.linalg.lstsq(W,e,rcond=None)[0];P('tsls',[*o['tsls']['b'],*o['tsls']['se'],o['tsls']['sar']['x2']],[*b,*s,n*(eh@eh)/(e@e)])
c,V=so.curve_fit(lambda t,a,b,c:a*np.exp(-b*t)+c,tt,yn,[1,.1,0]);P('nls',[*o['nls']['b'],*o['nls']['se']],[*c,*np.diag(V)**.5]);print('  it',o['nls']['it'],o['nls']['conv'])
for k,li,yy,XX in (('pro',sm.families.links.Probit(),np.c_[r,m-r],np.log10(dos)),('prb',sm.families.links.Probit(),yb,X),('lgt',sm.families.links.Logit(),yb,X)):
  f=sm.GLM(yy,sm.add_constant(XX),family=sm.families.Binomial(li)).fit(tol=1e-13);
  V=f.cov_params();ref=V
  # la información esperada y la observada difieren en probit: GLM usa la esperada
  P(k,[*o[k]['b'],*np.sqrt(np.diag(o[k]['V'])),o[k]['x2'],o[k]['dev']],[*f.params,*f.bse,f.pearson_chi2,f.deviance])
print('  Fieller DL50',o['fi'])
for k,Y,a in (('pls1',y[:,None],2),('pls2',Y2,3)):
  f=PLSRegression(a,scale=True,tol=1e-12,max_iter=5000).fit(X,Y);P(k,[*np.array(o[k]['B']).ravel(),*np.array(o[k]['pred']).T.ravel()[:20]],[*f.coef_.T.ravel(),*f.predict(X).ravel()[:20]])
def ai(s): q=sm.OLS(y,sm.add_constant(X[:,list(s)]) if s else np.ones(n)).fit();p=len(s)+1;return n*np.log(q.ssr/n)+2*p+2*p*(p+1)/(n-p-1)
T=min((ai(s),s) for q in range(5) for s in itertools.combinations(range(4),q));P('AICc',o['best']['crit'],T[0]);print('  ',o['best']['sel'],T[1],o['fw']['sel'],o['best']['imp'])
P('mono',o['mono'],IsotonicRegression().fit(np.arange(n),y,z).predict(np.arange(n)))
d=pd.DataFrame([(a,b,c) for a in range(2) for b in range(3) for c in range(3)],columns=list('abc'));d['o']=o3;import statsmodels.formula.api as smf
f=smf.glm('o~C(a)*C(b)+C(b)*C(c)',d,family=sm.families.Poisson()).fit();P('ipf',[*o['ipf']['E'],o['ipf']['g2'],o['ipf']['x2'],o['ipf']['df']],[*f.fittedvalues,f.deviance,f.pearson_chi2,f.df_resid]);h=f.get_influence().hat_matrix_diag;P('loglin',[*o['ll']['E'],o['ll']['g2'],*o['ll']['adj'],o['ll']['df']],[*f.fittedvalues,f.deviance,*(f.resid_pearson/np.sqrt(1-h)),f.df_resid]);print('  hilog',o['hi']['G'],[(q['df'],round(q['g2'],3)) for q in o['hi']['pasos']])
P('silueta',o['sil']['s'],silhouette_samples(Xk,g))
kn=KNeighborsClassifier(7).fit(Xk[:150],g[:150]);P('vecinos',[[q[1] for q in w] for w in o['knn']],kn.kneighbors(Xk[150:],return_distance=False))
t=DecisionTreeClassifier(max_depth=3,min_samples_split=10,min_samples_leaf=5,random_state=0).fit(Xk,g);print('OK ' if (t.predict(Xk)==o['cart'][1]).mean()>.985 else 'MAL','CART',sorted(o['cart'][0])[:8],sorted(t.tree_.n_node_samples)[:8]);P('CART regresión',o['cartr'],DecisionTreeRegressor(max_depth=3,min_samples_split=10,min_samples_leaf=5).fit(Xk,y).predict(Xk));print('  chaid',o['chaid'])
P('catreg num',[o['cnu']['R2'],*o['cnu']['b']],[*[sm.OLS(y,A).fit().rsquared],*sm.OLS(st.zscore(y),st.zscore(X)).fit().params],1e-3)
dm=np.c_[pd.get_dummies(lik[:,0]).values,pd.get_dummies(cat).values].astype(float);P('catreg nominal',o['cno']['R2'],1-((y-dm@np.linalg.lstsq(dm,y,rcond=None)[0])**2).sum()/((y-y.mean())**2).sum())
print('  catreg ordinal',o['cor']['R2'],o['cor']['q'],o['cor']['qy'],o['cor']['b'],o['cor']['it'])
ev=np.linalg.eigvalsh(np.corrcoef(lik.T))[::-1];P('catpca num',o['pnu']['ev'],ev[:2])
G=np.concatenate([pd.get_dummies(lik[:,j]).values.astype(float) for j in range(5)],1);fr=G.sum(0);w=np.linalg.eigvalsh((G/np.sqrt(fr)).T@(G/np.sqrt(fr)))[::-1];P('MCA',o['pmn']['ev'],w[1:3])
print('  catpca or/no',o['por']['ev'],sum(o['por']['ev']),o['pno']['ev'],sum(o['pno']['ev']),'num',ev[:2].sum(),o['pno']['it'],o['por']['conv'])
for t in ('ratio','int','ord'): print('  mds',t,'exacto',o['sm'+t]['st'],'curvo',o['sn'+t]['st'],'alscal',o['al'+t]['ss'],o['al'+t]['rsq'],o['al'+t]['it'],[round(v,3) for v in o['al'+t]['X'][0]])
from sklearn.manifold import smacof
b=min(smacof(DN,n_components=2,n_init=20,random_state=1,max_iter=3000,eps=1e-12,normalized_stress=False)[1:],default=0) if 0 else smacof(DN,n_components=2,n_init=20,random_state=1,max_iter=3000,eps=1e-12,normalized_stress=False);ss=b[1];iu=np.triu_indices(9,1);P('smacof razón',o['snratio']['st'],ss/(DN[iu]**2).sum(),2e-3)
print('  unfolding',o['un']['st'],o['unf']['st'],'bietápico',o['bi']['k'],o['bi']['N'],np.bincount(g),o['bi5'],'redes',o['mlp'],o['mlp2'],o['rbf'],o['mlpbig'])
# CHAID: la división de la raíz, con la corrección de Bonferroni para tramos contiguos
from math import comb
N0=o['chaid'][0];q=np.quantile(X[:,0],np.arange(.1,1,.1),method='inverted_cdf');bi=np.searchsorted(q,X[:,0],side='left');mj=[(c,st.chi2_contingency(pd.crosstab(bi<=c,yo),correction=False)) for c in range(9)];m=[r for c,r in mj if (bi<=c).sum()==o['chaid'][1][0]][0];P('CHAID',[N0[3],N0[2]*1e6],[m[0],min(1,m[1]*comb(9,1))*1e6])
