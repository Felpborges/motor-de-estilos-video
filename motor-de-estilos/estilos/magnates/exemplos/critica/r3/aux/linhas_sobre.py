# as sobreposições levam scanlines? perfil vertical do branco do selo e do texto da tarja
import sys; sys.path.insert(0,'.'); from quadros import *
A=ref(); B=rep()
def perfil(F,cx,cy,r):
    x0,x1=int(cx*1920-r),int(cx*1920+r); y0,y1=int(cy*1080-r),int(cy*1080+r)
    g=F[y0:y1,x0:x1].astype(np.float32)@np.float32([.299,.587,.114])
    m=np.array([np.quantile(row,.9) for row in g]); return m
for nome,F,cx,cy in (('ref selo q100',A[100],.353,.457),('rep selo q110',B[110],.299,.680)):
    m=perfil(F,cx,cy,14); print(nome,' '.join('%d'%v for v in m), ' | amplitude p-p %.0f'%(m.max()-m.min()))
