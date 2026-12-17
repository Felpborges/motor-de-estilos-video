# Estilo Zelva: história → roteiro → narração → MP4

Short vertical de história animada (9:16, 24 q/s, 85 a 105 s) sobre qualquer tema: história real, biografia,
ciência, invenção, negócio, guerra, esporte, lenda ou ficção. Oferece 10 ideias, escreve o roteiro na planta medida
e monta o vídeo pela rota ilustrada: quadros desenhados → clipes animados → montagem com câmera, legenda e som.

**O visual:** desenho 2D de traço de pincel quase preto, cor chapada com sombra colorida no mesmo matiz (nunca
preta), contraluz quente e halos desenhados. Personagens quase parados dentro de cenários com profundidade real, e
uma câmera que nunca para: composição nova a cada 1,1 a 1,4 s, quase sempre por movimento (chicote com o corte
escondido no borrão, empurra linear, recuo de revelação, órbita), pousando no início da palavra que nomeia o que
aparece. Legenda amarela em Futura Bold, de 2 a 3 palavras, a 80 % da altura. Narrador grave no presente, 2 a 7
falas curtas de personagem, cama tonal em tom menor 15 a 20 dB sob a voz e uma camada densa de efeitos. Sem CTA,
sem cartela, sem abertura.

**Provado em:** a perícia de 5 vídeos virais do canal (1 a 3,4 mi de views cada), com teste de aceite validado
(cada referência passa em 66 de 66 medidas). O vídeo-teste "O relógio da praça" (45 s, em `exemplos/`) foi feito
pela rota ilustrada e chegou perto; um teste em 3 planos corrigiu as duas medidas que ainda reprovavam. **Ainda não
existe um vídeo inteiro deste estilo aprovado:** diga isso ao usuário antes de começar.

**O estudo completo** está em `estudo/`: o cruzamento dos 5 vídeos (`ESTUDO-ZELVA.md`), a planta e as regras do
roteiro (`ESTUDO-ROTEIROS.md`), a comparação medida a medida, o som, e a pasta de cada vídeo com decupagem e análise
quadro a quadro. A fala original foi trocada por `[fala original]`.

**Guias:** `references/` (`roteiro-e-voz.md`, `camera-e-montagem.md`, `personagens-e-animacao.md`,
`imagem-e-traco.md`, `legenda.md`, `som.md`, `rota-ilustrada.md`, `GUIA-COMPLETO.md`).

## Regras

- Da referência vem só a linguagem (planta do roteiro, câmera, ritmo, luz, traço, legenda, som). Nunca frase, nome,
  enredo ou plano a plano. "Faz igual ao vídeo X" vira uma história nova na mesma planta.
- O elenco aprovado (`kit/elenco/`) não é redesenhado. Personagem novo: folha no mesmo estilo, com a âncora como
  referência, e o OK do usuário antes de entrar num vídeo.
- Sem pessoa viva real como personagem, sem marca ou logo. História verdadeira com nomes, datas e números conferidos
  em 2 fontes. Lenda vira "dizem que…".
- A voz não é editada: a imagem se ajusta a ela, e cada mudança de imagem cai no início de uma palavra.
- Não copie os defeitos de IA das referências (pseudo-texto, morph, rosto repetido na multidão).
- **Som nunca sintetizado em Python:** efeitos reais de biblioteca, cama gerada e narração de qualidade.
- Medida, não impressão: "ficou igual" vem com o número nosso e o da referência.
- **Prévia de 15 s antes do vídeo completo** (Etapa 4.5). Aqui ela também economiza créditos.

## Etapa 1: Entrada (sempre primeiro)

Se já veio a narração, vá para a Etapa 4. Senão, pergunte uma vez: **"De onde a gente começa?"**
- **Tenho a narração:** peça o arquivo e o texto.
- **Tenho o roteiro, falta a voz:** ajuste à planta (Etapa 3), devolva com as dicas de voz e espere o arquivo.
- **Preciso de ideia e roteiro:** Etapa 2. O formato é 85 a 105 s; 30 a 60 s funcionam cortando passos do processo.
- **Só legenda, sem narração:** roteiro na planta, cartelas no tempo de leitura, som só com trilha e efeitos.

## Etapa 2: 10 ideias

Dez, numeradas, numa resposta só. Peça um número (ou "mais"). Cada uma:
- **Título:** 4 a 8 palavras + 1 emoji, numa das 5 formas medidas (paradoxo, "por que…", "como ele…" + resultado,
  "como ele…" + o impossível, número + resultado). Nunca entrega a virada.
- **Gancho:** a 1ª frase, no presente, 10 a 13 palavras, no meio da ação mais forte;
- **A aposta com número**, **o movimento inesperado do protagonista**, **o loop** que segura até a metade;
- **O fecho:** a frase final que paga o título;
- **Por que anima bem:** 2 ou 3 momentos de câmera grandes;
- **Verdade, lenda ou ficção.**

