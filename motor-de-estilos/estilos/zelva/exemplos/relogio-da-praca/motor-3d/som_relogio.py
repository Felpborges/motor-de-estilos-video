"""Som de "O relógio da praça" (teste da skill, 45,2 s, sem narração), seguindo references/som.md:
- cama tonal sem batida, em lá menor, que só resolve em dó maior quando o filhote voa (o fim é de triunfo);
- camada de efeitos da câmera (chicote, sopro, impacto) em cada chicote, crash, voo e revelação do TOMADAS.md;
- camada da ação (porta, passos, piados, asas, engrenagem, tique, sino) e ambiente;
- mono, −16,5 LUFS, limitador em −1 dBTP; as faixas ficam em work/faixas (drums = efeitos, other = cama).
uso: python3 som_relogio.py PASTA_SAIDA"""
import sys
import wave
from pathlib import Path

import numpy as np
import pyloudnorm as pyln

import som_lib as SOM

SR = SOM.SR
DUR = 1084 / 24
q = lambda n: n / 24


def salvar(caminho, x):
    pcm = (np.clip(x, -1, 1) * 32767).astype(np.int16)
    with wave.open(str(caminho), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())


class Bus:
    def __init__(self):
        self.x = np.zeros(int((DUR + 1) * SR))

    def por(self, t, s, db):
        i = int(t * SR); s = s * 10 ** (db / 20); j = min(len(self.x), i + len(s))
        self.x[i:j] += s[: j - i]


# ------------------------------------------------------------------ efeitos sintetizados
def chicote(seed=0, d=0.35):
    t = SOM._t(d); n = SOM.ruido(d, seed); partes = []
    for i, (f0, f1) in enumerate(((300, 900), (600, 1800), (1200, 3600), (2400, 7000))):
        partes.append(SOM._banda(n[int(len(t) * i / 4): int(len(t) * (i + 1) / 4)], f0, f1))
    w = np.concatenate(partes)
    return SOM._norm(w * np.sin(np.pi * np.clip(t[: len(w)] / d, 0, 1)) ** 1.5)


def toc_metal(seed=0):
    t = SOM._t(0.6)
    x = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t / dcy) for f, a, dcy in [(1180, 0.6, 0.12), (2950, 0.35, 0.07), (4400, 0.2, 0.04)])
    return SOM._norm(x + 0.3 * SOM._banda(SOM.ruido(0.6, seed), 2000, 8000) * np.exp(-t / 0.01))


def tique(seed=0):
    return SOM._norm(SOM._banda(SOM.toc(seed), 900, 6000))


def sino(f=196.0, dur=3.2):
    t = SOM._t(dur)
    x = sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t / dcy) for k, a, dcy in [(1, 1.0, 1.6), (2.0, 0.5, 1.1), (2.76, 0.45, 0.8), (5.4, 0.25, 0.4), (8.9, 0.12, 0.2)])
    return SOM._norm(x * np.clip(t / 0.004, 0, 1))


def bufo(seed=0):
    d = 0.42; t = SOM._t(d)
    return SOM._norm(SOM._banda(SOM.ruido(d, seed), 250, 2200) * np.sin(np.pi * t / d) ** 0.8 * np.exp(-t / 0.25))


def passos(dur, por_s=3.0, seed=0, sobe=False, grave=2500):
    out = np.zeros(int(dur * SR)); n = int(dur * por_s)
    for k in range(n):
        g = (0.7 + 0.3 * (k % 2)) * ((0.35 + 0.65 * k / max(1, n - 1)) if sobe else 1.0)
        x = SOM._passa_baixa(SOM.toc(seed + k), grave) * g
        i = int(k / por_s * SR); out[i:i + len(x)] += x[: len(out) - i]
    return SOM._norm(out)


def piado(seed=0):
    out = np.zeros(int(0.35 * SR))
    for k, a in enumerate((0.0, 0.13)):
        d = 0.08; t = SOM._t(d); f = 3600 + 1500 * (t / d) + 200 * seed
        c = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / d) ** 1.5
        i = int(a * SR); out[i:i + len(c)] += c * (1.0 - 0.3 * k)
    return SOM._norm(out)


