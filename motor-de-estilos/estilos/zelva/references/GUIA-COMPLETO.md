> Guia completo do estilo. Os caminhos citados aqui são relativos à pasta do estilo (`estilos/zelva/`), não a `references/`. O resumo prático é o `ESTILO.md`.


# Conto em tinta: história → roteiro → voz → MP4 medido contra 5 referências

**O estilo, em uma frase** (o cruzamento completo está em `estudo/ESTUDO-ZELVA.md`):
- História real ou lenda de um herói, contada em 85 a 106 s por um narrador grave no presente, com 2 a 7 falas curtas de personagem em outras vozes.
- Desenho 2D de traço de pincel quase preto, cor chapada e uma sombra colorida no mesmo matiz.
- Personagens quase parados dentro de cenários com profundidade real.
- Uma câmera que nunca para: composição nova a cada 1,1 a 1,4 s, quase sempre por movimento e não por corte, pousando no início da palavra que nomeia o que aparece.
- Legenda amarela em Futura Bold, de 2 a 3 palavras.
- Cama musical tonal, sem batida e quase sempre em tom menor, 15 a 20 dB abaixo da voz.
- Uma camada densa de efeitos (0,6 a 1 por composição), quase toda debaixo da fala: metade segue a câmera (chicote, revelação, voo), metade segue a ação na tela (tiro, passos, porta, água).
- Nenhum CTA, nenhuma cartela, nenhuma abertura.

**A saída:**
- 1080×1920 a **24 q/s** (4 das 5 referências são 2160×3840 a 24 q/s), com exatamente a duração da voz: 1ª palavra em 0,00 s e fim 0,4 a 0,9 s depois da última.
- Legenda queimada; som em mono a −16,5 LUFS.
- Arquivos em `out/`:
  - `<nome>-entrega.mp4` (H.264 CRF 18 + AAC 192k);
  - `<nome>.mp4` (só imagem);
  - `aceite/aceite.md` (o teste de aceite).

**De onde vêm os números.** A perícia de 5 vídeos do canal Zelva, resumida em `estudo/` (leia o `estudo/LEIA-ME.md`).
As faixas que o teste de aceite usa estão em `kit/referencia/medidas_estilo.json`.

**O que vem pronto no kit:**

| Pasta | O que é |
|---|---|
| `kit/elenco/` | o elenco desenhado (4 personagens: `corte_americo`, `corte_bia`, `corte_dirceu`, `corte_zuleide`) e a **âncora de estilo** (`ancora-de-estilo.png`), o quadro aprovado que todo quadro novo imita no traço e na cor |
| `kit/ilustrado/` | a montagem em Python (`montar.py`): câmera, cortes escondidos, legenda e grade por cima dos clipes |
| `kit/ferramentas/` | transcrição, perícia, teste de aceite e critério de desenho |
| `kit/motor/` | o motor 3D antigo (three.js). **Não use para entregar:** ele foi reprovado no visual |

**Estado: a rota ilustrada é o caminho, e ainda está em teste.**
- **Rota ilustrada** (quadro desenhado no GPT Image → clipe animado no Seedance → montagem em Python;
  `references/rota-ilustrada.md`). É a que chega mais perto das referências. Um vídeo-teste de 45 s ("O relógio da
  praça") foi feito assim, e um teste em 3 planos corrigiu as duas medidas que ainda reprovavam (hachura demais e
  personagens parados demais).
- **Motor 3D** (three.js com o elenco em 3D): passou no aceite de gramática (52 de 53), mas foi reprovado no visual
  ("muito longe do original"). Fica no kit só como referência de câmera e montagem.
- **Som:** efeitos reais de biblioteca, cama gerada e narração com voz de qualidade (ElevenLabs). Som sintetizado
  em Python foi reprovado: não use.
- **Ainda não existe um vídeo inteiro deste estilo aprovado.** Diga isso ao usuário antes de começar, e é por isso
  que a prévia de 15 s é obrigatória aqui.
- O que falta está em "O que o motor ainda não faz", no fim.

## Regras (valem em todas as etapas)

- **Da referência só vem a linguagem; o conteúdo é nosso.**
  - Da referência vem: planta do roteiro, gramática de câmera, ritmo, luz, traço, legenda, som.
  - Nunca vem: frase, nome, piada, enredo, plano a plano.
  - Se o pedido for "faz igual ao vídeo X", ofereça uma história nova na mesma planta.
