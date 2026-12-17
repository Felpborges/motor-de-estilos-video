# Rota ilustrada: quadro desenhado → clipe animado → montagem

*Criada em 15/12/2026 com o vídeo "O relógio da praça" (45 s, só legenda). Estado: **em teste**, esperando o
olhar do autor. O vídeo-teste e os arquivos dele não acompanham o pacote; os prompts que funcionaram estão abaixo.*

## Por que existe

O motor 3D (three.js com o elenco riggado) passou no aceite com 52 de 53 medidas e foi reprovado pelo autor:
"muito longe MESMO do original". A régua media a gramática (câmera, cor média, legenda, som) e não via o
desenho. A rota ilustrada troca o motor: cada plano nasce como um quadro DESENHADO por um modelo de imagem, vira
um clipe curto num modelo de vídeo, e a montagem em Python põe por cima a câmera, os cortes escondidos, a
legenda e o som, na linha do tempo medida.

| | motor 3D | rota ilustrada (1ª) | 5 referências |
|---|---|---|---|
| traço (fração de tinta) | 0,078 | 0,105 | 0,038–0,079 |
| bordas | 0,039 | 0,088 | 0,039–0,068 |
| área lisa | **0,745** (plástico) | **0,429** (hachura demais) | 0,531–0,606 |
| aceite de gramática | 52/53 | 50/53 | 66/66 cada |

Leitura: o 3D tinha cor chapada demais e pouco desenho; a 1ª rota ilustrada tem o desenho certo de família
(traço de nanquim, sombra colorida, paleta) mas linha e hachura demais. O próximo ajuste é no prompt do quadro
(ver "Ajuste pendente").

## O caminho, passo a passo

### 1. Quadros-chave (um por composição, ou dois quando o clipe precisa de fim marcado)

- **Modelo:** GPT Image 2.6 (`model: auto` no Higgsfield), 9:16, `quality: high`, `resolution: 2k`, ~2,4 créditos.
- **Referências** (`medias`, papel `image_references`): o quadro-âncora de estilo aprovado (`kit/elenco/ancora-de-estilo.png`)
  + a folha do elenco 2D do personagem em cena (`kit/elenco/corte_<nome>.png`: o elenco aprovado não muda).
  Suba os dois uma vez na plataforma; depois, o id da mídia ou de uma geração anterior serve como referência.
- **Prompt de estilo v4** (vai inteiro em todo quadro, depois da cena; testado em 15/12, ver "Ajuste testado"):
  STYLE: clean 2D cel animation frame. Flat cel colours with hard-edged flat shadow shapes and no gradients, thick
  confident black ink outlines around every shape, VERY FEW interior lines. No hatching, no texture strokes, no wood
  grain, no paper grain, no noise: every surface (wood, metal, wall, cloth, skin, hair) is one clean plain flat colour
  plus one flat shadow shape. [rosto: only a few bold wrinkle lines] Large calm areas of plain flat colour cover most
  of the frame; background simpler than the foreground; limited palette. No airbrush, no bloom, no 3D look. No text.
- Na lista das imagens, a âncora de estilo entra como "the colours, black outlines and flat shadow shapes to match —
  but NOT its texture or hatching". Sem isso o modelo copia a hachura da âncora.
- **Nunca peça "paper grain".** As referências medem grão zero; o grão sozinho derrubava a área lisa do quadro de
  0,43 para 0,26. O prompt antigo (v3, com grão e "ink strokes only where they matter") deu quadros de área lisa
  0,17–0,38; o v4 deu 0,63–0,72.
- **Trave o enquadramento** na descrição da cena (tamanho do assunto no quadro). Com o estilo novo, o ninho saiu
  mais aberto que o antigo.
- Gere em lote (`generate_image_batch`), monte uma folha de contato e olhe cada um antes de animar: identidade do
  personagem, texto falso no mundo, mãos.

### 2. Clipes

- **Modelo:** Seedance 2.5 (`model: auto`), `mode: omni_reference`, `start_image` = o quadro-chave, 720p,
  `generate_audio: false`. Sai 720×1280 a 24 q/s. **4 s = 28 créditos, 5 s = 35.** Não use 480p: a escala de
  2,25× até 1080 amolece o traço.
