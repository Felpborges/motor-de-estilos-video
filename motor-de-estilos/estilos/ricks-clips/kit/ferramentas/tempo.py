#!/usr/bin/env python3
"""Da voz ao relógio do vídeo: palavras com tempo → cartelas da legenda → esqueleto de planos.

    python3 tempo.py VOZ PROJETO [--roteiro roteiro.txt] [--idioma pt] [--modelo small] [--adianto 3] [--fps 30]
                     [--sem-transcricao]

Lê a narração (wav, mp3, m4a), acha o instante de cada palavra e escreve, dentro de PROJETO:

    som/voz.wav      a mesma voz, só aparada nas pontas (1ª palavra em 0,00 s; 0,20 s depois da última)
    tempo.json       palavras, frases e cartelas com quadro de início e fim, e as medidas de ritmo
    planos.json      se ainda não existe: um plano por frase, para você preencher; se existe: só atualiza
                     "frames" e "cartelas" (os planos que você escreveu ficam como estão)

Regras das cartelas, medidas em 5 vídeos de referência (765 cartelas lidas):
  · 1 palavra por cartela em 70 a 80 % dos casos; palavra-função (artigo, preposição, pronome) gruda na vizinha;
    nunca mais de 3 palavras nem ~17 caracteres; nunca atravessa pontuação;
  · contíguas do primeiro ao último quadro: a cartela fica na tela até a próxima entrar;
  · entram de 3 a 5 quadros ANTES da voz (nunca depois).

Precisa de: ffmpeg e do pacote faster-whisper (pip install faster-whisper). Com --roteiro, a legenda sai com o texto
do roteiro (grafia, acentos e pontuação seus), e a transcrição só empresta os tempos.

Modo SEM TRANSCRIÇÃO (--sem-transcricao, ou automático quando o faster-whisper não está instalado): exige --roteiro.
Os tempos saem do roteiro e da energia da voz: as pausas medidas separam trechos de fala, as palavras são repartidas
pelos trechos em ordem (programação dinâmica: sílabas × ritmo da própria voz, pausa casando com pontuação) e, dentro
de cada trecho, pelo peso de sílabas e letras. Mesma saída do modo normal; todas as palavras vêm com "estimado": true,
medidas.modo = "sem_transcricao" e o som/transcricao.json não é escrito. Nas vozes de teste, o início das frases caiu
a até 2 quadros do modo normal e a palavra, a 2 a 3 quadros em média (pior caso ~10 quadros no meio de frase longa).
Cuidados: o roteiro tem de ser exatamente o que a voz diz (sem transcrição não há como notar palavra trocada ou
pulada; ritmo absurdo gera um ATENÇÃO); número que a voz lê por extenso vai como [1995|mil novecentos e noventa e
cinco]; voz que não chega a silenciar entre duas frases pode jogar um início de frase para a pausa vizinha.
"""
import argparse, difflib, json, math, os, re, subprocess, sys, unicodedata

FUNCAO = set("""a o as os um uma uns umas de do da dos das em no na nos nas por pelo pela pelos pelas para pra pro com sem
e ou mas que se me te lhe nos lhes ao aos à às é foi era são tem há já só nem num numa dum duma meu minha seu sua
este esta esse essa isso isto aquele aquela lá cá bem tão mais muito até sob sobre entre eu tu ele ela eles elas
the a an of in on at to for and or but with his her its their he she it they we you i is was are were be had has""".split())
FIM_FRASE = '.!?…'
PONTUA = ',;:.!?…'


def norm(p):
    p = unicodedata.normalize('NFD', p.lower())
    return re.sub(r'[^a-z0-9]', '', ''.join(c for c in p if unicodedata.category(c) != 'Mn'))


def transcrever(wav, idioma, modelo):
    try:
        from faster_whisper import WhisperModel
    except ImportError:
        sys.exit('Falta o pacote faster-whisper: pip install faster-whisper')
    m = WhisperModel(modelo, device='cpu', compute_type='int8')
    segs, _ = m.transcribe(wav, language=idioma, word_timestamps=True, vad_filter=False, beam_size=5,
                           condition_on_previous_text=False)
    out = []
    for s in segs:
        for w in s.words or []:
            t = w.word.strip()
            if t:
                out.append({'p': t, 'ini': float(w.start), 'fim': float(w.end)})
    return out


def fichas(roteiro):
    """Palavras do roteiro. [1831|mil oitocentos e trinta e um] = aparece "1831" na legenda, a voz diz o resto."""
    out = []
    for m in re.finditer(r'\[([^|\]]+)\|([^\]]+)\](\S*)|(\S+)', roteiro):
        if m.group(4):
            out.append((m.group(4), [m.group(4)]))
        else:
            out.append((m.group(1).strip() + m.group(3), m.group(2).split()))
    return out