- **Qualquer tema serve:** história real, biografia, ciência, invenção, negócio, guerra, esporte, lenda, ficção. O que muda é a história. A linguagem visual e a planta não mudam.
- **O elenco aprovado nunca é redesenhado.**
  - As folhas de `kit/elenco/` são a arte. Todo quadro de personagem leva a folha dele e a âncora de estilo como
    imagens de referência (`references/rota-ilustrada.md` §1).
  - Personagem novo para um tema novo: desenhe a folha dele no mesmo estilo (corpo inteiro, de frente, fundo claro,
    usando a âncora como referência), mostre ao usuário e só use depois do OK.
- **Pessoas e marcas:** sem pessoa viva real como personagem ou alvo de piada, sem marca ou logo. Figura histórica morta pode, com fonte.
- **História verdadeira tem fonte:** nomes, datas e números conferidos em 2 fontes, com `fontes.md` no projeto. Lenda vira "dizem que…".
- **Ajuste um a um, com aprovação.**
  - Cada mudança de estilo é uma só, medida contra a referência.
  - Ela é mostrada numa prancha antes × depois × referência, com os números.
  - Só depois da aprovação vem a próxima. Nada de pacote de 5 mudanças de uma vez.
- **Medida, não impressão.** Toda afirmação de "ficou igual" vem com o número do nosso quadro e o da referência (`pericia_imagem.py`, `aceite.py`). Se o número não bate, não está igual.
- **A voz do usuário não é editada nem reajustada.** A imagem se ajusta a ela, e cada mudança de imagem cai no início de uma palavra (0 a 3 quadros antes).
- **Não copie os defeitos de IA das referências:** pseudo-texto, morph, deriva de figurino, rosto repetido na multidão (`ESTUDO-ZELVA.md` §4). Texto de mundo tem de estar certo e legível.
- **Máquina de 16 GB: um processo pesado por vez** (render, perícia, transcrição). Medir, enfileirar.
- **Mantenha a lista de tarefas** e mande a prancha de stills antes do render longo.

## Mapa das referências (leia na etapa em que precisar)

| Arquivo | Quando |
|---|---|
| `references/roteiro-e-voz.md` | Etapas 2 a 4: ritmo medido, a planta de 9 peças, as 16 regras de frase, título, adaptação ao PT-BR, voz |
| `references/camera-e-montagem.md` | Etapa 5.2 e 5.5: as 10 regras da câmera, a biblioteca de movimentos, a montagem contra a fala, o enquadramento |
| `references/personagens-e-animacao.md` | Etapa 5.3: desenho, proporções, quadros de cada ação, boca só em fala, expressão em estalo, piscada rara |
| `references/imagem-e-traco.md` | Etapa 5.4 e 5.6: as regras de luz e cor dos 5, traço, sombra, receitas de cor, foco, acabamento |
| `references/legenda.md` | Etapa 5.7: fonte, cor, contorno, posição, corte em cartelas, entrada |
| `references/som.md` | Etapa 5.8: loudness, a curva da cama, efeitos |
| `references/rota-ilustrada.md` | Etapa 5, caminho atual: quadros-chave (GPT Image) → clipes (Seedance) → `kit/ilustrado/montar.py`; prompts, custo, defeitos dos clipes, o que ainda falha |
| `references/motor.md` | Etapa 5 no motor 3D (reprovado no visual em 15/12): como o motor de tinta funciona, o rig, os testes, as armadilhas |
| `a decupagem quadro a quadro de cada referência (não acompanha o pacote: refaça com o prompt Raio X)` | Quando precisar ver como uma referência resolve um momento parecido (procure pelo tipo de cena) |

## Cola rápida (faixa dos 5 vídeos; números que você vai usar em todo vídeo)

