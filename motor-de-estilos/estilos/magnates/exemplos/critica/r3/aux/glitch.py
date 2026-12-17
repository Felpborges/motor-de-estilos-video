import sys; sys.path.insert(0,'.'); from quadros import *; import cv2
A=ref(); B=rep()
def med(F):
    f=F.astype(np.float32)/255; mx=f.max(2); mn=f.min(2); s=(mx-mn)/np.maximum(mx,1e-3)
    cor=((s>.35)&(mx>.25)).mean()*100
    branco=((mn>.9)).mean()*100
    l=f@np.float32([.299,.587,.114])
    g=cv2.cvtColor(np.ascontiguousarray(F),cv2.COLOR_RGB2GRAY).astype(np.float32)
    gx=np.abs(np.diff(g,axis=1)).mean(); gy=np.abs(np.diff(g,axis=0)).mean()
    # riscos: linhas horizontais "chapadas": fração de linhas cuja variância horizontal é baixa mas luma alta
    return round(cor,1), round(branco,1), round(float(l.mean()),3), round(float(gy/max(gx,1e-3)),2)
print('q   | ref: cor% branco% luma gy/gx | rep: cor% branco% luma gy/gx')
for q in range(184,200): print(q, '|', med(A[q]), '|', med(B[q]))
