# nós do plexo: blobs claros e redondos (DoG), 10–250 px², circularidade > 0,6; e densidade de linhas (bordas finas)
import sys; sys.path.insert(0,'.'); from quadros import *; import cv2
A=ref(); B=rep()
def nos(F):
    g=cv2.cvtColor(np.ascontiguousarray(F),cv2.COLOR_RGB2GRAY).astype(np.float32)
    d=cv2.GaussianBlur(g,(0,0),1.5)-cv2.GaussianBlur(g,(0,0),5)
    m=(d>18).astype(np.uint8)
    n,lab,st,cen=cv2.connectedComponentsWithStats(m)
    ok=[]; 
    for i in range(1,n):
        x,y,w,h,a=st[i]
        if 10<=a<=250 and 0.6<=w/max(h,1)<=1.6 and a/(w*h)>.5: ok.append((a, g[lab==i].max()))
    a=np.array([o[0] for o in ok]) if ok else np.array([0])
    return len(ok), np.median(2*np.sqrt(a/np.pi)), np.median([o[1] for o in ok]) if ok else 0
def linhas(F):
    g=cv2.cvtColor(np.ascontiguousarray(F),cv2.COLOR_RGB2GRAY).astype(np.float32)
    # ridge fino: pixel mais claro que a média de 7x7 em >12 níveis, fora dos nós
    r=g-cv2.blur(g,(7,7)); return float(((r>12)).mean()*100)
for nome,V,qs in (('ref',A,range(372,406,4)),('rep',B,range(330,375,4))):
    rs=[nos(V[q]) for q in qs]; ls=[linhas(V[q]) for q in qs]
    print(nome,'nós por quadro:',[r[0] for r in rs],' diâmetro mediano %.1f px'%np.median([r[1] for r in rs]),' brilho mediano %.0f'%np.median([r[2] for r in rs]))
    print(nome,'% de pixels de linha fina:',[round(x,2) for x in ls])