def alinhar(asr, roteiro):
    """Devolve as palavras do roteiro com o tempo emprestado da transcrição."""
    fich = fichas(roteiro)
    toks = [f for _, falado in fich for f in falado]
    a = [norm(w['p']) for w in asr]
    b = [norm(t) for t in toks]
    sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
    out = [None] * len(toks)
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == 'equal':
            for k in range(i2 - i1):
                out[j1 + k] = {'p': toks[j1 + k], 'ini': asr[i1 + k]['ini'], 'fim': asr[i1 + k]['fim']}
        elif tag in ('replace', 'insert'):
            # trecho em que a transcrição ouviu outra coisa: reparte o tempo do trecho pelas palavras do roteiro
            t0 = asr[i1]['ini'] if i1 < len(asr) and i2 > i1 else (asr[i1 - 1]['fim'] if i1 > 0 else 0.0)
            t1 = asr[i2 - 1]['fim'] if i2 > i1 else (asr[i1]['ini'] if i1 < len(asr) else t0 + 0.25 * (j2 - j1))
            if t1 <= t0:
                t1 = t0 + 0.2 * (j2 - j1)
            pesos = [max(2, len(norm(toks[j]))) for j in range(j1, j2)]
            tot = float(sum(pesos)); acc = 0.0
            for k, j in enumerate(range(j1, j2)):
                ini = t0 + (t1 - t0) * acc / tot; acc += pesos[k]
                out[j] = {'p': toks[j], 'ini': ini, 'fim': t0 + (t1 - t0) * acc / tot, 'estimado': True}
    faltam = [i for i, w in enumerate(out) if w is None]
    if faltam:
        sys.exit('Não consegui alinhar o roteiro com a voz perto de: ' + ' '.join(toks[max(0, faltam[0] - 3):faltam[0] + 4]))
    # junta de volta o que na legenda é uma ficha só (número, sigla): do início da 1ª palavra falada ao fim da última
    pal, j = [], 0
    for mostra, falado in fich:
        grupo = out[j:j + len(falado)]; j += len(falado)
        w = {'p': mostra, 'ini': grupo[0]['ini'], 'fim': grupo[-1]['fim']}
        if len(falado) == 1 and grupo[0].get('estimado'):
            w['estimado'] = True
        pal.append(w)
    return pal, round(sm.ratio(), 3)


def silencios(wav, min_dur=0.15, abaixo_db=30.0):
    """Trechos de silêncio da voz pela ENERGIA (RMS em janelas de 10 ms), não pela transcrição."""
    import numpy as np, soundfile as sf
    x, sr = sf.read(wav, dtype='float32')
    if x.ndim > 1:
        x = x.mean(axis=1)
    hop = int(sr * 0.01); n = len(x) // hop
    if n == 0:
        return []
    db = 20 * np.log10(np.sqrt(np.mean(x[:n * hop].reshape(n, hop) ** 2, axis=1)) + 1e-9)
    quieto = db < np.percentile(db, 95) - abaixo_db          # relativo à voz: serve para estúdio, celular e TTS
    out, i = [], 0
    while i < n:
        if quieto[i]:
            j = i
            while j < n and quieto[j]:
                j += 1
            if (j - i) * 0.01 >= min_dur:
                out.append((i * 0.01, j * 0.01))
            i = j
        else:
            i += 1
    return out


def encaixar(pal, sil):
    """A transcrição cola o silêncio no começo da palavra que vem DEPOIS de uma pausa (a legenda entraria antes da
    voz) e às vezes corta o fim da palavra ANTES dela (inventando uma pausa longa que não existe). Onde houver
    silêncio medido entre duas palavras, o fim da anterior vai para o começo do silêncio e o começo da seguinte, para
    o fim dele. Devolve quantas fronteiras mudaram."""
    n = 0
    for k in range(len(pal) - 1):
        a, b = pal[k], pal[k + 1]
        # depois de pontuação a pausa é esperada: o silêncio pode ter caído DENTRO do trecho que a transcrição deu à
        # palavra seguinte (ela "começou" cedo demais); sem pontuação, só vale o silêncio colado à fronteira
        pontuada = a['p'][-1] in '.,;:!?…'
        cand = [s for s in sil if s[0] > a['ini'] + 0.05 and s[0] < (b['fim'] if pontuada else b['ini'] + 0.15)
                and s[1] > a['fim'] - 0.15 and s[1] < b['fim'] + 0.6]
        if not cand:
            continue
        s0, s1 = min(cand, key=lambda s: abs(s[1] - b['ini']))
        if abs(a['fim'] - s0) <= 0.03 and abs(b['ini'] - s1) <= 0.03:
            continue
        a['fim'] = round(max(a['ini'] + 0.05, s0), 3)
        limite = pal[k + 2]['ini'] if k + 2 < len(pal) else s1 + 0.12
        b['ini'] = round(s1, 3); b['fim'] = round(max(b['fim'], min(s1 + 0.12, limite)), 3)
        b['encaixado'] = True; n += 1
    return n


