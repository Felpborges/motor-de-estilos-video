"""Monta a faixa de NARRAÇÃO sobre a linha do tempo do vídeo (1084 quadros a 24 fps).

Cada fala começa no início do seu trecho de cartelas (o beat de imagem); se não cabe, acelera (atempo) até TETO e, se
mesmo assim passar, empurra a próxima. Narrador com andamento base 1,08 (a voz do ElevenLabs fala devagar, ~2,2 pal/s;
as referências ficam em ~2,6). Todas as falas igualadas em RMS da parte ativa (personagens no mesmo volume).
Saída: som/work/voz.wav (48 kHz mono) e som/work/falas.json (início, fim, andamento de cada fala).
Uso: python3 montar_voz.py
"""
import json, os, subprocess
import numpy as np

S = '/private/tmp/claude-501/s/984110479370/scratchpad'
VOZ, W = f'{S}/som/voz', f'{S}/som/work'
os.makedirs(W, exist_ok=True)
FPS, NQ, SR = 24, 1084, 48000
CAPS = json.load(open(f'{S}/rel4/out/cartelas.json'))['cartelas']
BASE_NARRADOR, TETO, GAP, GAP_MIN, CAUDA = 1.08, 1.22, 0.34, 0.18, 0.10

# fala → (cartelas que ela cobre, texto falado de cada cartela)
FALAS = [
    ('N01', 0, ['O relojoeiro', 'sobe a torre', 'com as ferramentas', 'e não conserta', 'nada']),
    ('N02', 5, ['Há três dias', 'o relógio da praça', 'marca quatro e dezessete']),
    ('N03', 8, ['A cidade inteira', 'chega atrasada']),
    ('N04', 10, ['Ele cuida', 'desse relógio', 'há quarenta anos']),
    ('P1', 13, ['Conserta', 'isso hoje']),
    ('N05', 15, ['Ele sobe de novo', 'agora com a neta']),
    ('P2', 17, ['Sem barulho']),
    ('N06', 18, ['Ele abre o armário', 'bem devagar']),
    ('N07', 20, ['Entre as engrenagens', 'um ninho']),
    ('N08', 22, ['Três filhotes']),
    ('N09', 23, ['Todo dia', 'os dois sobem', 'para contar']),
    ('N10', 26, ['Dia cinco']),
    ('N11', 27, ['Dia doze']),
    ('N12', 28, ['Dia dezenove']),
    ('N13', 29, ['No dia vinte e um', 'o menor', 'vai até a beirada']),
    ('P3', 32, ['Vai']),
    ('N14', 33, ['Ele cai']),
    ('N15', 34, ['Bate as asas']),
    ('N16', 35, ['E voa']),
    ('N17', 36, ['Só então o velho', 'dá corda no relógio']),
    ('N18', 38, ['Quarenta anos de ofício']),
    ('N19', 39, ['Vinte e um dias parado']),
    ('N20', 40, ['Nenhum filhote', 'perdido']),
]


# volume de cada fala em relação à narração normal (dB): o sussurro é sussurro, o grito é grito, os momentos de
# cuidado (o armário, o ninho) e o fecho ficam mais baixos — é isso que dá à voz a faixa dinâmica das referências
GANHO_DB = {'P1': 2.0, 'P2': -7.0, 'P3': 2.0, 'N06': -2.0, 'N07': -2.5, 'N08': -2.5, 'N14': 1.0, 'N15': 1.0, 'N16': 1.5,
            'N18': -1.5, 'N19': -1.5, 'N20': -2.0}


def ler(arq, tempo=1.0):
    af = ['-af', f'atempo={tempo:.4f}'] if abs(tempo - 1) > 1e-3 else []
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', arq, *af, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()


def aparar(y, lim_db=-45):
    env = np.convolve(np.abs(y), np.ones(480) / 480, 'same')
    on = np.where(20 * np.log10(env + 1e-9) > lim_db)[0]
    a, b = max(0, on[0] - 240), min(len(y), on[-1] + 2400)     # 5 ms antes, 50 ms de rabo
    return y[a:b]


