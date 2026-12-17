#!/usr/bin/env python3
"""Junta voz + cama + efeitos nos níveis medidos nas referências. A voz não é editada nem re-temporizada.

  voz      : só ganho linear (o mesmo do começo ao fim)
  cama     : RMS = RMS da voz (só nos trechos de fala) − 20 dB          [medido: piso da mixagem ≈ −22 dB sob a voz]
  efeitos  : RMS de pico ≤ voz − 6 dB e nenhum pico acima de 0,7 × o pico da voz
  saída    : −16 LUFS integrado, pico ≤ −1,5 dBFS (ganho linear + limitador suave só se precisar)
             [medido nas 5 referências: −17,1 LUFS, pico −2,1 a −3,1 dBFS, LRA 1,8 a 3,5 LU]

Sem ducking e sem compressor: a relação entre as três faixas é a medida, do começo ao fim.

Uso: python3 mixar.py VOZ.(wav|mp3) PROJETO [--cama -20] [--lufs -16]
"""
import argparse, json, os, subprocess
import numpy as np
import soundfile as sf
import pyloudnorm as pyln

SR = 44100
db = lambda x: 20 * np.log10(max(float(x), 1e-9))


def carregar(p):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).astype(np.float64)


def rms_com_porta(x, janela=0.05, porta_db=-45):
    m = x.mean(1)
    n = int(janela * SR)
    k = len(m) // n
    r = np.sqrt((m[:k * n].reshape(k, n) ** 2).mean(1))
    vivos = r[20 * np.log10(np.maximum(r, 1e-9)) > porta_db]
    return float(np.sqrt((vivos ** 2).mean())) if len(vivos) else 0.0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("voz")
    ap.add_argument("projeto")
    ap.add_argument("--cama", type=float, default=-20.0, help="dB da cama em relação à voz")
    ap.add_argument("--efeitos", type=float, default=-6.0, help="dB do trecho mais forte dos efeitos em relação à voz")
    ap.add_argument("--lufs", type=float, default=-16.0)
    a = ap.parse_args()
    voz = carregar(a.voz)
    cama = carregar(os.path.join(a.projeto, "som", "cama.wav"))
    fx = carregar(os.path.join(a.projeto, "som", "efeitos.wav"))
    n = len(voz)                                   # a voz manda na duração
    fit = lambda x: np.pad(x, ((0, max(0, n - len(x))), (0, 0)))[:n]
    cama, fx = fit(cama), fit(fx)

    v_rms, v_pico = rms_com_porta(voz), np.abs(voz).max()
    cama *= v_rms * 10 ** (a.cama / 20) / max(rms_com_porta(cama, porta_db=-70), 1e-9)
    # efeitos: o trecho de 100 ms mais forte fica em voz + a.efeitos; depois o pico é cortado em 0,7 × pico da voz
    m = fx.mean(1)
    k = len(m) // 4410
    forte = np.sqrt((m[:k * 4410].reshape(k, 4410) ** 2).mean(1)).max() if k else 0
    if forte > 0:
        fx *= v_rms * 10 ** (a.efeitos / 20) / forte
        teto = 0.7 * v_pico
        fx = np.tanh(fx / teto) * teto if np.abs(fx).max() > teto else fx
    mix = voz + cama + fx
    medidor = pyln.Meter(SR)
    g = 10 ** ((a.lufs - medidor.integrated_loudness(mix)) / 20)
    mix *= g
    teto = 10 ** (-1.5 / 20)
    limitou = False
    if np.abs(mix).max() > teto:                    # limitador suave só no que passa do teto
        limitou = True
        joelho = teto * 0.8
        s, ab = np.sign(mix), np.abs(mix)
        mix = s * np.where(ab <= joelho, ab, joelho + (teto - joelho) * np.tanh((ab - joelho) / (teto - joelho)))
    sf.write(os.path.join(a.projeto, "som", "mix.wav"), mix.astype(np.float32), SR)
    rel = {"voz_rms_db": round(db(v_rms * g), 1), "cama_menos_voz_db": round(db(rms_com_porta(cama, porta_db=-70)) - db(v_rms), 1),
           "efeitos_trecho_forte_menos_voz_db": round(db(forte * (v_rms * 10 ** (a.efeitos / 20) / forte if forte else 0)) - db(v_rms), 1) if forte else None,
           "efeitos_pico_sobre_pico_da_voz": round(float(np.abs(fx).max() / v_pico), 2),
           "lufs": round(float(medidor.integrated_loudness(mix)), 1), "pico_dbfs": round(db(np.abs(mix).max()), 1),
           "limitador_atuou": limitou, "duracao_s": round(n / SR, 3)}
    json.dump(rel, open(os.path.join(a.projeto, "som", "mix.json"), "w"), indent=1)
    print(json.dumps(rel, ensure_ascii=False))
    ok = abs(rel["cama_menos_voz_db"] - a.cama) < 0.6 and rel["efeitos_pico_sobre_pico_da_voz"] <= 0.71 and rel["pico_dbfs"] <= -1.4
    print("MIX OK" if ok else "MIX FORA DA FAIXA: confira os números acima")


if __name__ == "__main__":
    main()