| O quê | Valor medido | Confere |
|---|---|---|
| Duração e fala | 85–106 s; 1ª palavra em 0,00 s; voz em 85–87 % do tempo; pausa entre frases mediana 0,34–0,41 s; 27–42 frases; 1ª frase ≤ 4,6 s | `pericia_som.py` |
| Composição | nova a cada **1,1–1,4 s**; 58–83 por vídeo; 9 em 10 chegam por movimento nos vídeos com menos cortes | `analise_visual.md` |
| Câmera | velocidade p50 **2,7–3,2 px/q** (REGRA); movendo > 4 px/q em **41–45 %** do tempo (REGRA); parada < 1 px/q em 18–28 % (teto: o medidor ainda perde voos e borrões); fase "segura" de 5–7,5 q | `aceite.py` |
| Chicote | ataque 0–6 q, pico 100–280 px/q, corte escondido no quadro mais borrado, freada exponencial 4–10 q (×0,5–0,8 por quadro), sem passar do ponto | `camera-e-montagem.md` |
| Empurra / revelação | empurra lenta LINEAR 18–50 q; recuo de revelação com freada de 18–50 q terminando em PG/PGG | idem |
| Corte seco | 4 a ~26 por vídeo, só com motivo (salto de tempo, montagem, tiro, flashback); passagem de tempo = mesmo quadro com luz trocada a cada 5–11 q | idem |
| Imagem × palavra | chega no início da palavra que a nomeia ou 1–3 q antes (~60–85 % das composições a ≤ 3–6 q) | `pericia_planos.py` |
| Enquadramento | assunto no centro 67–84 % do tempo; 1º plano ocupado 26–48 %; nenhum tamanho domina; rosto no terço de cima | `analise_visual.md` |
| Grade | luz p50 0,40–0,52 · p95 0,69–0,78 · contraste 0,17–0,21 · saturação 0,40–0,57 | `aceite.py` |
| Luz e sombra | contraluz quente 50–70 % do tempo; sombra azul, lilás ou vinho, **nunca preta**; sombra da pele no mesmo matiz (×0,38–0,65); halo em toda fonte | `pericia_imagem.py` |
| Traço | mediana 3–5 px a 1080, pela altura na tela (aberto ~2, close 5–7); quase preto, tingido pela cena | `pericia_imagem.py` |
| Grão / vinheta | nenhum (0,04) / nenhuma (0,91–1,02) | `aceite.py` |
| Personagem | quase parado; 1 gesto por plano (3–10 q); expressão troca em 1 quadro; boca SÓ em fala de personagem (visemas a cada 2–4 q); 0–3 piscadas por vídeo; animado em 1s | `personagens-e-animacao.md` |
| Legenda | Futura Bold ≈ 72 px, (214–222, 166–181, 0–17) com contorno preto, centro y 0,79–0,83; 2 palavras é a moda; ≤ 23 caracteres; 0,6–0,9 s por cartela; entra no início da palavra com fade de 1–2 q | `pericia_legenda.py` |
| Som | −15,5 a −17,3 LUFS, LRA 3,3–4,3, mono; cama tonal sem batida, tom menor, **15–20 dB sob a voz** e quase sem ducking (1–3 dB); **35–90 efeitos** (0,6–1,15 por composição), ~80 % debaixo da fala, no nível da voz | `pericia_som.py`, `analisar_fontes.py` |

## Etapa 1: Entrada (sempre primeiro)

Se já veio a narração (arquivo de áudio), vá para a Etapa 5; se veio também o texto, use-o para o tempo. Senão, pergunte uma vez (AskUserQuestion): **"De onde a gente começa?"**

- **Tenho a narração:** peça o arquivo e o texto (o texto deixa o tempo exato). Vá para a Etapa 5.
- **Tenho o roteiro, falta a voz:** ajuste o roteiro à planta (Etapa 3), devolva com as dicas de gravação (Etapa 4) e espere o arquivo.
- **Preciso de ideia e roteiro:** vá para a Etapa 2. Pergunte o tema ou o campo, se ele não disse, e a duração: o formato das referências é 85 a 105 s; 30 a 60 s funcionam cortando passos do processo.
- **Só legenda, sem narração:** roteiro na planta, cartelas no tempo de leitura (`legenda.md` §6), som só com trilha e efeitos.

## Etapa 2: 10 ideias

Dez ideias numeradas, numa resposta só; peça um número (ou "mais"). Cada ideia traz:

- **Título:** 4 a 8 palavras + 1 emoji, numa das 5 formas medidas (`roteiro-e-voz.md` §4): paradoxo, "por que…", "como ele…" + resultado, "como ele…" + o impossível, número + resultado. O título nunca entrega a virada.
- **Gancho:** a 1ª frase, no presente, com 10–13 palavras, NO MEIO da ação mais forte ou de um paradoxo visível.
- **A aposta com número:** o que está em jogo.
- **O movimento inesperado do protagonista:** o que ele faz que ninguém faria.
- **O loop:** a pergunta que segura até a metade, e como ela se paga.
- **O fecho:** a frase final que paga o título (ironia, moral em paralelo, número raro, imagem-síntese).
- **Por que anima bem:** 2 ou 3 momentos de câmera grandes (uma revelação, um chicote de troca de época, a passagem de tempo com a luz).
- **Verdade, lenda ou ficção.**

