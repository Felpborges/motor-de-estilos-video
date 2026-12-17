import sys; sys.path.insert(0,'.'); from quadros import *; import cv2
A=ref(); B=rep()
def tarja(F, nome):
    hsv=cv2.cvtColor(np.ascontiguousarray(F),cv2.COLOR_RGB2HSV)
    red=(((hsv[...,0]<8)|(hsv[...,0]>172))&(hsv[...,1]>110)&(hsv[...,2]>90)).astype(np.uint8)
    red=cv2.morphologyEx(red,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8))
    n,lab,st,cen=cv2.connectedComponentsWithStats(red); res=[]
    for i in range(1,n):
        x,y,w,h,a=st[i]
        if a<3000: continue
        reg=F[y:y+h,x:x+w].astype(np.float32); m=(lab[y:y+h,x:x+w]==i)
        hh=hsv[y:y+h,x:x+w]; nucleo=reg[m & (hh[...,1]>150)]
        l=reg@np.float32([.299,.587,.114]); branco=(l>200)&(hh[...,1]<60)
        rows=[np.quantile(l[r][branco[r]],.9) if branco[r].sum()>5 else np.nan for r in range(h)]
        rows=np.array(rows); rows=rows[~np.isnan(rows)]
        sat=np.median(hh[...,1][m])/255
        res.append(dict(x0=round(x/1920,3),x1=round((x+w)/1920,3),y0=round(y/1080,3),alt=h,area=int(a),nucleo=hexc(np.median(nucleo,0)) if len(nucleo) else '-',sat=round(float(sat),2),
                        texto_linhas_pp=round(float(np.ptp(rows)),0) if len(rows) else None))
    print(nome,res)
tarja(A[395],'ref q395'); tarja(A[404],'ref q404'); tarja(B[350],'rep q350'); tarja(B[370],'rep q370')