- `end_image` quando o plano precisa terminar num desenho exato (porta fechando, filhote na beirada) ou para
  **passagem de tempo**: um clipe só do dia 12 ao dia 19 (start = ninho do dia 12, end = ninho do dia 19), e a
  montagem usa o começo numa cartela e o fim na outra, com o meio escondido no corte seco entre elas.
- **Trava de estilo** (abre todo prompt de clipe): Hand-drawn 2D animation. The clip opens exactly on the start
  image and keeps its exact drawing style the whole time: flat cel colours, hard-edged flat shadow shapes, thick
  black ink outlines, subtle paper grain. Never 3D, no soft shading or gradients; line work stays stable, no
  morphing; the characters keep their exact design. No text, no captions, no new characters.
- Na trava de estilo dos clipes, use o mesmo vocabulário do v4: "very few interior lines, no hatching, no texture,
  no grain".
- Depois: uma linha de câmera e uma de ação.
  - **Plano de personagem:** "Camera: locked off, it does not move" e ação ampla e contínua (gesto de corpo inteiro,
    cabeça que vira, asas batendo). "Slow", "subtle" e "barely" deixam os personagens quase parados.
  - **A ação continua a pose do quadro.** Se o quadro já mostra o dedo na boca e o prompt pede "presses his finger to
    his lips", o clipe abaixa a mão e refaz o gesto. Escreva "keeps the finger on his lips and…".
  - **A câmera que anda fica para os planos de câmera** (grua, órbita, revelação). Nesses, a ação do personagem é
    pequena.
- Para cada clipe, `kit/ilustrado/folha_clipe.py folha.jpg C01 C02 …` (8 quadros por clipe, uma linha cada) e
  procure os defeitos da lista abaixo antes de montar.

### 3. Montagem (`kit/ilustrado/montar.py`)

- **Mantém a linha do tempo**: as composições e as cartelas do `TOMADAS.md` (ou do motor) ficam onde estão, então a
  legenda e a mistura de som servem sem mudar.
- `SEG`: `(a, b, fonte, t0, t1, s0, s1, (x0, y0), (x1, y1), curva)` por segmento. A fonte é um clipe (`Cxx`, trecho
  t0–t1 em segundos, com a velocidade que couber) ou um quadro parado (`Kxx`). Um clipe pode ser usado em vários
  segmentos e em trechos fora de ordem.
- **O gesto tem de ser rápido.** Na referência um gesto dura 3–10 quadros; no Seedance, 1–2 s. Nos planos de
  personagem, ponha o gesto INTEIRO do clipe dentro da cartela: 2,2× a 2,8× (um clipe de 4 s numa cartela de 1,1–1,8
  s). Medido em 15/12: o resíduo local do plano foi de 0,6–2,4 (gesto lento) para 3,0–14,1 (acelerado), e a mediana
  da referência nos planos parados é 15. Usar só 1,2 s do clipe na velocidade normal quase não muda nada.
- **A câmera do clipe já anda.** O movimento 2D por cima entra a 30 % nos clipes e 35 % nos quadros parados; sem
  isso a câmera passou da faixa (velocidade p50 5,9 contra 2,5–3,4).
- **Empurrão de cartela:** cada cartela nova que cai DENTRO de um plano dá um empurrão de 2,6 % em 4 quadros. Sem
  ele a câmera fica em derivas longas (`camera.fases.deriva.quadros_mediana` 10–11,5 contra 4,25–9,25).
- `TRANS`: chicote (sai 3 q, chega 3 q, deslocamento 260 px e borrão na direção), empurrão, clarão, porta escura,
  cortina, corte. Chicote com chegada de 4 q deixava a câmera acima de 4 px/q em 48 % do tempo (teto 47,7 %).
- **Limpeza de grão:** bilateral (9, 25, 7) só nas áreas lisas (gradiente < 90) e a 3 px ou mais do traço. O
  borrão gaussiano engrossava a linha (`traco.por_tomada` reprovou) e ainda baixava a área lisa, porque espalha a
  borda.
- **Grade:** saturação × 0,94 e contraste × 0,9 em volta da média. O modelo de imagem entrega um pouco acima das
  referências (`grade.sat.p10` e `grade.contraste.p10` reprovaram antes disso).
- Legenda: a mesma especificação do motor (Futura Bold 73 px `#DAA500`, contorno, sombra 5 px, entrada em 4 q).
- `RESERVA`: enquanto um clipe não chega, o segmento usa o quadro-chave parado (dá para medir a montagem antes).
- Render: 1084 quadros em ~25 s numa máquina de 16 GB, direto para o ffmpeg (libx264 CRF 14). Depois junte o som.

