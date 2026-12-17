from quadros import *
import cv2
def scan(F, y0=100, y1=1000, x0=200, x1=1700):
    g=cv2.cvtColor(F,cv2.COLOR_RGB2GRAY).astype(np.float64)[y0:y1,x0:x1]
    prof=g.mean(1)
    hp=prof-cv2.GaussianBlur(prof.reshape(-1,1),(0,0),6).ravel()
    n=len(hp); win=np.hanning(n)
    sp=np.abs(np.fft.rfft(hp*win)); fr=np.fft.rfftfreq(n)
    ok=(fr>1/14)&(fr<1/3)
    i=np.argmax(sp*ok); per=1/fr[i]
    amp=2*sp[i]/win.sum()
    loc=prof.mean()
    return per, amp, loc
