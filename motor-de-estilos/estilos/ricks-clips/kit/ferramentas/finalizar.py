#!/usr/bin/env python3
"""Acabamento e conferência num comando só: do render sem som ao arquivo de entrega conferido.

    python3 finalizar.py PROJETO [--crf 20] [--quadros 16] [--pico -1.0]

Rode dentro do fluxo depois de `node render.mjs video` e do `mixar.py`. Lê `motion.json` (nome), `planos.json`
(quadros), `out/<nome>.mp4` (o mestre sem som) e `som/mix.wav`, e escreve:

    out/<nome>-com-audio.mp4   mestre + som (vídeo copiado, AAC 256k): o arquivo para guardar
    out/<nome>-entrega.mp4     H.264 CRF 20, cores bt709 marcadas: o arquivo para mandar
    out/final-quadros/         quadros espalhados do arquivo de entrega
    out/folha-final.jpg        a folha desses quadros, para você OLHAR antes de entregar
    out/qa.json                o relatório abaixo

O que ele confere no arquivo de entrega (o que vai para o mundo, não o mestre):
  · 1080 × 1920, o fps do motion.json, quadros = "frames" do planos.json, duração = voz aparada (±1 quadro);
  · nenhum trecho preto (≥ 0,1 s) nem congelado (≥ 0,4 s): congelado é defeito, a não ser que o plano peça;
  · loudness integrado perto do alvo do mixar.py (±0,7 LU) e pico REAL ≤ --pico dBTP. A compressão AAC cria picos
    entre amostras que o limitador do mixar.py não vê (a torrada saiu a −0,9 dBTP de uma mixagem a −1,5 dBFS):
    se passar, ele baixa o som inteiro com UM ganho linear e codifica de novo, o que preserva a relação
    voz/cama/efeitos.

Sai com código 1 se algo falhou, e diz o quê. Só precisa de ffmpeg/ffprobe e Pillow (para a folha); roda igual no Mac,
no Linux e no Windows.
"""
import argparse, glob, json, os, re, shutil, subprocess, sys

AQUI = os.path.dirname(os.path.abspath(__file__))


def rodar(cmd, **k):
    return subprocess.run(cmd, capture_output=True, text=True, **k)


def sonda(arq):
    r = rodar(['ffprobe', '-v', 'error', '-print_format', 'json', '-show_format', '-show_streams', '-count_frames', arq])
    return json.loads(r.stdout)


def loudness(arq):
    """Loudness integrado (LUFS) e pico real (dBTP) do áudio do arquivo."""
    r = rodar(['ffmpeg', '-hide_banner', '-nostats', '-i', arq, '-map', '0:a:0', '-af', 'ebur128=peak=true', '-f', 'null', '-'])
    resumo = r.stderr[r.stderr.rfind('Summary:'):]
    i = re.search(r'I:\s+(-?[\d.]+) LUFS', resumo); p = re.search(r'Peak:\s+(-?[\d.]+|-inf) dBFS', resumo)
    return (float(i.group(1)) if i else None), (float(p.group(1)) if p and p.group(1) != '-inf' else None)


def juntar(video, mix, saida, ganho_db=0.0):
    af = f'volume={ganho_db:.2f}dB,apad' if ganho_db else 'apad'
    r = rodar(['ffmpeg', '-v', 'error', '-y', '-i', video, '-i', mix, '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy',
               '-c:a', 'aac', '-b:a', '256k', '-ar', '44100', '-af', af, '-shortest', '-movflags', '+faststart', saida])
    if r.returncode: sys.exit('ffmpeg falhou ao juntar o som:\n' + r.stderr)


