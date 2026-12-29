# Compara stats7.js con los paquetes survey y spdep de R y con spreg de Python
import json,subprocess,tempfile,os,sys
import numpy as np
T=tempfile.mkdtemp();A=os.path.dirname(os.path.abspath(__file__));subprocess.run(['node',A+'/ref7.js',T],check=True)
R=r'''
suppressMessages({library(survey);library(spdep);library(survival)});setwd("%s");n=read.csv("n.csv");d=svydesign(ids=~upm,strata=~estrato,weights=~peso_muestral,nest=TRUE,data=n);o=list();S=function(x)unname(sqrt(diag(as.matrix(vcov(x)))))
m=svymean(~imc,d,na.rm=TRUE,deff="replace");o$media=c(coef(m),S(m),deff(m),degf(d));m=svytotal(~diabetes,d,na.rm=TRUE);o$total=c(coef(m),S(m))
q=subset(d,!is.na(diabetes)&sexo==2&edad>=60);m=svymean(~diabetes,q);ic=svyciprop(~diabetes,q,method="logit",df=degf(d));o$dominio=c(coef(m),S(m),attr(ic,"ci"))
q=subset(d,!is.na(colesterol)&!is.na(hdl));m=svyratio(~colesterol,~hdl,q);o$razon=c(coef(m),S(m))
q=subset(d,!is.na(salud));q$variables$a=factor(q$variables$grupo_edad);q$variables$b=factor(q$variables$salud);m=svychisq(~a+b,q);x=svychisq(~a+b,q,statistic="Chisq");o$rs=c(x$statistic,m$statistic,m$parameter,m$p.value)
m=svyglm(pas~edad+I(sexo==2)+imc,d);o$lin=c(coef(m),S(m));b=coef(m)[-1];o$wald=c(t(b)%%*%%solve(vcov(m)[-1,-1])%%*%%b)
m=suppressWarnings(svyglm(diabetes~edad+I(sexo==2)+imc,d,family=quasibinomial(),control=list(epsilon=1e-12)));o$log=c(coef(m),S(m))
d$variables$sa=factor(d$variables$salud);d$variables$mu=as.numeric(d$variables$sexo==2);m=svyolr(sa~edad+mu,subset(d,!is.na(sa)));o$ord=c(m$coefficients,m$zeta,S(m))
m=svycoxph(Surv(edad_diab,diabetes)~mu+imc,subset(d,!is.na(edad_diab)&!is.na(imc)),method="breslow");o$cox=c(coef(m),S(m))
n$f=10;df=svydesign(ids=~upm,strata=~estrato,weights=~peso_muestral,nest=TRUE,data=n,fpc=~f);m=svymean(~imc,df,na.rm=TRUE);o$fpc=c(coef(m),S(m))
e=read.csv("e.csv");v=lapply(strsplit(readLines("v.txt")," "),as.integer);class(v)="nb";attr(v,"region.id")=as.character(seq_along(v));w=nb2listw(v)
a=moran.test(e$y,w);b=moran.test(e$y,w,randomisation=FALSE);g=geary.test(e$y,w);o$moran=c(a$estimate,b$estimate[3],g$estimate[1]);o$lisa=localmoran(e$y,w)[,1]
m=lm(y~x1+x2,e);l=lm.LMtests(m,w,test=c("LMerr","LMlag","RLMerr","RLMlag"));o$lm=sapply(l,function(z)z$statistic);z=lm.morantest(m,w);o$mres=c(z$estimate[1:2],z$statistic)
cat(jsonlite::toJSON(lapply(o,as.numeric),digits=NA))
'''%T
try:t=subprocess.run(['Rscript','-e',R.replace('cat(jsonlite::toJSON(lapply(o,as.numeric),digits=NA))','for(k in names(o))cat(k,format(as.numeric(o[[k]]),digits=15),"\\n")')],capture_output=True,text=True);assert t.returncode==0,t.stderr[-1500:]
except AssertionError as x:print('R:',x);sys.exit(1)
r={l.split()[0]:[float(z) for z in l.split()[1:]] for l in t.stdout.splitlines() if l.strip()};j=json.load(open(T+'/js.json'));mal=[]
def cmp(k,a,b,tol):
  a=np.array(a,float)[:len(b)];b=np.array(b,float);e=np.max(np.abs(a-b)/np.maximum(np.abs(b),1e-3));print('OK ' if e<tol else 'MAL',k,'%.1e'%e);
  if not e<tol:mal.append(k);print('  js',a[:8],'\n  ref',b[:8])
for k in r:cmp(k,j[k],r[k],{'ord':2e-3,'dominio':1e-6}.get(k,1e-5))
import warnings;warnings.filterwarnings('ignore')
import libpysal,spreg,csv
q=np.genfromtxt(T+'/e.csv',delimiter=',',names=True);W=libpysal.weights.W({i:[int(z)-1 for z in l.split()] for i,l in enumerate(open(T+'/v.txt'))});W.transform='r';y=q['y'].reshape(-1,1);X=np.c_[q['x1'],q['x2']]
L=spreg.ML_Lag(y,X,W,method='full',spat_impacts='full');E=spreg.ML_Error(y,X,W,method='full');b=L.betas.ravel();s=L.std_err
cmp('retardo',j['lag'],[L.rho.item(),L.logll.item(),*b[:3],s[3],*s[:3],L.sig2.item()],1e-4);b=E.betas.ravel();s=E.std_err;cmp('error',j['err'],[E.lam.item(),E.logll.item(),*b[:3],s[3],*s[:3],E.sig2.item()],1e-4)
print('MAL' if mal else 'TODO OK',mal);sys.exit(bool(mal))
