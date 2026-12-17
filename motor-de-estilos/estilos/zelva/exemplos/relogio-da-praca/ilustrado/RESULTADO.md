# Teste da rota ilustrada (15/12/2026)

Motivo: o vídeo do motor 3D passou na régua (52 de 53), mas o autor o achou "muito longe MESMO do original".
A régua mede a gramática (câmera, cor média, legenda, som), não o desenho. Este teste troca o meio:
quadro desenhado por IA a partir das folhas 2D aprovadas do elenco, depois animado.

## Caminho (Higgsfield, 66,7 créditos no total)

| passo | modelo | o que mudou | custo |
|---|---|---|---|
| v1: 4 quadros | GPT Image 2.6, 9:16, high, 2k | folha do elenco + 1 quadro de referência (sem legenda) só como guia de traço | 8 |
| v2: redesenho | idem, v1 como base | "cor chapada, sombra recortada, nanquim, sem degradê/brilho" | 8 |
| v3: simplificação | idem, v2 como base | menos objetos, formas grandes, áreas lisas | 4 (2 quadros) |
| clipe | Seedance 2.5, omni_reference, start_image = v3, 5 s, 720p, sem áudio | push-in, piscada, boca fecha | ~47 |

## Medidas (quadro sem a faixa da legenda, 540×960)

| | traço (px escuros) | bordas | área lisa | saturação |
|---|---|---|---|---|
| referências (60 q) | 0,048 | 0,062 | 0,58 | 0,48 |
| motor 3D (40 q) | 0,075 | 0,042 | 0,76 | 0,39 |
| ilustrado v1 | 0,132 | 0,135 | 0,13 | 0,44 |
| ilustrado v2 | 0,238 | 0,143 | 0,23 | 0,42 |
| ilustrado v3 (praça / relojoeiro) | 0,144 / 0,108 | 0,097 / 0,081 | 0,32 / 0,36 | 0,49 / 0,47 |

Câmera (fluxo óptico, px/q em 1080): referência 8–20 s mediana 2,9, p90 15; clipe novo mediana 1,1, p90 1,6.
O clipe é um plano só e lento; a referência corta e chicoteia entre composições. Isso se resolve na montagem
(cortar cada clipe em composições de 1,1–1,5 s e pedir movimentos mais rápidos no prompt), não no desenho.

## Veredito

- O desenho chegou à família da referência (cor chapada, sombra cobalto, pele salmão, rugas em nanquim).
- O clipe manteve o estilo: traço estável, rosto sem deformar, piscada e boca atuando.
- Ainda falta: fundo com profundidade (a referência desfoca o fundo e tem luz de contorno), traço do rosto
  mais fino e menos "barba por fazer", e a câmera rápida entre composições.
- Prompts e quadros: `quadros/` (q = v1, r = v2, s = v3); comparações: `comparacao*.jpg`, `lado_a_lado_movimento.mp4`.

---

## Vídeo completo (15/12/2026)

Pasta `video-completo/`: `relogio-da-praca-ilustrado.mp4` (45 s, 1080×1920, 24 q/s, com a mistura de som do
vídeo 3D, que serviu sem mudar porque a linha do tempo é a mesma), 26 quadros-chave, 21 clipes, `montar.py`,
`prompts_higgsfield.json` (todo prompt e job id da sessão), `jobs_kf.json`, `jobs_clips.json`, a prancha e a
comparação com a referência e com o 3D.

- Custo: 680 créditos (4901,36 → 4221,24).
- Aceite de gramática: 50 de 53. Falha só o movimento local nos planos de câmera parada: 2,99 contra 3,36–9,48.
  Os personagens das referências se mexem mais. Não é ruído de compressão: comprimido como no YouTube, o valor
  vai só a 3,20.
- Critério de desenho (por vídeo, contra as 5): REPROVADO na área lisa, 0,429 contra 0,457–0,680, por hachura e
  linha demais. Traço (0,105) e bordas (0,088) ficam dentro da margem, mas acima das 5. O 3D reprovava pelo lado
  oposto (0,745, liso demais).
- O método inteiro, os defeitos de cada clipe e o ajuste pendente estão na skill: `references/rota-ilustrada.md`.

## Som refeito e narração (15/12/2026)

O autor reprovou o som sintetizado ("os sons estão péssimos") e pediu narração com uma voz que não fosse a dele.
Detalhes em `video-completo/som-v2/LEIA-ME.md`.

**Arquivo:** `video-completo/som-v2/relogio-da-praca-narrado.mp4`.

**O que mudou:**
- **Narração:** narrador Orion e personagens com vozes próprias, todas do ElevenLabs v4.
- **Efeitos:** 56, de 20 faixas reais do Epidemic Sound.
- **Trilha:** ElevenLabs Music.
- **Legendas:** realinhadas à fala.

**Aceite: 62 de 66.** Todo o som e toda a fala passam. Seguem as duas falhas de imagem que já existiam:
- resíduo de câmera;
- área lisa.

**Custo:** 37 créditos.
