import subprocess,json,numpy as np,scipy.stats as st,statsmodels.api as sm
from statsmodels.stats.diagnostic import lilliefors
from statsmodels.stats.inter_rater import cohens_kappa
from statsmodels.stats.oneway import anova_oneway
from lifelines import KaplanMeierFitter
from lifelines.statistics import multivariate_logrank_test
r=np.random.default_rng(7)
a=np.round(r.normal(50,10,40),1);b=np.round(r.normal(55,12,35),1);c=np.round(r.normal(60,9,30),1);x=np.round(r.normal(0,1,40),2);y=np.round(a*.3+x*4+r.normal(0,5,40),1)
bi=(r.random(40)<1/(1+np.exp(-x))).astype(int);T=np.round(r.exponential(10,60)+.5);E=(r.random(60)<.7).astype(int);G=np.arange(60)%3
O=[[12,5],[7,16]];K=[[20,5,1],[3,15,4],[2,3,10]];s5a=[3,5,8,9,12,4];s5b=[7,10,11,15,18]
D=dict(a=a,b=b,c=c,x=x,y=y,bi=bi,T=T,E=E,G=G);J={k:np.asarray(v).tolist() for k,v in D.items()};J.update(O=O,K=K,s5a=s5a,s5b=s5b)
ref={}
def R(k,v):ref[k]=float(v)
R('t.cdf',st.t.cdf(1.3,7));R('t.inv',st.t.ppf(.975,3.7));R('chi.sf',st.chi2.sf(12,5));R('chi.inv',st.chi2.ppf(.05,30));R('f.sf',st.f.sf(3.3,3,17));R('f.inv',st.f.ppf(.975,9,14))
R('n.sf',st.norm.sf(5));R('n.inv',st.norm.ppf(.001));R('bin',st.binom.cdf(3,7,.08));R('poi',st.poisson.cdf(11,5))
R('q1',st.studentized_range.sf(3.5,3,20));R('q2',st.studentized_range.sf(2.2,5,100));R('q3',st.studentized_range.sf(5,4,4));R('qinv',st.studentized_range.ppf(.95,4,30))
R('skew',st.skew(a,bias=False));R('kurt',st.kurtosis(a,bias=False));R('p25',np.quantile(a,.25,method='weibull'))
R('sw.w',st.shapiro(a)[0]);R('sw.p',st.shapiro(a)[1]);R('sw8.p',st.shapiro(s5a)[1]);w=lilliefors(a,pvalmethod='approx');R('lil.d',w[0])
R('t2.p',st.ttest_ind(a,b).pvalue);R('welch.p',st.ttest_ind(a,b,equal_var=False).pvalue);R('welch.df',st.ttest_ind(a,b,equal_var=False).df);R('lev',st.levene(a,b,c,center='mean')[1])
R('an.F',st.f_oneway(a,b,c)[0]);R('an.p',st.f_oneway(a,b,c)[1]);q=anova_oneway([a,b,c],use_var='unequal');R('w.F',q.statistic);R('w.p',q.pvalue)
tk=st.tukey_hsd(a,b,c);R('tk.p01',tk.pvalue[0,1]);R('tk.lo',tk.confidence_interval().low[0,1]);R('gh.p',st.tukey_hsd(a,b,c,equal_var=False).pvalue[0,1])
ch=st.chi2_contingency(O,correction=False);R('x2',ch[0]);R('x2y',st.chi2_contingency(O)[0]);R('g2',st.chi2_contingency(O,correction=False,lambda_='log-likelihood')[0]);R('fis',st.fisher_exact(O)[1])
k=cohens_kappa(K);R('kap',k.kappa);R('kap.z',k.z_value);R('kap.se',k.std_kappa)
for m,l in (('wilson','wil'),('beta','cp')):
  import statsmodels.stats.proportion as pr;R(l,pr.proportion_confint(7,50,method=m)[0])
