# Estilo Ricks Clips: ideia → roteiro → narração → MP4 pronto

Short vertical animado de curiosidade com reviravolta. Oferece 10 ideias, escreve o roteiro e transforma a narração
do usuário num MP4 final com legenda, trilha e efeitos.

**O visual:** bonequinho 2D de cabeça redonda e corpo de feijão (um cartão desenhado em canvas que gira só no eixo
vertical para encarar a câmera), dentro de um cenário 3D de primitivas com textura pintada à mão e traço escuro nas
bordas. Palco iluminado num cômodo escuro por uma lâmpada desenhada, com halo e cone. A câmera viaja dentro do
cenário (imagem nova a cada ~1,6 s), os planos trocam por fusão de 7 quadros a cada 3 a 5 s e a legenda é branca e
grossa, de 1 a 3 palavras. Saída 1080×1920, 30 q/s, exatamente a duração da voz. A voz do usuário não é alterada.

**Provado em:** uma réplica de estudo de 39 s (9 planos), aprovada depois de 4 rodadas de correção, e o vídeo
original da torrada. O modelo do kit já abre renderizando uma demonstração de 5 s. O estudo dos 5 vídeos de
referência está em `estudo/` (roteiros com a função de cada frase, câmera, som, legenda e medidas por vídeo).

**Guias:** o detalhe e os números de cada etapa estão em `references/` (`GUIA-COMPLETO.md` é o passo a passo longo).

## Regras

- História, personagens e planos são sempre originais. Nunca refaça o vídeo de outro criador plano a plano.
- Pessoa viva real não vira personagem nem alvo de piada. Mascote ou logo de marca, nunca. Figura histórica morta
  pode, com franqueza sobre o que é lenda.
- A legenda queimada faz parte do estilo e vai por padrão. Texto dentro do mundo (placa, caderno) lê certo, nunca
  espelhado.
- A voz não se corta, não se estica, não se retima. Cada reação de rosto cai 0 a 3 quadros antes da palavra.
- Projeto fora de pasta sincronizada (iCloud, OneDrive, Dropbox). Um processo pesado por vez, pela fila
  (`kit/ferramentas/fila.py -- <comando>`).
- Mantenha a lista de tarefas. **Prévia de 15 s antes do vídeo completo** (Etapa 4.7).

## Etapa 1: Entrada (sempre primeiro)

Se já veio o arquivo de voz, vá para a Etapa 4 (com o roteiro, se houver: ele deixa a legenda exata). Senão,
pergunte uma vez: **"De onde a gente parte?"**
- **Narração pronta:** peça o arquivo (wav, mp3, m4a) e o texto do roteiro.
- **Tenho o roteiro, falta a voz:** ajuste pela Etapa 3, devolva com as dicas de gravação e peça o arquivo.
- **Quero ideias e roteiro:** Etapa 2. Pergunte a duração se não disse: o padrão é **40 a 60 s**; 20 a 35 s é aceito.

## Etapa 2: 10 ideias

Exatamente 10, numeradas, da mais forte para a mais fraca, numa resposta só. Peça um número (ou "mais"). Cada uma:
- **Título** de 5 a 7 palavras;
- **Gancho:** a 1ª frase exata, 10 a 16 palavras, com o objeto e um número ou ameaça;
- **Objeto-herói** que atravessa a história e **quem duvida** (ou o "você" na cena);
- **A virada** em 1 linha e a **causa** em palavras de casa;
- **A imagem final** (física, não uma conclusão);
- **Por que anima bem:** 3 momentos visuais;
- **Verdade, lenda ou disputado**, com 1 ou 2 fontes.

Diga qual você faria e por quê. Só entra tema que passa em 4 dos 6 itens do filtro de impacto
(`references/impacto-e-estilo.md` §2). Uma busca na web por ideia antes de oferecer. Nada gráfico, nada político.

## Etapa 3: Roteiro

Só a narração, a **3,0 palavras por segundo** (40 s ≈ 120 palavras, 60 s ≈ 180), na planta medida:

