#!/usr/bin/env python3
"""Troca a voz de um short que já está animado, sem reescrever a ação.

    python3 trocar_voz.py PROJETO --antigo COPIA/tempo.json

Quando usar: o vídeo foi montado sobre uma voz provisória (TTS do sistema, rascunho) e a narração final chegou depois,
com outro ritmo. Refazer cada quadro da historia.js à mão custaria horas; aqui a mesma palavra nas duas vozes vira um
par [quadro novo, quadro antigo] e o tempo inteiro é reescalado por uma curva lisa que passa por esses pares.

Ordem:
  1. Guarde uma cópia do tempo.json e do planos.json antigos (ex.: PROJETO/voz-antiga/).
  2. Rode o tempo.py com a voz nova e o MESMO roteiro (ele troca o tempo.json, as cartelas e o "frames").
  3. Rode este script apontando --antigo para a cópia do tempo.json antigo.

O que ele escreve no planos.json:
  · "relogio": os pares [novo, antigo]. O motor (main.js) usa esses pares para chamar a ação de cada plano, o SEGUE, o
    AJUSTE e o historia.sobre nos quadros da voz antiga; a historia.js não muda uma linha.
  · em cada plano, "f0" no tempo novo e "f0_antigo" (o que a historia.js usa para somar ao q).
  · estações, viagens, efeitos de som e marcos levados para o tempo novo.
A legenda já vem certa do tempo.py.

Regras: as duas vozes têm de ler o mesmo roteiro (mesmas palavras, na mesma ordem); o script confere. Rode uma vez só
sobre o planos.json da voz antiga: ele se recusa a reescalar um planos.json que já tem "relogio".
"""
import argparse, bisect, json, os, sys


