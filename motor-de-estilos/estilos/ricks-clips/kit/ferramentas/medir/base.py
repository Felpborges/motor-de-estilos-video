# base do rosto (queixo da pele) e largura: original × quadros renderizados em out/teste
import sys, cv2, numpy as np
import os, tempfile
REF=os.environ.get('REF') or sys.exit('defina REF=<vídeo de referência, numa pasta local fora do iCloud>'); S=tempfile.gettempdir(); fs=[int(x) for x in sys.argv[1:]]
def pele(im):
    hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV).astype(int); h,s,v=hsv[...,0],hsv[...,1],hsv[...,2]
    p=(((h<=25)|(h>=168))&(s<120)&(v>140)).astype(np.uint8); p=cv2.morphologyEx(p,cv2.MORPH_OPEN,np.ones((7,7),np.uint8))
    k,lab,st,_=cv2.connectedComponentsWithStats(p,8); i=1+int(np.argmax(st[1:,4])); return st[i][:4]
cap=cv2.VideoCapture(REF); O={}; f=0
while f<=max(fs):
    ok,im=cap.read()
    if f in fs: O[f]=pele(im)
    f+=1
for f in fs:
    B=cv2.resize(cv2.imread(os.path.join('out', 'teste', f't{f/30:06.2f}.jpg')),(1080,1920)); X,Y,W,H=pele(B); x,y,w,h=O[f]
    print(f, 'base orig %4d repl %4d  dif %+4d px (%+5.1f un) | centro x dif %+4d | larg %d/%d'%(y+h,Y+H,(Y+H)-(y+h),((Y+H)-(y+h))/(W/290),(X+W/2)-(x+w/2),w,W))
