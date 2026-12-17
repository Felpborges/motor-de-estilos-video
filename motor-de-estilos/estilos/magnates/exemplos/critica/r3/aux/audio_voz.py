# timbre sob a narração (1/3 de oitava, rep − ref, normalizado pela energia total) e dinâmica no plexo
import soundfile as sf, numpy as np, pyloudnorm as pyln
ref,sr=sf.read('../../analise/v6-51fWzJ-A5w4/abertura_180s.wav'); rep,_=sf.read('som/mix.wav')
def terco(x,a,b):
    m=x[int(a*sr):int(b*sr)].mean(1); S=np.abs(np.fft.rfft(m*np.hanning(len(m))))**2; f=np.fft.rfftfreq(len(m),1/sr)
    fc=[25*2**(k/3) for k in range(0,30)]; out=[]
    for c in fc:
        lo,hi=c/2**(1/6),c*2**(1/6); out.append(S[(f>=lo)&(f<hi)].sum())
    out=np.array(out); return np.array(fc), 10*np.log10(out/out.sum()+1e-15)
fc,r=terco(ref,7.96,12.84); _,p=terco(rep,7.96,12.2)
print('narração (Google→resultados): rep − ref por 1/3 de oitava (dB)')
print(' '.join('%s:%+.1f'%(('%.0f'%c if c<1000 else '%.1fk'%(c/1000)),d) for c,d in zip(fc,p-r)))
fc,r=terco(ref,13.4,16.0); _,p=terco(rep,12.6,15.0)
print('plexo: rep − ref'); print(' '.join('%s:%+.1f'%(('%.0f'%c if c<1000 else '%.1fk'%(c/1000)),d) for c,d in zip(fc,p-r)))
# dinâmica: loudness momentâneo (400 ms, passo 100 ms) no plexo
meter=pyln.Meter(sr, block_size=0.4)
def mom(x,a,b):
    v=[]; t=a
    while t+0.4<=b:
        s=x[int(t*sr):int((t+.4)*sr)]; v.append(meter.integrated_loudness(s) if True else 0); t+=.1
    v=np.array(v); v=v[np.isfinite(v)]; return np.percentile(v,10), np.percentile(v,95), v.max()
for nome,x,a,b in (('ref plexo',ref,13.4,16.0),('rep plexo',rep,12.6,15.0),('ref narração',ref,7.96,12.84),('rep narração',rep,7.96,12.2)):
    p10,p95,mx=mom(x,a,b); print('%-13s momentâneo p10 %.1f  p95 %.1f  faixa %.1f dB  máx %.1f LUFS'%(nome,p10,p95,p95-p10,mx))
# pico momentâneo em torno de NVIDIA (rep 12,4–13,1 s) e Apple na ref (13,1–13,8)
meterm=pyln.Meter(sr, block_size=0.4)
def maxjan(x,a,b):
    t=a; best=-99
    while t+.4<=b:
        l=meterm.integrated_loudness(x[int(t*sr):int((t+.4)*sr)]); best=max(best,l); t+=.05
    return best
print('máx momentâneo palavra 1: ref (Apple, 13,1–13,9 s) %.1f | rep (NVIDIA, 12,4–13,2 s) %.1f'%(maxjan(ref,13.1,13.9),maxjan(rep,12.4,13.2)))
