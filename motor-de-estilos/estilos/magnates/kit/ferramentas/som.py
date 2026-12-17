#!/usr/bin/env python3
"""Trilha + efeitos sintetizados (só numpy) e mixagem final com a narração.

Lê roteiro.json (voz, lista "som", transições) e escreve:
  som/trilha.wav   cama escura em Sol menor (~126 BPM): drone antes da queima; depois bumbo/baixo em colcheias,
                   sub-grave com "sidechain", cordas de tensão pulsando, brilho agudo e arpejo frio — tudo em estéreo largo
  som/efeitos.wav  chiado de TV, whooshes, impactos, glitch digital, teclado, estalos dos logos e o burburinho da plateia
  som/mix.wav      voz + trilha + efeitos, master a −11,6 LUFS (medido na referência), pico ≤ −1 dBFS

Medido na referência (0–16 s) e reproduzido:
  · master −11,6 LUFS; a NARRAÇÃO manda (−8 a −11 LUFS momentâneo); o áudio de arquivo fica ~4 dB abaixo dela e soa
    como TV (banda até ~4,5 kHz, quase nada acima de 6 kHz)
  · chiado de TV discreto (−33 LUFS) e sem agudo acima de ~8 kHz
  · antes da queima a cama é discreta; o arquivo continua (reação da plateia) até a queima
  · na queima: whoosh agudo (pouco boom) e um sub-grave grande; sob as fotos a cama é aberta em estéreo, com
    camada média/aguda (centroide ~1,7 kHz)
  · sob a narração: ~15 ataques de grave em 5 s (a cada 0,2–0,5 s), pouco sub contínuo, brilho acima de 6 kHz
  · os efeitos nunca passam por cima da voz (a lente fica abaixo dos picos da narração)
Uso: python3 som.py   (dentro da pasta do projeto)
"""
import json, os, subprocess
import numpy as np
import soundfile as sf

SR = 44100
R = json.load(open("roteiro.json"))
DUR = R["duracao"]
N = int(DUR * SR)
rng = np.random.default_rng(7)


def hz(nota):  # "G1", "D#3"
    nomes = "C C# D D# E F F# G G# A A# B".split()
    n, o = (nota[:-1], int(nota[-1]))
    return 440.0 * 2 ** ((nomes.index(n) - 9) / 12 + (o - 4))


def env(n, a=0.005, d=0.3, curva=4.0):
    t = np.arange(n) / SR
    return np.minimum(t / max(a, 1e-4), 1.0) * np.exp(-curva * t / max(d, 1e-3))


def passa(x, lo=None, hi=None, ordem=4):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); g = np.ones_like(f)
    if lo: g *= 1 / np.sqrt(1 + (lo / np.maximum(f, 1e-3)) ** ordem)
    if hi: g *= 1 / np.sqrt(1 + (f / hi) ** ordem)
    return np.fft.irfft(X * g, len(x))


def eq(x, fc, db, oitavas=.6):
    """Sino em fc (Hz), largura em oitavas, ganho em dB — domínio da frequência; aceita mono ou (n, 2)."""
    if x.ndim == 2: return np.stack([eq(x[:, c], fc, db, oitavas) for c in range(x.shape[1])], 1)
    X = np.fft.rfft(x); f = np.maximum(np.fft.rfftfreq(len(x), 1 / SR), 1.)
    g = 1 + (10 ** (db / 20) - 1) * np.exp(-(np.log2(f / fc) ** 2) / (2 * oitavas ** 2))
    return np.fft.irfft(X * g, len(x))


def por(buf, x, t, ganho=1.0, pan=0.0):
    """Mono → estéreo com pan de potência constante; ou estéreo (n, 2) direto."""
    i = int(round(t * SR))
    if i >= len(buf): return
    if i < 0: x = x[-i:]; i = 0
    x = x[: len(buf) - i]
    if x.ndim == 2: buf[i:i + len(x)] += x * ganho; return
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    buf[i:i + len(x), 0] += x * ganho * l * 1.414
    buf[i:i + len(x), 1] += x * ganho * r * 1.414


def ruido(n): return rng.standard_normal(n)


