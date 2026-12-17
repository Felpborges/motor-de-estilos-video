import sys; sys.path.insert(0,'.'); from quadros import *; import cv2
import pandas as pd
A=ref(); B=rep()
def scan(F, y0=100, y1=1000, x0=200, x1=1700):
    g=cv2.cvtColor(np.ascontiguousarray(F),cv2.COLOR_RGB2GRAY).astype(np.float64)[y0:y1,x0:x1]
    prof=g.mean(1); hp=prof-cv2.GaussianBlur(prof.reshape(-1,1),(0,0),6).ravel()
    n=len(hp); win=np.hanning(n); sp=np.abs(np.fft.rfft(hp*win)); fr=np.fft.rfftfreq(n)
    ok=(fr>1/14)&(fr<1/3); i=np.argmax(sp*ok); return round(1/fr[i],2), round(2*sp[i]/win.sum(),2)
print('linhas de monitor (período px, amplitude níveis):')
print(' ref google q205/230/245:',[scan(A[q]) for q in (205,230,245)])
print(' rep google q205/215/224:',[scan(B[q]) for q in (205,215,224)])
print(' ref digitação q260/285:',[scan(A[q]) for q in (260,285)], ' rep q240/260:',[scan(B[q]) for q in (240,260)])
def cantos(F):
    f=F.astype(np.float32); c=[f[:60,:60],f[:60,-60:],f[-60:,:60],f[-60:,-60:]]
    return hexc(np.median(np.concatenate([x.reshape(-1,3) for x in c]),0)), round(float((f.mean(2)[:60].mean()+f.mean(2)[-60:].mean())/2/255),3)
print('cantos google ref q230',cantos(A[230]),' rep q215',cantos(B[215]))
def pq(F,p): return round(float(np.percentile(F.astype(np.float32).mean(2),p)),1)
print('p1 digitação ref q270 %s rep q245 %s | resultados ref q305 %s rep q280 %s'%(pq(A[270],1),pq(B[245],1),pq(A[305],1),pq(B[280],1)))
print('p50 digitação ref %s rep %s | resultados ref %s rep %s'%(pq(A[270],50),pq(B[245],50),pq(A[305],50),pq(B[280],50)))
def fundo(F,box): x0,y0,x1,y1=box; return hexc(np.median(F[int(y0*1080):int(y1*1080),int(x0*1920):int(x1*1920)].reshape(-1,3),0))
print('fundo da digitação ref q270 %s rep q245 %s'%(fundo(A[270],(.3,.68,.7,.8)),fundo(B[245],(.3,.68,.7,.8))))
print('fundo dos resultados ref q305 %s rep q280 %s'%(fundo(A[305],(.0,.0,1,1)),fundo(B[280],(.0,.0,1,1))))
R=pd.read_csv('../medidas_referencia_0-20s.csv'); P=pd.read_csv('../medidas_replica/metricas.csv')
print('rack nitidez ref q198-217:',R[(R.frame>=198)&(R.frame<=217)].nitidez_centro.round(0).astype(int).tolist())
print('rack nitidez rep q198-217:',P[(P.frame>=198)&(P.frame<=217)].nitidez_centro.round(0).astype(int).tolist())
