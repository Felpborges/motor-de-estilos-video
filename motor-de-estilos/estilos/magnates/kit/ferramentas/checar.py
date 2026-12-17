#!/usr/bin/env python3
"""Portão do roteiro.json contra a gramática do estilo. Rode de dentro da pasta do projeto:

  python3 <skill>/kit/ferramentas/checar.py [roteiro.json] [--final]

ERRO (sai com código 1): o vídeo quebra, ou usa imagem da referência.
AVISO: foge de uma medida da gramática, ou ainda é rascunho (fogo/queima/barras procedurais, nota desenhada, placa do molde).
Com --final, os avisos de rascunho viram ERRO (é o portão antes do render final).

Sincronia: se o roteiro tiver "palavras": "som/palavras.json" ([{"w": palavra, "a": início_s, "b": fim_s}, …], tempos absolutos),
confere logo do plexo antes do nome (0,1 a 0,5 s) e a digitação contra a fala.
Só biblioteca padrão do Python: roda em macOS, Windows e Linux.
"""
import json, re, statistics, sys, unicodedata
from pathlib import Path

TIPOS = {'preto', 'barras_tv', 'arquivo', 'moldura_fogo', 'google_home', 'busca_digitando', 'resultados', 'plexo_logos'}
TRANS = {'corte', 'queima', 'glitch', 'lente', 'flash', 'estouro', 'fade'}
PROIBIDO = re.compile(r'(^|/)(cal|ref)(/|$)')
erros, avisos, rascunho = [], [], []


def caminhos(obj, onde=''):
    if isinstance(obj, dict):
        for k, v in obj.items(): yield from caminhos(v, f'{onde}.{k}' if onde else k)
    elif isinstance(obj, list):
        for i, v in enumerate(obj): yield from caminhos(v, f'{onde}[{i}]')
    elif isinstance(obj, str) and (obj.startswith('/assets/') or obj.startswith('assets/') or obj.startswith('som/')): yield onde, obj


