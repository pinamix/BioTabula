# Contrasta los cálculos bayesianos, los componentes de la varianza y el modelo mixto generalizado con scipy, pingouin y statsmodels
import os
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/..')
import json,subprocess,numpy as np,scipy.stats as st,scipy.integrate as si,scipy.optimize as so,pingouin as pg,statsmodels.api as sm,statsmodels.formula.api as smf,pandas as pd,warnings
from scipy.special import gammaln,betaln,hyp2f1
warnings.filterwarnings('ignore')
rng=np.random.default_rng(5)
x=rng.normal(.4,1,30);y=rng.normal(0,1.6,22);z=.5*x+rng.normal(0,1,30);gs=[rng.normal(m,1,n) for m,n in ((0,9),(.6,14),(1.2,11))]
X=rng.normal(size=(50,3));w=X@[.5,0,.3]+rng.normal(size=50)
# componentes de varianza: a (8) y b (6) cruzados, desequilibrados
a=rng.integers(0,8,160);b=rng.integers(0,6,160);yv=2+rng.normal(0,1.2,8)[a]+rng.normal(0,.7,6)[b]+rng.normal(0,1,160)
g=np.repeat(np.arange(25),8);c=rng.normal(size=200);u=rng.normal(0,1,25);yb=(rng.random(200)<1/(1+np.exp(-(-.3+.8*c+u[g])))).astype(int);yp=rng.poisson(np.exp(.5+.4*c+.6*u[g]))
D=dict(x=x,y=y,z=z,gs=gs,X=X.T,w=w,a=a,b=b,yv=yv,g=g,c=c,yb=yb,yp=yp,T=[[12,5,9],[4,14,8]])
json.dump(D,open('/tmp/ref.json','w'),default=lambda o:o.tolist())
js="""global.S=require(''+process.cwd()+'/src/stats.js');require(''+process.cwd()+'/src/stats2.js');require(''+process.cwd()+'/src/stats3.js');require(''+process.cwd()+'/src/stats4.js');const D=require('/tmp/ref.json'),o={};const n=30,m=S.mean(D.x),s=S.sd(D.x),t=m/(s/Math.sqrt(n));o.t1=S.bfT(t,n,n-1,.707);const q=S.t2?1:0;const v1=S.variance(D.x),v2=S.variance(D.y),sp=Math.sqrt((29*v1+21*v2)/50),t2=(m-S.mean(D.y))/(sp*Math.sqrt(1/30+1/22));o.t2=S.bfT(t2,30*22/52,50,.707);const r=S.pearson(D.x,D.z).r,B=S.bayR(r,30,1);o.r=[B.bf,B.mean,B.qn(.025),B.qn(.975)];
const F=S.bf2(m-S.mean(D.y),Math.sqrt(v1/30),29,Math.sqrt(v2/22),21);o.bf2=[F.qn(.025),F.qn(.975)];o.aov=S.bfAov(D.gs,.5);const f=S.ols(D.w,D.X);o.r2=f.R2??f.r2;o.reg=S.bfReg(o.r2,50,3,.354);o.tab=[S.bfTab(D.T),S.bfTab(D.T,1)];
console.time('vc');for(const re of[true,false]){const v=S.varcomp(D.yv,[new Array(160).fill(1)],[D.a,D.b],re);o['vc'+re]=[...v.v,v.e,...v.se,v.m2];}console.timeEnd('vc');console.time('gl');for(const[k,fa]of[['yb','logit'],['yp','poisson']]){const v=S.glmm(D[k],[D.c],D.g,fa);o[k]=[...v.b,v.s2,Math.sqrt(v.V[0][0]),Math.sqrt(v.V[1][1]),v.seS,v.ll,v.conv];}console.timeEnd('gl');console.log(JSON.stringify(o));"""
open('/tmp/ref.js','w').write(js);r=subprocess.run(['node','/tmp/ref.js'],capture_output=True,text=True);print(r.stderr[:1500]);L=r.stdout.strip().split('\n');print(L[:-1]);o=json.loads(L[-1])
def P(n,a,b): a=np.atleast_1d(np.array(a,float));b=np.atleast_1d(np.array(b,float));e=np.max(np.abs(a-b)/np.maximum(1e-9,np.abs(b)));print('OK ' if e<2e-3 else 'MAL',n,a.round(5),b.round(5))
P('t1',o['t1'],float(pg.bayesfactor_ttest(st.ttest_1samp(x,0)[0],30,r=.707)));P('t2',o['t2'],float(pg.bayesfactor_ttest(st.ttest_ind(x,y)[0],30,22,r=.707)))
rr=st.pearsonr(x,z)[0]
L=lambda q:(1-q*q)**(29/2)*(1-q*rr)**(-28.5)*hyp2f1(.5,.5,29.5,(1+q*rr)/2)
I=si.quad(L,-1,1)[0];cd=lambda q:si.quad(L,-1,q)[0]/I;P('r',o['r'],[I/2/L(0),si.quad(lambda q:q*L(q),-1,1)[0]/I,so.brentq(lambda q:cd(q)-.025,-.99,.99),so.brentq(lambda q:cd(q)-.975,-.99,.99)])
S1=rng.standard_t(29,4000000)*x.std(ddof=1)/30**.5-rng.standard_t(21,4000000)*y.std(ddof=1)/22**.5+x.mean()-y.mean();print('BF2 simulado',o['bf2'],np.quantile(S1,[.025,.975]))
ig=lambda g,c:np.sqrt(c/2/np.pi)*g**-1.5*np.exp(-c/2/g)
Y=np.concatenate(gs);G=np.repeat([0,1,2],[len(q) for q in gs]);N=len(Y);H=np.array([[1,-1,0],[1,1,-2]]).T/np.sqrt([2,6]);M=H[G];M=M-M.mean(0);yc=Y-Y.mean()
def f(g): A=M.T@M;return np.linalg.det(np.eye(2)+g*A)**-.5*(1-yc@M@np.linalg.solve(A+np.eye(2)/g,M.T@yc)/(yc@yc))**(-(N-1)/2)*ig(g,.25)
P('anova',o['aov'],si.quad(f,0,1,limit=200)[0]+si.quad(f,1,np.inf,limit=200)[0])
R2=sm.OLS(w,sm.add_constant(X)).fit().rsquared;P('R2',o['r2'],R2);h=lambda g:np.exp(46/2*np.log1p(g)-49/2*np.log1p(g*(1-R2)))*ig(g,50*.354**2);P('reg',o['reg'],si.quad(h,0,50,limit=300)[0]+si.quad(h,50,np.inf,limit=300)[0])
T=np.array(D['T']);ld=lambda a:gammaln(np.ravel(a)+1).sum()-gammaln(np.sum(a)+np.size(a));l0=lambda q:-gammaln(q);P('tabla',o['tab'],[np.exp(ld(T)-l0(6)-(ld(T.sum(1))-l0(2)+ld(T.sum(0))-l0(3))),np.exp(sum(ld(q)-l0(3) for q in T)-(ld(T.sum(0))-l0(3)))])
d=pd.DataFrame(dict(y=yv,a=a,b=b,u=1))
for re,k in ((True,'vctrue'),(False,'vcfalse')):
  m=smf.mixedlm('y~1',d,groups='u',vc_formula={'a':'0+C(a)','b':'0+C(b)'}).fit(reml=re,method='lbfgs');P(k,o[k][:3],[*m.vcomp,m.scale]);print('  se',o[k][3:6],'-2ll',o[k][6],-2*m.llf)
