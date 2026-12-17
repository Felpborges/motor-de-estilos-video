# recorte 1:1 lado a lado: python3 recorte.py saida.jpg refq x y w h repq x y w h [escala]
import sys; sys.path.insert(0,'.'); from quadros import *; import cv2
a=sys.argv; out=a[1]; rq,rx,ry,rw,rh,pq,px,py,pw,ph=map(int,a[2:12]); esc=float(a[12]) if len(a)>12 else 1
A=ref(); B=rep()
r=np.ascontiguousarray(A[rq,ry:ry+rh,rx:rx+rw]); p=np.ascontiguousarray(B[pq,py:py+ph,px:px+pw])
h=max(r.shape[0],p.shape[0])
def pad(x): return np.pad(x,((0,h-x.shape[0]),(0,0),(0,0)))
im=np.concatenate([pad(r),np.full((h,8,3),255,np.uint8),pad(p)],1)
if esc!=1: im=cv2.resize(im,None,fx=esc,fy=esc,interpolation=cv2.INTER_NEAREST)
im=np.concatenate([np.full((30,im.shape[1],3),20,np.uint8),im],0)
cv2.putText(im,'REF q%d'%rq,(6,22),cv2.FONT_HERSHEY_SIMPLEX,.7,(255,220,0),2)
cv2.putText(im,'REP v4 q%d'%pq,(int((rw+8)*esc)+6,22),cv2.FONT_HERSHEY_SIMPLEX,.7,(0,220,255),2)
cv2.imwrite(out,cv2.cvtColor(im,cv2.COLOR_RGB2BGR),[cv2.IMWRITE_JPEG_QUALITY,93])
