"""Mixa o som do "Relógio da praça" (versão ilustrada): narração + trilha + efeitos reais (Epidemic Sound) + ambiente.

Camadas (som.md): voz no centro; trilha tonal sem batida 15–20 dB abaixo da voz, ducking leve (≈2 dB), presente desde o
quadro 0; efeitos em duas camadas — CÂMERA (swish em cada chicote, whoosh nos movimentos grandes) e AÇÃO (o que acontece
na tela) — com pico entre −8 e 0 dB da voz (clímax até +7); ambiente contínuo (praça lá fora, sala de madeira dentro).
Saída (mono 48 kHz): som/work/mix.wav e som/work/faixas/{vocals,drums,other}.wav (vocals = voz, drums = efeitos +
ambiente, other = trilha), no formato que o aceite (--faixas) espera.
Uso: python3 mixar.py
"""
import json, os, subprocess
import numpy as np
import pyloudnorm as pyln
from scipy.ndimage import minimum_filter1d, uniform_filter1d

S = '/private/tmp/claude-501/s/984110479370/scratchpad'
EF, W = f'{S}/som/efeitos', f'{S}/som/work'
os.makedirs(f'{W}/faixas', exist_ok=True)
SR, FPS, NQ = 48000, 24, 1084
DUR = NQ / FPS
N = int(round(DUR * SR))
rng = np.random.default_rng(7)


def ler(arq, t0=0.0, t1=None, vel=1.0):
    """Trecho [t0, t1] do arquivo, mono 48 kHz; vel ≠ 1 muda velocidade E altura (como girar a fita)."""
    af = [f'atrim={t0}' + (f':{t1}' if t1 else ''), 'asetpts=PTS-STARTPTS']
    if abs(vel - 1) > 1e-3:
        af += [f'asetrate={int(SR * vel)}', f'aresample={SR}']
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', arq, '-af', ','.join(af), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)


def env_db(y, win=0.05):
    k = max(1, int(win * SR))
    return 10 * np.log10(np.convolve(y ** 2, np.ones(k) / k, 'same') + 1e-12)


def fades(y, fi=0.005, fo=0.03):
    y = y.copy()
    a, b = int(fi * SR), int(fo * SR)
    if a:
        y[:a] *= np.linspace(0, 1, a)
    if b:
        y[-b:] *= np.linspace(1, 0, b)
    return y


# ---------------- voz ----------------
voz = ler(f'{W}/voz.wav')[:N]
voz = np.pad(voz, (0, N - len(voz)))
T = json.load(open(f'{W}/transcricao.json'))
fala = np.zeros(N, bool)
for w in T['palavras']:
    fala[int(w['ini'] * SR):int((w['fim'] + 0.05) * SR)] = True
VOZ_DB = float(np.median(env_db(voz)[fala]))           # referência de nível: mediana da voz nas palavras (janela 50 ms)


# ---------------- efeitos ----------------
fx = np.zeros(N + 10 * SR)
LOG = []


def efeito(q, arq, t0, t1, rel_db, alinhar='pico', vel=1.0, fi=0.005, fo=0.04, camada='ação', nome=''):
    """Põe o trecho do arquivo no quadro q: alinhar='pico' (o ponto mais alto cai no quadro) ou 'inicio'.
    rel_db = pico (janela 50 ms) em relação à mediana da voz."""
    y = fades(ler(f'{EF}/{arq}', t0, t1, vel), fi, fo)
    e = env_db(y)
    pk = int(np.argmax(e))
    y *= 10 ** ((VOZ_DB + rel_db - e[pk]) / 20)
    s = int(q / FPS * SR) - (pk if alinhar == 'pico' else 0)
    s = max(0, s)
    fx[s:s + len(y)] += y
    LOG.append((q, camada, nome or arq, rel_db, round(s / SR, 2)))


# camada da CÂMERA: um swish curto e seco em cada chicote (o borrão vai de q−3 a q+2; o pico do som cai em q+1, já no
# pouso, onde a narração da tomada nova começa: como nas referências, o efeito fica debaixo da fala)
CHICOTES = [44, 139, 167, 194, 251, 270, 320, 363, 451, 536, 560, 590, 609, 632, 660, 730, 750, 800, 819, 919, 1019]
for k, q in enumerate(CHICOTES):
    arq, t0, t1 = (('swishA.mp3', 0.0, 0.67) if k % 2 == 0 else ('swishB.mp3', 0.15, 0.99))
    efeito(q + 1, arq, t0, t1, -7 + rng.uniform(-1.5, 1.0), vel=float(rng.choice([0.9, 1.0, 1.08])), camada='câmera', nome='swish')
