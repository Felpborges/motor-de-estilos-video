# perfil da linha do cabelo: para cada coluna da pele, a altura do topo da pele (em larguras de pele, a partir do QUEIXO)
import sys, subprocess, cv2, numpy as np
import os, tempfile
REF=os.environ.get('REF') or sys.exit('defina REF=<vídeo de referência, numa pasta local fora do iCloud>'); S=tempfile.gettempdir()
def perfil(im):
    hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV).astype(int); h,s,v=hsv[...,0],hsv[...,1],hsv[...,2]
    p=(((h<=25)|(h>=168))&(s<120)&(v>140)).astype(np.uint8); p=cv2.morphologyEx(p,cv2.MORPH_OPEN,np.ones((7,7),np.uint8))
    k,lab,st,_=cv2.connectedComponentsWithStats(p,8); i=1+int(np.argmax(st[1:,4])); pm=(lab==i).astype(np.uint8)
    cc,_=cv2.findContours(pm,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); full=np.zeros_like(pm); cv2.drawContours(full,cc,-1,1,-1)
    x,y,w,hh=cv2.boundingRect(cc[0]); fundo=y+hh
    r=[]
    for fx in np.linspace(0.1,0.9,9):
        c=int(x+fx*w); col=np.where(full[:,c]>0)[0]; r.append((fundo-col.min())/w if len(col) else 0)
    return r
print('coluna      '+' '.join(f'{f:5.2f}' for f in np.linspace(0.1,0.9,9)))
for f in [int(a) for a in sys.argv[1:]]:
    o=f'{S}/_m.png'; subprocess.run(['ffmpeg','-v','error','-y','-i',REF,'-vf',f'select=eq(n\\,{f})','-frames:v','1',o],check=True)
    a=perfil(cv2.imread(o)); b=perfil(cv2.resize(cv2.imread(os.path.join('out', 'teste', f't{f/30:06.2f}.jpg')),(1080,1920)))
    print(f'q{f:<4} orig  '+' '.join(f'{v:5.2f}' for v in a)); print(f'      repl  '+' '.join(f'{v:5.2f}' for v in b))
