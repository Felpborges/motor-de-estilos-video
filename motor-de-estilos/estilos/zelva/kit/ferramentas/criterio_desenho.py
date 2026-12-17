"""Critério de DESENHO: o vídeo se parece com as referências como desenho?

O aceite.py mede a gramática (câmera, cor média, legenda, som) e não vê o desenho: um vídeo 3D com contorno
passou em 52 de 53 medidas e foi reprovado pelo autor por estar "muito longe do original" (15/12/2026).
Este critério fecha esse buraco. Mede, fora da faixa da legenda (os 74 % de cima do quadro, a 540×960):

  - traço      fração de pixels de tinta (cinza < 45): quanto nanquim/linha escura há no quadro
  - bordas     densidade de bordas (Canny 60/140): quanto desenho, hachura e detalhe há
  - area_lisa  fração de pixels com gradiente local < 6: as áreas grandes de cor chapada
  - sat        saturação média (só informa: o aceite.py já julga a cor, e ela reprova uma referência sozinha)

A régua é por VÍDEO: a mediana de 40 quadros do nosso vídeo contra a faixa das medianas dos 5 vídeos de
referência, alargada em 1 amplitude para cada lado. Validação deixa-um-fora: com essa margem, cada referência
passa contra as outras 4 nas 3 medidas obrigatórias (com margem 0,5 ou 0,75 duas delas reprovavam).
Em 15/12/2026 ela reprovou os dois caminhos testados pela área lisa: o motor 3D (0,745, liso demais, plástico)
e a primeira rota ilustrada (0,429, hachura e linha demais), com faixa de 0,456 a 0,681.

É obrigatório junto com o aceite.py: os dois têm de passar.

uso: python criterio_desenho.py video.mp4 kit/referencia/medidas_desenho.json [--saida criterio_desenho.md]
     python criterio_desenho.py video.mp4 --gravar-faixas faixas.json "ref1/meio/*.png" "ref2/meio/*.png" ...
       (cada glob = os quadros de UM vídeo de referência, por exemplo os "meio" de tomada da perícia)
"""
import glob
import json
import sys

import cv2
import numpy as np

NOMES = ['traço', 'bordas', 'area_lisa', 'sat']
OBRIGATORIAS = ['traço', 'bordas', 'area_lisa']
MARGEM = 1.0   # em amplitudes da faixa das 5 medianas, para cada lado


def medir(img):
    img = cv2.resize(img, (540, 960))[: int(960 * 0.74)]
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    gx = cv2.Sobel(g, cv2.CV_32F, 1, 0)
    gy = cv2.Sobel(g, cv2.CV_32F, 0, 1)
    return [float((g < 45).mean()), float((cv2.Canny(g, 60, 140) > 0).mean()),
            float((np.hypot(gx, gy) < 6).mean()), float(hsv[..., 1].mean() / 255)]


def quadros_video(path, n=40):
    cap = cv2.VideoCapture(path)
    tot = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    out = []
    for q in np.linspace(tot * 0.02, tot * 0.98, n).astype(int):
        cap.set(cv2.CAP_PROP_POS_FRAMES, int(q))
        ok, f = cap.read()
        if ok:
            out.append(f)
    return out


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]

    def opc(k):
        v = sys.argv[sys.argv.index(k) + 1] if k in sys.argv else None
        if v in args:
            args.remove(v)
        return v
    saida, gravar = opc('--saida'), opc('--gravar-faixas')
    video, fontes = args[0], args[1:]
    if gravar:
        medianas = {}
        for gl in fontes:
            R = np.array([medir(cv2.imread(p)) for p in sorted(glob.glob(gl))])
            medianas[gl] = {'quadros': len(R), **{n: round(float(np.median(R[:, k])), 4) for k, n in enumerate(NOMES)}}
        json.dump({'medida': 'mediana por vídeo dos quadros "meio" de tomada, sem a faixa da legenda', 'margem_amplitudes': MARGEM,
                   'videos': medianas}, open(gravar, 'w'), ensure_ascii=False, indent=1)
        F = json.load(open(gravar))
    else:
        F = json.load(open(fontes[0]))
    meds = np.array([[v[n] for n in NOMES] for v in F['videos'].values()])
    V = np.median(np.array([medir(f) for f in quadros_video(video)]), axis=0)
    linhas = ['| medida | vídeo (mediana) | 5 referências (min–max) | faixa aceita | resultado |', '|---|---|---|---|---|']
    ok_tudo = True
    for k, n in enumerate(NOMES):
        lo, hi = meds[:, k].min(), meds[:, k].max()
        sp = hi - lo
        a, b = lo - MARGEM * sp, hi + MARGEM * sp
        ok = a <= V[k] <= b
        obrig = n in OBRIGATORIAS
        ok_tudo &= ok or not obrig
        res = 'dentro' if ok else ('**FALHA**' if obrig else 'fora (só informa)')
        if ok and obrig and (V[k] < lo or V[k] > hi):
            res = 'dentro da margem, fora das 5'
        linhas.append(f'| {n} | {V[k]:.3f} | {lo:.3f} a {hi:.3f} | {a:.3f} a {b:.3f} | {res} |')
    cab = (f'# Critério de desenho: {"APROVADO" if ok_tudo else "REPROVADO"}\n\n'
           f'Mediana de 40 quadros do vídeo contra as medianas de {len(meds)} vídeos de referência '
           f'(faixa alargada em {MARGEM:g} amplitude para cada lado; obrigatórias: {", ".join(OBRIGATORIAS)}).\n\n'
           'Leitura: área lisa ALTA demais = cor chapada sem desenho (plástico, 3D); BAIXA demais = hachura e linha demais.\n\n')
    txt = cab + '\n'.join(linhas) + '\n'
    print(txt)
    if saida:
        open(saida, 'w').write(txt)
    sys.exit(0 if ok_tudo else 1)


if __name__ == '__main__':
    main()
