# original | réplica | sobreposição, no MESMO recorte (definido pelo rosto do original); a câmera já está casada
import sys, subprocess, cv2, numpy as np
import os, tempfile
REF=os.environ.get('REF') or sys.exit('defina REF=<vídeo de referência, numa pasta local fora do iCloud>'); S=tempfile.gettempdir(); saida=sys.argv[1]; fs=[int(x) for x in sys.argv[2:]]; T=420
lin=[]
for f in fs:
    o=f'{S}/_p.png'; subprocess.run(['ffmpeg','-v','error','-y','-i',REF,'-vf',f'select=eq(n\\,{f})','-frames:v','1',o],check=True); A=cv2.imread(o)
    B=cv2.imread(os.path.join('out', 'teste', f't{f/30:06.2f}.jpg')); B=cv2.resize(B,(A.shape[1],A.shape[0]))
    hsv=cv2.cvtColor(A,cv2.COLOR_BGR2HSV); s=cv2.inRange(hsv,(0,10,150),(30,120,255)); s=cv2.morphologyEx(s,cv2.MORPH_OPEN,np.ones((9,9),np.uint8))
    k,_,st,_=cv2.connectedComponentsWithStats(s,8); i=1+int(np.argmax(st[1:,4])); x,y,w,h,_=st[i]; cx,cy=x+w/2,y+h*0.42; r=w*0.68
    box=lambda im: cv2.resize(cv2.copyMakeBorder(im,900,900,900,900,cv2.BORDER_CONSTANT)[int(cy-r*1.08)+900:int(cy+r*0.92)+900,int(cx-r)+900:int(cx+r)+900],(T,T),interpolation=cv2.INTER_AREA)
    a,b=box(A),box(B); m=cv2.addWeighted(a,0.5,b,0.5,0)
    l=np.hstack([a,b,m]); cv2.putText(l,f'f{f}  original | replica | 50/50',(6,22),cv2.FONT_HERSHEY_SIMPLEX,0.6,(80,230,255),2); lin.append(l)
cv2.imwrite(saida,np.vstack(lin),[cv2.IMWRITE_JPEG_QUALITY,88])