def cartelas(pal, fps, adianto, max_car=15):
    grupos, i = [], 0
    while i < len(pal):
        g = [i]
        # palavra-função CURTA (até 3 letras) puxa a seguinte; 3 palavras só se as duas primeiras tiverem até 2 letras.
        # Nunca atravessa pontuação nem passa do limite de letras: a cartela tem de ser lida num relance.
        while len(g) < 3 and g[-1] + 1 < len(pal):
            atual = pal[g[-1]]['p']
            if atual[-1] in PONTUA or norm(atual) not in FUNCAO or len(norm(atual)) > 3:
                break
            if len(g) == 2 and not all(len(norm(pal[k]['p'])) <= 2 for k in g):
                break
            prox = pal[g[-1] + 1]['p']
            if len(' '.join(pal[k]['p'] for k in g) + ' ' + prox) > max_car:
                break
            g.append(g[-1] + 1)
        grupos.append(g); i = g[-1] + 1
    out = []
    for g in grupos:
        f0 = max(0, int(round(pal[g[0]]['ini'] * fps)) - adianto)
        out.append({'f0': f0, 'txt': ' '.join(pal[k]['p'] for k in g), 'pal': [g[0], g[-1]]})
    out[0]['f0'] = 0
    for k in range(1, len(out)):                      # nunca menos de 2 quadros por cartela, sempre crescente
        out[k]['f0'] = max(out[k]['f0'], out[k - 1]['f0'] + 2)
    return out


def frases(pal, fps):
    out, ini = [], 0
    for i, w in enumerate(pal):
        if w['p'][-1] in FIM_FRASE or w['p'][-1] == ':' or i == len(pal) - 1:
            dur = pal[i]['fim'] - pal[ini]['ini']
            out.append({'n': len(out) + 1, 'txt': ' '.join(x['p'] for x in pal[ini:i + 1]), 'pal': [ini, i],
                        'f0': int(round(pal[ini]['ini'] * fps)), 'f1': int(round(pal[i]['fim'] * fps)),
                        'palavras': i - ini + 1, 'pal_por_s': round((i - ini + 1) / max(dur, 0.01), 2)})
            ini = i + 1
    return out


# ---------------------------------------------------------------------------------------------------------------------
# Modo SEM TRANSCRIÇÃO: o roteiro dá as palavras, a energia da voz dá as pausas. Só numpy, soundfile e ffmpeg.
# ---------------------------------------------------------------------------------------------------------------------
VOGAIS = 'aeiouyáéíóúâêôãõàèìòùü'
EST = dict(                 # pesos calibrados em 5 vozes (Higgsfield A e B, Luciana, "quebrar o passo", uma em inglês)
    letra=0.2,              # peso de cada letra somado às sílabas (consoante encostada também ocupa tempo)
    final=0.35,             # a última palavra antes de uma pausa estica (alongamento de fim de frase)
    funcao=0.7,             # palavra-função curta (a, de, que, e) sai mais rápida
    folga=0.22, folga_s=0.12,                     # quanto o ritmo de um trecho pode fugir do ritmo médio (relativo, s)
    dentro_fim=5.0, dentro_forte=2.5, dentro_virg=0.4,  # pontuação que ficou SEM pausa medida
    corte_fim=0.0, corte_forte=0.3, corte_virg=0.6,     # pausa medida em cima da pontuação (quase de graça)
    bonus_pausa=20.0,       # pausa longa em pontuação é sinal forte: bônus por segundo (até 0,25 s)
    corte_seco=2.5, corte_seco_s=6.0, corte_funcao=2.0,  # pausa firme (>= 0,15 s) fora de pontuação: cara
    engolir_firme=4.0,      # pausa firme que ficou DENTRO de um grupo de palavras: cara
    engolir_curta=2.0, oclusiva=0.07,             # pausa curta engolida: de graça até o tamanho de uma oclusiva
    pausa_curta=0.04,       # a menor pausa candidata (s)
    sopro=12.0,             # som a mais de 12 dB abaixo da voz, por 80 ms ou mais, entre pausas = respiração/ruído
    piso=6.0,               # com ruído de fundo, o silêncio é o que fica até 6 dB acima do piso medido
    pular=4.0,              # custo de deixar um trecho isolado sem palavra (estalo que passou no filtro)
    feixe=25.0,             # poda da programação dinâmica (só deixa mais rápida)
)


