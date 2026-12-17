import sys; sys.path.insert(0,'.'); from quadros import *; import cv2
A=ref(); B=rep()
def glifo(F,y0=918,y1=985,x0=400,x1=1520):
    r=F[y0:y1,x0:x1].astype(np.float32); l=r@np.float32([.299,.587,.114])
    mx=np.quantile(l,.999); k=l>.80*mx
    return hexc(np.median(r[k],0)), int(k.sum()), round(float(np.quantile(l,.999))/255,3), round(float(np.median(l[k]))/255,3)
for q in (20,30,45,55):
    print('q',q,'ref',glifo(A[q]),'rep',glifo(B[q]))
# perfil vertical da luma ao longo de uma haste: máximo por linha dentro da faixa
for nome,F in (('ref',A[45]),('rep',B[45])):
    r=F[918:985,400:1520].astype(np.float32)@np.float32([.299,.587,.114])
    print(nome,'máx por linha:',' '.join('%d'%v for v in r.max(1)[::2]))
