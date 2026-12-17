#!/usr/bin/env python3
"""Gera a cama musical e os efeitos de um short, só com numpy (sem baixar nada).

Lê  <proj>/planos.json   (planos, transições e deixas de efeito; ver references/formato-dos-arquivos.md)
Escreve <proj>/som/cama.wav e <proj>/som/efeitos.wav (estéreo, 44,1 kHz, mesma duração do vídeo).
A voz NÃO passa por aqui: quem junta os três é o mixar.py.

O que a perícia das referências mediu e este arquivo reproduz:
  - cama contínua do quadro 0 ao fim, sempre em tom MENOR, baixa (≈ 20 dB sob a voz), que cresce no clímax
  - um efeito em pelo menos 60 % das trocas de plano (sopro de 6 a 12 quadros, pico de 0 a 5 quadros ANTES do meio)
  - um efeito em cada ação física dita pela narração (queda, batida, brilho, estalo), mais golpe de sub-grave nos impactos
  - nada de silêncio: a cama cobre os buracos de até 0,5 s entre as frases

Uso: python3 som.py PROJETO [--tom Dm] [--bpm 140] [--semente 7]
"""
import argparse, json, os
import numpy as np
import soundfile as sf

SR = 44100
FPS = 30
NOTAS = {"C": 0, "C#": 1, "D": 2, "D#": 3, "E": 4, "F": 5, "F#": 6, "G": 7, "G#": 8, "A": 9, "A#": 10, "B": 11}


def hz(semitons_de_la4):
    return 440.0 * 2 ** (semitons_de_la4 / 12)


def env(n, a=0.005, d=0.3, curva=4.0):
    t = np.arange(n) / SR
    return np.minimum(t / max(a, 1e-4), 1.0) * np.exp(-curva * t / max(d, 1e-3))


def passa(x, lo=None, hi=None):
    """Filtro por FFT (fase zero). Basta para efeito curto."""
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    g = np.ones_like(f)
    if lo:
        g *= 1 / np.sqrt(1 + (lo / np.maximum(f, 1e-3)) ** 6)
    if hi:
        g *= 1 / np.sqrt(1 + (f / hi) ** 6)
    return np.fft.irfft(X * g, len(x))


def pan(x, p):
    """p de -1 (esquerda) a +1 (direita), potência constante."""
    a = (p + 1) * np.pi / 4
    return np.stack([x * np.cos(a), x * np.sin(a)], 1)


# ----------------------------------------------------------------------------- efeitos
def sopro(rng, dur=0.33, grave=False):
    """Whoosh da troca de plano: ruído com filtro que sobe e desce, corcova de volume."""
    n = int(dur * SR)
    r = rng.standard_normal(n)
    t = np.linspace(0, 1, n)
    hump = np.sin(np.pi * t) ** 1.6
    out = np.zeros(n)
    blocos = 24
    for i in range(blocos):
        a, b = i * n // blocos, (i + 1) * n // blocos
        k = np.sin(np.pi * (i + 0.5) / blocos)
        c = (300 if grave else 500) + k * (2200 if grave else 5200)
        seg = passa(np.pad(r[a:b], 256), c * 0.5, c * 1.6)[256:-256]
        out[a:b] = seg
    return out * hump * 0.9


def baque(rng, dur=0.45, f0=95):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = f0 * np.exp(-9 * t) + 38
    corpo = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-9 * t)
    clique = passa(rng.standard_normal(n), 800, 5000) * np.exp(-90 * t) * 0.35
    return corpo + clique


def estrondo(rng, dur=1.6):
    n = int(dur * SR)
    t = np.arange(n) / SR
    sub = np.sin(2 * np.pi * (42 + 20 * np.exp(-5 * t)) * t) * np.exp(-2.4 * t)
    pedra = passa(rng.standard_normal(n), 60, 900) * np.exp(-3.2 * t) * 0.7
    return sub + pedra


def tinido(rng, dur=0.9, f=1568):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return sum(a * np.sin(2 * np.pi * f * m * t) * np.exp(-d * t) for m, a, d in
               ((1, 1, 5), (2.76, 0.45, 8), (5.4, 0.25, 12), (8.9, 0.12, 18)))


def metal(rng, dur=0.7, f=420):
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = sum(a * np.sin(2 * np.pi * f * m * t + rng.uniform(0, 6)) * np.exp(-d * t) for m, a, d in
            ((1, 1, 7), (1.51, 0.8, 9), (2.33, 0.6, 11), (3.17, 0.5, 14), (4.6, 0.3, 18), (6.2, 0.2, 22)))
    return x + passa(rng.standard_normal(n), 2000, 9000) * np.exp(-60 * t) * 0.5


def estalo(rng, dur=0.12, f=700):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return np.sin(2 * np.pi * (f + 900 * t / dur) * t) * np.exp(-28 * t)


