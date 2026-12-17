"""Vídeo SEM narração: transforma as cartelas da legenda numa transcricao.json para o aceite.
Sem voz, o tempo de referência são as cartelas: cada palavra fica no tempo de leitura da sua cartela, e cada frase
termina na cartela marcada como fim de frase. O aceite usa isso para medir a sincronia corte × palavra.
uso: python3 cartelas_para_transcricao.py out/cartelas.json work/transcricao_cartelas.json
     (out/cartelas.json sai de `node render.mjs caps`: {"fps": 24, "cartelas": [[ini_q, fim_q, texto, fim_de_frase], ...]})"""
import json
import sys


def main(ent, sai):
    J = json.load(open(ent)); fps = J.get("fps", 24); C = J["cartelas"]
    pal, fra, ini_frase, txt = [], [], None, []
    for k, c in enumerate(C):
        a, b, texto = c[0] / fps, c[1] / fps, c[2]
        fim = c[3] if len(c) > 3 else (k == len(C) - 1 or texto.rstrip()[-1:] in ".!?")
        ws = texto.split()
        for i, w in enumerate(ws):
            pal.append({"w": w, "ini": round(a + (b - a) * i / len(ws), 3), "fim": round(a + (b - a) * (i + 1) / len(ws), 3), "p": 1.0})
        ini_frase = a if ini_frase is None else ini_frase; txt.append(texto)
        if fim:
            fra.append({"ini": round(ini_frase, 3), "fim": round(b, 3), "texto": " ".join(txt)}); ini_frase, txt = None, []
    dur = (C[-1][1] / fps) if C else 0
    json.dump({"palavras": pal, "frases": fra, "duracao": J.get("duracao", dur), "origem": "cartelas (sem narração)"}, open(sai, "w"), ensure_ascii=False)
    print(len(pal), "palavras,", len(fra), "frases ->", sai)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