Uma boa ideia para este formato tem:
- um protagonista que se descreve por um papel ("um médico", "o velho conselheiro");
- um número concreto;
- um processo que se conta no tempo (dias, tentativas, pessoas, dinheiro);
- uma imagem forte por frase;
- um fim que reenquadra o começo.

Varie épocas, lugares e campos. Confira os fatos antes de oferecer o que for apresentado como verdade.

## Etapa 3: Roteiro (depois que ele escolhe)

Siga a planta de `references/roteiro-e-voz.md` §2 e as regras de frase do §3. Devolva:
1. **O roteiro** num bloco copiável, uma frase por linha. Cada peça da planta vai marcada à margem (só para a gente; os nomes nunca vão para a fala), com a % do vídeo em que cai.
2. **A duração estimada em segundos,** lendo em voz alta. Em PT-BR conte o tempo, não as palavras (§6): 2,0–2,6 s por frase na mediana; a 1ª frase com ≤ 4,6 s.
3. **As falas de personagem marcadas** (`[MÉDICO]`, `[SULTÃO]`): de 2 a 7, curtas.
4. **O plano visual em um parágrafo:** as tomadas contínuas, onde cai cada corte seco e por quê, e a passagem de tempo.
5. **O título e a descrição** (§4).

## Etapa 4: Voz

Dicas para ele gravar ou gerar (detalhe em `roteiro-e-voz.md` §7):
- narrador grave e calmo (F0 100 a 135 Hz) e uma voz por personagem;
- sem música, com pausa natural de ~0,35 s no fim de cada frase;
- exportar em mp3 ou wav.

No ElevenLabs: `eleven_multilingual_v2`, estabilidade 0,55–0,65, similaridade 0,8, estilo 0,1–0,2, velocidade 0,95–1,0.

Guarde o texto final: ele dá o tempo sem precisar adivinhar.

## Etapa 5: Construir o vídeo

Faça tudo daqui em diante sem parar, menos nos pontos de aprovação (5.6 e os ajustes de estilo).

### 5.0 Kit, projeto e caminho

**O caminho do vídeo é a rota ilustrada** (`references/rota-ilustrada.md`). Nesta etapa, use:
- 5.1 e 5.2 (tempo e `TOMADAS.md`) como estão;
- a rota ilustrada no lugar do motor 3D: quadros-chave → clipes → `kit/ilustrado/montar.py`;
- de 5.3 a 5.5, só as regras de animação, luz e câmera, para escrever os prompts e a montagem (as funções de código
  citadas ali são do motor 3D);
- 5.6 (prévia), 5.7 (legenda, já feita pelo `montar.py`), 5.8 (som) e 5.9 (testes).

1. Projeto numa pasta local, fora de pasta sincronizada: `~/videos/<slug>/`, com `kf/` (quadros-chave), `clips/`,
   `assets/`, `work/` e `out/`. Copie para lá `kit/ilustrado/montar.py` e `kit/ilustrado/folha_clipe.py`.
2. Fonte da legenda em `assets/`: a Futura Bold, se você tiver a licença, ou a **Jost Black** (grátis, Google Fonts;
   ver `references/legenda.md`). Aponte com `FONTE_LEGENDA=<arquivo>`.
3. Requisitos: Node 22+, Python 3 com numpy, OpenCV e Pillow, ffmpeg e faster-whisper (modelo `medium`). Para o
   som do aceite, librosa e scipy.
4. Acesso a um modelo de imagem (GPT Image) e a um de vídeo (Seedance), pelo Higgsfield ou outra plataforma.
   **Orce antes:** ~2,4 créditos por quadro-chave e 28 a 35 por clipe de 4 a 5 s no Higgsfield.

### 5.1 Tempo: da voz às batidas

1. Transcreva a voz: `python3 kit/ferramentas/transcrever.py voz.wav work pt`. Ele usa o faster-whisper `medium`, com tempo por palavra, e escreve `work/transcricao.json` no mesmo formato da perícia.
2. Confira a transcrição contra o texto do roteiro e corrija à mão as palavras erradas; o tempo fica. A legenda das referências mostrou que o transcritor erra nomes e números.
3. Converta para quadros:
   - quadro de uma palavra = `round(início × 24)`;
   - total de quadros = `round(duração × 24)`.