| Tempo | O que acontece |
|---|---|
| **Gancho** | a 1ª frase, sem preparação, com o objeto e um número ou ameaça; o quadro 0 já mostra isso |
| **Chão** | 1 a 2 frases: quando, onde, quem, um detalhe concreto |
| **Escada** | 2 a 4 batidas, cada uma maior; alguém duvida ou debocha |
| **Virada** | "Mas…", "Acontece que…": a causa invisível, com uma analogia de casa |
| **Imagem final** | curta, física, irônica, e são as últimas palavras (sem CTA, sem moral) |

Gancho "E se" quando pedido (`impacto-e-estilo.md` §3). Frases de 8 a 16 palavras, números por extenso na fala.
Número ou sigla usa `[mostrado|falado]`: `[1831|mil oitocentos e trinta e um]`.

Devolva: o roteiro num bloco copiável (palavras e duração estimada), um parágrafo com o plano visual, as dicas de
gravação (uma voz só, calorosa, pausas nos fins de frase, sem música, wav ou mp3) e o pedido: "Grava (ou gera) a
narração e me manda que eu faço o vídeo inteiro."

## Etapa 4: Construir o vídeo

Daqui em diante, sem parar, menos na prévia de 15 s (4.7). Só pergunte se a voz e o roteiro não baterem.

### 4.0 O kit

`<estilo>` = a pasta deste arquivo (`~/.claude/skills/motor-de-estilos/estilos/ricks-clips`). O kit é só leitura.

```bash
python3 <estilo>/kit/ferramentas/novo_projeto.py ~/shorts/<slug> --nome <slug>
cd ~/shorts/<slug> && npm install
node render.mjs at 0.5 3.5        # tem de renderizar 2 quadros em out/teste/
```

Requisitos: Node ≥ 22.12, Chrome ou Edge, ffmpeg, Python 3 com numpy, opencv-python, Pillow, soundfile, pyloudnorm
e faster-whisper (opcional). No Windows, `py` no lugar de `python3`. Copie a voz para `som/narracao.<ext>` e o
roteiro final para `roteiro.txt`.

### 4.1 Tempo (trava o relógio)

```bash
python3 <estilo>/kit/ferramentas/tempo.py som/narracao.m4a . --roteiro roteiro.txt --idioma pt
```

Sai `som/voz.wav` (1ª palavra em 0,00 s), `tempo.json` (palavras, frases, cartelas) e `planos.json` com um plano
por frase, já com a luz aprovada. Confira: ~3,0 palavras/s e pausas nos fins de frase. Mudou a voz depois de
animar: `trocar_voz.py` (`references/GUIA-COMPLETO.md` B3).

### 4.2 Acervo e elenco

O acervo vem primeiro: `kit/acervo/ACERVO.md` (personagens, cenários e objetos prontos, com foto). Use a peça
como está → varie pelas opções → só então desenhe a nova, no formato do acervo. O herói da casa é o bonequinho
aprovado (cabelo-capacete castanho, camisa azul). Personagem novo varia cor, cabelo e roupa sem sair da cartilha do
rosto (`references/personagens.md`). Depois: `node render.mjs ficha` (régua do corpo e câmera do close).

### 4.3 Plano (`PLANO.md` antes de qualquer código)

Uma linha por plano: quadros, palavras, função na história, cenário, luz, tamanho, estações de câmera, quem está em
cena com que expressão, efeitos e deixa de som.
- **Três relógios:** plano a cada 3 a 5 s, estação de câmera a cada 1,5 a 1,8 s, cartela a cada ~0,35 s.
- **O quadro 0 já é o gancho**, em ação. Ilustre literalmente cada substantivo forte no quadro em que é dito.
- **O objeto se comporta como coisa de verdade:** aparece antes de ser usado e fica onde foi largado.
- **A luz conta a história:** situação na luz-base; passado em `forno`; explicação em `diagrama`; perda em `frio`;
  payoff de volta à base, mais quente (`references/mundo-e-luz.md` §5.5).
- **Composição 9:16:** cabeça entre 40 e 60 % da altura; a faixa de 68 a 73 % é da legenda.
- Fusão de 7 quadros entre planos; salto de tempo com `"entrada": {"tipo": "clarao"}`.

### 4.4 Mundo (`src/historia.js › montar(K)`)