def reverb(x, seg=1.6, mistura=.22):
    """Reverberação estéreo barata: resposta de ruído decaindo, diferente em cada canal (abre o estéreo)."""
    n = int(seg * SR); tt = np.arange(n) / SR
    out = x.copy()
    for c in range(2):
        ir = passa(ruido(n), lo=200, hi=7000) * np.exp(-tt * 4.2); ir /= np.sqrt((ir ** 2).sum())
        seco = x[:, c]; m = len(seco) + n
        w = np.fft.irfft(np.fft.rfft(seco, m) * np.fft.rfft(ir, m), m)[: len(seco)]
        out[:, c] = seco * (1 - mistura) + w * mistura * 1.6
    return out


# ------------------------------------------------------------------ trilha
def trilha(impacto, voz_ini):
    m = np.zeros((N, 2))
    bpm = 126; beat = 60 / bpm; colch = beat / 2
    acordes = [["G2", "A#2", "D3"], ["D#2", "G2", "A#2"], ["C2", "D#2", "G2"], ["D2", "F#2", "A2"]]
    comp = beat * 4
    # pad: serras desafinadas, L e R com desafinação diferente (estéreo largo)
    for k in range(int(DUR / (comp * 2)) + 1):
        ac = acordes[k % 4]; t0 = k * comp * 2; n = int(comp * 2 * SR) + SR
        tt = np.arange(n) / SR; s = np.zeros((n, 2))
        for nt in ac:
            for c, dets in ((0, (-0.14, 0.03)), (1, (-0.02, 0.13))):
                for det in dets:
                    f = hz(nt) * 2 ** (det / 12); s[:, c] += 2 * ((tt * f + c * .31) % 1) - 1
        fade = np.minimum(tt / 0.6, 1) * np.minimum(1, (n / SR - tt) / 0.6)
        for c in range(2): s[:, c] = passa(s[:, c], lo=110, hi=1400) * fade
        por(m, s * 0.022, t0)
    # antes da queima: só um drone baixo (a referência é discreta sob o arquivo)
    n = int(impacto * SR); tt = np.arange(n) / SR
    dr = np.sin(2 * np.pi * hz("G2") * tt) * 0.5 + np.sin(2 * np.pi * hz("D3") * tt) * 0.3
    por(m, dr * 0.02 * np.minimum(tt / 0.8, 1), 0)
    # depois da queima: cordas de tensão pulsando em semicolcheias, abertas em estéreo (camada média/aguda)
    n = int((DUR - impacto) * SR); tt = np.arange(n) / SR
    pulso = (0.55 + 0.45 * (np.sin(2 * np.pi * (bpm / 60 * 4) * tt) > 0)) * np.minimum(tt / .3, 1)
    for c, nt, det in ((0, "D4", -.08), (1, "G4", .07), (0, "A#4", .05), (1, "D5", -.06)):
        f = hz(nt) * 2 ** (det / 12)
        s = sum(2 * ((tt * f * (1 + v)) % 1) - 1 for v in (-.003, 0, .003))
        s = passa(s, lo=500, hi=4500) * pulso * .007
        buf = np.zeros((n, 2)); buf[:, c] = s; buf[:, 1 - c] = s * .35; por(m, buf, impacto)
    # bumbo + baixo em colcheias (ataques a cada 0,24–0,48 s) e caixa abafada; sub-grave curto (não um drone)
    tempos = []
    for k in range(int((DUR - impacto) / colch) + 2):
        tb = impacto + k * colch
        if tb < voz_ini - .1 and k % 2: continue           # antes da narração: só nos tempos
        padrao = [1, 0, 1, 1, 0, 1, 1, 0] if tb >= voz_ini - .1 else [1, 0, 0, 0, 1, 0, 0, 0]
        if not padrao[k % 8]: continue
        tempos.append(tb)
        n = int(colch * 1.6 * SR); tt = np.arange(n) / SR
        f = hz("G1") * (1 + 2.2 * np.exp(-tt * 45))
        kick = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 9)
        baixo = np.tanh(np.sin(2 * np.pi * hz("G2") * tt) * 2.5) * np.exp(-tt * 7) * .55
        clique = passa(ruido(n), lo=2500, hi=9000) * np.exp(-tt * 160) * .25
        por(m, (kick + baixo + clique) * 0.32, tb)
        if k % 4 == 2:
            nn = int(0.22 * SR); por(m, passa(ruido(nn), lo=900, hi=7000) * env(nn, 0.002, 0.1, 5) * 0.07, tb, pan=.1)
    # chimbal e brilho agudo (> 6 kHz), alternando os lados
    for k in range(int((DUR - impacto) / (colch / 2))):
        tb = impacto + k * colch / 2; nn = int(0.06 * SR)
        hh = passa(ruido(nn), lo=7000) * env(nn, 0.001, 0.035, 6)
        por(m, hh * (0.045 if k % 2 else 0.025) * (1 if tb >= voz_ini else .4), tb, pan=(.45 if k % 2 else -.45))
    # arpejo frio por cima (pluck), discreto
    seq = ["G4", "D5", "A#4", "D5", "G4", "D5", "A#4", "F5"]
    for k in range(int((DUR - impacto) / colch)):
        n = int(0.22 * SR); tt = np.arange(n) / SR; f = hz(seq[k % 8])
        s = (2 * ((tt * f) % 1) - 1) * np.exp(-tt * 14)
        por(m, passa(s, hi=3500) * 0.02, impacto + k * colch, pan=-0.5 if k % 2 else 0.5)
    # queima: boom de 808 longo (a referência fica ~+33 dB de sub sobre os médios nos 2,5 s depois da queima)
    n = int(2.8 * SR); tt = np.arange(n) / SR
    f = hz("G1") * (1 + 1.0 * np.exp(-tt * 14))
    boom = np.tanh(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 0.45) * 2.2)
    por(m, boom * 0.15, impacto)
    # grave sustentado até o fim (Sol 1 + quinta), mais forte até a narração e depois mais discreto
    n = int((DUR - impacto) * SR); tt = np.arange(n) / SR
    env_g = np.interp(tt, [0, voz_ini - impacto, voz_ini - impacto + .6], [1.0, 1.0, 1.3]) * np.minimum(tt / .05, 1)
    sub = np.tanh((np.sin(2 * np.pi * hz("G1") * tt) + .35 * np.sin(2 * np.pi * hz("D2") * tt)) * 1.6) * env_g
    por(m, sub * 0.20, impacto)
    # baixo sustentado em Sol 2 (60–150 Hz), saturado — a referência tem esse corpo constante sob a narração
    bx = np.tanh(np.sin(2 * np.pi * hz("G2") * tt) * 2.2 + .4 * np.sin(2 * np.pi * hz("D3") * tt))
    env_b = np.interp(tt, [0, voz_ini - impacto, voz_ini - impacto + .6], [.45, .45, 1.8])
    por(m, passa(bx, hi=400) * 0.13 * env_b * np.minimum(tt / .3, 1), impacto)
    # ar: chiado agudo (> 6 kHz) pulsando em semicolcheias, descorrelacionado entre L e R
    pul = (0.45 + 0.55 * np.abs(np.sin(np.pi * (bpm / 60 * 4) * tt)) ** 3) * np.interp(tt, [0, voz_ini - impacto, voz_ini - impacto + .5], [.10, .10, 1.6])
    ar = np.stack([passa(ruido(n), lo=6500, hi=15000), passa(ruido(n), lo=6500, hi=15000)], 1) * (pul * np.minimum(tt / .4, 1))[:, None]
    por(m, ar * 0.06, impacto)
    # "sidechain": a cama abaixa ~6 dB logo depois de cada bumbo e volta em ~150 ms
    duck = np.ones(N)
    for tb in tempos:
        i = int(tb * SR); n = min(int(.18 * SR), N - i)
        if n > 0: duck[i:i + n] = np.minimum(duck[i:i + n], 1 - .5 * np.exp(-np.arange(n) / SR / .06))
    m = reverb(m, mistura=.3) * duck[:, None]
    m = eq(m, 130, 6, .5)
    # estéreo largo depois da queima (a referência mede lateral/meio ≈ −6 dB ali)
    i = int(impacto * SR); m[i:] = alargar(m[i:], 5.0)
    return m