4. Cada frase é uma **batida**. A imagem nova fica pronta **no quadro do início da palavra que ela mostra, ou 1 a 3 quadros antes, nunca depois.**

### 5.2 Plano de tomadas (`TOMADAS.md` antes de qualquer código)

Planeje **tomadas, não planos.** Uma tomada é um caminho contínuo de câmera que passa por 2 a 7 composições, uma por frase.

Escreva uma linha por composição, com:
- quadros e fala;
- tamanho e ângulo;
- luz (receita de cor);
- personagens e pose;
- o movimento que chega nela (da biblioteca de `camera-e-montagem.md` §3) e quantos quadros ele dura;
- a palavra em que ela pousa.

Regras:
- **O quadro 0 já é o gancho, em movimento.**
- **Composição nova a cada 1,1–1,4 s,** quase toda por movimento: chicote, empurra, recuo, órbita, grua, voo pela matéria.
- **Corte seco só com motivo,** e de preferência escondido:
  - motivos: salto de tempo, montagem de tempo, tiro (com clarão de 1–2 q), flashback;
  - disfarces: borrão de chicote, cortina de 1º plano de 4–6 q, clarão, transição por forma, puxada de foco.
- **Passagem de tempo:** mesmo enquadramento com a luz trocada (cortes a cada 5–11 q ou fusões de 2–5 q), com a empurrada continuando por cima.
- **Planeje uma imagem por substantivo forte da fala:** o que se diz, se vê.
- **Enquadramento:**
  - assunto no centro;
  - rosto no terço de cima (a faixa de 0,76 a 0,86 da altura é da legenda);
  - 1º plano ocupado em 1/4 a 1/2 das composições, por mão, ombro, nuca ou objeto.
- **Varie os tamanhos em sequência:** chegada aberta → close de reação → inserto do objeto → contraplano.
- **O olhar ou o gesto de um personagem motiva o próximo movimento.**
- **A virada da história** pode ser um empurrão em ease-in longo que corta no pico para outra época.
- **O fim:** um close que segura (piscadela, piscada lenta) ou uma deriva até o último quadro. Pode espelhar a abertura.

### 5.3 Elenco e animação

**Os personagens são os modelos riggados aprovados, com a textura chapada.** Funções do motor (ver `motor.md`):
- `loadRig(nome)`, `placeRig(R, pos, yaw)`, `aimBone`, `bracosBaixo()`;
- `poseRig(R, lista)`, com itens `[osso, eixo, graus]` ou `['aim', osso, filho, direção]`;
- cabeça: pitch negativo = olhar para cima.

**Animação** (números em `personagens-e-animacao.md`):
- O personagem fica quase parado e a câmera anda: um gesto por plano.
- Virar a cabeça leva 4–10 q; um gesto, 3–7 q.
- Ação de corpo forte = antecipação de 10–23 q → troca de pose seca → rebote ou tremor.
- Câmera e personagem nunca param juntos.
- Movimento secundário (roupa, fumaça, poeira) mantém o quadro vivo.

**Antes de usar um personagem num plano:** faça o still de teste dele naquela luz e compare a pele com a tabela de `imagem-e-traco.md` §0 e §3.

### 5.4 Mundo e luz

- **Cenário:**
  - 3 a 5 camadas de profundidade, com névoa ou poeira entre elas;
  - formas grandes de cor chapada com textura DESENHADA (tábua, palha, pontilhado);
  - linha de tinta nas bordas.
- **Luz:**
  - uma receita de cor por cena, com duas cores-base e um acento saturado (`imagem-e-traco.md` §0 e §4);
  - fonte quente atrás do assunto sempre que der (sol baixo, porta, janela, lanterna), com halo, cone ou feixe desenhado e contorno de luz no personagem;
  - sombra projetada azul, lilás ou vinho, nunca preta;
  - sombra própria do personagem no mesmo matiz (fórmula do ajuste 1).
- **Céu** chapado ou em degradê liso, com nuvens em faixas.
- **Profundidade pela câmera:** ponha objetos em 1º plano para a câmera passar rente, e janelas ou portas para ela atravessar.

### 5.5 Câmera

