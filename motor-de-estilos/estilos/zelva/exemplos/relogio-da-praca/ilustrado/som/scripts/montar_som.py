"""Monta "O relógio da praça" (rota ilustrada) a partir dos clipes e quadros-chave gerados.

Mantém a linha do tempo do vídeo anterior (1084 quadros a 24 fps, as mesmas 40 composições e 42 cartelas),
para que a legenda e o som continuem sincronizados. Cada segmento pega um trecho de um clipe (com velocidade
própria) ou um quadro parado, e aplica uma câmera 2D por cima (empurra, deriva) para a câmera nunca parar.
Os cortes são escondidos como nas referências: chicote (deslocamento + borrão), clarão ou porta escura.

uso: python montar.py saida.mp4 [--sem-legenda] [--de Q --ate Q]
"""
import json, math, subprocess, sys
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont

D = '/private/tmp/claude-501/s/984110479370/scratchpad/video'
FONTE = '/private/tmp/claude-501/s/984110479370/scratchpad/rel4/web/assets/Futura-Bold.ttf'
W, H, FPS, N = 1080, 1920, 24, 1084

# ---------- segmentos: (a, b, fonte, t0, t1, s0, s1, (x0,y0), (x1,y1), curva) ----------
# fonte "Cxx" = clipe (t0/t1 em segundos da fonte); "Kxx" = quadro parado (t0/t1 ignorados).
# s = escala sobre o "cobrir o quadro"; x,y = deslocamento em px do quadro final.
SEG = [
    # T1 praça: o velho na porta -> grua até o relógio
    (0, 21, 'C01', 0.0, 1.3, 1.04, 1.10, (0, 0), (0, 20), 'lin'),
    (22, 43, 'C01', 1.3, 2.8, 1.10, 1.20, (0, 20), (0, 80), 'in'),
    # T2 sala: de costas no armário, órbita, porta fecha (cortina)
    (44, 71, 'C02', 0.0, 1.6, 1.04, 1.16, (0, 0), (20, 50), 'out'),
    (72, 95, 'C02', 1.6, 2.8, 1.16, 1.30, (20, 50), (30, 90), 'lin'),
    (96, 115, 'C02', 2.8, 4.0, 1.30, 1.40, (30, 90), (-40, 105), 'in'),   # avança até a porta que fecha (cortina)
    # T3 praça
    (116, 138, 'C03', 0.0, 1.0, 1.10, 1.04, (0, -30), (0, 0), 'out'),
    (139, 166, 'K04', 0, 0, 1.02, 1.12, (0, 0), (0, 60), 'lin'),
    (167, 193, 'K05', 0, 0, 1.06, 1.12, (-20, 0), (20, 0), 'out'),
    # T4 praça: a carteira corre, a câmera vira para o prefeito
    (194, 219, 'C03', 1.0, 2.4, 1.04, 1.06, (0, 0), (0, 0), 'out'),
    (220, 250, 'C03', 2.4, 3.95, 1.06, 1.09, (0, 0), (0, 0), 'lin'),
    # T5 praça: por cima do ombro -> órbita -> rosto
    (251, 269, 'C05', 0.0, 1.1, 1.04, 1.064, (0, 0), (0, 0), 'lin'),
    (270, 319, 'C05', 1.95, 4.0, 1.064, 1.12, (0, 0), (0, 0), 'out'),   # o chicote pula a órbita em que o fundo some (src 1,2–1,9 s)
    # T6 o prefeito grita
    (320, 362, 'C06', 0.3, 3.3, 1.05, 1.10, (0, 0), (0, -15), 'out'),
    # T7 os dois entram na torre -> silhueta contra o mostrador
    (363, 422, 'C07', 0.2, 4.7, 1.03, 1.06, (0, 0), (0, 0), 'lin'),
    # T8 "Sem barulho" (quadro) e o armário abrindo visto de dentro
    (423, 450, 'C08b', 0.3, 1.9, 1.04, 1.10, (30, 0), (0, 20), 'out'),   # "Sem barulho": o psiu animado
    (451, 506, 'C08', 0.0, 2.35, 1.36, 1.38, (0, 320), (0, 324), 'lin'),   # escala alta esconde os filhotes no pé do quadro
    # T9 voo pelas engrenagens -> o ninho -> três filhotes (chicote que bate)
    (507, 535, 'C09', 0.45, 2.15, 1.03, 1.05, (0, 0), (0, 0), 'in'),
    (536, 559, 'C09', 2.6, 3.8, 1.04, 1.10, (0, 0), (0, 0), 'out'),    # o chicote esconde a fusão do clipe
    (560, 589, 'C09', 3.8, 5.0, 1.30, 1.36, (0, 60), (0, 70), 'out'),
    # T10 a neta, os dois contando
    (590, 608, 'C10', 0.0, 1.25, 1.04, 1.07, (0, 0), (0, 0), 'out'),
    (609, 631, 'C07', 3.7, 4.7, 1.03, 1.05, (0, 0), (0, 0), 'lin'),   # "os dois sobem": os dois diante do mostrador
    (632, 659, 'C10', 1.9, 4.6, 1.04, 1.09, (0, 0), (0, 0), 'out'),
    # T11 passagem de tempo: mesmo quadro, luz trocada, empurra contínua
    (660, 685, 'C11', 0.3, 1.4, 1.02, 1.05, (0, 0), (0, 10), 'lin'),   # dia 5: os filhotes piam
    (686, 707, 'C1415', 0.2, 1.1, 1.04, 1.04, (0, 0), (0, 0), 'lin'),   # dia 12: os filhotes agitados, câmera parada
    (708, 729, 'C1415', 3.05, 3.95, 1.06, 1.06, (0, 0), (0, 0), 'lin'),   # dia 19: o mesmo clipe já no fim da tarde (o meio fica no corte)
    # T12 o menor vai até a beirada (chicote que bate no "o menor")
    (730, 749, 'C12', 0.0, 0.85, 1.03, 1.04, (0, 0), (0, 0), 'lin'),
    (750, 799, 'C12', 0.9, 3.4, 1.22, 1.26, (-60, 60), (-45, 70), 'out'),
    # "Vai!"
    (800, 818, 'C12b', 0.3, 1.4, 1.06, 1.10, (0, 15), (0, 0), 'out'),  # "Vai!": o grito animado
    # T13 cai, bate as asas, voa
    (819, 892, 'C13', 0.3, 4.4, 1.03, 1.05, (0, 0), (0, 0), 'lin'),
    # T14 a mão dá corda; o mostrador com o pássaro
    (893, 918, 'C14a', 0.5, 2.2, 1.04, 1.08, (0, 0), (0, 20), 'out'),
    (919, 953, 'C14b', 0.3, 2.7, 1.08, 1.04, (0, 0), (0, 0), 'out'),
    # T15 fim de tarde: nucas -> rostos; a praça inteira
    (954, 1018, 'C15a', 0.0, 4.1, 1.03, 1.05, (0, 0), (0, 0), 'lin'),
    (1019, 1083, 'C15b', 0.0, 3.8, 1.06, 1.02, (0, 0), (0, 0), 'out'),
]
# transições nos cortes: quadro do 1º quadro novo -> tipo
TRANS = {
    22: ('empurrao', (0, 1)),        # dentro do mesmo clipe: acelera a grua
    44: ('chicote', (1, 0)), 116: ('cortina', None), 139: ('chicote', (0, -1)), 167: ('chicote', (1, 0)),
    194: ('chicote', (0, 1)), 251: ('chicote', (-1, 0)), 270: ('chicote', (1, 0)), 320: ('chicote', (1, 0)), 363: ('chicote', (-1, 0)),
    423: ('escuro', None), 451: ('chicote', (1, 0)), 536: ('chicote', (0, 1)), 560: ('chicote', (0, -1)), 590: ('chicote', (1, 0)), 609: ('chicote', (-1, 0)), 632: ('chicote', (1, 0)),
    660: ('chicote', (0, 1)), 686: ('corte', None), 708: ('corte', None), 730: ('chicote', (-1, 0)),
    750: ('chicote', (0, -1)), 800: ('chicote', (1, 0)), 819: ('chicote', (0, 1)), 893: ('clarao', None),
    919: ('chicote', (0, -1)), 954: ('clarao', None), 1019: ('chicote', (0, -1)),
}

