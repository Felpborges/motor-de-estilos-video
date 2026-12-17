# nitidez sem contaminação de scanline: largura de borda VERTICAL (10–90 %), medida em 1080p só na direção x.
# Para cada linha, acha os máximos de |dI/dx| acima do limiar; largura = contraste local / gradiente máximo.
import sys; sys.path.insert(0,'.'); from quadros import *; import cv2
A=ref(); B=rep()
def largura(F, box=None):
    g=cv2.cvtColor(np.ascontiguousarray(F),cv2.COLOR_RGB2GRAY).astype(np.float32)
    if box: x0,y0,x1,y1=box; g=g[int(y0*1080):int(y1*1080),int(x0*1920):int(x1*1920)]
    gx=np.abs(np.diff(g,axis=1))
    # contraste em janela de 9 px: max-min
    mx=cv2.dilate(g,np.ones((1,9),np.uint8))[:,1:]; mn=cv2.erode(g,np.ones((1,9),np.uint8))[:,1:]
    con=mx-mn
    pico=(gx>=cv2.dilate(gx,np.ones((1,5),np.uint8)))&(con>40)&(gx>6)
    w=con[pico]/gx[pico]
    return np.median(w), int(pico.sum())
SEG=[('arquivo médio',(14,66,4),(14,72,4)),('arquivo aberto',(80,126,4),(80,126,4)),('fotos (dentro da moldura)',(142,184,6),(142,184,6)),
     ('google',(205,245,8),(205,224,4)),('digitação',(252,288,6),(228,262,6)),('resultados',(292,318,6),(266,298,6)),('plexo fim',(380,405,5),(350,374,5))]
for n,(a,b,s),(c,d,t) in SEG:
    bx=(.22,.12,.78,.88) if 'fotos' in n else None
    r=[largura(A[q],bx) for q in range(a,b,s)]; p=[largura(B[q],bx) for q in range(c,d,t)]
    print('%-26s ref %.2f px (n=%d) | rep %.2f px (n=%d)'%(n,np.median([x[0] for x in r]),np.median([x[1] for x in r]),np.median([x[0] for x in p]),np.median([x[1] for x in p])))