Use a biblioteca de movimentos com os números medidos (`camera-e-montagem.md` §2–§3). As regras que mais pesam:
- **Nunca parar:** depois de pousar, deriva de 1–6 px/q no mesmo sentido por 20–45 q. A fase "segura" mediana dura 5–7 q.
- **Chicote:** ataque de 0–6 q, freada exponencial, borrão só no fundo, corte no quadro mais borrado.
- **Pouso:** parada seca (acento, na palavra tônica) OU ease-out que segue derivando. Nunca passar do ponto e voltar.
- **Empurra lenta linear;** o pico dos movimentos fica a 0,34–0,50 da duração (acelera mais depressa do que freia).
- **Profundidade de campo rasa** em PP e PM, com foco nos olhos; plano aberto nítido.
- **Rolagem e tremor** só em drama ou impacto.

### 5.6 Prévia de 15 s (obrigatória, antes do vídeo inteiro)

1. Gere os quadros-chave **só das composições até 15 s** (a 24 q/s, até o quadro 360). Monte uma folha de contato
   e meça cada quadro com `criterio_desenho.medir` (meta: área lisa ≥ 0,50). Mostre a folha ao usuário antes de
   animar: é o ponto mais barato para corrigir personagem e traço.
2. Gere os clipes desses quadros e monte a prévia:
   `python3 montar.py out/previa.mp4 --ate 360`.
3. Junte voz e som do trecho e mande ao usuário com uma linha por composição.
4. Corrija o que ele pedir (prompt, enquadramento, ritmo). Só com o "pode fazer o resto" gere os quadros e clipes
   do vídeo inteiro.

### 5.7 Legenda

Desenhada no canvas `#cap` por cima do WebGL, com as medidas de `legenda.md`:
- Futura Bold 73 px (macOS: `Futura.ttc`, índice 2), cor #DAA500;
- contorno de 10 px centrado (5 px por fora) e sombra dura 5 px abaixo;
- centro em x 540 e y 1534;
- 1 a 4 palavras (2 é o padrão), no máximo 21 caracteres;
- entra no início da 1ª palavra: 3 quadros com escala 0,83 → 0,95 → 1,05 → 1,02 → 1,00 e opacidade 0,3 → 0,6 → 1;
- sai seco no fim da última palavra, com 1 quadro vazio entre cartelas e nada nas pausas entre frases.

Números de 1 a 10 vão por extenso; de 11 em diante, anos e dinheiro, em algarismo. Ponto no fim da frase, sem aspas na fala direta (regras de escrita em `legenda.md` §2).

### 5.8 Som

1. Trave a imagem antes.
2. **Cama:**
   - sustentada, tonal, sem batida, em tom menor (salvo história de triunfo);
   - presente desde o quadro 0, **15–20 dB abaixo da voz**, quase sem ducking (1–3 dB);
   - variação de só 7–10 dB no vídeo todo;
   - baixa nos últimos 4 s, ou sobe se o fim for de triunfo.
3. **Efeitos,** planejados junto com o `TOMADAS.md`, 0,6 a 1 por composição, ~80 % debaixo da fala, no nível da voz:
   - **camada da câmera:** swish ou impacto curto (0,15–0,5 s) em cada chicote, revelação, voo, transição por forma e em parte das empurradas de acento;
   - **camada da ação:** o som do que acontece na tela (tiro com clarão no mesmo quadro, passos, porta, água, objeto);
   - tiro e impacto de clímax até +7 dB sobre a voz.
4. **Mixe em mono** e normalize para −16,5 LUFS com limitador em −1 dBTP.
5. **Guarde as faixas do mix** em `work/faixas/`: `vocals.wav` = voz, `drums.wav` = efeitos, `other.wav` = cama. O aceite as usa. Detalhes em `som.md`.

### 5.9 Render, acabamento, teste de aceite e entrega

1. **Render:** `node render.mjs full <nome>-sem-som.mp4` em segundo plano (Bash `run_in_background`). Os quadros vão direto para o ffmpeg (sem PNG no disco): 45 s de vídeo em ~2 min. Nada pesado em paralelo.
2. **Monte o MP4:**
   `ffmpeg -i out/<nome>-sem-som.mp4 -i work/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest out/<nome>-entrega.mp4`.