def curva(xs, ys):
    """Interpolação monótona de Fritsch-Carlson (a mesma de criarRelogio em src/lib/planos.js)."""
    n = len(xs); h = [xs[i + 1] - xs[i] for i in range(n - 1)]; d = [(ys[i + 1] - ys[i]) / h[i] for i in range(n - 1)]
    m = [0.0] * n; m[0] = d[0]; m[-1] = d[-1]
    for i in range(1, n - 1):
        if d[i - 1] * d[i] <= 0:
            continue
        w1 = 2 * h[i] + h[i - 1]; w2 = h[i] + 2 * h[i - 1]
        m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i])

    def f(x):
        if x <= xs[0]:
            return ys[0] + (x - xs[0]) * m[0]
        if x >= xs[-1]:
            return ys[-1] + (x - xs[-1]) * m[-1]
        i = bisect.bisect_right(xs, x) - 1
        t = (x - xs[i]) / h[i]; t2 = t * t; t3 = t2 * t
        return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h[i] * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h[i] * m[i + 1]
    return f


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('projeto'); ap.add_argument('--antigo', required=True, help='o tempo.json da voz antiga (a cópia)')
    ap.add_argument('--folga', type=int, default=3, help='quadros mínimos entre dois pares (palavras coladas viram um par só)')
    ap.add_argument('--tolerancia', type=float, default=3, help='quadros que uma palavra pode escorregar para a curva ficar mais lisa')
    a = ap.parse_args()
    pj = os.path.join(a.projeto, 'planos.json')
    doc = json.load(open(pj, encoding='utf-8'))
    if doc.get('relogio'):
        sys.exit('Este planos.json já tem "relogio": rode a partir da cópia do planos.json da voz antiga.')
    velho = json.load(open(a.antigo, encoding='utf-8')); novo = json.load(open(os.path.join(a.projeto, 'tempo.json'), encoding='utf-8'))
    A, B = velho['palavras'], novo['palavras']
    norm = lambda s: ''.join(c for c in s.lower() if c.isalnum())
    if len(A) != len(B) or any(norm(x['p']) != norm(y['p']) for x, y in zip(A, B)):
        sys.exit('As duas vozes não leram as mesmas palavras do roteiro: rode o tempo.py com o mesmo roteiro.txt.')
    if doc.get('frames') != novo['frames']:
        sys.exit('O planos.json ainda está no tempo antigo: rode antes o tempo.py com a voz nova.')

    # pares: o início de cada palavra nas duas vozes, com folga mínima (o tempo.py às vezes cola duas palavras)
    pares = [[0, 0]]
    for x, y in zip(A, B):
        if y['f_ini'] - pares[-1][0] >= a.folga and x['f_ini'] - pares[-1][1] >= a.folga:
            pares.append([y['f_ini'], x['f_ini']])
    fimN, fimV = novo['frames'], velho['frames']
    if fimN - pares[-1][0] >= a.folga and fimV - pares[-1][1] >= a.folga:
        pares.append([fimN, fimV])
    else:
        pares[-1] = [fimN, fimV]
    # um par por palavra faz a ação mudar de velocidade a cada sílaba. Tira os pares que não fazem falta: enquanto
    # TODAS as palavras continuarem a no máximo --tolerancia quadros do lugar certo, o par sai (a curva fica mais lisa)
    W = [(x['f_ini'], y['f_ini']) for x, y in zip(A, B)]
    def erro(ps):
        f = curva([p[1] for p in ps], [p[0] for p in ps])
        return max(abs(f(v) - n) for v, n in W)
    teto = max(a.tolerancia, erro(pares))
    while True:
        melhor = None
        for i in range(1, len(pares) - 1):
            e = erro(pares[:i] + pares[i + 1:])
            if e <= teto and (melhor is None or e < melhor[0]):
                melhor = (e, i)
        if not melhor:
            break
        pares.pop(melhor[1])
    antigo = curva([p[0] for p in pares], [p[1] for p in pares])   # novo → antigo (o motor usa este)

    def para_novo(g):                                               # antigo → novo: inverte a mesma curva
        lo, hi = -1000.0, fimN + 1000.0
        for _ in range(60):
            mid = (lo + hi) / 2
            if antigo(mid) < g: lo = mid
            else: hi = mid
        return (lo + hi) / 2

    P = doc['planos']
    for p in P:
        f0v = p['f0']; f0n = int(round(para_novo(f0v)))
        p['f0_antigo'] = f0v; p['f0'] = f0n
        ests = p.get('estacoes', [])
        for k, e in enumerate(ests):
            fimv = f0v + e.get('f', 0)
            e['f'] = 0 if k == 0 and e.get('f', 0) == 0 else int(round(para_novo(fimv))) - f0n
            if k > 0 and e.get('viagem'):
                e['viagem'] = max(6, int(round(para_novo(fimv) - para_novo(fimv - e['viagem']))))
                e['viagem'] = min(e['viagem'], e['f'] - ests[k - 1]['f'])      # a viagem não pode começar antes da estação anterior
        for ef in p.get('efeitos', []):
            ef['f'] = int(round(para_novo(ef['f'])))
    for k, v in list(doc.get('marcos', {}).items()):
        if isinstance(v, (int, float)):
            doc['marcos'][k] = int(round(para_novo(v)))
    doc['relogio'] = pares
    json.dump(doc, open(pj, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

    razoes = [(pares[i + 1][1] - pares[i][1]) / (pares[i + 1][0] - pares[i][0]) for i in range(len(pares) - 1)]
    desvio = max(abs(para_novo(v) - n) for v, n in W)
    print(f'voz antiga {fimV} quadros → nova {fimN} quadros · {len(pares)} pares de palavra · palavra mais fora do lugar: {desvio:.1f} quadros')
    print(f'velocidade da ação: de {min(razoes):.2f}× a {max(razoes):.2f}× (1,0 = igual à voz antiga; acima de 1 a ação corre)')
    for i, r in enumerate(razoes):
        if r > 2 or r < 0.5:
            print(f'  atenção: quadros novos {pares[i][0]}–{pares[i + 1][0]} andam a {r:.2f}× (golpe ou movimento contínuo aí? confira na folha)')
    for p in P:
        print(f"  {p['id']:<4} f0 {p['f0_antigo']:>4} → {p['f0']:>4}   estações {[e['f'] for e in p.get('estacoes', [])]}")
    print('Confira os quadros nas trocas de plano e nos golpes (render folha) antes do vídeo.')


if __name__ == '__main__':
    main()