def norm(s): return ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if c.isalnum())


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]; final = '--final' in sys.argv
    arq = Path(args[0] if args else 'roteiro.json'); raiz = arq.resolve().parent
    R = json.loads(arq.read_text(encoding='utf-8')); fps = R.get('fps', 25); q = 1 / fps
    dur = R.get('duracao'); P = R.get('planos', [])
    if not dur: erros.append('falta "duracao"')
    if not P: erros.append('nenhum plano'); return fim()

    # --- cobertura e tipos
    P = sorted(P, key=lambda p: p['de'])
    if abs(P[0]['de']) > 1e-6: erros.append(f'o 1º plano começa em {P[0]["de"]} s (deve ser 0)')
    for a, b in zip(P, P[1:]):
        if abs(a['ate'] - b['de']) > 1e-4: erros.append(f'{a["id"]} termina em {a["ate"]} e {b["id"]} começa em {b["de"]}: buraco ou sobreposição')
    if dur and abs(P[-1]['ate'] - dur) > 1e-4: avisos.append(f'o último plano termina em {P[-1]["ate"]} s e a duração é {dur} s')
    ids = [p['id'] for p in P]
    if len(set(ids)) != len(ids): erros.append('ids de plano repetidos')
    for p in P:
        if p.get('tipo') not in TIPOS: erros.append(f'{p["id"]}: tipo "{p.get("tipo")}" não existe no motor ({", ".join(sorted(TIPOS))})')
        if p['ate'] - p['de'] < q - 1e-6: erros.append(f'{p["id"]}: dura menos de 1 quadro')

    # --- grade de quadros: o motor arredonda cada corte e cada transição para o quadro mais próximo (crítico da Embraer, D3)
    fora = [f'{p["id"]} {k} {p[k]}' for p in P for k in ('de', 'ate') if abs(p[k] * fps - round(p[k] * fps)) > 1e-3]
    fora += [f'transição {tr.get("tipo")} {tr.get("t")}' for tr in R.get('transicoes', []) if abs(tr.get('t', 0) * fps - round(tr.get('t', 0) * fps)) > 1e-3]
    if fora: avisos.append(f'tempos fora da grade de 1/{fps} s (o motor arredonda para o quadro mais próximo; escreva em múltiplos de {q:.2f}): ' + ', '.join(fora[:8]) + (' …' if len(fora) > 8 else ''))

    # --- transições
    cortes = {round(p['de'] * fps) for p in P[1:]}
    for tr in R.get('transicoes', []):
        t = tr.get('t', -1); k = round(t * fps); tipo = tr.get('tipo')
        if tipo not in TRANS: erros.append(f'transição "{tipo}" em {t} s não existe ({", ".join(sorted(TRANS))})')
        if k not in cortes: erros.append(f'transição {tipo} em {t} s não cai num corte entre planos')
        if tipo == 'flash' and tr.get('depois', 0) < q - 1e-6: erros.append(f'flash em {t} s: use "depois": 0.04 (1 quadro branco)')
        if tipo == 'queima' and not tr.get('seq'): rascunho.append(f'queima em {t} s é procedural (rascunho): use uma camada de luz filmada e licenciada (camada_de_luz.py → "seq")')
        if tr.get('seq') and not (raiz / tr['seq']['pasta'].lstrip('/')).is_dir(): erros.append(f'transição em {t} s: pasta {tr["seq"]["pasta"]} não existe')

    # --- imagens: existem? vêm da referência?
    for onde, c in caminhos(R):
        if PROIBIDO.search(c): erros.append(f'{onde} = {c}: pasta de calibração/referência; isso não vai a público')
        alvo = raiz / c.lstrip('/')
        if c.endswith(('.json',)) and onde == 'palavras': continue
        if not alvo.exists(): erros.append(f'{onde}: {c} não existe')
        if '/molde/' in c: rascunho.append(f'{onde}: placa de teste do molde ({c})')

    # --- regras da gramática por plano
    duras = []
    for p in P:
        d = p['ate'] - p['de']; t = p['tipo']; nome = p['id']
        if t not in ('preto', 'barras_tv'): duras.append(d)
        if t == 'barras_tv': rascunho.append(f'{nome}: barras procedurais (chiado em blocos): prefira a sequência de um clipe licenciado num plano "arquivo"')
        if t == 'arquivo':
            if p.get('zoomPorQuadro', 1) == 1 and not p.get('desvioYPorQuadro'): avisos.append(f'{nome}: arquivo parado (no máximo ~30 % dos planos ficam parados; padrão 1,0003 a 1,0017/q)')
            for s in p.get('selos', []):
                if not (.12 <= s.get('tam', .15) <= .2): avisos.append(f'{nome}: selo com tam {s.get("tam")}: o diâmetro medido é 0,062 a 0,083 da largura (tam 0,14 a 0,18)')
            if p.get('selos') and not p.get('logoSelo'): erros.append(f'{nome}: selos sem "logoSelo"')
            if p.get('creditoNaTela'): avisos.append(f'{nome}: crédito na tela (a referência não mostra; o crédito vai na descrição)')
        if t == 'moldura_fogo':
            if not p.get('fogoSeq') and not p.get('semFogo'): rascunho.append(f'{nome}: fogo procedural (reprovado pelo crítico): use fogo filmado licenciado (camada_de_luz.py → "fogoSeq")')
            for f in p.get('fotos', []):
                if not (.4 <= f['ate'] - f['de'] <= 1.6): avisos.append(f'{nome}: foto de {f["ate"] - f["de"]:.2f} s (medido: ~0,56 s cada, a última mais longa)')
        if t == 'busca_digitando':
            txt = p.get('texto', ''); cps = p.get('caracteresPorQuadro', 1.9); ini = p.get('digitaDe', 0)
            fim_dig = ini + len(txt) / cps / fps
            if fim_dig > d - .3: erros.append(f'{nome}: "{txt}" leva {fim_dig:.2f} s para digitar e o plano dura {d:.2f} s (deixe ≥ 0,3 s com o cursor piscando)')
            if len(txt) > 42: avisos.append(f'{nome}: busca com {len(txt)} caracteres; a referência digita ~35')
        if t == 'plexo_logos':
            if not p.get('notaImg'): rascunho.append(f'{nome}: notas desenhadas (reprovadas): passe "notaImg" com a foto de uma cédula')
            L = p.get('logos', [])
            if len(L) > 3: avisos.append(f'{nome}: {len(L)} logos; a composição medida é uma fileira de 3')
            for l in L:
                if len(l.get('nome', '')) > 9 and len(L) >= 3: avisos.append(f'{nome}: tarja "{l["nome"]}" longa pode passar da borda (o "Samsung" já chega a x 0,97)')
            ts = [l['t'] for l in L]
            for a, b in zip(ts, ts[1:]):
                if not (.4 <= b - a <= .7): avisos.append(f'{nome}: logos a {b - a:.2f} s um do outro (medido: ~0,52 s)')
        if t == 'google_home' and not .9 <= d <= 3: avisos.append(f'{nome}: página do Google com {d:.2f} s (medido: 2,28 s)')

    # --- ritmo
    if len(duras) >= 4:
        med = statistics.median(duras)
        if not 1.2 <= med <= 4.5: avisos.append(f'mediana dos planos {med:.2f} s (referência: 2,32 s no vídeo, 1,4 a 4,4 s por capítulo)')
        longos = [p['id'] for p in P if p['ate'] - p['de'] > 10]
        if longos: avisos.append(f'planos com mais de 10 s ({", ".join(longos)}): só sequências 2.5D de mecanismo seguram isso')

    # --- sincronia com a fala
    pal = R.get('palavras')
    if pal:
        W = json.loads((raiz / pal).read_text(encoding='utf-8'))
        for p in P:
            for l in p.get('logos', []) if p['tipo'] == 'plexo_logos' else []:
                tl = p['de'] + l['t']; alvo = norm(l['nome'])
                ditas = [w['a'] for w in W if norm(w['w']).startswith(alvo[:5]) and w['a'] >= p['de'] - .5]
                if not ditas: avisos.append(f'{p["id"]}: "{l["nome"]}" não aparece na fala'); continue
                adiant = ditas[0] - tl
                if not .1 <= adiant <= .5: avisos.append(f'{p["id"]}: logo "{l["nome"]}" {adiant:+.2f} s antes do nome (regra: 0,1 a 0,5 s antes)')
    fim(final)


def fim(final=False):
    for e in erros: print('ERRO   ', e)
    for r in rascunho: print(('ERRO    ' if final else 'RASCUNHO') + ' ' + r)
    for a in avisos: print('AVISO  ', a)
    n_erro = len(erros) + (len(rascunho) if final else 0)
    print(f'\n{n_erro} erro(s), {len(rascunho)} item(ns) de rascunho, {len(avisos)} aviso(s).' + ('' if n_erro else ' Pode renderizar.'))
    sys.exit(1 if n_erro else 0)


if __name__ == '__main__':
    main()
