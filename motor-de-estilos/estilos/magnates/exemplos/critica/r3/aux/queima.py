import sys; sys.path.insert(0,'.'); from quadros import *
A=ref(); B=rep()
def amostra(F,x,y): return hexc(np.median(F[int(y*1080)-15:int(y*1080)+15, int(x*1920)-15:int(x*1920)+15].reshape(-1,3),0))
def borda(F):
    # borda do vazamento: em cada linha, 1º x (da esquerda p/ direita) com luma > 200 sustentada
    l=F.astype(np.float32)@np.float32([.299,.587,.114]); xs=[]
    for y in (0.15,0.85):
        row=l[int(y*1080)]; k=np.nonzero(np.convolve(row>215,np.ones(30),'same')>=29)[0]
        xs.append(k[0]/1920 if len(k) else np.nan)
    ang=np.degrees(np.arctan2((xs[1]-xs[0])*1920,(0.85-0.15)*1080))
    return xs, ang
for q in range(133,141):
    r=[amostra(A[q],x,.5) for x in (.1,.5,.9)]; p=[amostra(B[q],x,.5) for x in (.1,.5,.9)]
    lr=(A[q].astype(np.float32).mean()/255); lp=(B[q].astype(np.float32).mean()/255)
    print('q%d ref %s luma %.2f | rep %s luma %.2f'%(q,r,lr,p,lp))
for q in (134,135): print('borda q%d ref'%q, borda(A[q]), ' rep', borda(B[q]))