3. **Teste de aceite** (obrigatório antes de entregar):
   ```
   python3 -I kit/ferramentas/aceite.py out/<nome>-entrega.mp4 out/aceite kit/referencia/medidas_estilo.json --transcricao=work/transcricao.json --faixas=work/faixas
   ```
   - Ele roda no nosso vídeo as mesmas ferramentas da perícia: quadros, som, planos, imagem, legenda e juntar.
   - Compara 66 medidas com as faixas dos 5 vídeos e escreve `out/aceite/aceite.md`.
   - Com `--faixas`, também mede o som nas nossas faixas: cama sob a fala, variação da música, efeitos debaixo da fala e o teto de batida. O Python dessa etapa precisa de librosa e scipy (`--python-som=python3` se o do aceite não tiver).
   - **APROVADO** = nenhuma falha num critério **obrigatório**. Obrigatórios são os critérios que nunca reprovaram uma referência no teste deixa-um-fora (`estudo/validacao_aceite.md`).
   - Fora da faixa num critério não obrigatório vira **SINAL**: olhe o caso e anote o motivo.
   - As medidas que dependem da história ou do idioma (duração, contagens, palavras/s) só informam.
   - **Sem narração:** `--sem-som --transcricao=work/transcricao_cartelas.json`. Sem voz, o tempo de referência são as cartelas: `node render.mjs caps` grava `out/cartelas.json` e `python3 kit/ferramentas/cartelas_para_transcricao.py out/cartelas.json work/transcricao_cartelas.json` põe cada palavra no tempo de leitura da sua cartela. Só `--sem-som` não serve: a perícia de planos fica sem nada para sincronizar.
   - Sem narração, o aceite não mede o som: confira à mão −15,5 a −17,3 LUFS e LRA 3,3–4,3 (`ffmpeg -i video.mp4 -af ebur128 -f null -`). Sem voz, os picos dos efeitos sobressaem: um compressor suave (razão 2) antes do `loudnorm` traz o LRA para a faixa.
   - Sem legenda: `--sem-legenda`.
4. **Falhou algum critério?** Corrija a causa (não a faixa) e rode de novo. Se a faixa não servir ao caso (ex.: um vídeo todo noturno), anote o motivo no `aceite.md`.
5. **Critério de desenho** (obrigatório, junto com o aceite; o aceite não vê o desenho):
   ```
   python3 -I kit/ferramentas/criterio_desenho.py out/<nome>-entrega.mp4 kit/referencia/medidas_desenho.json --saida out/criterio_desenho.md
   ```
   - Mede traço, bordas e área lisa (mediana de 40 quadros, fora da faixa da legenda) contra as medianas dos 5 vídeos, com a faixa alargada em uma amplitude para cada lado (validada no deixa-um-fora: as 5 passam).
   - Área lisa alta demais = cor chapada sem desenho (o motor 3D, 0,745). Baixa demais = hachura e linha demais (a 1ª rota ilustrada, 0,429). Faixa: 0,457–0,680.
6. **Entregue** com SendUserFile: o MP4, o `aceite.md`, o `criterio_desenho.md`, uma prancha lado a lado com a referência e uma linha por tomada dizendo o que ela mostra.

**A régua foi validada** (`kit/ferramentas/validar_aceite.py`, resultado em `estudo/validacao_aceite.md`):
- cada referência passa em 66 de 66;
- com a faixa feita de 4 vídeos, o 5º, nunca visto, passa em 91,5 % das medidas;
- os critérios que já reprovaram um vídeo do estilo viraram sinal, não falha.

## O que o motor ainda não faz (diga ao usuário antes de prometer)

- **Boca e expressão:** o rosto vem pintado na textura do Tripo.
  - Não há boca falando (as referências têm visemas nas falas de personagem), troca de expressão em 1 quadro, nem piscada.
- **Linhas internas nítidas:** rugas e dobras vêm da textura (2048 px) e saem mais macias que o nanquim das referências no close.
  - Caminho provável: redesenhar a textura em alta, à mão ou com IA, preservando o desenho.
- **Mãos sem dedos posáveis:** a mão do modelo é aberta. Psiu, dedo apontando e contar nos dedos não saem; o "psiu" vira uma palma na frente do rosto. Use virada de cabeça, inclinação do corpo ou o braço inteiro apontando.
- **Giro grande de braço da neta (Bia):** braços para cima deformam a manga. Mantenha os gestos dela abaixo do ombro.
- **Olhar muito para cima** esconde o rosto (vê-se o queixo): use 50–60 % do ângulo até o alvo (`ator(..., { olha, k: 0.55 })`).
- **Luz das referências** que o motor ainda não desenha: halo e feixe volumétrico, contorno de luz, névoa entre camadas.
- **Movimentos de câmera** ainda não implementados:
  - atravessar matéria (janela, porta);
  - cortina de 1º plano;
  - transição por forma;
  - o chicote com o corte escondido no borrão;
  - puxada de foco.