Boa ideia tem: protagonista descrito por um papel ("um médico"), um número concreto, um processo que se conta no
tempo, uma imagem forte por frase e um fim que reenquadra o começo.

## Etapa 3: Roteiro

Siga a planta de 9 peças e as 16 regras de frase (`references/roteiro-e-voz.md` §2 e §3): gancho no meio da ação →
aposta com número → movimento inesperado do protagonista → loop pago na metade → processo com o tempo andando →
clímax com fala → fecho que paga o título. Em PT-BR conte o tempo, não as palavras: 2,0 a 2,6 s por frase; a 1ª
frase com ≤ 4,6 s.

Devolva: o roteiro num bloco copiável, uma frase por linha, com cada peça marcada à margem; a duração estimada; as
falas de personagem marcadas (`[MÉDICO]`), de 2 a 7; o plano visual em um parágrafo; o título e a descrição.

**Voz:** narrador grave e calmo e uma voz por personagem, sem música, pausa de ~0,35 s no fim de cada frase. No
ElevenLabs: `eleven_multilingual_v2`, estabilidade 0,55 a 0,65, similaridade 0,8, estilo 0,1 a 0,2.

## Etapa 4: Construir o vídeo

### 4.0 O gerador de imagem e o kit (pergunte antes de gerar qualquer coisa)

Pergunte uma vez (AskUserQuestion), as duas coisas juntas:
1. **"Qual gerador de imagem você quer usar para os quadros?"** Opções: **GPT Image** (recomendado: é o testado, com
   o prompt de estilo v4), **Nano Banana**, **Midjourney** ou outro.
2. **"E qual gerador de vídeo para animar os quadros?"** Opções: **Seedance** (recomendado: o testado), **Kling**,
   **Veo** ou outro.

Com outro gerador que não o testado, avise uma vez que os prompts foram calibrados no GPT Image e no Seedance, use os
mesmos prompts, adapte só a sintaxe da ferramenta, e meça os primeiros quadros com o critério de desenho antes de
seguir. Diga quanto custa antes de gerar (no Higgsfield: ~2,4 créditos por quadro, 28 a 35 por clipe de 4 a 5 s;
um vídeo de 90 s fica em ~1.300 a 1.500 créditos).

`<estilo>` = a pasta deste arquivo (`~/.claude/skills/motor-de-estilos/estilos/zelva`). Projeto numa pasta local
fora de pasta sincronizada: `~/videos/<slug>/`, com `kf/`, `clips/`, `assets/`, `work/` e `out/`. Copie para lá
`kit/ilustrado/montar.py` e `kit/ilustrado/folha_clipe.py`. Fonte da legenda: Futura Bold (se tiver licença) ou
**Jost Black** (grátis), em `FONTE_LEGENDA`.

Requisitos: Python 3 com numpy, OpenCV e Pillow, ffmpeg, faster-whisper (`medium`); librosa e scipy para o som do
aceite.

### 4.1 Tempo: da voz às batidas

`python3 <estilo>/kit/ferramentas/transcrever.py voz.wav work pt` (tempo por palavra). Corrija à mão as palavras
erradas; o tempo fica. Quadro de uma palavra = `round(início × 24)`. Cada frase é uma batida, e a imagem nova fica
pronta no quadro do início da palavra que ela mostra, ou 1 a 3 quadros antes, nunca depois.

### 4.2 Tomadas (`TOMADAS.md` antes de gerar)

Planeje tomadas, não planos: um caminho contínuo de câmera que passa por 2 a 7 composições, uma por frase. Uma linha
por composição: quadros, fala, tamanho e ângulo, luz (receita de cor), personagens e pose, o movimento que chega nela
e a palavra em que ela pousa.
- O quadro 0 já é o gancho, em movimento. Composição nova a cada 1,1 a 1,4 s, quase toda por movimento.
- Corte seco só com motivo (salto de tempo, tiro, flashback) e escondido (borrão, cortina de 1º plano, clarão).
- Passagem de tempo: mesmo enquadramento com a luz trocada.
- Rosto no terço de cima; a faixa de 0,76 a 0,86 da altura é da legenda. 1º plano ocupado em 1/4 a 1/2 das
  composições.
- Luz: contraluz quente sempre que der, com halo; sombra azul, lilás ou vinho, nunca preta
  (`references/imagem-e-traco.md`).

O exemplo completo de `TOMADAS.md` está em `exemplos/relogio-da-praca/`.

### 4.3 Quadros-chave

Um por composição (dois quando o clipe precisa de fim marcado). Referências em todo quadro: a âncora de estilo
(`kit/elenco/ancora-de-estilo.png`) e a folha do personagem em cena (`kit/elenco/corte_<nome>.png`). Depois da
cena, o **prompt de estilo v4** inteiro (`references/rota-ilustrada.md` §1): cor chapada, sombra chapada, contorno
preto grosso, poucas linhas internas, sem hachura, sem textura, sem grão. Trave o enquadramento na descrição.
Gere em lote, monte a folha de contato e meça cada quadro (`criterio_desenho.medir`, meta: área lisa ≥ 0,50).