# o clipe já traz câmera: o movimento 2D por cima entra só em parte (sobre clipe) e quase nada nos quadros parados
POST_CLIPE, POST_QUADRO = 0.3, 0.35
import json
CAPS = json.load(open('/private/tmp/claude-501/s/984110479370/scratchpad/som/work/cartelas_voz.json'))['cartelas']
# o empurrão é câmera: fica nos pontos de imagem originais, não nas cartelas realinhadas à narração
_CARTELAS_INI = [c[0] for c in json.load(open('/private/tmp/claude-501/s/984110479370/scratchpad/rel4/out/cartelas.json'))['cartelas']]

CURVAS = {'lin': lambda t: t, 'in': lambda t: t * t, 'out': lambda t: 1 - (1 - t) ** 3}

RESERVA = {'C11': 'K13', 'C08b': 'K09', 'C12b': 'K17'}   # clipe ainda não chegou -> o quadro-chave parado
_cache = {}
def fonte(nome):
    if nome in _cache:
        return _cache[nome]
    if len(_cache) > 3:
        _cache.pop(next(iter(_cache)))
    import os
    if nome.startswith('C') and not os.path.exists(f'{D}/clips/{nome}.mp4') and nome in RESERVA:
        nome_real = RESERVA[nome]; _cache[nome] = ('img', [cv2.imread(f'{D}/kf/{nome_real}.png')]); return _cache[nome]
    if nome.startswith('C'):
        cap = cv2.VideoCapture(f'{D}/clips/{nome}.mp4'); fr = []
        while True:
            ok, f = cap.read()
            if not ok: break
            fr.append(f)
        _cache[nome] = ('clip', fr)
    else:
        _cache[nome] = ('img', [cv2.imread(f'{D}/kf/{nome}.png')])
    return _cache[nome]