def brilho(rng, dur=0.7):
    n = int(dur * SR)
    out = np.zeros(n)
    for i, st in enumerate((0, 4, 7, 12, 16)):
        a = int(i * 0.055 * SR)
        m = n - a
        t = np.arange(m) / SR
        out[a:] += np.sin(2 * np.pi * hz(st + 15) * t) * np.exp(-9 * t) * 0.5
    return out


def subida(rng, dur=1.2):
    n = int(dur * SR)
    t = np.linspace(0, 1, n)
    r = rng.standard_normal(n)
    out = np.zeros(n)
    blocos = 30
    for i in range(blocos):
        a, b = i * n // blocos, (i + 1) * n // blocos
        c = 300 + 6000 * ((i + 0.5) / blocos) ** 2
        out[a:b] = passa(np.pad(r[a:b], 256), c * 0.6, c * 1.5)[256:-256]
    return out * t ** 2.2


def tique(rng, dur=0.06):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return passa(rng.standard_normal(n), 1800, 6000) * np.exp(-110 * t) + np.sin(2 * np.pi * 2100 * t) * np.exp(-140 * t) * 0.6


def agua(rng, dur=0.7):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return passa(rng.standard_normal(n), 400, 6000) * np.minimum(t / 0.02, 1) * np.exp(-6 * t)