# ------------------------------------------------------------------ efeitos
def alargar(x, fator, lo=250):
    """Mid/side: realça o lado acima de `lo` Hz."""
    M = (x[:, 0] + x[:, 1]) / 2; S = (x[:, 0] - x[:, 1]) / 2
    S = S + (fator - 1) * passa(S, lo=lo)
    return np.stack([M + S, M - S], 1)


def whoosh(dur=0.45, sobe=True):
    n = int(dur * SR); tt = np.arange(n) / SR; s = ruido(n)
    out = np.zeros(n); w = 1024
    for i in range(0, n, w // 2):
        u = i / n; fc = 1500 + (10000 if sobe else 6000) * (u if sobe else 1 - u) ** 1.5
        seg = s[i:i + w]; seg = passa(np.pad(seg, (0, w - len(seg))), lo=fc * 0.5, hi=fc * 1.7)[:len(s[i:i + w])]
        out[i:i + len(seg)] += seg * np.hanning(len(seg))
    a = np.sin(np.pi * np.minimum(tt / dur, 1)) ** (2 if sobe else 1)
    if sobe: a *= np.minimum(1, tt / (dur * 0.85)) ** 2
    return out * a


def impacto(peso=1.0):
    n = int(1.6 * SR); tt = np.arange(n) / SR
    f = 38 * (1 + 3 * np.exp(-tt * 25))
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 2.6)
    ruid = passa(ruido(n), lo=400, hi=6000) * np.exp(-tt * 18)
    return np.tanh((sub * 1.1 + ruid * 0.7) * 1.8) * peso