def _ditongo(v1, v2, resto):
    if v1 in 'ãõ' and v2 in 'eoi':                                  # não, mãe, põe
        return True
    if v2 in 'iu' and v1 != v2 and v1 in 'aeoáéóâêôiu':             # pai, meia, mostrou, muito
        # cair, ruim, rainha, ainda, juiz: i/u antes de r, l, z, m, n que fecham a sílaba (ou de nh) é hiato
        return not re.match(r'(nh|[rlzmn]([^aeiouáéíóúâêôãõ]|$))', resto)
    return False


def silabas(p, idioma='pt'):
    """Sílabas aproximadas: grupos de vogais, com os ditongos comuns contando uma só. Não precisa ser perfeita."""
    s = ''.join(c for c in p.lower() if c.isalnum())
    letras = ''.join(c for c in s if c.isalpha())
    dig = [c for c in s if c.isdigit()]
    n = (int(round(2.5 * sum(1 for c in dig if c != '0'))) or 2) if dig else 0   # algarismo solto (use [1995|...])
    if not letras:
        return n
    if idioma.lower().startswith('en'):
        k = len(re.findall(r'[aeiouy]+', letras))
        if k > 1 and letras.endswith('e') and not letras.endswith(('le', 'ee')):
            k -= 1                                                    # e mudo: make, time
        return n + max(1, k)
    s = re.sub(r'([qg])u(?=[aeioáéíóâêô])', r'\1', letras)          # que, quando, guerra: o u não é sílaba
    k, ant = 0, ''
    for i, c in enumerate(s):
        if c not in VOGAIS:
            ant = ''
            continue
        if not (ant and _ditongo(ant, c, s[i + 1:])):
            k += 1
        ant = c
    return n + max(1, k)


def _energia(wav):
    """dB em janelas de 10 ms, a máscara de silêncio e o nível de referência da voz (p95)."""
    import numpy as np, soundfile as sf
    x, sr = sf.read(wav, dtype='float32')
    if x.ndim > 1:
        x = x.mean(axis=1)
    hop = int(sr * 0.01); n = len(x) // hop
    if n == 0:
        return np.zeros(0), np.zeros(0, bool), 0.0
    db = 20 * np.log10(np.sqrt(np.mean(x[:n * hop].reshape(n, hop) ** 2, axis=1)) + 1e-9)
    p95 = float(np.percentile(db, 95))
    # o mesmo critério de silencios() (30 dB abaixo da voz); com ruído de fundo, sobe para logo acima do piso
    lim = max(p95 - 30.0, float(np.percentile(db, 5)) + EST['piso'])
    return db, db < lim, p95


def _trechos(db, quieto, p95, min_pausa, ini=None, fim=None):
    """Trechos de fala separados por silêncios de pelo menos min_pausa s (o complemento dos silêncios). Nas pausas
    firmes (>= 0,1 s), som fraco e comprido entre elas (respiração, ruído) também conta como silêncio."""
    import numpy as np
    i0 = 0 if ini is None else int(round(ini * 100))
    i1 = len(db) if fim is None else min(len(db), int(round(fim * 100)))
    suave = np.convolve(db, np.ones(3) / 3, mode='same')
    quieto = quieto.copy()
    firme = min_pausa >= 0.1
    i = i0 if firme else i1
    while i < i1:
        if quieto[i]:
            i += 1; continue
        j = i
        while j < i1 and not quieto[j]:
            j += 1
        if j - i >= 8 and suave[i:j].max() < p95 - EST['sopro']:
            quieto[i:j] = True
        i = j
    out, i = [], i0
    while i < i1:
        if quieto[i]:
            i += 1; continue
        j = i
        while j < i1:
            if quieto[j]:
                k = j
                while k < i1 and quieto[k]:
                    k += 1
                if (k - j) * 0.01 >= min_pausa or k >= i1:
                    break
                j = k
            else:
                j += 1
        if not firme or suave[i:j].max() >= p95 - EST['sopro']:
            out.append((round(i * 0.01, 3), round(j * 0.01, 3)))
        i = j
    return out


