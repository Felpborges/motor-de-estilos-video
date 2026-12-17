import sys; sys.path.insert(0,'.'); from quadros import *; import cv2
A=ref(); B=rep()
def texto(F, y0,y1,x0,x1, frac=.25):
    r=F[y0:y1,x0:x1].reshape(-1,3).astype(float); l=r@[.299,.587,.114]
    k=l>=np.quantile(l,1-frac*0.2); return hexc(np.median(r[k],0)), round(l[k].mean()/255,3)
print('LEGENDA (núcleo dos glifos, 5% mais claros da faixa y .85-.91)')
for q in (20,30,45,60):
    print(' q',q,'ref',texto(A[q],918,985,500,1420),'rep',texto(B[q],918,985,500,1420))
# selos: ref q95 (2 selos) e rep q100
def hsv(c): return cv2.cvtColor(np.uint8([[c]]),cv2.COLOR_RGB2HSV)[0,0]
for nome,F,cx,cy in [('ref',A[95],None,None),('rep',B[100],None,None)]:
    pass
