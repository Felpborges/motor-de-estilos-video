# prova do filtro de TV: passa a voz de arquivo (voz_a1 + voz_a2) por variantes do som_de_tv e mede como no trecho "arquivo fala"
import numpy as np, soundfile as sf, subprocess
SR=44100
def carregar(p):
    raw=subprocess.run(["ffmpeg","-v","error","-i",p,"-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True,check=True).stdout
    return np.frombuffer(raw,dtype=np.float32).astype(np.float64)
def passa(x, lo=None, hi=None, ordem=4):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); g=np.ones_like(f)
    if lo: g*=1/np.sqrt(1+(lo/np.maximum(f,1e-3))**ordem)
    if hi: g*=1/np.sqrt(1+(f/hi)**ordem)
    return np.fft.irfft(X*g,len(x))
def eq(x, fc, db, oit=.6):
    X=np.fft.rfft(x); f=np.maximum(np.fft.rfftfreq(len(x),1/SR),1.)
    g=1+(10**(db/20)-1)*np.exp(-(np.log2(f/fc)**2)/(2*oit**2)); return np.fft.irfft(X*g,len(x))
def tv(x, lo, hi, ordem, bump=0):
    y=passa(x,lo=lo,hi=hi,ordem=ordem)
    if bump: y=eq(y,130,bump,.5)
    return np.tanh(y/(np.abs(y).max()+1e-9)*1.6)*np.abs(y).max()
a1=carregar('som/voz_a1.wav'); a2=carregar('som/voz_a2.wav')
buf=np.zeros(int(3.0*SR)); i1=int(.44*SR); i2=int(1.3*SR)
buf[i1:i1+len(a1)]+=a1[:len(buf)-i1]; buf[i2:i2+len(a2)]+=a2[:len(buf)-i2]
seg=lambda y: y[int(.44*SR):int(3.0*SR)]
def mede(y):
    S=np.abs(np.fft.rfft(y*np.hanning(len(y))))**2; f=np.fft.rfftfreq(len(y),1/SR); t=S.sum()
    cen=(f*S).sum()/t; roll=f[np.searchsorted(np.cumsum(S)/t,.95)]
    b=lambda lo,hi: 10*np.log10(S[(f>=lo)&(f<hi)].sum()/t+1e-12)
    return cen, roll, b(60,150), b(2000,6000), b(6000,16000)
print('alvo (ref, trecho arquivo fala): centroide 480 | rolloff95 725 | 60-150 -19,0 | 2-6k -23,3 | 6-16k -36,8 dB')
for nome,(lo,hi,o,bp) in [('v4 atual: 120–4500 Hz, 24 dB/oit',(120,4500,8,0)),('r2: 120–1200 Hz, 12 dB/oit',(120,1200,4,0)),
                          ('120–1200 Hz, 24 dB/oit',(120,1200,8,0)),('120–1500 Hz, 24 dB/oit + 5 dB em 130 Hz',(120,1500,8,5)),
                          ('120–1200 Hz, 24 dB/oit + 5 dB em 130 Hz',(120,1200,8,5))]:
    c,r,b1,b2,b3=mede(seg(tv(buf,lo,hi,o,bp)))
    print('%-42s centroide %4.0f | rolloff95 %5.0f | 60-150 %6.1f | 2-6k %6.1f | 6-16k %6.1f'%(nome,c,r,b1,b2,b3))