def _custo_corte(tok, pausa):
    """Cortar o grupo depois desta palavra, numa pausa medida. Em pontuação é barato (pausa longa vira bônus); fora
    de pontuação só vale pausa firme, e custa (mais ainda depois de palavra-função)."""
    p = tok['pont']
    if p:
        base = EST['corte_fim'] if p in FIM_FRASE else EST['corte_forte'] if p in ':;' else EST['corte_virg']
        return base - EST['bonus_pausa'] * min(pausa, 0.25)
    if pausa < 0.15:
        return None
    return EST['corte_seco'] + EST['corte_seco_s'] * (pausa - 0.15) + (EST['corte_funcao'] if tok['funcao'] else 0.0)


def _custo_engolir(pausa):
    """Deixar uma pausa medida DENTRO de um grupo (no meio de palavra ou entre palavras sem corte)."""
    if pausa < 0.15:
        return EST['engolir_curta'] * max(0.0, pausa - EST['oclusiva']) / 0.05
    return EST['engolir_firme'] * (1.0 + 4 * (pausa - 0.15))


def _custo_dentro(tok):
    p = tok['pont']
    if not p:
        return 0.0
    return EST['dentro_fim'] if p in FIM_FRASE else EST['dentro_forte'] if p in ':;' else EST['dentro_virg']


def _distribuir(segs, toks, r):
    """Programação dinâmica: reparte as palavras, em ordem, pelos trechos de fala. Um grupo de palavras ocupa um ou
    mais trechos seguidos; custo = (duração medida − sílabas × ritmo)² / folga, + pontuação sem pausa, + pausa fora de
    pontuação, + pausa engolida. Devolve [(trecho_ini, trecho_fim, palavra_ini, palavra_fim+1)]."""
    import bisect
    M, N = len(segs), len(toks)
    W, DIN = [0.0], [0.0]
    for t in toks:
        W.append(W[-1] + t['w']); DIN.append(DIN[-1] + _custo_dentro(t))
    INF = float('inf')
    D = [[INF] * (N + 1) for _ in range(M + 1)]
    B = [[None] * (N + 1) for _ in range(M + 1)]
    D[0][0] = 0.0
    for m in range(M):
        teto = min(D[m]) + EST['feixe']
        for i in range(N + 1):
            c0 = D[m][i]
            if c0 > teto:
                continue
            isolado = (m == 0 or segs[m][0] - segs[m - 1][1] >= 0.15) and (m == M - 1 or segs[m + 1][0] - segs[m][1] >= 0.15)
            if isolado:                                   # trecho isolado sem palavra nenhuma (estalo, ruído)
                c = c0 + EST['pular'] + 30 * (segs[m][1] - segs[m][0])
                if c < D[m + 1][i]:
                    D[m + 1][i] = c; B[m + 1][i] = (m, i)
            if i == N:
                continue
            engolido = 0.0
            for m2 in range(m, M):
                if m2 > m:
                    engolido += _custo_engolir(segs[m2][0] - segs[m2 - 1][1])
                d = segs[m2][1] - segs[m][0]
                pausa = segs[m2 + 1][0] - segs[m2][1] if m2 + 1 < M else None
                lo = bisect.bisect_left(W, W[i] + d / (3 * r) - 1e-9)
                if lo > N:
                    break                                 # as palavras que faltam já não enchem este trecho
                hi = bisect.bisect_right(W, W[i] + 3 * d / r)
                for i2 in range(max(i + 1, lo - 1), min(N, hi + 1) + 1):
                    cf = 0.0 if pausa is None else _custo_corte(toks[i2 - 1], pausa)
                    if cf is None:
                        continue
                    e = r * (W[i2] - W[i] + EST['final'] * toks[i2 - 1]['w'])
                    var = (EST['folga'] * e) ** 2 + EST['folga_s'] ** 2
                    c = c0 + (d - e) ** 2 / var + engolido + (DIN[i2 - 1] - DIN[i]) + cf
                    if c < D[m2 + 1][i2]:
                        D[m2 + 1][i2] = c; B[m2 + 1][i2] = (m, i)
    if D[M][N] == INF:
        return None
    grupos, m, i = [], M, N
    while m > 0 or i > 0:
        pm, pi = B[m][i]
        if pi != i:
            grupos.append((pm, m - 1, pi, i))
        m, i = pm, pi
    return grupos[::-1]


