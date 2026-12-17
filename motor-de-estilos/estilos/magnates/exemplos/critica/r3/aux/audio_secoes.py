# som por trecho equivalente: ref (abertura_180s.wav) × réplica v4 (som/mix.wav)
import soundfile as sf, numpy as np, pyloudnorm as pyln
ref,sr=sf.read('../../analise/v6-51fWzJ-A5w4/abertura_180s.wav'); ref=ref[:int(17*sr)]
rep,sr2=sf.read('som/mix.wav'); assert sr==sr2
meter=pyln.Meter(sr)
secs=[('chiado TV',(0.08,0.44),(0.08,0.44)),('arquivo fala',(0.44,2.8),(0.44,3.0)),('arquivo plateia',(2.8,5.3),(3.0,5.3)),
('queima',(5.3,5.8),(5.3,5.8)),('fotos',(5.8,7.44),(5.8,7.44)),('glitch',(7.44,7.96),(7.44,7.96)),('Google+digitação',(7.96,11.64),(7.96,10.56)),
('resultados',(11.64,12.84),(10.56,12.2)),('lente',(12.84,13.4),(12.2,12.6)),('plexo/logos',(13.4,16.0),(12.6,15.0))]
bands=[(20,60),(60,150),(150,500),(500,2000),(2000,6000),(6000,16000)]
def an(x,a,b):
    s=x[int(a*sr):int(b*sr)]
    m=s.mean(1); side=(s[:,0]-s[:,1])/2; mid=(s[:,0]+s[:,1])/2
    ss=s if len(s)>0.45*sr else np.concatenate([s]*int(np.ceil(0.5*sr/len(s))))
    L=meter.integrated_loudness(ss)
    S=np.abs(np.fft.rfft(m*np.hanning(len(m))))**2; f=np.fft.rfftfreq(len(m),1/sr)
    tot=S.sum(); cen=(f*S).sum()/tot; c=np.cumsum(S)/tot; roll=f[np.searchsorted(c,0.95)]
    bl=[10*np.log10(S[(f>=lo)&(f<hi)].sum()/tot+1e-12) for lo,hi in bands]
    sm=10*np.log10((side**2).mean()/((mid**2).mean()+1e-12)+1e-12)
    cor=np.corrcoef(s[:,0],s[:,1])[0,1]
    return L,cen,roll,bl,sm,cor
print('%-18s %s'%('trecho','LUFS | centroide | rolloff95 | bandas dB [20-60,60-150,150-500,500-2k,2-6k,6-16k] | lat/meio dB | corr L/R'))
for n,ra,pa in secs:
    r=an(ref,*ra); p=an(rep,*pa)
    for tag,v in (('REF',r),('REP',p)):
        print('%-18s %s %6.1f | %5.0f | %6.0f | %s | %6.1f | %.2f'%(n if tag=='REF' else '',tag,v[0],v[1],v[2],' '.join('%6.1f'%x for x in v[3]),v[4],v[5]))
print('integrado: ref %.1f  rep %.1f LUFS'%(meter.integrated_loudness(ref[:int(15*sr)]),meter.integrated_loudness(rep[:int(15*sr)])))