def nll(p,y,kind):
  t=0
  for q in range(25):
    i=g==q
    def F(b):
      e=p[0]+p[1]*c[i]+np.exp(p[2])*b
      return np.exp((y[i]*e-np.log1p(np.exp(e))).sum() if kind=='b' else (y[i]*e-np.exp(e)-gammaln(y[i]+1)).sum())*np.exp(-b*b/2)/np.sqrt(2*np.pi)
    zz=np.linspace(-7,7,561);t-=np.log(np.trapezoid([F(b) for b in zz],zz))
  return t
for k,y_,kd in (('yb',yb,'b'),('yp',yp,'p')):
  r=so.minimize(nll,[0,0,0],args=(y_,kd),method='BFGS',options=dict(gtol=1e-4));P(k,o[k][:3]+[o[k][6]],[r.x[0],r.x[1],np.exp(2*r.x[2]),-r.fun]);h=1e-3*np.eye(3);f_=lambda q:nll(q,y_,kd);V=np.linalg.inv([[(f_(r.x+h[i]+h[j])-f_(r.x+h[i]-h[j])-f_(r.x-h[i]+h[j])+f_(r.x-h[i]-h[j]))/4e-6 for j in range(3)] for i in range(3)]);P(k+' ee',o[k][3:6],[V[0,0]**.5,V[1,1]**.5,2*np.exp(2*r.x[2])*V[2,2]**.5])
