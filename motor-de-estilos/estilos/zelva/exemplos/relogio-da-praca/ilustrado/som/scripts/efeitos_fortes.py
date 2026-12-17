"""Lista os efeitos que o aceite conta como fortes (≥ 12 dB sobre a base e ≥ −15 dB da voz) e se caem sob a fala."""
import sys, json
sys.path.insert(0, sys.argv[1])
import analisar_fontes as A
r = A.medir(sys.argv[2], json.load(open(sys.argv[3])))
f = [e for e in r['efeitos'] if e['sobre_a_base_db'] >= 12 and e['pico_menos_voz_db'] >= -15]
for e in f:
    print(f"{e['t']:6.2f}s q{int(e['t']*24):4d} {e['faixa']:12s} pico−voz {e['pico_menos_voz_db']:6.1f} base+{e['sobre_a_base_db']:5.1f} dur {e['dur_s']:.2f} {'SOB A FALA' if e['sob_fala'] else 'pausa'}")
print(len(f), 'fortes,', sum(e['sob_fala'] for e in f), 'sob a fala')