efeito(30, 'whooshM.mp3', 0, 2.0, -12, camada='câmera', nome='whoosh grua')
efeito(115, 'whooshM.mp3', 0, 2.0, -9, vel=1.15, camada='câmera', nome='whoosh cortina')
efeito(422, 'swishA.mp3', 0, 0.67, -10, vel=0.7, camada='câmera', nome='swish escuro')
efeito(515, 'whooshM.mp3', 0, 2.0, -10, vel=0.85, camada='câmera', nome='whoosh engrenagens')
efeito(887, 'brilho.mp3', 0, 2.3, -9, alinhar='inicio', fo=0.4, camada='câmera', nome='brilho janela')

# camada da AÇÃO
efeito(56, 'caixa_ferramentas.mp3', 1.55, 2.45, -6, alinhar='inicio', nome='ferramentas')
efeito(66, 'caixa_ferramentas.mp3', 2.85, 3.50, -10, alinhar='inicio', nome='ferramentas')
efeito(92, 'rangido_armario.mp3', 3.10, 3.90, -10, alinhar='inicio', nome='rangido porta')
efeito(104, 'porta.mp3', 9.00, 9.70, -4, nome='porta fecha')
efeito(118, 'passos_pedra.mp3', 0.50, 3.00, -11, alinhar='inicio', vel=1.6, fo=0.3, nome='carteiro correndo longe')
efeito(168, 'engrenagem_baque.mp3', 4.50, 5.50, -3, nome='relógio trava')
efeito(194, 'passos_pedra.mp3', 3.30, 5.20, -7, alinhar='inicio', fo=0.2, nome='passos chegando')
efeito(240, 'relogio_bolso.mp3', 0.90, 1.40, -6, nome='relógio de bolso')
efeito(338, 'pisao.mp3', 6.45, 7.00, -2, nome='pisão do prefeito')
efeito(364, 'escada_madeira.mp3', 0.30, 5.60, -10, alinhar='inicio', fo=0.5, nome='escada da torre')
efeito(452, 'rangido_armario.mp3', 0.50, 2.90, -6, alinhar='inicio', fo=0.3, nome='armário abre devagar')
efeito(507, 'engrenagem_baque.mp3', 0.00, 2.00, -13, alinhar='inicio', fo=0.3, nome='engrenagens')
efeito(540, 'filhotes.mp3', 0.25, 3.50, -9, alinhar='inicio', fi=0.05, fo=0.4, nome='piados ninho')
efeito(562, 'filhotes.mp3', 1.20, 2.50, -6, alinhar='inicio', fi=0.02, fo=0.3, nome='três filhotes')
efeito(662, 'filhotes.mp3', 3.00, 4.30, -10, alinhar='inicio', fi=0.02, fo=0.3, nome='dia 5')
efeito(688, 'filhotes.mp3', 6.00, 7.20, -9, alinhar='inicio', fi=0.02, fo=0.3, nome='dia 12')
efeito(710, 'filhotes.mp3', 9.00, 10.20, -8, alinhar='inicio', fi=0.02, fo=0.3, nome='dia 19')
efeito(734, 'filhotes.mp3', 12.00, 15.00, -12, alinhar='inicio', fi=0.1, fo=0.5, nome='agitação')
for q, (a, b) in zip((768, 778, 788), ((8.70, 9.00), (9.65, 9.85), (8.90, 9.20))):
    efeito(q, 'asas_variacoes.mp3', a, b, -10, nome='pulinho')
efeito(821, 'swishB.mp3', 0.15, 0.99, -6, alinhar='inicio', vel=0.75, nome='queda')
efeito(828, 'asas_variacoes.mp3', 3.90, 5.30, -3, alinhar='inicio', fo=0.2, nome='bate as asas')
efeito(874, 'asas_passa.mp3', 0.50, 2.00, -2, nome='voa')
efeito(878, 'filhotes.mp3', 2.10, 2.45, -6, nome='piado do voo')
efeito(899, 'corda.mp3', 3.10, 4.50, -4, alinhar='inicio', fo=0.1, nome='dá corda')
efeito(954, 'sino.mp3', 0.30, 6.50, 3, fo=1.5, nome='sino volta a bater')
efeito(985, 'asas_passa.mp3', 0.60, 1.90, -12, nome='pássaro em volta da torre')
efeito(1040, 'asas_passa.mp3', 0.60, 1.90, -14, nome='pássaro em volta da torre')
# o relógio volta a andar: tique contínuo do quadro 925 ao fim
tq = ler(f'{EF}/tique.mp3', 10.0, 10.0 + DUR - 925 / FPS + 0.5)
tq = fades(tq, 0.3, 1.0)
tq *= 10 ** ((VOZ_DB - 15 - env_db(tq).max()) / 20)
s = int(925 / FPS * SR)
fx[s:s + len(tq)] += tq
LOG.append((925, 'ação', 'tique contínuo', -15, round(s / SR, 2)))
fx = fx[:N]