def batida_foto():
    n = int(0.5 * SR); tt = np.arange(n) / SR
    s = np.sin(2 * np.pi * 60 * tt * (1 + np.exp(-tt * 30))) * np.exp(-tt * 9) + passa(ruido(n), lo=1500, hi=9000) * np.exp(-tt * 40) * 0.6
    return np.tanh(s * 1.5)


def chiado_tv(dur=0.36):
    n = int(dur * SR); tt = np.arange(n) / SR
    s = passa(ruido(n), lo=50, hi=800, ordem=8) * 0.8 + passa(ruido(n), lo=800, hi=6000) * 0.2 + np.sign(np.sin(2 * np.pi * 60 * tt)) * 0.08
    return s * np.minimum(1, tt / 0.01) * np.minimum(1, (dur - tt) / 0.04)


def glitch(dur=0.48):
    n = int(dur * SR); out = np.zeros(n); i = 0
    while i < n:
        w = int(rng.uniform(0.015, 0.06) * SR); tt = np.arange(w) / SR
        tipo = rng.integers(0, 3)
        if tipo == 0: s = np.sign(np.sin(2 * np.pi * rng.uniform(200, 2400) * tt))
        elif tipo == 1: s = np.round(ruido(w) * 3) / 3
        else: s = np.zeros(w)
        out[i:i + w] += s[: n - i] * rng.uniform(0.3, 0.9); i += w
    return passa(out, hi=9000) * 0.6


def tecla():
    n = int(0.045 * SR); tt = np.arange(n) / SR
    return passa(ruido(n), lo=1800, hi=7000) * np.exp(-tt * 140) + np.sin(2 * np.pi * 180 * tt) * np.exp(-tt * 90) * 0.4


def pop():
    n = int(0.35 * SR); tt = np.arange(n) / SR
    s = np.sin(2 * np.pi * (900 + 1800 * np.exp(-tt * 25)) * tt) * np.exp(-tt * 18) * 0.5
    return s + passa(ruido(n), lo=3000) * np.exp(-tt * 30) * 0.4


def som_de_tv(x):
    """Áudio de arquivo: banda de TV 120 Hz–1,2 kHz a 12 dB/oitava e saturação leve.
    Provado pelo crítico (r3, S3): o filtro antigo (4,5 kHz, 24 dB/oit) deixava 2–6 kHz em −11,4 dB; este dá centroide
    578 Hz, rolloff 95 % em 1.091 Hz e 2–6 kHz em −24,7 dB (referência: 480 Hz, 725 Hz, −23,3 dB)."""
    y = passa(x, lo=120, hi=1200, ordem=4)
    y = np.tanh(y / (np.abs(y).max() + 1e-9) * 1.6) * np.abs(y).max()
    return y


