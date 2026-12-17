#!/usr/bin/env python3
"""Separa a mistura de uma referência em 4 faixas com o Demucs (htdemucs): voz, bateria, baixo e outros.

Para que serve: sem separar, a música e os efeitos só podem ser medidos nos buracos da fala. Separados, dá para medir
a cama POR BAIXO da voz (o ducking de verdade), achar efeitos dentro da fala e ler a tonalidade e o pulso da música.
O que vai para onde (htdemucs): voz e falas de personagem → vocals; impactos, whooshes e percussão → drums (e parte
em other); cordas, sintetizador e ambiência → other e bass. Efeito tonal (sino, brilho) pode cair em other.

Precisa de torch + demucs (~700 MB). Instalação isolada, uma vez:
  uv venv --python 3.11 venv_demucs && uv pip install --no-cache --python venv_demucs/bin/python torch torchaudio demucs soundfile numpy
O modelo htdemucs (84 MB) é baixado no 1º uso para ~/.cache/torch/hub/checkpoints/ (arquivo 955717e8-8726e21a.th).
Funciona em macOS (GPU MPS), Windows/Linux (CUDA) ou só CPU (mais lento: ~1–2 min por minuto de áudio).

Escreve PASTA_SAIDA/{vocals,drums,bass,other}.flac (16 bits, 44,1 kHz, estéreo) e PASTA_SAIDA/separacao.json.

Uso: venv_demucs/bin/python separar_fontes.py AUDIO PASTA_SAIDA [--dispositivo=mps|cuda|cpu]
"""
import json
import os
import sys
import time

import numpy as np
import soundfile as sf
import torch
from demucs.apply import apply_model
from demucs.audio import convert_audio
from demucs.pretrained import get_model


def main():
    src, out = sys.argv[1], sys.argv[2]
    disp = [a.split("=", 1)[1] for a in sys.argv[3:] if a.startswith("--dispositivo=")]
    if disp:
        dev = disp[0]
    elif torch.cuda.is_available():
        dev = "cuda"
    elif torch.backends.mps.is_available():
        dev = "mps"
    else:
        dev = "cpu"
    os.makedirs(out, exist_ok=True)
    model = get_model("htdemucs")
    model.eval()
    x, sr = sf.read(src, dtype="float32", always_2d=True)
    wav = torch.from_numpy(x.T.copy())
    wav = convert_audio(wav, sr, model.samplerate, model.audio_channels)
    ref = wav.mean(0)
    mu, sd = ref.mean(), ref.std() + 1e-8
    t0 = time.time()
    try:
        with torch.no_grad():
            est = apply_model(model, ((wav - mu) / sd)[None], device=dev, split=True, overlap=0.25, shifts=1, progress=False)[0]
    except Exception as e:  # algumas operações não existem na MPS: cai para a CPU
        if dev == "cpu":
            raise
        print(f"{dev} falhou ({type(e).__name__}: {e}); repetindo na CPU", flush=True)
        dev = "cpu"
        with torch.no_grad():
            est = apply_model(model, ((wav - mu) / sd)[None], device=dev, split=True, overlap=0.25, shifts=1, progress=False)[0]
    est = est * sd + mu
    info = {"fonte": os.path.abspath(src), "modelo": "htdemucs", "dispositivo": dev, "taxa": model.samplerate,
            "segundos_de_audio": round(wav.shape[-1] / model.samplerate, 2), "segundos_de_processo": round(time.time() - t0, 1), "faixas": {}}
    mix = wav.numpy()
    for nome, s in zip(model.sources, est):
        a = s.cpu().numpy()
        sf.write(os.path.join(out, f"{nome}.flac"), np.clip(a.T, -1, 1), model.samplerate, subtype="PCM_16")
        info["faixas"][nome] = {"rms_db": round(float(20 * np.log10(np.sqrt((a ** 2).mean()) + 1e-9)), 1)}
    resid = mix - est.sum(0).cpu().numpy()
    info["residuo_db_sob_a_mistura"] = round(float(20 * np.log10((np.sqrt((resid ** 2).mean()) + 1e-9) / (np.sqrt((mix ** 2).mean()) + 1e-9))), 1)
    json.dump(info, open(os.path.join(out, "separacao.json"), "w"), ensure_ascii=False, indent=1)
    print(json.dumps(info, ensure_ascii=False))


if __name__ == "__main__":
    main()