def entregar(com_audio, saida, crf):
    r = rodar(['ffmpeg', '-v', 'error', '-y', '-i', com_audio, '-c:v', 'libx264', '-crf', str(crf), '-preset', 'slow',
               '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
               '-color_range', 'tv', '-c:a', 'copy', '-movflags', '+faststart', saida])
    if r.returncode: sys.exit('ffmpeg falhou na cópia de entrega:\n' + r.stderr)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('projeto')
    ap.add_argument('--crf', type=int, default=20)
    ap.add_argument('--quadros', type=int, default=16, help='quantos quadros na folha final')
    ap.add_argument('--pico', type=float, default=-1.0, help='pico real máximo do arquivo de entrega, em dBTP')
    a = ap.parse_args()
    P = os.path.abspath(a.projeto)
    cfg = json.load(open(os.path.join(P, 'motion.json'), encoding='utf-8'))
    doc = json.load(open(os.path.join(P, 'planos.json'), encoding='utf-8'))
    nome, fps = cfg.get('nome', 'short'), int(cfg.get('fps', 30))
    out = os.path.join(P, 'out')
    mestre, mix, voz = os.path.join(out, f'{nome}.mp4'), os.path.join(P, 'som', 'mix.wav'), os.path.join(P, 'som', 'voz.wav')
    for f, de in [(mestre, 'node render.mjs video'), (mix, 'python3 mixar.py som/voz.wav .')]:
        if not os.path.exists(f): sys.exit(f'falta {os.path.relpath(f, P)}: rode antes `{de}`')
    if os.path.getmtime(mix) < os.path.getmtime(os.path.join(P, 'planos.json')):
        print('atenção: o planos.json mudou depois do mix.wav; se o tempo mudou, refaça som.py e mixar.py')
    com_audio, entrega = os.path.join(out, f'{nome}-com-audio.mp4'), os.path.join(out, f'{nome}-entrega.mp4')
    mixq = json.load(open(os.path.join(P, 'som', 'mix.json'), encoding='utf-8')) if os.path.exists(os.path.join(P, 'som', 'mix.json')) else {}
    alvo_lufs = mixq.get('lufs', -16.0)

    # 1 · som + vídeo, cópia de entrega, e o pico real depois da compressão (com um ganho linear, se precisar)
    # (a entrega copia o mesmo AAC, então o pico se mede no com-audio, antes da codificação lenta do vídeo)
    ganho = 0.0
    for tentativa in range(3):
        juntar(mestre, mix, com_audio, ganho)
        lufs, pico = loudness(com_audio)
        if pico is None or pico <= a.pico or tentativa == 2:
            break
        ganho -= (pico - a.pico) + 0.2
        print(f'pico real {pico:+.1f} dBTP acima de {a.pico:+.1f}: som inteiro {ganho:+.1f} dB (um ganho linear) e de novo')
    entregar(com_audio, entrega, a.crf)
    lufs, pico = loudness(entrega)

    # 2 · conferências
    falhas, avisos = [], []
    s = sonda(entrega)
    v = next(x for x in s['streams'] if x['codec_type'] == 'video')
    n = int(v.get('nb_read_frames') or v.get('nb_frames') or 0)
    num, den = (int(x) for x in v['r_frame_rate'].split('/'))
    dur = float(s['format']['duration'])
    if (int(v['width']), int(v['height'])) != (int(cfg.get('largura', 1080)), int(cfg.get('altura', 1920))):
        falhas.append(f"tamanho {v['width']}×{v['height']}")
    if abs(num / den - fps) > 0.01: falhas.append(f'fps {num / den:.2f}, motion.json pede {fps}')
    if n != doc.get('frames'): falhas.append(f"{n} quadros no vídeo, {doc.get('frames')} no planos.json")
    if os.path.exists(voz):
        dv = float(sonda(voz)['format']['duration'])
        if abs(n / fps - dv) > 1.0 / fps + 1e-3: falhas.append(f'vídeo {n / fps:.2f} s, voz aparada {dv:.2f} s')
    r = rodar(['ffmpeg', '-hide_banner', '-nostats', '-i', entrega, '-an', '-vf', 'blackdetect=d=0.1,freezedetect=n=0.003:d=0.4', '-f', 'null', '-'])
    pretos = re.findall(r'black_start:([\d.]+) black_end:([\d.]+)', r.stderr)
    congelados = re.findall(r'freeze_start: ([\d.]+)', r.stderr)
    fins = re.findall(r'freeze_end: ([\d.]+)', r.stderr)
    for b0, b1 in pretos: falhas.append(f'preto de {float(b0):.2f} a {float(b1):.2f} s')
    for i, c0 in enumerate(congelados):
        c1 = fins[i] if i < len(fins) else f'{dur:.2f}'
        falhas.append(f'congelado de {float(c0):.2f} a {float(c1):.2f} s (se o plano pediu, ignore)')
    # quadro quase parado por 4+ quadros (a câmera deriva e o boneco respira: nada deveria ficar imóvel). Só aviso:
    # um susto congelado de propósito ou um letreiro podem pedir; o resto é estação sem deriva ou ação esquecida.
    r = rodar(['ffmpeg', '-hide_banner', '-nostats', '-i', entrega, '-an', '-vf', f'freezedetect=n=0.0008:d={4 / fps:.3f}', '-f', 'null', '-'])
    ini, fim = re.findall(r'freeze_start: ([\d.]+)', r.stderr), re.findall(r'freeze_end: ([\d.]+)', r.stderr)
    ja = [(float(c0), float(fins[i]) if i < len(fins) else dur) for i, c0 in enumerate(congelados)]
    for i, c0 in enumerate(ini):
        c0, c1 = float(c0), (float(fim[i]) if i < len(fim) else dur)
        if not any(a0 - 1e-3 <= c0 <= a1 + 1e-3 for a0, a1 in ja):        # o congelado longo já entrou como falha
            avisos.append(f'quase parado de {c0:.2f} a {c1:.2f} s ({round((c1 - c0) * fps)} q): falta deriva ou vida ali?')
    if lufs is None: falhas.append('não consegui medir o loudness')
    elif abs(lufs - alvo_lufs) > 0.7: avisos.append(f'loudness {lufs:.1f} LUFS, alvo {alvo_lufs:.1f}')
    if pico is not None and pico > a.pico: falhas.append(f'pico real {pico:+.1f} dBTP acima de {a.pico:+.1f}')

    # 3 · folha final: quadros espalhados do ARQUIVO DE ENTREGA (é ele que a pessoa vê)
    qd = os.path.join(out, 'final-quadros'); shutil.rmtree(qd, ignore_errors=True); os.makedirs(qd)
    k = max(2, a.quadros)
    for i in range(k):
        f = round(i * (n - 1) / (k - 1))
        rodar(['ffmpeg', '-v', 'error', '-y', '-i', entrega, '-vf', f'select=eq(n\\,{f})', '-frames:v', '1', os.path.join(qd, f'q{f:04d}.jpg')])
    rodar([sys.executable, os.path.join(AQUI, 'folha.py'), qd, '--saida', os.path.join(out, 'folha-final.jpg'), '--colunas', '8', '--altura', '400', '--max', str(k)])

    rel = {'entrega': os.path.relpath(entrega, P), 'mestre_com_audio': os.path.relpath(com_audio, P), 'quadros': n, 'duracao_s': round(dur, 3),
           'lufs': lufs, 'pico_real_dbtp': pico, 'ganho_aplicado_db': round(ganho, 2), 'mb': round(os.path.getsize(entrega) / 1e6, 1),
           'falhas': falhas, 'avisos': avisos, 'folha': 'out/folha-final.jpg'}
    json.dump(rel, open(os.path.join(out, 'qa.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(f"entrega   {rel['entrega']} · {n} quadros · {dur:.2f} s · {rel['mb']} MB")
    print(f"som       {lufs} LUFS · pico real {pico} dBTP" + (f' · ganho {ganho:+.1f} dB' if ganho else ''))
    for x in avisos: print('aviso    ', x)
    for x in falhas: print('FALHA    ', x)
    print('folha     out/folha-final.jpg  ← olhe antes de entregar')
    print('QA OK' if not falhas else f'QA COM {len(falhas)} FALHA(S)')
    sys.exit(1 if falhas else 0)


if __name__ == '__main__':
    main()
