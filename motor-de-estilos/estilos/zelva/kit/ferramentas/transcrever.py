#!/usr/bin/env python3
"""Transcreve uma voz (ou um vídeo) com tempo por palavra, no formato usado por todas as ferramentas.

Saída: PASTA/transcricao.json = {"palavras": [{"w","ini","fim","p"}], "frases": [{"ini","fim","texto"}], "duracao"}
Modelo faster-whisper `medium` (já em cache em ~/.cache/huggingface), CPU int8. ~1 min por minuto de áudio.

Uso: python3 transcrever.py AUDIO_OU_VIDEO PASTA [idioma=pt]
"""
import json
import os
import subprocess
import sys
import tempfile

from faster_whisper import WhisperModel


def main():
    src, d = sys.argv[1], sys.argv[2]
    lang = sys.argv[3] if len(sys.argv) > 3 else "pt"
    os.makedirs(d, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        wav = os.path.join(tmp, "a16.wav")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-vn", "-ac", "1", "-ar", "16000", wav], check=True)
        m = WhisperModel("medium", device="cpu", compute_type="int8")
        segs, info = m.transcribe(wav, language=lang, word_timestamps=True, vad_filter=False, beam_size=5)
        palavras, frases = [], []
        for s in segs:
            frases.append({"ini": round(s.start, 3), "fim": round(s.end, 3), "texto": s.text.strip()})
            for w in s.words:
                palavras.append({"w": w.word.strip(), "ini": round(w.start, 3), "fim": round(w.end, 3), "p": round(w.probability, 3)})
    json.dump({"palavras": palavras, "frases": frases, "duracao": info.duration}, open(os.path.join(d, "transcricao.json"), "w"),
              ensure_ascii=False, indent=1)
    print(len(palavras), "palavras,", round(info.duration, 2), "s")
    for f in frases:
        print(f"{f['ini']:7.2f}–{f['fim']:7.2f}  {f['texto']}")


if __name__ == "__main__":
    main()