# ---------------- ambiente (contínuo; vai junto com os efeitos) ----------------
FORA, DENTRO = 'cidade.mp3', 'sala_madeira.mp3'
CENAS = [(0, 44, FORA), (44, 116, DENTRO), (116, 363, FORA), (363, 954, DENTRO), (954, NQ, FORA)]
amb = np.zeros(N)
XF = int(0.25 * SR)
for i, (a, b, arq) in enumerate(CENAS):
    t0 = 20.0 + a / FPS                                  # trechos diferentes do arquivo em cada cena
    y = ler(f'{EF}/{arq}', t0, t0 + (b - a) / FPS + 0.5)
    rms = np.sqrt(np.mean(y ** 2))
    alvo = VOZ_DB - (24 if arq == FORA else 27)
    y *= 10 ** ((alvo - 10 * np.log10(rms ** 2 + 1e-12)) / 20)
    s = max(0, int(a / FPS * SR) - XF // 2)
    y = y[:min(len(y), N - s)]
    y = fades(y, 0.25 if i else 0.0, 0.25)
    amb[s:s + len(y)] += y
efx = fx + amb

# ---------------- trilha ----------------
cama = ler(f'{S}/som/trilha/trilhaB.mp3')[:N]
cama = np.pad(cama, (0, N - len(cama)))
# compressão lenta: 30 % da variação de nível (janela 1,5 s) some, para a cama ficar entre 7 e 10 dB de variação
e = env_db(cama, 1.5)
g_db = -0.3 * (e - np.median(e[SR:-SR]))
g_db = uniform_filter1d(g_db, int(0.5 * SR))
cama *= 10 ** (g_db / 20)
# ducking leve: −2 dB debaixo da fala, rampa de 0,3 s
duck = uniform_filter1d(np.where(fala, -2.0, 0.0), int(0.3 * SR))
cama *= 10 ** (duck / 20)
# nível: voz − cama debaixo da fala ≈ 18 dB (faixa das referências 12,5–23)
cama_fala = float(np.median(env_db(cama)[fala]))
cama *= 10 ** ((VOZ_DB - 18 - cama_fala) / 20)
cama = fades(cama, 0.0, 1.5)

# ---------------- soma, loudness, limitador ----------------
mix = voz + cama + efx
m = pyln.Meter(SR)
g = 10 ** ((-16.5 - m.integrated_loudness(mix)) / 20)
mix, v, c, f = mix * g, voz * g, cama * g, efx * g
lim = 10 ** (-1.6 / 20)
if np.abs(mix).max() > lim:
    k = np.where(np.abs(mix) > lim, lim / np.maximum(np.abs(mix), 1e-9), 1.0)
    k = uniform_filter1d(minimum_filter1d(k, 480), 480)
    mix, v, c, f = mix * k, v * k, c * k, f * k


def salvar(p, x):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_s24le', p],
                   input=x.astype(np.float32).tobytes(), check=True)


salvar(f'{W}/mix.wav', mix)
salvar(f'{W}/faixas/vocals.wav', v)
salvar(f'{W}/faixas/drums.wav', f)
salvar(f'{W}/faixas/other.wav', c)
json.dump([dict(zip(('quadro', 'camada', 'som', 'pico_rel_voz_db', 'entra_s'), x)) for x in sorted(LOG)],
          open(f'{W}/efeitos.json', 'w'), ensure_ascii=False, indent=1)
print(f'LUFS {m.integrated_loudness(mix):.2f} | pico {20 * np.log10(np.abs(mix).max()):.2f} dBFS | efeitos {len(LOG)} '
      f'(câmera {sum(1 for x in LOG if x[1] == "câmera")}, ação {sum(1 for x in LOG if x[1] == "ação")})')