### 4.4 Clipes e montagem

- Clipe a partir do quadro (720p, sem áudio, 4 a 5 s), com a trava de estilo abrindo o prompt e depois uma linha de
  câmera e uma de ação. Plano de personagem: câmera travada e ação ampla e contínua. Plano de câmera: ação pequena.
- Folha de cada clipe (`folha_clipe.py`) e confira os defeitos da tabela de `rota-ilustrada.md`.
- Montagem: escreva `SEG`, `TRANS`, `RESERVA` e `N` do `montar.py` para o seu vídeo (os do arquivo são do relógio).
  O gesto do clipe entra inteiro na cartela, acelerado 2,2× a 2,8×; câmera 2D por cima a 30 %; empurrão de 2,6 % em
  cada cartela nova.

### 4.5 Prévia de 15 s (obrigatória, antes de gerar o resto)

1. Gere quadros só das composições até 15 s (até o quadro 360) e mostre a folha antes de animar.
2. Gere os clipes delas e monte: `PROJETO=. python3 montar.py out/previa.mp4 --ate 360`.
3. Junte voz e som do trecho e mande ao usuário com uma linha por composição.
4. Corrija o que ele pedir. Só com o "pode fazer o resto" gere os quadros e clipes do vídeo inteiro.

### 4.6 Som

Trave a imagem antes. Cama sustentada, tonal, sem batida, em tom menor, presente desde o quadro 0, 15 a 20 dB
abaixo da voz, quase sem ducking. Efeitos reais de biblioteca, 0,6 a 1 por composição, ~80 % debaixo da fala: metade
segue a câmera (swish em cada chicote e revelação), metade segue a ação. Mixe em mono a −16,5 LUFS, limitador em
−1 dBTP. Guarde as faixas em `work/faixas/` (`vocals.wav`, `drums.wav` = efeitos, `other.wav` = cama).
Detalhes e exemplo de scripts: `references/som.md` e `exemplos/relogio-da-praca/ilustrado/som/`.

### 4.7 Testes e entrega (os dois obrigatórios)

```bash
python3 -I <estilo>/kit/ferramentas/aceite.py out/<nome>-entrega.mp4 out/aceite <estilo>/kit/referencia/medidas_estilo.json --transcricao=work/transcricao.json --faixas=work/faixas
python3 -I <estilo>/kit/ferramentas/criterio_desenho.py out/<nome>-entrega.mp4 <estilo>/kit/referencia/medidas_desenho.json --saida out/criterio_desenho.md
```

O aceite compara 66 medidas com as faixas dos 5 vídeos (APROVADO = nenhuma falha num critério obrigatório). O
critério de desenho mede traço, bordas e área lisa (faixa 0,457 a 0,680). Falhou: corrija a causa, não a faixa.
Entregue o MP4, os dois relatórios e uma linha por tomada.

## Armadilhas

- "Paper grain" no prompt derruba a área lisa: nunca peça grão.
- A âncora de estilo entra como "the colours, black outlines and flat shadow shapes to match, but NOT its texture or
  hatching"; sem isso o modelo copia a hachura.
- "Slow", "subtle" e "barely" no prompt do clipe deixam o personagem parado. A ação continua a pose do quadro.
- Clipe em 480p amolece o traço. Use 720p.
- Fusão ou corte dentro do clipe: parta o segmento e esconda o trecho num chicote.
- A régua de gramática não vê o desenho: rode sempre o critério de desenho também.

## Arquitetura

- `kit/elenco/`: as folhas 2D do elenco, a âncora de estilo, as folhas completas (`folhas/`) e os modelos 3D
  (`3d/`, para o motor 3D).
- `kit/ilustrado/`: `montar.py` (câmera, cortes, legenda e grade sobre os clipes) e `folha_clipe.py`.
- `kit/ferramentas/`: transcrição, perícia (quadros, som, planos, imagem, legenda), aceite, critério de desenho,
  validação da régua.
- `kit/referencia/`: as faixas medidas que os testes usam.
- `kit/pipeline-elenco-blender/`: como o elenco foi feito (folha → pose A → 3D → rig → textura chapada), com os
  prompts e os scripts do Blender (`LEIAME_KIT.md`).
- `kit/motor/` e `exemplos/relogio-da-praca/motor-3d/`: o motor 3D em three.js. Passou na gramática e foi reprovado
  no visual; serve de referência de câmera e montagem, não para entregar.
- `exemplos/relogio-da-praca/`: o vídeo-teste completo (roteiro, tomadas, quadros, clipes, prompts, montagem, som,
  aceite e o vídeo final).
- `estudo/`: a engenharia reversa dos 5 vídeos.
- **Medir outra referência:** `references/GUIA-COMPLETO.md`, seção "Medir outra referência".