def _repartir(partes, toks):
    """Dentro de um grupo: o tempo FALADO (sem as pausas internas) vai para as palavras pelo peso; a última estica.
    Palavra que termina numa pausa acaba antes dela; a seguinte começa depois."""
    V = sum(b - a for a, b in partes)
    pesos = [t['w'] for t in toks]
    pesos[-1] *= 1 + EST['final']
    tot = sum(pesos) or 1.0

    def real(v, inicio):
        acc = 0.0
        for k, (a, b) in enumerate(partes):
            L = b - a
            if v < acc + L - 1e-9 or (not inicio and v <= acc + L + 1e-9) or k == len(partes) - 1:
                return a + min(max(v - acc, 0.0), L)
            acc += L
        return partes[-1][1]
    out, acc = [], 0.0
    for k, t in enumerate(toks):
        v0 = V * acc / tot; acc += pesos[k]
        out.append({'ini': real(v0, True), 'fim': real(V * acc / tot, False)})
    return out


def estimar(wav, roteiro, idioma='pt'):
    """Sem transcrição: devolve as palavras do roteiro (fichas de legenda) com tempo estimado e quantos cortes caíram
    em pausas medidas."""
    fich = fichas(roteiro)
    if not fich:
        sys.exit('O roteiro está vazio.')
    toks = []
    for mostra, falado in fich:
        for k, f in enumerate(falado):
            pont = f[-1] if f[-1] in PONTUA else ''
            if k == len(falado) - 1 and mostra[-1] in PONTUA:   # [1995|mil ... e cinco], → a vírgula é da última falada
                pont = mostra[-1]
            sil, nf = silabas(f, idioma), norm(f)
            w = sil + EST['letra'] * len(nf) if sil else 0.15
            if nf in FUNCAO and len(nf) <= 3:
                w *= EST['funcao']
            toks.append({'w': w, 'pont': pont, 'funcao': nf in FUNCAO})
    db, quieto, p95 = _energia(wav)
    segs = []
    for a, b in _trechos(db, quieto, p95, 0.15):            # pausas firmes; dentro delas, as curtas viram candidatas
        segs += _trechos(db, quieto, p95, EST['pausa_curta'], a, b) or [(a, b)]
    if not segs:
        sys.exit('Não achei voz nesse áudio (só silêncio?).')
    fala = sum(b - a for a, b in segs)
    sil_s = sum(silabas(f, idioma) for _, falado in fich for f in falado) / fala
    if not 4.0 <= sil_s <= 10.0:                            # fala normal: 5,5 a 7,5 sílabas por segundo de voz
        print(f'ATENÇÃO    o roteiro não parece ser o que a voz diz: daria {sil_s:.1f} sílabas/s (o normal é 5,5 a 7,5). '
              'Sem transcrição eu não ouço a voz: confira se o roteiro está completo e é o desta narração.')
    r = fala / sum(t['w'] for t in toks)                    # segundos por unidade de peso: o ritmo desta voz
    grupos = [(0, len(segs) - 1, 0, len(toks))]
    for _ in range(2):                                      # 2ª passada com o ritmo reestimado já com os alongamentos
        g = _distribuir(segs, toks, r)
        if not g:
            break
        grupos = g
        r = (sum(sum(b - a for a, b in segs[m1:m2 + 1]) for m1, m2, i1, i2 in grupos) /
             sum(sum(t['w'] for t in toks[i1:i2]) + EST['final'] * toks[i2 - 1]['w'] for m1, m2, i1, i2 in grupos))
    tempos = [None] * len(toks)
    for m1, m2, i1, i2 in grupos:
        tempos[i1:i2] = _repartir(segs[m1:m2 + 1], toks[i1:i2])
    # o corte da ponta sai da 1ª palavra: recua até o ataque fraco dela (um "s", um "f") para o corte não comer o som
    i = k = int(round(tempos[0]['ini'] * 100))
    while k > 0 and i - k < 20 and db[k - 1] > p95 - 45.0:
        k -= 1
    tempos[0]['ini'] = k * 0.01
    pal, j = [], 0
    for mostra, falado in fich:
        g = tempos[j:j + len(falado)]; j += len(falado)
        pal.append({'p': mostra, 'ini': round(g[0]['ini'], 3), 'fim': round(g[-1]['fim'], 3), 'estimado': True})
    return pal, len(grupos) - 1


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('voz'); ap.add_argument('projeto')
    ap.add_argument('--roteiro'); ap.add_argument('--idioma', default='pt'); ap.add_argument('--modelo', default='small')
    ap.add_argument('--adianto', type=int, default=3); ap.add_argument('--fps', type=int, default=30)
    ap.add_argument('--cauda', type=float, default=0.2, help='segundos de silêncio depois da última palavra')
    ap.add_argument('--sem-transcricao', action='store_true',
                    help='não usa o faster-whisper: tempos pelo roteiro e pelas pausas medidas na voz (exige --roteiro)')
    a = ap.parse_args()
    sem_transcricao = a.sem_transcricao
    if not sem_transcricao:
        try:
            import faster_whisper  # noqa: F401  (só para saber se está instalado)
        except ImportError:
            sem_transcricao = True
            print('faster-whisper não está instalado: sigo SEM TRANSCRIÇÃO (tempos pelo roteiro e pelas pausas da voz)')
    if sem_transcricao and not a.roteiro:
        sys.exit('Sem transcrição eu preciso do roteiro: o Claude não ouve o áudio. Rode de novo com --roteiro roteiro.txt '
                 '(ou instale o faster-whisper: pip install faster-whisper).')
    som = os.path.join(a.projeto, 'som'); os.makedirs(som, exist_ok=True)
    bruto = os.path.join(som, '_voz_bruta.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', a.voz, '-ac', '1', '-ar', '44100', bruto], check=True)

    if sem_transcricao:
        # o roteiro dá as palavras, a energia da voz dá as pausas; não há transcrição bruta para guardar
        texto = re.sub(r'\s+', ' ', open(a.roteiro, encoding='utf-8').read()).strip()
        pal, encaixadas = estimar(bruto, texto, a.idioma)
        semelhanca = None
        n_falado = sum(len(falado) for _, falado in fichas(texto))
    else:
        asr = transcrever(bruto, a.idioma, a.modelo)
        if not asr:
            sys.exit('A transcrição não achou nenhuma palavra na voz.')
        if a.roteiro:
            texto = re.sub(r'\s+', ' ', open(a.roteiro, encoding='utf-8').read()).strip()
            pal, semelhanca = alinhar(asr, texto)
            n_falado = sum(len(falado) for _, falado in fichas(texto))   # [1831|mil oitocentos e trinta e um] conta 6 faladas
        else:
            pal, semelhanca = asr, None
            n_falado = len(asr)
        json.dump(asr, open(os.path.join(som, 'transcricao.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)   # a transcrição bruta, para conferir
        encaixadas = encaixar(pal, silencios(bruto))

    # apara só as pontas: 1ª palavra em 0,00 s; cauda curta no fim. O miolo da voz não é tocado.
    # a cauda não passa do fim do arquivo: se a voz acaba logo depois da última palavra, o ffmpeg entregaria um arquivo
    # mais curto que t1 - t0 e o vídeo teria quadros a mais que a voz (o finalizar.py reprova)
    import soundfile as _sf
    t0 = max(0.0, pal[0]['ini'] - 0.02); t1 = min(pal[-1]['fim'] + a.cauda, _sf.info(bruto).duration)
    voz = os.path.join(som, 'voz.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', bruto, '-ss', f'{t0:.3f}', '-to', f'{t1:.3f}', '-af',
                    'afade=t=in:d=0.01,afade=t=out:st=%.3f:d=0.05' % (t1 - t0 - 0.05), voz], check=True)
    os.remove(bruto)
    for w in pal:
        w['ini'] = round(max(0.0, w['ini'] - t0), 3); w['fim'] = round(w['fim'] - t0, 3)
        w['f_ini'] = int(round(w['ini'] * a.fps)); w['f_fim'] = int(round(w['fim'] * a.fps))
    dur = t1 - t0
    frames = int(round(dur * a.fps))   # o finalizar.py aceita até 1 quadro de diferença; arredondar fica sempre dentro

    cart = cartelas(pal, a.fps, a.adianto)
    for k, c in enumerate(cart):
        c['f1'] = cart[k + 1]['f0'] if k + 1 < len(cart) else frames
    fr = frases(pal, a.fps)
    pausas = sorted(((round(pal[i + 1]['ini'] - pal[i]['fim'], 2), pal[i]['p'], pal[i + 1]['p']) for i in range(len(pal) - 1)), reverse=True)
    n1 = sum(1 for c in cart if c['pal'][0] == c['pal'][1])
    medidas = {
        'duracao_s': round(dur, 2), 'frames': frames, 'palavras': n_falado, 'fichas_de_legenda': len(pal), 'palavras_por_s': round(n_falado / dur, 2),
        'cartelas': len(cart), 'palavras_por_cartela': round(len(pal) / len(cart), 2), 'cartelas_de_1_palavra_pct': round(100 * n1 / len(cart)),
        'cartela_quadros_mediana': sorted(c['f1'] - c['f0'] for c in cart)[len(cart) // 2],
        'pausa_max_s': pausas[0][0] if pausas else 0, 'pausas_acima_de_0_5_s': [p for p in pausas if p[0] > 0.5],
        'semelhanca_voz_roteiro': semelhanca, 'palavras_com_tempo_estimado': sum(1 for w in pal if w.get('estimado')),
        'fronteiras_encaixadas_no_silencio': encaixadas,
        'modo': 'sem_transcricao' if sem_transcricao else 'transcricao',
    }
    json.dump({'fps': a.fps, 'frames': frames, 'medidas': medidas, 'frases': fr, 'cartelas': cart, 'palavras': pal},
              open(os.path.join(a.projeto, 'tempo.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

    # planos.json: cria o esqueleto ou só atualiza o relógio
    pj = os.path.join(a.projeto, 'planos.json')
    leg = [{'f0': c['f0'], 'f1': c['f1'], 'txt': c['txt']} for c in cart]
    demo = os.path.exists(pj) and json.load(open(pj, encoding='utf-8')).get('demo')   # o planos.json de demonstração do modelo é trocado
    if os.path.exists(pj) and not demo:
        doc = json.load(open(pj, encoding='utf-8'))
        antigo = doc.get('frames')
        doc['fps'] = a.fps; doc['frames'] = frames; doc['cartelas'] = leg
        acao = f'atualizado (frames {antigo} → {frames}; os planos não foram tocados: confira os f0)'
    else:
        planos = []
        la = os.path.join(a.projeto, 'luz-aprovada.json')
        luz = json.load(open(la, encoding='utf-8')) if os.path.exists(la) else {'luz': 'interior_escuro'}
        for f in fr:
            # a troca cai na 2ª palavra da frase: a 1ª ainda toca sobre a imagem velha
            seg = pal[f['pal'][0] + 1]['f_ini'] if f['pal'][1] > f['pal'][0] else f['f0']
            planos.append({'id': 'p%02d' % f['n'], 'f0': 0 if f['n'] == 1 else seg, 'fala': f['txt'], 'cena': 'TROCAR', 'luz': luz['luz'],
                           **({'luzTroca': luz['luzTroca']} if luz.get('luzTroca') else {}),
                           'entrada': {'tipo': 'fusao', 'quadros': 7},
                           'estacoes': [{'f': 0, 'cam': {'az': 0, 'el': 14, 'dist': 8, 'alvo': [0, 1.2, 0], 'fov': 30}, 'deriva': 5}]})
        doc = {'fps': a.fps, 'frames': frames, 'marcos': {'virada_f': None, 'payoff_f': None}, 'planos': planos, 'cartelas': leg}
        acao = f'criado com {len(planos)} planos (um por frase) para você preencher'
    json.dump(doc, open(pj, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

    print(f"voz        {dur:.2f} s · {frames} quadros · {n_falado} palavras faladas · {medidas['palavras_por_s']} palavras/s (referências: 3,3 a 3,8 em inglês; 2,9 a 3,2 em português)")
    print(f"cartelas   {len(cart)} · {medidas['palavras_por_cartela']} palavra por cartela · {medidas['cartelas_de_1_palavra_pct']} % com 1 palavra · mediana {medidas['cartela_quadros_mediana']} quadros")
    print(f"pausas     maior: {medidas['pausa_max_s']} s" + (' · ACIMA de 0,5 s: ' + '; '.join(f'{p[0]} s entre "{p[1]}" e "{p[2]}"' for p in medidas['pausas_acima_de_0_5_s']) if medidas['pausas_acima_de_0_5_s'] else ' (ok, nenhuma acima de 0,5 s)'))
    if semelhanca is not None:
        print(f"roteiro    semelhança com o que a voz disse: {semelhanca} · {medidas['palavras_com_tempo_estimado']} palavras com tempo estimado" + ('  ← confira essas no tempo.json' if medidas['palavras_com_tempo_estimado'] else ''))
    if sem_transcricao:
        print(f"modo       SEM TRANSCRIÇÃO · {encaixadas} cortes em pausas medidas · as {len(pal)} palavras têm tempo estimado"
              " (roteiro + energia da voz): confira os inícios de frase no vídeo")
    else:
        print(f"encaixe    {encaixadas} fronteiras de palavra acertadas pelo silêncio medido (a transcrição cola a pausa na palavra seguinte)")
    print('frases:')
    for f in fr:
        print(f"  {f['n']:>2}  f{f['f0']:>4}–{f['f1']:<4} {f['pal_por_s']:>4} pal/s  {f['txt']}")
    print('planos.json', acao)


if __name__ == '__main__':
    main()
