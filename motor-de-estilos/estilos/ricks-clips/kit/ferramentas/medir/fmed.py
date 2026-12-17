# mede as feições (manchas escuras dentro do rosto) do original e da réplica no mesmo quadro, normalizadas pela largura da PELE
import sys, subprocess, cv2, numpy as np
import os, tempfile
REF=os.environ.get('REF') or sys.exit('defina REF=<vídeo de referência, numa pasta local fora do iCloud>'); S=tempfile.gettempdir()
def med(im):
    hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV).astype(int); h,s,v=hsv[...,0],hsv[...,1],hsv[...,2]
    p=(((h<=25)|(h>=168))&(s<120)&(v>140)).astype(np.uint8); p=cv2.morphologyEx(p,cv2.MORPH_OPEN,np.ones((7,7),np.uint8))
    k,lab,st,_=cv2.connectedComponentsWithStats(p,8); i=1+int(np.argmax(st[1:,4])); pm=(lab==i).astype(np.uint8)
    cc,_=cv2.findContours(pm,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); full=np.zeros_like(pm); cv2.drawContours(full,cc,-1,1,-1)
    x,y,w,hh=cv2.boundingRect(cc[0]); full=cv2.erode(full,np.ones((9,9),np.uint8))
    esc=((v<150)&(full>0)).astype(np.uint8); k,lab,st,cen=cv2.connectedComponentsWithStats(esc,8)
    out=[]
    for j in range(1,k):
        a=st[j,4]
        if a<0.0004*w*w: continue
        out.append(((cen[j][0]-x)/w,(cen[j][1]-y)/w,st[j,2]/w,st[j,3]/w,a/(w*w)))
    return (x,y,w,hh), sorted(out,key=lambda t:(round(t[1]*8),t[0]))
for f in [int(x) for x in sys.argv[1:]]:
    o=f'{S}/_m.png'; subprocess.run(['ffmpeg','-v','error','-y','-i',REF,'-vf',f'select=eq(n\\,{f})','-frames:v','1',o],check=True)
    for nome,im in (('orig',cv2.imread(o)),('repl',cv2.resize(cv2.imread(os.path.join('out', 'teste', f't{f/30:06.2f}.jpg')),(1080,1920)))):
        bb,fe=med(im); print(f,nome,'pele',bb,'h/w=%.2f'%(bb[3]/bb[2]))
        for t in fe: print('    cx=%.3f cy=%.3f  w=%.3f h=%.3f  area=%.4f'%t)