Cada cenário é um `THREE.Group`. Ferramentas: `manchar` e `lapis` (pintar à mão), `paredePintada`, `lambri`,
`lampada`, `penumbra`, `semFundo`, **`pousar(obj, x, y, z)`** para tudo que fica em pé, e `contornar(grupo, 3)`
sempre por último. O que fica em cima de um móvel é filho dele. 3 a 5 camadas de profundidade.

### 4.5 Ação e câmera (`PLANOS`, `planos.json`)

- Cada plano é uma função pura do quadro: reponha o estado-base no começo; estados discretos pelo quadro inteiro.
- `m.ator(nome, pose)` já soma piscada e respiração. Braço que aponta usa `gesto(F, f0)` (recua 3 q, vai em 7,
  passa do ponto, assenta em 4). Troca de expressão 0 a 3 q antes da palavra.
- Câmera por `estacoes` (`az`, `el`, `dist`, `alvo`, `fov`), com `deriva` e `viagem`; `"por"` para contornar.
- Nunca `Math.random`: `rnd(i)` e funções do quadro.

### 4.6 Copião (antes da prévia)

```bash
node render.mjs cards && python3 <estilo>/kit/ferramentas/folha.py cards --saida out/cards-folha.jpg
node render.mjs folha --cada=0.25 && python3 <estilo>/kit/ferramentas/folha.py out/folha --saida out/folha.jpg
node render.mjs determinismo
```

Olhe as folhas com a lista de defeitos e passe o portão de qualidade (`references/portao-de-qualidade.md`: Q1 a Q14,
crítico independente e leitor cego em `references/leitor-cego.md`).

### 4.7 Prévia de 15 s (obrigatória)

```bash
python3 <estilo>/kit/ferramentas/som.py . && python3 <estilo>/kit/ferramentas/mixar.py som/voz.wav .
node render.mjs video --de=0 --ate=15
ffmpeg -i out/<slug>-trecho.mp4 -i som/mix.wav -map 0:v -map 1:a -t 15 -c:v copy -c:a aac -b:a 192k out/<slug>-previa.mp4
```

Mande a prévia com uma linha por plano. Corrija o que o usuário pedir. Só com o "pode fazer o resto" siga.

### 4.8 Render, som e entrega

```bash
node render.mjs video                                  # em segundo plano; --continuar retoma
python3 <estilo>/kit/ferramentas/finalizar.py .        # junta o som, mede, entrega e confere
```

O `mixar.py` tem de imprimir "MIX OK" e o `finalizar.py`, "QA OK". Entregue `out/<slug>-entrega.mp4` e a folha
final, com uma linha por plano. Registre as peças novas no acervo (`acervo.py registrar ~/shorts/<slug>`).

## Armadilhas do motor

- `position.set(x, 0, z)` enterra metade de um painel: use `pousar`.
- Objeto acrescentado depois do `contornar` fica sem traço.
- Troca de expressão com `q` (fracionário) vira fantasma: use o quadro inteiro `Fi`.
- No 9:16 a meia-largura visível a 4 m com fov 30 é ±0,6 m: encene em profundidade.
- Câmera zenital sobre o boneco achata o cartão. Nunca.
- Sem placa de vídeo, o render cai no processador (SwiftShader): mesma imagem, ~30× mais lento (`--cpu`).

## Arquitetura

- `kit/modelo/`: o motor. `render.mjs` abre a cena no Chrome sem janela e junta os quadros no ffmpeg;
  `src/main.js` (render, luz, pós); `src/lib/` (`boneco.js` o personagem, `camera.js`, `mundo.js` materiais e luz,
  `oficina.js` pintura à mão, `gestos.js`, `legenda.js`); `src/historia.js` o vídeo.
- `kit/ferramentas/`: `tempo.py`, `som.py`, `mixar.py`, `finalizar.py`, `folha.py`, `fila.py`, `acervo.py`,
  `trocar_voz.py` e as ferramentas de perícia para medir referência nova.
- `kit/acervo/`: elenco, cenários, objetos e fotos.
- `exemplos/`: vídeos-teste completos para copiar padrões.
- `estudo/`: a engenharia reversa das 5 referências (roteiros com função de cada frase, linha do tempo, som,
  medidas). A fala original foi trocada por `[fala original]`.