### 4. Testes (os dois obrigatórios)

```
python3 -I kit/ferramentas/aceite.py out/<nome>-entrega.mp4 out/aceite kit/referencia/medidas_estilo.json --sem-som --transcricao=work/transcricao_cartelas.json
python3 -I kit/ferramentas/criterio_desenho.py out/<nome>-entrega.mp4 kit/referencia/medidas_desenho.json --saida out/criterio_desenho.md
```

### 5. Som e narração

- **Som nunca sintetizado.** Use efeitos reais de biblioteca (Epidemic Sound) e uma cama gerada e medida.
- **Narração:** voz sintética do ElevenLabs pelo Higgsfield, com o encaixe na imagem e as legendas realinhadas à fala.
- **Como fazer:** `som.md` §6 e `roteiro-e-voz.md` §7.
- **Referência:** no vídeo-teste do relógio O teste de aceite passou em todas as medidas de som e de fala; custou 37 créditos.
- **Ordem:**
  1. trave a imagem;
  2. monte a voz e transcreva;
  3. realinhe as cartelas;
  4. renderize de novo;
  5. mixe e rode o aceite com `--faixas` e `--transcricao`.

## Defeitos dos clipes e como cada um foi resolvido

| Defeito | Onde apareceu | Saída |
|---|---|---|
| Identidade deriva (óculos que ele não usa, outro rosto no fim) | relojoeiro de costas no armário | refazer com a folha do elenco + o quadro de estilo em `image_references` e "NO glasses" no prompt (28 créditos) |
| Fusão no meio do clipe (engrenagem vira ninho) | revelação do ninho | partir o segmento e pôr um chicote na cartela "um ninho" |
| Corte seco dentro do clipe (aos 1,79 s) | "todo dia, os dois sobem" | partir o segmento no corte e usar outro plano no meio |
| Órbita em que o fundo some (1,2–1,9 s) | close do relojoeiro "desse relógio" | chicote que pula o trecho |
| Revelação antecipada no pé do quadro (filhotes roxos) | armário abrindo | escala 1,36–1,44 e deslocamento para baixo |
| Grua que não chega ao alvo | abertura na praça | empurrão 2D por cima no segundo segmento |
| Quadro parado = plano morto | dias 12 e 19 do ninho | animar (um clipe só com start e end) |

## Custo (relógio, 45 s, 40 composições)

- 26 quadros-chave e 21 clipes de 4–5 s: **680 créditos** (4901,36 → 4221,24), mais 66,7 no teste que validou o
  estilo antes.
- Para um vídeo de 85–105 s, conte ~1.300–1.500 créditos com uma rodada de refação.

## O que falhou no 1º vídeo (15/12/2026) e o ajuste testado

1. **Área lisa (critério de desenho):** 0,429 contra 0,457–0,680, por hachura e linha demais (madeira, engrenagens,
   rugas). A limpeza do grão na montagem não resolve, porque as linhas são desenho.
2. **Movimento local (`camera.residuo_local_mediana_px`):** 2,99 contra 3,36–9,48. Nas referências, 35–72 % dos
   planos de câmera parada têm algo se mexendo forte (resíduo > 5 px); nos nossos, 2–3 %. Não é ruído de codec:
   comprimido como no YouTube (2,5 Mbps), o valor foi de 3,09 a 3,20.

**Ajuste testado em 3 planos** (prefeito, "psiu", ninho do dia 5; 90 créditos; fora do pacote), com o prompt v4 do passo 1, a câmera travada e a ação
ampla do passo 2, e o gesto acelerado do passo 3:

| | antes | agora |
|---|---|---|
| área lisa do quadro | 0,23–0,32 | 0,63–0,72 |
| área lisa do clipe | 0,33–0,36 | 0,50–0,65 |
| resíduo local do plano no vídeo (gesto acelerado) | 0,58–2,40 | 2,97–14,06 |
| planos parados vivos, vídeo inteiro (só 3 de 40 trocados) | 2 % | 14 % |

As duas causas têm correção medida. **Falta refazer o vídeo inteiro** com elas e confirmar nas duas réguas.
Antes de animar, meça cada quadro-chave (`criterio_desenho.medir`): meta de área lisa ≥ 0,50 por quadro.