def comprimir(x, limiar_db=-24, razao=3.0, janela=.03):
    """Compressor RMS simples (estéreo ligado): aperta a faixa dinâmica da narração."""
    p = (x ** 2).mean(1); k = int(janela * SR); env = np.sqrt(np.convolve(p, np.ones(k) / k, 'same') + 1e-12)
    lim = 10 ** (limiar_db / 20); g = np.where(env > lim, (env / lim) ** (1 / razao - 1), 1.0)
    g = np.convolve(g, np.ones(int(.02 * SR)) / int(.02 * SR), 'same')
    return x * g[:, None]


def carregar(p):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).astype(np.float64)


def efeitos():
    e = np.zeros((N, 2)); arq = np.zeros((N, 2))
    for ev in R.get("som", []):
        t, k, g = ev["t"], ev["tipo"], ev.get("ganho", 1.0)
        if k == "chiado_tv": por(e, chiado_tv(ev.get("dur", 0.36)), t, 0.22 * g)
        elif k == "whoosh": d = ev.get("dur", 0.45); por(e, whoosh(d), t - d * 0.9, 0.5 * g, ev.get("pan", 0.3))
        elif k == "impacto": por(e, impacto(), t, 0.8 * g)
        elif k == "foto": por(e, batida_foto(), t, 0.62 * g)
        elif k == "glitch":
            por(e, glitch(ev.get("dur", 0.48)), t, 0.10 * g)
            n = int(.7 * SR); tt = np.arange(n) / SR   # sub por baixo do glitch (+12 dB de grave medido)
            por(e, np.sin(2 * np.pi * np.cumsum(45 * (1 + .8 * np.exp(-tt * 12))) / SR) * np.exp(-tt * 3.2), t, 0.9 * g)
        elif k == "brilho":                    # rajada aguda (2–12 kHz), larga no estéreo: a queima é clara, não grave
            d = ev.get("dur", .5); n = int(d * SR); tt = np.arange(n) / SR
            env_b = np.minimum(tt / .03, 1) * np.exp(-tt * 5)
            x = np.stack([passa(ruido(n), lo=2000, hi=12000), passa(ruido(n), lo=2000, hi=12000)], 1) * env_b[:, None]   # L e R independentes
            por(e, x, t, 0.12 * g)
        elif k == "teclado":
            for j in range(int(ev["n"])):
                por(e, tecla(), t + j * ev.get("passo", 0.05) + rng.uniform(-0.006, 0.006), 0.22 * g, rng.uniform(-0.2, 0.2))
        elif k == "pop": por(e, pop(), t, 0.22 * g)
        elif k == "plateia":                       # reação da plateia: vai junto com o áudio de arquivo
            x = carregar(ev["arquivo"]).mean(1); d = int(1.1 * SR)
            def larg(y, k):   # lateral/meio controlado: k = quanto do lado fica
                L, Rr = som_de_tv(y), som_de_tv(np.roll(y, d)); M, S = (L + Rr) / 2, (L - Rr) / 2 * k
                return np.stack([M + S, M - S], 1)
            x0 = x; x = larg(x0, .2)
            leito = ev.get("leito")              # [início, ganho]: burburinho baixo antes da reação
            if leito:
                xw = larg(x0, .55); nl = int((t - leito[0]) * SR); xl = np.tile(xw, (nl // len(xw) + 1, 1))[:nl]
                fl = np.minimum(1, np.arange(nl) / (.3 * SR))
                por(arq, xl * fl[:, None] * leito[1], leito[0])
            n = len(x); fade = np.minimum(1, np.arange(n) / (.12 * SR)) * np.minimum(1, (n - np.arange(n)) / (.25 * SR))
            por(arq, x * fade[:, None], t, g)
    return e, arq


def frases_de(x, gap=.25):
    """Trechos de fala da narração (em amostras): envelope de 20 ms, 40 dB abaixo do pico, pausas < gap não separam."""
    m = np.abs(x).mean(1); h = int(.02 * SR); n = len(m) // h
    if n == 0: return []
    env = 20 * np.log10(np.sqrt((m[:n * h].reshape(n, h) ** 2).mean(1)) + 1e-9)
    fala = env > env.max() - 40
    frases = []; i = 0
    while i < n:
        if fala[i]:
            j = i
            while j < n and (fala[j] or fala[j:j + int(gap / .02)].any()): j += 1
            frases.append((i * h, min(j * h, len(x)))); i = j
        else: i += 1
    return frases


def ganho_por_frase(n, frases, db):
    """Curva de ganho linear (n amostras) com o ganho de cada frase e rampas de 40 ms entre elas."""
    g = np.ones(n)
    for (a, b), d in zip(frases, db): g[a:b] = 10 ** (d / 20)
    r = int(.04 * SR); k = np.ones(r) / r
    return np.convolve(np.pad(g, (r, r), mode="edge"), k, mode="same")[r:-r]


def nivelar_frases(x, lufs, gap=.25, limite=6.0):
    """Leva cada frase da narração ao mesmo volume (mediana das frases, no máximo ±6 dB), com rampas de 40 ms.
    O TTS sai desigual entre frases: no teste da Embraer, 6,2 dB entre a mais baixa e a mais alta (ref 2,8 dB; crítico r1, S2)."""
    frases = frases_de(x, gap)
    medidas = []
    for a, b in frases:
        seg = x[a:b]
        medidas.append(lufs(seg) if b - a > .45 * SR else 20 * np.log10(np.sqrt((seg ** 2).mean()) + 1e-9) - 0.7)
    if len(medidas) < 2: return x
    alvo = float(np.median(medidas))
    return x * ganho_por_frase(len(x), frases, [np.clip(alvo - l, -limite, limite) for l in medidas])[:, None]


def casar_banda(x, lo, hi, lim):
    """Leva a energia relativa da banda lo–hi de cada frase à mediana das frases (filtro íngreme, três passadas)."""
    frases = frases_de(x)
    if len(frases) < 2: return x
    def rel(y):
        out = []
        for a, b in frases:
            seg = y[a:b].mean(1)   # banda íngreme (ordem 16): o filtro suave media o vazamento das bandas vizinhas
            out.append(10 * np.log10(((passa(seg, lo=lo, hi=hi, ordem=16) ** 2).sum() + 1e-12) / ((seg ** 2).sum() + 1e-12)))
        return np.array(out)
    alvo = float(np.median(rel(x))); total = np.zeros(len(frases))
    banda = np.stack([passa(x[:, c], lo=lo, hi=hi, ordem=16) for c in range(x.shape[1])], 1)
    y = x
    for _ in range(3):   # o ganho na banda também muda o total: três passadas fecham a conta
        total = np.clip(total + alvo - rel(y), *lim)
        y = x + banda * (ganho_por_frase(len(x), frases, total) - 1)[:, None]
    return y


def casar_ar(x):
    """Iguala o timbre entre frases: presença (2–6 kHz, ±6 dB) e ar (acima de 6 kHz, −8 a +10 dB) de cada frase vão à mediana.
    Takes diferentes do TTS chegam com o 6–10 kHz até 16 dB diferente e a presença 4 dB (teste da Embraer, crítico r2, S1');
    nenhuma EQ global iguala isso."""
    x = casar_banda(x, 2000, 6000, (-6.0, 6.0))
    return casar_banda(x, 6000, None, (-8.0, 10.0))


def limitar(x, teto, ms=2.0):
    """Limitador com antecipação: ganho = menor valor necessário numa janela de ±ms, suavizado. Não achata a onda
    (o joelho por amostra achatava um estalo da narração e criava +4 dB de pico entre amostras; crítico Embraer r2, S7)."""
    g = np.minimum(1.0, teto / np.maximum(np.abs(x).max(1), 1e-9)); r = max(1, int(ms / 1000 * SR)); m = g.copy()
    for s in range(1, r + 1):
        m[:-s] = np.minimum(m[:-s], g[s:]); m[s:] = np.minimum(m[s:], g[:-s])
    return x * np.convolve(m, np.ones(r) / r, "same")[:, None]


def pico_real(x, k=4):
    """Pico verdadeiro (dBTP aproximado) por sobreamostragem k× no domínio da frequência."""
    p = 0.0
    for c in range(x.shape[1]):
        X = np.fft.rfft(x[:, c]); n = len(x) * k
        Y = np.zeros(n // 2 + 1, complex); Y[:len(X)] = X
        p = max(p, np.abs(np.fft.irfft(Y, n) * k).max())
    return p


def main():
    import pyloudnorm as pyln
    os.makedirs("som", exist_ok=True)
    meter = pyln.Meter(SR)
    def lufs(x):
        l = meter.integrated_loudness(x); return l if np.isfinite(l) else -70
    def nivel(x, alvo): return x * 10 ** ((alvo - lufs(x)) / 20)
    narr = np.zeros((N, 2)); arqv = np.zeros((N, 2))
    for v in R.get("voz", []):
        x = carregar(v["arquivo"]).mean(1)
        if v.get("arquivo_de_tv"):
            y = som_de_tv(x)
            if v.get("passaBaixa"): y = passa(y, hi=v["passaBaixa"], ordem=8)   # material com música: tira os harmônicos que a saturação cria
            y = y * 10 ** ((-20 - lufs(np.stack([y, y], 1))) / 20)
            por(arqv, y, v["em"], v.get("ganho", 1.0))
        else: por(narr, x, v["em"], 1.0)
    voz_ini = min((v["em"] for v in R.get("voz", []) if not v.get("arquivo_de_tv")), default=DUR) + 1.9
    imp = next((ev["t"] for ev in R.get("som", []) if ev["tipo"] == "impacto"), 5.6)
    m = trilha(imp, voz_ini); e, arq_ef = efeitos()
    corte = next((tr["t"] for tr in R.get("transicoes", []) if tr["tipo"] == "queima"), None); f = np.ones((N, 1))
    if corte:   # o áudio de arquivo morre no corte da queima (fade de 30 ms)
        i = int(corte * SR); f = np.clip(1 - (np.arange(N) - i) / (.03 * SR), 0, 1)[:, None]
        arqv *= f; arq_ef *= f
    # níveis (medidos na referência): narração é a régua; arquivo ~4 dB abaixo; trilha ~17 dB abaixo; efeitos ~13 dB abaixo
    # cadeia da narração. Padrões do teste da Embraer (crítico r1, S1): com −8 dB em 3 kHz a voz clonada saía abafada
    # (centroide de 330 Hz contra 530–690 na ref). Para uma voz aguda, "somVoz": {"agudos3k": -8, "ar": 0.25} no roteiro.
    SV = R.get("somVoz", {})
    if SV.get("casarAr", True): narr = casar_ar(narr)   # antes do nível: a curva K pesa os agudos, e a prateleira mexe no volume
    if SV.get("nivelarFrases", True): narr = nivelar_frases(narr, lufs)
    narr = eq(eq(narr, 3000, SV.get("agudos3k", -2), .6), 200, 3, .5)
    ar_v = np.stack([passa(np.tanh(passa(narr[:, c], lo=5000) * 6), lo=10000, hi=16000, ordem=8) for c in range(2)], 1); narr = narr + ar_v * SV.get("ar", .6)   # o TTS para em 12 kHz. O teto em 16 kHz tira o que a saturação joga perto de Nyquist (dava +3,7 dB de pico entre amostras)
    narr = comprimir(narr, limiar_db=-28, razao=4.0)
    plexo_t = next((tr["t"] for tr in R.get("transicoes", []) if tr["tipo"] == "lente"), None)
    # no plexo a voz recua 2,5 dB e o grave 8 dB (medido na abertura da ref, que acaba no plexo); depois do último plexo
    # os dois voltam (crítico Embraer r2, S2': sem isso a 1ª frase ficava 2,5 dB acima de todas as outras)
    plexo_fim = max((p["ate"] for p in R.get("planos", []) if p.get("tipo") == "plexo_logos"), default=DUR + 1)
    def recuo(t, db, r): return 10 ** (np.interp(t, [plexo_t, plexo_t + r, plexo_fim, plexo_fim + r], [0, db, db, 0]) / 20)
    if plexo_t: narr *= recuo(np.arange(N) / SR, -2.5, .05)[:, None]
    narr = nivel(narr, -14); ln = -14
    arqv = reverb(arqv, seg=.7, mistura=.07)
    if lufs(arqv) > -69:
        ini = min(v["em"] for v in R["voz"] if v.get("arquivo_de_tv")); i0 = int(ini * SR)
        chi = np.zeros((N, 2)); n = N - i0; chi[i0:] = np.stack([passa(ruido(n), lo=6000, hi=14000), passa(ruido(n), lo=6000, hi=14000)], 1)
        arqv = arqv + chi * f * np.sqrt((arqv ** 2).mean()) * .10   # o chiado morre com o arquivo na queima (crítico Embraer r2, S8)
    arqv = nivel(arqv, ln - 4) if lufs(arqv) > -69 else arqv
    arq_ef = nivel(arq_ef, ln - 6) if lufs(arq_ef) > -69 else arq_ef
    m = nivel(m, ln - 17); e = nivel(e, ln - 13)
    tt = np.arange(N) / SR
    m *= 10 ** (np.interp(tt, [imp - .05, imp, voz_ini - .25, voz_ini + .35], [0, 4.5, 4.5, 0]) / 20)[:, None]
    n0 = int(max(0, voz_ini - .2) * SR); n = N - n0; t2 = np.arange(n) / SR; colch = 60 / 126 / 2
    pul_b = np.exp(-((t2 % colch) / colch) * 2.2) * np.minimum(t2 / .3, 1)
    b = np.tanh((.5 * np.sin(2 * np.pi * hz("G1") * t2) + 1.0 * np.sin(2 * np.pi * hz("G2") * t2) + .5 * np.sin(2 * np.pi * hz("D3") * t2)) * 2) * pul_b
    if plexo_t: b *= recuo(t2 + n0 / SR, -8, .1)   # no plexo o grave recua (medido)
    baixo = np.zeros((N, 2)); baixo[n0:] = b[:, None]; baixo = nivel(baixo, ln - 12)
    # fim: a trilha some com a imagem. Um "fade" que leva ao fim do vídeo derruba trilha, grave e efeitos junto com a
    # imagem; sem ele, 0,3 s de fade no último instante evitam o corte seco (o teste da Embraer acabava com a trilha cheia)
    fim = next((tr for tr in R.get("transicoes", []) if tr["tipo"] == "fade" and tr["t"] + tr.get("depois", 0) >= DUR - .05), None)
    a0, a1 = (fim["t"] - fim.get("antes", 1.0), fim["t"]) if fim else (DUR - .3, DUR)
    sai = (.5 * (1 + np.cos(np.pi * np.clip((tt - a0) / max(a1 - a0, 1e-3), 0, 1))))[:, None]
    m = m * sai; baixo = baixo * sai; e = e * sai
    mix = narr + arqv + arq_ef + m + e + baixo
    # teto: limitador com antecipação, apertado até o pico VERDADEIRO (4×) ficar em −1,5 dBTP. O joelho de −1 dBFS
    # por amostra deixava +0,1 dBTP no mix e no AAC (crítico Embraer r2, S7)
    tp_max = 10 ** (-1.5 / 20); teto = tp_max; base = mix.copy()
    for _ in range(6):
        alvo = -11.6
        for _ in range(4):
            mix = limitar(base * 10 ** ((alvo - lufs(base)) / 20), teto)
            alvo += -11.6 - lufs(mix)
        tp = pico_real(mix)
        if tp <= tp_max: break
        teto *= tp_max / tp
    sf.write("som/trilha.wav", m.astype(np.float32), SR); sf.write("som/efeitos.wav", (e + arq_ef).astype(np.float32), SR)
    sf.write("som/mix.wav", mix.astype(np.float32), SR, subtype="PCM_24"); sf.write("som/voz.wav", narr.astype(np.float32), SR, subtype="FLOAT")   # a voz sai sem limite (pode passar de 0 dBFS)
    s = (mix[:, 0] - mix[:, 1]) / 2; mm = (mix[:, 0] + mix[:, 1]) / 2
    print("mix: %.1f LUFS, pico %.1f dBFS, pico real %.1f dBTP, lateral/meio %.1f dB" % (lufs(mix), 20 * np.log10(np.abs(mix).max()), 20 * np.log10(pico_real(mix)), 10 * np.log10((s ** 2).mean() / (mm ** 2).mean())))


if __name__ == "__main__":
    main()