def seg_de(q):
    for s in SEG:
        if s[0] <= q <= s[1]:
            return s
    return SEG[-1]

def quadro_base(q, extra_off=(0, 0), extra_s=1.0):
    a, b, nome, t0, t1, s0, s1, p0, p1, cv = seg_de(q)
    t = 0 if b == a else (q - a) / (b - a)
    e = CURVAS[cv](t)
    tipo, fr = fonte(nome)
    if tipo == 'clip':
        ts = t0 + (t1 - t0) * t
        src = fr[min(len(fr) - 1, max(0, int(round(ts * FPS))))]
    else:
        src = fr[0]
    h, w = src.shape[:2]
    cover = max(W / w, H / h)
    g = POST_CLIPE if tipo == 'clip' else POST_QUADRO
    s = (s0 + (s1 - s0) * e * g) * extra_s * empurrao_cartela(q, a)
    k = cover * s
    ox = p0[0] + (p1[0] - p0[0]) * e * g + extra_off[0]
    oy = p0[1] + (p1[1] - p0[1]) * e * g + extra_off[1]
    M = np.float32([[k, 0, W / 2 - k * w / 2 + ox], [0, k, H / 2 - k * h / 2 + oy]])
    return cv2.warpAffine(src, M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT)

# empurrão curto de câmera em cada cartela nova que cai DENTRO de um plano (sem corte): a referência
# marca a fala com a câmera; sem isso o plano vira uma deriva longa (critério camera.fases.deriva)
EMPURRAO_PCT, EMPURRAO_Q = 2.6, 4
def empurrao_cartela(q, a):
    m = 1.0
    for c in _CARTELAS_INI:
        if a < c <= q:
            u = min(1.0, (q - c + 1) / EMPURRAO_Q)
            m *= 1 + EMPURRAO_PCT / 100 * (u * u * (3 - 2 * u))
    return m

def borrao(img, d, L):
    L = int(L)
    if L < 3: return img
    ker = np.zeros((L, L), np.float32)
    c = (L - 1) / 2
    for i in range(L):
        x = int(round(c + (i - c) * d[0])); y = int(round(c + (i - c) * d[1]))
        ker[y, x] = 1
    ker /= ker.sum()
    return cv2.filter2D(img, -1, ker)

def render(q):
    # transição mais próxima
    for c, (tipo, d) in TRANS.items():
        if tipo == 'chicote' and c - 3 <= q <= c + 2:
            # sai acelerando (3 q) e chega freando (3 q)
            if q < c:
                k = (q - (c - 4)) / 4.0; off = 260 * k * k; L = 70 * k
                img = quadro_base(q, (-d[0] * off, -d[1] * off))
            else:
                k = (q - c) / 3.0; r = (1 - k) ** 2; off = 260 * r; L = 70 * r
                img = quadro_base(q, (d[0] * off, d[1] * off))
            return borrao(img, d, L)
        if tipo == 'empurrao' and c - 2 <= q <= c + 2:
            k = 1 - abs(q - c) / 3.0
            return borrao(quadro_base(q, (0, d[1] * 40 * k)), d, 30 * k)
        if tipo == 'clarao' and c - 2 <= q <= c + 2:
            img = quadro_base(q).astype(np.float32)
            a = [0.35, 0.8, 1.0, 0.6, 0.25][q - (c - 2)]
            return (img * (1 - a) + 255 * a).astype(np.uint8)
        if tipo == 'escuro' and c - 3 <= q <= c + 2:
            img = quadro_base(q).astype(np.float32)
            a = [0.3, 0.65, 0.9, 1.0, 0.7, 0.3][q - (c - 3)]
            return (img * (1 - a)).astype(np.uint8)
        if tipo == 'cortina' and c - 2 <= q <= c + 2:
            k = 1 - abs(q - c) / 3.0
            return borrao(quadro_base(q, (60 * k * (1 if q < c else -1), 0)), (1, 0), 40 * k)
    return quadro_base(q)