# tomadas novas (sotaque brasileiro, 15/12) saíram mais lentas: nelas as pausas internas longas encolhem para 0,15 s
ENCURTAR_PAUSAS = {'N12', 'N13', 'N19'}


def encurtar_pausas(y, maximo=0.15, lim_db=-30):
    env = np.convolve(np.abs(y), np.ones(480) / 480, 'same')
    sil = 20 * np.log10(env + 1e-9) < 20 * np.log10(env.max()) + lim_db
    out, i, n = [], 0, len(y)
    while i < n:
        j = i
        while j < n and sil[j] == sil[i]:
            j += 1
        seg = y[i:j]
        if sil[i] and i > 0 and j < n and (j - i) > maximo * SR:
            k = int(maximo * SR) // 2
            seg = np.concatenate([seg[:k], seg[-k:]])
        out.append(seg)
        i = j
    return np.concatenate(out)


def rms_ativo(y):
    blocos = y[:len(y) // 1200 * 1200].reshape(-1, 1200)
    r = np.sqrt((blocos ** 2).mean(1))
    return np.sqrt(np.mean(r[r > r.max() * 0.25] ** 2))


trilha = np.zeros(int(NQ / FPS * SR) + SR, np.float32)
fim_ant, out = -1.0, []
for i, (nome, c0, cartelas) in enumerate(FALAS):
    c1 = c0 + len(cartelas) - 1
    a_slot, b_slot = CAPS[c0][0] / FPS, (CAPS[c1][1] + 1) / FPS
    base = BASE_NARRADOR if nome.startswith('N') else 1.0
    prep = (lambda z: encurtar_pausas(aparar(z))) if nome in ENCURTAR_PAUSAS else aparar
    d = len(prep(ler(f'{VOZ}/{nome}.mp3'))) / SR / base
    # pausa natural de 0,34 s; se isso atrasa a fala em relação à imagem, a pausa encolhe até 0,18 s
    ini = 0.0 if i == 0 else (a_slot if fim_ant + GAP <= a_slot else max(a_slot, fim_ant + GAP_MIN))
    cabe = b_slot - ini - CAUDA
    extra = min(TETO / base, max(1.0, d / cabe)) if cabe > 0 else TETO / base
    tempo = base * extra
    y = prep(ler(f'{VOZ}/{nome}.mp3', tempo))
    if i == 0:
        y = y[np.argmax(np.abs(y) > 0.01):]                       # primeira palavra no 0,00
    y = y * (0.1 / rms_ativo(y)) * 10 ** (GANHO_DB.get(nome, 0.0) / 20)
    s = int(round(ini * SR))
    trilha[s:s + len(y)] += y
    fim = ini + len(y) / SR
    out.append({'fala': nome, 'cartelas': [c0, c1], 'texto': cartelas, 'ini': round(ini, 3), 'fim': round(fim, 3),
                'slot': [round(a_slot, 3), round(b_slot, 3)], 'andamento': round(tempo, 3),
                'atraso_s': round(ini - a_slot, 3), 'estouro_s': round(max(0, fim - b_slot), 3)})
    fim_ant = fim
    print(f'{nome:4s} slot {a_slot:6.2f}-{b_slot:6.2f}  fala {ini:6.2f}-{fim:6.2f}  andamento {tempo:.2f}'
          f'  atraso {ini - a_slot:+.2f}  estouro {max(0, fim - b_slot):.2f}')

trilha = trilha[:int(NQ / FPS * SR)]
pk = np.abs(trilha).max()
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', f'{W}/voz.wav'],
               input=(trilha * (0.5 / pk)).astype(np.float32).tobytes(), check=True)
json.dump(out, open(f'{W}/falas.json', 'w'), ensure_ascii=False, indent=1)
fala_total = sum(o['fim'] - o['ini'] for o in out)
print(f'voz ocupa {fala_total:.1f} s de {NQ / FPS:.1f} s ({100 * fala_total / (NQ / FPS):.0f} %)')
