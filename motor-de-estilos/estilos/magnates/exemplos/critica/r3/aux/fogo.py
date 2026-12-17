import sys; sys.path.insert(0,'.'); from quadros import *; import cv2
A=ref(); B=rep()
def med(F,nome):
    f=F.astype(np.float32)
    l=f@np.float32([.299,.587,.114])
    # moldura: pixels claros e pouco saturados na coluna da borda esquerda (x .12-.22, y .25-.6)
    reg=f[int(.25*1080):int(.6*1080), int(.12*1920):int(.22*1920)].reshape(-1,3); rl=reg@np.float32([.299,.587,.114])
    s=reg.max(1)-reg.min(1); mold=reg[(rl>170)&(s<70)]
    fundo=np.median(f[int(.2*1080):int(.6*1080), int(.01*1920):int(.08*1920)].reshape(-1,3),0)
    hsv=cv2.cvtColor(np.ascontiguousarray(F),cv2.COLOR_RGB2HSV).astype(np.float32)
    def faixa(y0,y1):
        h=hsv[int(y0*1080):int(y1*1080)]; v=h[...,2]/255; m=(h[...,1]>80)&(v>.2)
        hue=h[...,0][m]*2; hue=np.where(hue>180,hue-360,hue)
        return np.median(hue) if m.sum() else np.nan, (v>.8).mean()*100, hexc(np.median(f[int(y0*1080):int(y1*1080)].reshape(-1,3),0)), ((v<.12)).mean()*100
    fb=faixa(.90,1.0); fm=faixa(.78,.86)
    # amarelo no pé: fração de pixels amarelos (hue 35-60°, V>.75) na faixa y>.85
    h=hsv[int(.85*1080):]; amar=((h[...,0]*2>30)&(h[...,0]*2<65)&(h[...,2]>190)&(h[...,1]>100)).mean()*100
    print('%-9s moldura %s (n=%d) | fundo %s | pé y>.90: matiz %+.0f° V>.8 %.1f%% med %s pretos %.0f%% | y .78-.86: V>.8 %.1f%% | amarelo no pé %.1f%%'%(nome,hexc(np.median(mold,0)) if len(mold) else '-',len(mold),hexc(fundo),fb[0],fb[1],fb[2],fb[3],fm[1],amar))
for q in (145,158,172,182): med(A[q],'ref q%d'%q); med(B[q],'rep q%d'%q)
