# revelação do 1º logo e da tarja: área vermelha (tarja) e área/borrão/posição do logo por quadro
import sys; sys.path.insert(0,'.'); from quadros import *; import cv2
A=ref(); B=rep()
def red(F,x0,x1):
    hsv=cv2.cvtColor(np.ascontiguousarray(F[:, int(x0*1920):int(x1*1920)]),cv2.COLOR_RGB2HSV)
    return int(((((hsv[...,0]<8)|(hsv[...,0]>172))&(hsv[...,1]>110)&(hsv[...,2]>90))[int(.40*1080):int(.65*1080)]).sum())
print('ref tarja Apple (x .10-.40), q329-345:',[red(A[q],.10,.40) for q in range(329,346)])
print('rep tarja Nvidia (x .05-.40), q306-322:',[red(B[q],.05,.40) for q in range(306,323)])
print('rep tarja Intel (x .40-.66), q319-335:',[red(B[q],.40,.66) for q in range(319,336)])
# logo: ref Apple branco (l>200, sat baixa) em x .08-.40, y 0-.45 ; rep Nvidia verde (hue 35-45) em x .05-.40
def logo_ref(F):
    g=F[:int(.47*1080), int(.08*1920):int(.40*1920)].astype(np.float32); l=g@np.float32([.299,.587,.114])
    s=g.max(2)-g.min(2); m=(l>170)&(s<40); 
    if m.sum()<50: return (0,None,None)
    ys,xs=np.nonzero(m); gg=cv2.Laplacian(l,cv2.CV_32F); 
    return int(m.sum()), round(float(np.median(ys))/1080,3), round(float(gg[m].var()),0)
def logo_rep(F):
    hsv=cv2.cvtColor(np.ascontiguousarray(F[:int(.5*1080), int(.05*1920):int(.40*1920)]),cv2.COLOR_RGB2HSV)
    m=(hsv[...,0]>30)&(hsv[...,0]<45)&(hsv[...,1]>120)&(hsv[...,2]>100)
    if m.sum()<50: return (0,None,None)
    l=cv2.cvtColor(np.ascontiguousarray(F[:int(.5*1080), int(.05*1920):int(.40*1920)]),cv2.COLOR_RGB2GRAY).astype(np.float32)
    ys,xs=np.nonzero(m); gg=cv2.Laplacian(l,cv2.CV_32F)
    return int(m.sum()), round(float(np.median(ys))/1080,3), round(float(gg[m].var()),0)
print('ref Apple (área, y mediano, nitidez):'); print([logo_ref(A[q]) for q in range(327,345)])
print('rep Nvidia (área, y mediano, nitidez):'); print([logo_rep(B[q]) for q in range(306,322)])