def asas(dur, seed=0, hz=13.0):
    t = SOM._t(dur); n = SOM._banda(SOM.ruido(dur, seed), 400, 3500)
    return SOM._norm(n * (0.5 + 0.5 * np.sin(2 * np.pi * hz * t)) ** 3 * np.clip(t / 0.05, 0, 1) * np.clip((dur - t) / 0.1, 0, 1))


def catraca(dur, hz=11.0, seed=0):
    out = np.zeros(int(dur * SR))
    for k in range(int(dur * hz)):
        x = SOM._banda(SOM.toc(seed + k), 1500, 7000) * 0.8
        i = int(k / hz * SR); out[i:i + len(x)] += x[: len(out) - i]
    return SOM._norm(out)


# ------------------------------------------------------------------ cama: acordes sustentados, sem batida
NOTA = lambda n: 440.0 * 2 ** ((n - 69) / 12)
ACORDES = [  # (início s, notas MIDI) — lá menor; resolve em dó maior quando o filhote voa
    (0.0, [45, 52, 57, 60]), (8.0, [41, 48, 57, 60]), (13.2, [38, 50, 53, 57]), (15.1, [45, 52, 57, 60]), (19.0, [40, 52, 56, 59]),
    (21.1, [48, 52, 55, 60]), (24.5, [43, 50, 55, 59]), (27.4, [45, 52, 57, 60]), (28.5, [41, 48, 53, 57]), (29.4, [43, 50, 55, 59]),
    (30.4, [38, 50, 53, 57]), (32.0, [40, 52, 56, 59]), (34.1, [45, 52, 57, 60]), (36.3, [48, 55, 60, 64]), (39.7, [41, 53, 57, 60]),
    (42.4, [48, 55, 60, 64])]
# nível da cama (dB) ao longo do vídeo: variação total ~8 dB, sobe no voo, sai nos últimos 1,5 s
NIVEL = [(0.0, -7), (4.5, -6), (13.3, -4), (18.8, -6), (21.1, -3), (27.4, -5), (30.4, -3), (33.3, -1), (34.1, -6), (36.3, 0), (39.7, -2), (43.0, -3), (45.2, -40)]


def cama():
    t = np.arange(int((DUR + 1) * SR)) / SR; x = np.zeros_like(t)
    for i, (a, notas) in enumerate(ACORDES):
        b = ACORDES[i + 1][0] if i + 1 < len(ACORDES) else DUR + 1
        env = np.clip((t - a + 0.35) / 0.7, 0, 1) * np.clip((b + 0.35 - t) / 0.7, 0, 1)
        m = env > 0; tt = t[m]; s = np.zeros_like(tt)
        for n in notas:
            f = NOTA(n)
            for h in range(1, 6):
                for det in (-0.003, 0.003):
                    s += np.sin(2 * np.pi * f * h * (1 + det) * tt + h * n) / h ** 1.8
        x[m] += s * env[m]
    x *= 1 + 0.08 * np.sin(2 * np.pi * 0.11 * t)                       # respiração lenta, não é batida
    nt, nd = zip(*NIVEL); x *= 10 ** (np.interp(t, nt, nd) / 20)
    return SOM._norm(x)