def ferida(rng, dur=0.35):
    """Sting grave e curto para a frase da virada."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 55 * t) + 0.5 * np.sin(2 * np.pi * 82.4 * t)) * np.exp(-5 * t)


EFEITOS = {"sopro": sopro, "sopro_grave": lambda r: sopro(r, 0.4, True), "baque": baque, "estrondo": estrondo,
           "tinido": tinido, "metal": metal, "estalo": estalo, "brilho": brilho, "subida": subida, "tique": tique,
           "agua": agua, "ferida": ferida}
# nível relativo de cada família (o mixar.py ainda limita o pico pelo da voz)
GANHO = {"sopro": 0.5, "sopro_grave": 0.6, "baque": 0.9, "estrondo": 1.0, "tinido": 0.45, "metal": 0.6, "estalo": 0.4,
         "brilho": 0.35, "subida": 0.5, "tique": 0.3, "agua": 0.55, "ferida": 0.9}


# ----------------------------------------------------------------------------- cama
def nota_pizz(f, dur=0.5):
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = sum(np.sin(2 * np.pi * f * k * t) / k ** 1.4 for k in (1, 2, 3, 4, 5))
    return x * env(n, 0.004, 0.16, 3.2)


def pad(freqs, dur):
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = sum(np.sin(2 * np.pi * f * (1 + d) * t + i) for i, f in enumerate(freqs) for d in (-0.003, 0, 0.003))
    a = np.minimum(t / 0.6, 1) * np.minimum((dur - t) / 0.6, 1)
    return passa(x, None, 1400) * np.clip(a, 0, 1) / (len(freqs) * 3)


def cama(total_s, tom="Dm", bpm=100, virada_s=None, payoff_s=None, rng=None):
    """Três estados: (1) leve e curioso até a virada, (2) tenso da virada ao payoff, (3) acorde suspenso no payoff."""
    raiz = NOTAS[tom.rstrip("m")] - 9 - 12            # semitons a partir do lá4, uma oitava abaixo
    menor = [0, 2, 3, 5, 7, 8, 10]
    grau = lambda g, oit=0: hz(raiz + menor[g % 7] + 12 * (g // 7 + oit))
    n = int(total_s * SR)
    L, R = np.zeros(n), np.zeros(n)
    passo = 60 / bpm / 2                                # colcheia
    prog = [[0, 2, 4], [5, 7, 9], [3, 5, 7], [4, 6, 8]]  # i · VI · iv · v (em graus da escala menor)
    virada_s = virada_s if virada_s is not None else total_s * 0.58
    payoff_s = payoff_s if payoff_s is not None else total_s * 0.92
    desenho = [0, 2, 1, 2, 0, 2, 1, 3]
    i = 0
    t = 0.0
    while t < total_s:
        comp = int(t / (passo * 8))
        ac = prog[comp % 4]
        tenso = t >= virada_s
        fim = t >= payoff_s
        if not fim:
            g = ac[desenho[i % 8] % 3] + (7 if desenho[i % 8] == 3 else 0)
            x = nota_pizz(grau(g, 1), 0.45) * (0.55 if i % 2 else 0.8) * (1.15 if tenso else 1.0)
            a = int(t * SR)
            b = min(n, a + len(x))
            p = 0.35 if i % 2 else -0.35
            st = pan(x[:b - a], p)
            L[a:b] += st[:, 0]
            R[a:b] += st[:, 1]
            if i % 4 == 0:                               # baixo no tempo forte
                x = nota_pizz(grau(ac[0], 0) / 2, 0.7) * 0.9
                b = min(n, a + len(x))
                L[a:b] += x[:b - a] * 0.7
                R[a:b] += x[:b - a] * 0.7
            if tenso and i % 2 == 0:                     # pulso grave que dá urgência depois da virada
                x = baque(rng, 0.22, 70) * 0.35
                b = min(n, a + len(x))
                L[a:b] += x[:b - a]
                R[a:b] += x[:b - a]
        i += 1
        t += passo
    # colchão: um acorde por compasso, largo no estéreo
    comp_s = passo * 8
    for c in range(int(total_s / comp_s) + 1):
        a = int(c * comp_s * SR)
        if a >= n:
            break
        ac = prog[c % 4]
        fr = [grau(g, 0) for g in ac]
        x = pad(fr, comp_s + 0.5) * (0.5 if c * comp_s < virada_s else 0.75)
        b = min(n, a + len(x))
        L[a:b] += x[:b - a]
        R[a:b] += np.roll(x, 331)[:b - a]
    out = np.stack([L, R], 1)
    # a cama cresce do meio para o fim (medido: +3 a +5 dB no último terço) e suspende no payoff
    tt = np.arange(n) / SR
    ganho = 1 + 0.6 * np.clip((tt - virada_s) / max(payoff_s - virada_s, 1e-3), 0, 1)
    out *= ganho[:, None]
    out *= np.minimum(1, (total_s - tt) / 0.12)[:, None]   # sem estalo no último quadro
    return out / max(np.abs(out).max(), 1e-6) * 0.7


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("projeto")
    ap.add_argument("--tom", default="Dm")
    ap.add_argument("--bpm", type=float, default=140)      # passo de 0,21 s ≈ 5 ataques/s, a densidade medida nas referências
    ap.add_argument("--semente", type=int, default=7)
    a = ap.parse_args()
    P = json.load(open(os.path.join(a.projeto, "planos.json"), encoding="utf-8"))
    total = P["frames"] / FPS
    rng = np.random.default_rng(a.semente)
    os.makedirs(os.path.join(a.projeto, "som"), exist_ok=True)

    marc = P.get("marcos", {})
    bed = cama(total, a.tom, a.bpm, (marc.get("virada_f") or 0) / FPS or None, (marc.get("payoff_f") or 0) / FPS or None, rng)      # marcos podem vir null do esqueleto do tempo.py
    sf.write(os.path.join(a.projeto, "som", "cama.wav"), bed.astype(np.float32), SR)

    n = int(total * SR)
    fx = np.zeros((n, 2))
    deixas = []
    # 1) trocas de plano: sopro com o pico 3 quadros antes do meio da troca
    for i, pl in enumerate(P["planos"]):
        e = pl.get("entrada", {})
        tipo, q = e.get("tipo", "corte"), e.get("quadros", 0)
        if i == 0 or tipo == "corte":
            continue
        if tipo == "fusao" and (i % 5 == 4):            # ~4 em 5 fusões levam som; uma respira
            continue
        meio = pl["f0"] + q / 2
        nome = "sopro" if tipo in ("fusao", "viagem") else "sopro_grave"
        deixas.append({"f": meio - 3 - 5, "efeito": nome, "pan": (-0.5, 0.5)[i % 2], "ganho": 1.0 if tipo == "chicote" else 0.7})
    # 2) deixas escritas à mão no plano (ação física, impacto, brilho)
    for pl in P["planos"]:
        for d in pl.get("efeitos", []):
            deixas.append({"f": d["f"], "efeito": d["efeito"], "pan": d.get("pan", 0.0), "ganho": d.get("ganho", 1.0)})
    for d in deixas:
        if d["efeito"] not in EFEITOS:
            raise SystemExit(f"efeito desconhecido: {d['efeito']} (existem: {', '.join(EFEITOS)})")
        x = EFEITOS[d["efeito"]](rng)
        x = x / max(np.abs(x).max(), 1e-6) * GANHO[d["efeito"]] * d["ganho"]
        s = int(max(0, d["f"]) / FPS * SR)
        e = min(n, s + len(x))
        if e > s:
            fx[s:e] += pan(x[:e - s], d["pan"])
    sf.write(os.path.join(a.projeto, "som", "efeitos.wav"), fx.astype(np.float32), SR)
    json.dump(sorted(deixas, key=lambda d: d["f"]), open(os.path.join(a.projeto, "som", "deixas.json"), "w"), indent=1)
    por_s = len(deixas) / total
    print(f"cama {a.tom} {a.bpm:.0f} bpm · {len(deixas)} efeitos ({por_s:.2f} por segundo; alvo 0,4 a 0,9) · {total:.2f} s")


if __name__ == "__main__":
    main()