R('bt',st.binomtest(7,20,.5).pvalue);R('bt3',st.binomtest(7,20,.3).pvalue)
R('pe',st.pearsonr(a,y)[1]);R('sp',st.spearmanr(a,y)[1]);R('ke.r',st.kendalltau(a,y)[0]);R('ke.p',st.kendalltau(a,y,method='asymptotic')[1])
m=sm.OLS(y,sm.add_constant(np.c_[a,x])).fit();R('ols.b0',m.params[0]);R('ols.se0',m.bse[0]);R('ols.b2',m.params[2]);R('ols.p1',m.pvalues[1]);R('ols.r2a',m.rsquared_adj);R('ols.F',m.fvalue);R('ols.sres',m.get_influence().resid_studentized_internal[3])
l=sm.Logit(bi,sm.add_constant(np.c_[a,x])).fit(disp=0);R('lg.b0',l.params[0]);R('lg.se0',l.bse[0]);R('lg.b2',l.params[2]);R('lg.p2',l.pvalues[2]);R('lg.ll',l.llf)
R('mw.p',st.mannwhitneyu(a,b,use_continuity=False,method='asymptotic').pvalue);R('mw.ex',st.mannwhitneyu(s5a,s5b,method='exact').pvalue)
R('kw',st.kruskal(a,b,c)[1]);R('wx',st.wilcoxon(a,y,correction=False,method='approx').pvalue);R('fr',st.friedmanchisquare(a,y,a+x)[1])
kf=KaplanMeierFitter().fit(T,E);R('km.s',kf.survival_function_.iloc[-2,0]);R('lr',multivariate_logrank_test(T,G,E).p_value);R('br',multivariate_logrank_test(T,G,E,weightings='wilcoxon').p_value);R('tw',multivariate_logrank_test(T,G,E,weightings='tarone-ware').p_value)
from sklearn.metrics import roc_auc_score;R('auc',roc_auc_score(bi,x))
json.dump(J,open('/tmp/j.json','w'))
js='''const S=require('./src/stats.js'),J=require('/tmp/j.json'),{a,b,c,x,y,bi,T,E,G,O,K,s5a,s5b}=J,g=[a,b,c],d=S.describe(a),t=S.t2(a,b),an=S.anova1(g),w=S.welch(g),tk=S.posthoc(g,'tukey')[0],k=S.kappa(K),ct=S.crosstab(O),o=S.ols(y,[a,x]),l=S.logit(bi,[a,x]),gr=[0,1,2].map(q=>({t:T.filter((_,i)=>G[i]==q),e:E.filter((_,i)=>G[i]==q)})),km=S.kaplan(T,E);
console.log(JSON.stringify({'t.cdf':S.tCdf(1.3,7),'t.inv':S.tInv(.975,3.7),'chi.sf':S.chiSf(12,5),'chi.inv':S.chiInv(.05,30),'f.sf':S.fSf(3.3,3,17),'f.inv':S.fInv(.975,9,14),'n.sf':S.normSf(5),'n.inv':S.normInv(.001),bin:S.binCdf(3,7,.08),poi:S.poisCdf(11,5),q1:S.tukeySf(3.5,3,20),q2:S.tukeySf(2.2,5,100),q3:S.tukeySf(5,4,4),qinv:S.tukeyInv(.95,4,30),skew:d.skew,kurt:d.kurt,p25:d.q1,'sw.w':S.shapiro(a).w,'sw.p':S.shapiro(a).p,'sw8.p':S.shapiro(s5a).p,'lil.d':S.lilliefors(a).d,'t2.p':t.eq.p,'welch.p':t.ne.p,'welch.df':t.ne.df,lev:S.levene(g).p,'an.F':an.F,'an.p':an.p,'w.F':w.F,'w.p':w.p,'tk.p01':tk.p,'tk.lo':tk.lo,'gh.p':S.posthoc(g,'games')[0].p,x2:ct.x2,x2y:ct.yates,g2:ct.g2,fis:ct.fisher2,kap:k.k,'kap.z':k.z,'kap.se':k.se,wil:S.propCI(7,50).wilson[0],cp:S.propCI(7,50).cp[0],bt:S.binomTest(7,20,.5).two,bt3:S.binomTest(7,20,.3).two,pe:S.pearson(a,y).p,sp:S.spearman(a,y).p,'ke.r':S.kendall(a,y).r,'ke.p':S.kendall(a,y).p,'ols.b0':o.coef[0].b,'ols.se0':o.coef[0].se,'ols.b2':o.coef[2].b,'ols.p1':o.coef[1].p,'ols.r2a':o.R2a,'ols.F':o.F,'ols.sres':o.sres[3],'lg.b0':l.coef[0].b,'lg.se0':l.coef[0].se,'lg.b2':l.coef[2].b,'lg.p2':l.coef[2].p,'lg.ll':l.ll,'mw.p':S.mannWhitney(a,b).p,'mw.ex':S.mannWhitney(s5a,s5b).exact,kw:S.kruskal(g).p,wx:S.wilcoxon(a,y).p,fr:S.friedman([a,y,a.map((v,i)=>+(v+x[i]).toFixed(10))]).p,'km.s':km.rows[km.rows.length-2].s,lr:S.logrank(gr).p,br:S.logrank(gr,'breslow').p,tw:S.logrank(gr,'tarone').p,auc:S.roc(x,bi).auc}))'''
open('/tmp/t.js','w').write(js);got=json.loads(subprocess.check_output(['node','/tmp/t.js']))
bad=[(k,v,got.get(k)) for k,v in ref.items() if got.get(k) is None or abs(got[k]-v)>1e-6*max(1e-3,abs(v))]
print(len(ref),'valores; discrepancias:');[print(*q) for q in bad]
