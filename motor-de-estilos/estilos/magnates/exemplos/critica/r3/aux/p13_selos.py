import sys; sys.path.insert(0,'.'); from quadros import *; import cv2
A=ref(); B=rep()
def selos(F, nome):
    hsv=cv2.cvtColor(np.ascontiguousarray(F),cv2.COLOR_RGB2HSV)
    azul=((hsv[...,0]>95)&(hsv[...,0]<120)&(hsv[...,1]>120)&(hsv[...,2]>120)).astype(np.uint8)
    azul=cv2.morphologyEx(azul,cv2.MORPH_CLOSE,np.ones((7,7),np.uint8))
    n,lab,st,cen=cv2.connectedComponentsWithStats(azul)
    out=[]
    for i in range(1,n):
        x,y,w,h,a=st[i]
        if a<800 or w<40: continue
        cx,cy=x+w/2,y+h/2; R=max(w,h)/2
        yy,xx=np.mgrid[0:F.shape[0],0:F.shape[1]]; rr=np.hypot(xx-cx,yy-cy)/R
        anel=F[(rr>.86)&(rr<.97)&(azul>0)].reshape(-1,3); dentro=F[(rr<.55)].reshape(-1,3).astype(float)
        l=dentro@[.299,.587,.114]; branco=dentro[l>np.quantile(l,.6)]
        # halo/branco fora do anel
        fora=F[(rr>1.02)&(rr<1.12)].reshape(-1,3).astype(float)
        out.append(dict(cx=round(cx/1920,3),cy=round(cy/1080,3),diam=round(2*R/1920,3),anel=hexc(np.median(anel,0)),branco=hexc(np.median(branco,0)),fora=hexc(np.median(fora,0))))
    print(nome,out)
for q in (90,100,110): selos(A[q],'ref q%d'%q)
for q in (100,110,118): selos(B[q],'rep q%d'%q)
# saída: área azul por quadro
def area(F):
    hsv=cv2.cvtColor(np.ascontiguousarray(F),cv2.COLOR_RGB2HSV)
    return int(((hsv[...,0]>95)&(hsv[...,0]<120)&(hsv[...,1]>120)&(hsv[...,2]>120)).sum())
print('ref área azul q112-135:',[area(A[q]) for q in range(112,136)])
print('rep área azul q112-135:',[area(B[q]) for q in range(112,136)])
print('rep área azul q78-95:',[area(B[q]) for q in range(78,96)])
print('ref área azul q70-95:',[area(A[q]) for q in range(70,96)])