- **Cenário:** o rascunho de primitivas ainda é cru; precisa ganhar a receita de cor, a sombra colorida e as camadas.
- **O `engine.js` do kit ainda é o antigo** (personagens de primitivas, reprovados). O motor do teste do relógio (do vídeo-teste do relógio, 15/12/2026, não incluído no pacote) já tem: o elenco riggado (os 4), `ator()` com olhar dividido e IK de braço, câmera por chaves com as curvas da biblioteca, deriva e impulso de câmera, legenda na especificação, a fila de ajustes 2–11 aplicada e a textura desenhada. Ele passou no aceite (52 de 53), mas a fila de estilo espera a aprovação do autor antes de virar o motor do kit (`motor.md` §3).
- **Som:** o kit ainda não tem banco de efeitos nem gerador de cama. A mistura das duas camadas de efeitos (câmera e ação) é feita à mão, a partir do `TOMADAS.md`.

## Medir outra referência com as mesmas ferramentas (o método da perícia)

Para estudar mais um vídeo do mesmo estilo (e alargar as faixas), ou um estilo novo, numa pasta `analise/<estilo>/zN-<id>/`:

1. **Fonte:**
   - Baixe na maior resolução (`yt-dlp -F` para ver os formatos; `-f "<id 4K>+<áudio>"`).
   - Escolha a faixa de áudio **original**: o YouTube serve dublagens automáticas, e o `info.json` diz qual faixa é a original.
   - Salve `fonte/audio_original_<idioma>.flac` e uma cópia de imagem em 1080.
2. **Medidas automáticas** em `dados/`, nesta ordem, um passo pesado por vez:
   1. `transcrever.py AUDIO dados <idioma>` (no idioma original, nunca traduzido);
   2. `pericia_quadros.py VIDEO_1080 dados`;
   3. `pericia_som.py AUDIO_ESTEREO.wav dados`;
   4. `pericia_planos.py dados`;
   5. pares de quadros em resolução cheia no meio de cada tomada (`Tnn_qAAAA.png`, como o `aceite.py` faz), depois `pericia_imagem.py`;
   6. `pericia_legenda.py VIDEO_1080 dados`;
   7. `juntar_medidas.py dados`.
3. **Pranchas para ler todos os quadros:**
   - `pranchas_60.py VIDEO PASTA dados`: 60 quadros consecutivos por imagem, com tempo, velocidade e marca de corte;
   - `folhas_cartelas.py VIDEO_1080 dados`: cada cartela de legenda recortada, com o texto ouvido.
4. **Conferências:**
   - `conferir_transcricao.py`: 2 modelos de transcrição comparados;
   - `verificar_cortes.py VIDEO_1080 dados`: separa corte verdadeiro de chicote e órbita. O detector de cortes conta a mais; calibre com `--rotulos` a partir da leitura dos quadros.
5. **Leitura quadro a quadro:**
   - Um agente por vídeo lê todas as pranchas e escreve `dados/analise_visual.md`: decupagem, câmera prancha a prancha, luz, cenário, personagens, ritmo e regras, cada afirmação com o quadro de prova.
   - Diga ao agente que o medidor de câmera erra em borrão, cena escura e voo 3D, e que ele deve corrigir a leitura nesses trechos.
6. **Cruzamento** (na pasta do estilo):
   - `estudo_roteiro.py`: roteiros e métricas de fala;
   - `separar_fontes.py` (Demucs; voz, bateria, baixo, outros) → `analisar_fontes.py` (cama sob a fala, tonalidade, batida, cada efeito) → `folhas_efeitos.py` (os quadros de cada efeito forte, para dizer o que o som acompanha);
   - `comparar_referencias.py`: REGRA, FAIXA ou VARIÁVEL, e as faixas do aceite (copie o `medidas_estilo.json` novo para `kit/referencia/`);
   - `validar_aceite.py`: prova a régua por deixa-um-fora;
   - por fim, escreva o `ESTUDO-<ESTILO>.md` com as regras dos N vídeos e a evidência.

Cada script diz no cabeçalho o que mede e como usar. A perícia de um vídeo de 90 s leva ~30–40 min de máquina nesta configuração.