def main(saida):
    saida = Path(saida); (saida / "faixas").mkdir(parents=True, exist_ok=True)
    E = Bus()
    # ambiente
    for a, b in [(0, q(116)), (q(116), q(363)), (q(919), q(954)), (q(954), DUR)]:
        E.por(a, SOM.cidade(b - a, int(a)), -33); E.por(a, SOM.passaros(b - a, int(a) + 3), -35)
    E.por(q(390), SOM.sala(q(919) - q(390), 6), -31); E.por(q(44), SOM.sala(q(116) - q(44), 7), -31)
    # camada da câmera
    for n, db in [(39, -15), (188, -15), (224, -16), (244, -16), (318, -14), (505, -17), (556, -17), (747, -16), (798, -15), (913, -15)]:
        E.por(q(n), chicote(n), db)
    for n, d, up, db in [(2, 0.9, True, -27), (22, 0.6, True, -20), (93, 0.3, True, -18), (109, 0.3, True, -20), (137, 1.2, True, -22), (270, 0.8, True, -24),
                         (382, 0.4, True, -18), (533, 0.6, True, -22), (819, 0.5, False, -18), (872, 0.9, True, -15), (986, 0.6, True, -22), (1016, 1.4, False, -20)]:
        E.por(q(n), SOM.whoosh(d, n, up), db)
    # camada da ação
    E.por(q(58), toc_metal(1), -24); E.por(q(66), toc_metal(2), -26)                       # ferramentas no armário
    E.por(q(96), SOM.rangido(3, 0.4), -22); E.por(q(104), SOM.baque(4), -12)                  # a porta fecha
    E.por(q(116), passos(1.8, 4.5, 10), -27)                                                  # a carteira correndo longe
    E.por(q(167), toc_metal(5), -14); E.por(q(167), SOM.baque(6), -17)                        # o crash no mostrador
    E.por(q(194), passos(1.75, 4.8, 20, sobe=True), -16)                                      # ela chega perto
    E.por(q(240), tique(7), -19)                                                              # o relógio de bolso fecha
    E.por(q(338), bufo(8), -14); E.por(q(339), SOM.baque(9), -19)                             # o prefeito exige
    E.por(q(361), passos(1.35, 2.2, 30, grave=1800), -20); E.por(q(366), passos(1.2, 2.8, 40, grave=3200), -24)
    E.por(q(451), SOM.rangido(11, 0.9), -16)                                                  # o armário abre
    for k, n in enumerate([562, 564, 566, 660, 686, 708, 750, 819]):
        E.por(q(n), piado(k), -17 if n < 600 else -19)
    for n in (768, 778, 788):
        E.por(q(n), SOM._passa_baixa(SOM.toc(n), 3000), -24)                                   # pulinhos
    E.por(q(800), bufo(12), -24)                                                              # a neta prende o fôlego
    E.por(q(830), asas(1.75, 13), -15); E.por(q(872), asas(0.8, 14, 15.0), -17); E.por(q(876), piado(5), -17)
    E.por(q(889), SOM.brilho_som(15), -14)                                                    # o clarão da janela
    E.por(q(899), catraca(0.8, 11, 16), -16)                                                  # dá corda
    for n in (925, 937, 949):
        E.por(q(n), tique(n), -12)                                                            # o relógio volta a andar
    E.por(q(954), sino(), -13)                                                                # e bate de novo
    for n in range(960, 1080, 30):
        E.por(q(n), asas(0.35, n, 12.0), -30)                                                 # o pássaro em volta da torre
    C = Bus(); C.x[:] = cama()[: len(C.x)] * 10 ** (-19 / 20)
    n = int(DUR * SR); efe, cam = E.x[:n], C.x[:n]
    mix = efe + cam
    meter = pyln.Meter(SR); g = 10 ** ((-16.5 - meter.integrated_loudness(mix)) / 20)
    mix, efe, cam = mix * g, efe * g, cam * g
    pico = np.max(np.abs(mix)); lim = 10 ** (-1.2 / 20)
    if pico > lim:   # limitador simples: só os picos acima de −1,2 dBFS
        k = np.where(np.abs(mix) > lim, lim / np.maximum(np.abs(mix), 1e-9), 1.0)
        from scipy.ndimage import minimum_filter1d, uniform_filter1d
        k = uniform_filter1d(minimum_filter1d(k, 480), 480)
        mix, efe, cam = mix * k, efe * k, cam * k
    salvar(saida / "mix.wav", mix); salvar(saida / "faixas" / "drums.wav", efe); salvar(saida / "faixas" / "other.wav", cam)
    print("LUFS", round(meter.integrated_loudness(mix), 2), "pico dBFS", round(20 * np.log10(np.max(np.abs(mix))), 2))


if __name__ == "__main__":
    main(sys.argv[1])