def grade(img):
    # a régua das referências: saturação e contraste um pouco abaixo do que o modelo de imagem entrega
    # tira o grão/hachura fina só nas áreas lisas e a 3 px ou mais do traço (a referência é cor lisa limpa);
    # o bilateral não mistura a linha com o fundo, então a largura do traço fica igual à do clipe
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY).astype(np.float32)
    mag = cv2.GaussianBlur(np.hypot(cv2.Sobel(g, cv2.CV_32F, 1, 0), cv2.Sobel(g, cv2.CV_32F, 0, 1)), (0, 0), 2)
    liso = np.clip((90 - mag) / 40, 0, 1)
    longe = cv2.distanceTransform(1 - (g < 90).astype(np.uint8), cv2.DIST_L2, 5)
    liso = (liso * np.clip((longe - 3) / 2, 0, 1))[..., None]
    img = (img * (1 - liso) + cv2.bilateralFilter(img, 9, 25, 7) * liso).astype(np.uint8)
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV).astype(np.float32)
    hsv[..., 1] *= 0.94
    img = cv2.cvtColor(hsv.clip(0, 255).astype(np.uint8), cv2.COLOR_HSV2BGR).astype(np.float32)
    m = img.mean()
    return (m + (img - m) * 0.9).clip(0, 255).astype(np.uint8)

# ---------- legenda (mesma especificação do motor: Futura Bold 73 px, #DAA500, contorno preto 10 px, sombra 5 px) ----------

_fnt = ImageFont.truetype(FONTE, 73)
_cap_cache = {}
def cartela(txt):
    if txt in _cap_cache: return _cap_cache[txt]
    tmp = ImageDraw.Draw(Image.new('RGBA', (10, 10)))
    bb = tmp.textbbox((0, 0), txt, font=_fnt, stroke_width=5)
    w, h = bb[2] - bb[0] + 20, bb[3] - bb[1] + 26
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    x, y = 10 - bb[0], 8 - bb[1]
    d.text((x, y + 5), txt, font=_fnt, fill=(0, 0, 0, 255), stroke_width=5, stroke_fill=(0, 0, 0, 255))
    d.text((x, y), txt, font=_fnt, fill=(0xDA, 0xA5, 0x00, 255), stroke_width=5, stroke_fill=(0, 0, 0, 255))
    _cap_cache[txt] = im
    return im

POP = [(0.83, 0.3), (0.95, 0.6), (1.05, 1.0), (1.02, 1.0)]
def legenda(img, q):
    for a, b, txt, _ in CAPS:
        if a <= q <= b:
            sc, al = POP[q - a] if q - a < len(POP) else (1.0, 1.0)
            c = cartela(txt)
            if sc != 1.0:
                c = c.resize((max(1, int(c.width * sc)), max(1, int(c.height * sc))), Image.LANCZOS)
            arr = np.array(c).astype(np.float32)
            rgb = arr[..., :3][..., ::-1]; alpha = arr[..., 3:4] / 255 * al
            x0 = int(540 - c.width / 2); y0 = int(1534 - c.height / 2)
            reg = img[y0:y0 + c.height, x0:x0 + c.width].astype(np.float32)
            img[y0:y0 + c.height, x0:x0 + c.width] = (reg * (1 - alpha) + rgb * alpha).astype(np.uint8)
            break
    return img

if __name__ == '__main__':
    saida = sys.argv[1]
    sem_leg = '--sem-legenda' in sys.argv
    de = int(sys.argv[sys.argv.index('--de') + 1]) if '--de' in sys.argv else 0
    ate = int(sys.argv[sys.argv.index('--ate') + 1]) if '--ate' in sys.argv else N - 1
    if saida.endswith('.png'):
        img = render(de)
        if not sem_leg: img = legenda(img, de)
        cv2.imwrite(saida, img); sys.exit()
    ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS),
                           '-i', '-', '-c:v', 'libx264', '-crf', '14', '-preset', 'medium', '-pix_fmt', 'yuv420p', saida],
                          stdin=subprocess.PIPE)
    for q in range(de, ate + 1):
        img = grade(render(q))
        if not sem_leg: img = legenda(img, q)
        ff.stdin.write(img.tobytes())
        if q % 100 == 0: print('q', q, flush=True)
    ff.stdin.close(); ff.wait(); print('ok', saida)
