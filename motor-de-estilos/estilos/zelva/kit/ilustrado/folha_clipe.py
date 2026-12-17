import sys, cv2, numpy as np
# uso: folha_clipe.py saida.jpg C01 C02 ...  -> 8 quadros por clipe, uma linha por clipe
saida, nomes = sys.argv[1], sys.argv[2:]
rows=[]
for n in nomes:
    cap=cv2.VideoCapture(f'clips/{n}.mp4'); fr=[]
    while True:
        ok,f=cap.read()
        if not ok: break
        fr.append(f)
    idx=np.linspace(0,len(fr)-1,8).astype(int)
    row=np.hstack([cv2.resize(fr[i],(180,320)) for i in idx])
    cv2.putText(row,n,(6,22),cv2.FONT_HERSHEY_SIMPLEX,0.7,(255,255,255),3); cv2.putText(row,n,(6,22),cv2.FONT_HERSHEY_SIMPLEX,0.7,(0,0,0),1)
    rows.append(row)
cv2.imwrite(saida,np.vstack(rows),[cv2.IMWRITE_JPEG_QUALITY,85])
