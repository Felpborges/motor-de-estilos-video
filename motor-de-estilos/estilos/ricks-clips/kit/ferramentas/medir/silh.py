# perfil da silhueta: por linha (em frações da altura da pele, 0 = topo da pele), largura da cabeça e da pele, normalizadas pela largura máxima da pele
import sys, subprocess, cv2, numpy as np
import os, tempfile
REF=os.environ.get('REF') or sys.exit('defina REF=<vídeo de referência, numa pasta local fora do iCloud>'); S=tempfile.gettempdir()
def mascaras(im):
    hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV).astype(int); h,s,v=hsv[...,0],hsv[...,1],hsv[...,2]
    p=(((h<=25)|(h>=168))&(s<120)&(v>140)).astype(np.uint8); p=cv2.morphologyEx(p,cv2.MORPH_OPEN,np.ones((7,7),np.uint8))
    k,lab,st,_=cv2.connectedComponentsWithStats(p,8); i=1+int(np.argmax(st[1:,4])); pm=(lab==i).astype(np.uint8); px,py,pw,ph,_=st[i]
    cc,_=cv2.findContours(pm,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); pf=np.zeros_like(pm); cv2.drawContours(pf,cc,-1,1,-1)
    t=((h>=100)&(h<=125)&(s>=80)&(v>=50)).astype(np.uint8); k2,l2,s2,_=cv2.connectedComponentsWithStats(t,8); j=1+int(np.argmax(s2[1:,4])); ty=s2[j][1]
    quente=((((h<=20)|(h>=165))&(s>=60)&(v>=30)&(v<=200))|(pf>0)).astype(np.uint8); quente[ty:,:]=0
    quente=cv2.morphologyEx(quente,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8)); k3,l3,s3,_=cv2.connectedComponentsWithStats(quente,8); c=l3[py+ph//2,px+pw//2]; cab=(l3==c).astype(np.uint8)
    return pf,cab,(px,py,pw,ph)
def perfil(im):
    pf,cab,(px,py,pw,ph)=mascaras(im); out=[]
    ys=np.where(cab.any(1))[0]; topo=ys.min()
    for fr in [-0.45,-0.35,-0.25,-0.15,-0.05,0.05,0.15,0.25,0.35,0.45,0.55,0.65,0.75,0.85,0.95]:
        y=int(py+fr*ph); rc=np.where(cab[y])[0]; rp=np.where(pf[y])[0]
        out.append((fr, (rc.max()-rc.min())/pw if len(rc) else 0, (rp.max()-rp.min())/pw if len(rp) else 0, ((rc.min()+rc.max())/2-(px+pw/2))/pw if len(rc) else 0))
    return out,(topo-py)/ph,ph/pw
for f in [int(x) for x in sys.argv[1:]]:
    o=f'{S}/_s.png'; subprocess.run(['ffmpeg','-v','error','-y','-i',REF,'-vf',f'select=eq(n\\,{f})','-frames:v','1',o],check=True)
    A=cv2.imread(o); B=cv2.resize(cv2.imread(os.path.join('out', 'teste', f't{f/30:06.2f}.jpg')),(1080,1920))
    pa,ta,ra=perfil(A); pb,tb,rb=perfil(B)
    print(f'q{f}: topo da cabeça (em alturas de pele acima do topo da pele) orig {ta:.2f} repl {tb:.2f} | pele alt/larg orig {ra:.2f} repl {rb:.2f}')
    print('   linha | cabeça orig repl | pele orig repl')
    for (fr,ca,sa,_),(_,cb,sb,_) in zip(pa,pb): print(f'   {fr:+.2f} |   {ca:.2f} {cb:.2f}   |  {sa:.2f} {sb:.2f}')
