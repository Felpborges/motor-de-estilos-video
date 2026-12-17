> Guia completo do estilo. Os caminhos citados aqui são relativos à pasta do estilo (`estilos/ricks-clips/`), não a `references/`. O resumo prático é o `ESTILO.md`.


# Short animado

Um short animado aqui é feito como filme pequeno: **pré-produção** na conversa (ideia e roteiro), a voz chega e
**trava o relógio**, a **decupagem** decide elenco, planos e luz antes de qualquer cena, o **set** é montado e
filmado em código, o **copião** é conferido em folhas, e a **finalização** junta som, imagem e entrega. Cada parte
abaixo tem uma letra (A a G); os guias em `references/` têm o detalhe e os números de cada uma.

## O estilo, camada por camada

Tudo aqui foi medido em 5 vídeos de referência (engenharia reversa do Ricks Clips) e aprovado numa réplica.

| Camada | Como é |
|---|---|
| Personagem | 2D, cabeça redonda e corpo de feijão; um cartão desenhado em canvas que gira só no eixo vertical para encarar a câmera |
| Mundo | 3D de primitivas: madeira, parede e chão com textura pintada à mão, traço escuro nas bordas, sombra macia de contato |
| Luz | palco iluminado num cômodo escuro por uma lâmpada desenhada com halo e cone (ou dia, mar, noite, diagrama); profundidade de campo nos closes; nenhum desfoque de movimento |
| Câmera | viaja dentro do cenário, uma imagem nova a cada ~1,6 s |
| Montagem | troca de plano devagar, a cada ~3 a 5 s, quase sempre por fusão de ~7 quadros |
| Legenda | branca e grossa, 1 a 3 palavras por cartela, entrando 3 a 5 quadros antes da palavra falada |
| Som | trilha e efeitos discretos, sintetizados, por baixo da voz |
| Saída | 1080×1920, 30 fps, exatamente a duração da voz (1ª palavra em 0,00 s, ~0,2 s depois da última); a voz do usuário não é alterada |

Arquivos finais: `out/<nome>-entrega.mp4` (o que se manda e se publica: ~25 MB para 30 s),
`out/<nome>-com-audio.mp4` (o mestre, CRF 14, ~270 MB para 30 s) e `out/<nome>.mp4` (só imagem).

**A prova de que funciona:** o estilo foi aprovado numa réplica de estudo de 39 s (9 planos, 1172 quadros), aprovada pelo
dono depois de 4 rodadas de correção ("o estilo está aprovadíssimo"). O código dela está em
a réplica não acompanha o pacote (era um vídeo de outro criador refeito plano a plano, só para estudo); as técnicas dela já estão no motor e nos guias. O modelo do kit (`kit/modelo/`) já abre
renderizando uma demonstração de 5 s.

## Combinados (valem do começo ao fim)

**O que é nosso e o que não é**
- **A história é sempre original.** As referências ensinaram a linguagem (planta do roteiro, câmera, ritmo, desenho);
  tema, cenários, falas e planos são nossos. Pedido de "igual ao vídeo X" vira uma história nova na mesma linguagem
  (o começo pode ser outro: o que se copia é a edição, não o vídeo). Plano a plano do vídeo de outro criador, nunca.
  A réplica do kit é estudo interno e não vai a público.
- **Quem pode aparecer:** pessoa viva real não vira personagem nem alvo de piada; mascote ou logo de marca, nunca.
  Figura histórica morta há muito tempo pode (a réplica tem o Edison), com franqueza sobre o que é lenda. Feito de
  alguém vivo ("um físico inglês provou…") se conta sem desenhar a pessoa: o lugar e os objetos dela (escritório
  vazio, quadro-negro, jaleco no cabide), uma silhueta anônima ou o "você" no papel.

**A voz é a régua**
- Narração não se corta, não se estica, não se retima: a imagem é que se encaixa nela. O substantivo falado está na
  tela no quadro em que é dito, e cada reação de rosto cai de 0 a 3 quadros antes da palavra que a provoca.
- A legenda queimada faz parte do estilo e vai por padrão (sem ela só se o usuário pedir). Texto dentro do mundo
  (placa, cartaz, caderno) lê certo, nunca espelhado.

**A máquina**
- **Projeto fora de pasta sincronizada** (iCloud com "otimizar armazenamento", OneDrive, Dropbox): o sistema tira o
  `node_modules` do disco e o render trava esperando o download. Use `~/shorts/<slug>` (Mac/Linux) ou
  `%USERPROFILE%\shorts\<slug>` (Windows) e copie só o MP4 final para onde o usuário quiser.
- **Um processo pesado por vez** (render, mixagem, transcrição, finalização). A máquina do autor tem 16 GB; dois
  Chromes sem cabeça juntos podem travar. Todo comando pesado vai pela fila: `python3 <skill>/kit/ferramentas/fila.py --
  <comando>` (ex.: `fila.py -- node render.mjs folha --cada=0.25`); ela só deixa um rodar por vez na máquina inteira, e os
  outros esperam a vez. Assim dá para **construir vários vídeos ao mesmo tempo** (escrever código é leve) sem travar
  nada. Render alheio fora da fila, de OUTRO projeto: não mexa nele; se o seu travar na abertura, mate só o seu e avise.
- **Windows também.** Só os scripts Python e o `render.mjs` (nada só de macOS, como `say` ou `open`), e diga ao
  usuário o que não foi testado no Windows (`references/motor.md` §11).

**A conversa**
- A lista de tarefas fica sempre atualizada, e a folha de contato vai ao usuário **antes** do render longo.
- Da chegada da voz até a entrega o trabalho corre sem consulta. A única pergunta que cabe no meio é quando a voz e o
  roteiro não batem.

## Mapa dos guias e números de bolso

| Guia | Em que parte | O que tem |
|---|---|---|
| `references/portao-de-qualidade.md` | E | o portão antes do render: ficha do objeto novo, cards em qualidade final, a lista Q1 a Q14, o crítico independente e o leitor cego |
| `references/leitor-cego.md` | E | a leitura cega: folhas sem legenda numa pasta neutra (`folha_cega.py`), o pedido ao subagente, as regras e o formato do leitor, o confronto com o roteiro e quando reprova |
| `references/impacto-e-estilo.md` | A3, A4, C2 | o filtro de impacto do tema (6 itens), o gancho "E se", as 5 famílias visuais das referências e como escolher uma por história |
| `references/roteiro-e-ideias.md` | A3, A4 | o que faz uma ideia servir, as 2 plantas, palavras por segundo, fórmulas de gancho e de virada, sintaxe do `roteiro.txt`, checagem de fatos, gravação da voz |
| `references/personagens.md` | C1, D2 | a cartilha do rosto e dos dentes, elenco, a ficha, todos os parâmetros de pose, a tabela de expressões, animação, gestos (`gestos.js`), mão atrás do cartaz |
| `references/camera-e-ritmo.md` | C2, D3 | os três relógios (plano, estação, cartela), números de ritmo, tamanhos de plano, movimento de câmera (com pontos de passagem), `planos.json` campo a campo, transições (com o clarão), sincronia, legenda |
| `references/mundo-e-luz.md` | C2, D1 | o mapa de luz da história (§5.5), cenários, textura pintada, materiais, traço, sombra, presets de luz, lâmpada, pós, efeitos, qualidade final |
| `references/som.md` | F1 | trilha, efeitos, níveis, `som.py` e `mixar.py`, masterização |
| `references/motor.md` | sempre que mexer em código | arquitetura, contrato de tempo, `render.mjs`, API do `historia.js` e do contexto `m`, libs, ferramentas, armadilhas, requisitos |

Ordem de leitura: o `historia.js` do modelo é o esqueleto (leia inteiro); `motor.md` §4, §5 e §10 antes da primeira
linha de código; dos outros guias, o sumário e só a seção da parte em que você está. Os cenários e objetos prontos de `kit/acervo/` são os melhores exemplos de código para copiar.

**Números de bolso**
- **Herói da casa** (`ELENCO.heroi` do modelo, `pernas: 215`): topo da cabeça ≈ 2,3 m, centro do rosto ≈ 2,0 m,
  ombro ≈ 1,55 m, mão solta ≈ 1,0 m. Close do rosto: `alvo` y 1,75 a 2,0 · `dist` 2,9 a 3,4 · `fov` 30. Corpo
  inteiro: `alvo` y 1,1 a 1,3 · `dist` 6 a 8 · `el` 10 a 16. Geral do cômodo: `dist` 9 a 12 · `el` 20 a 35.
  No 9:16 a meia-largura visível a 4 m com fov 30 é só ±0,6 m: encene em profundidade. Personagem novo:
  `node render.mjs ficha <nome>` imprime os mesmos números para ele (C1).
- **Luz do estilo**: `luz-aprovada.json` na raiz do projeto (cômodo escuro com lâmpada); o `tempo.py` já a põe em
  cada plano. Foco nos closes: `"foco": { "alvo": [x, 1.9, z], "abertura": 0.03 }`.
- **Ritmo**: plano a cada 3 a 5 s, estação a cada 1,5 a 1,8 s, fusão de 7 quadros. 30 s ≈ 6 a 9 planos e 15 a 20
  estações; 40 s ≈ 8 a 12 e 20 a 26; 60 s ≈ 12 a 18 e 30 a 38.
- **Legenda**: faixa de 68 a 73 % da altura; nada com texto (quadro, placa, cota) nessa faixa.

---

## A · Pré-produção (na conversa)

### A1 · Triagem: de onde a gente parte

Arquivo de voz já anexado: vá direto para B (com o roteiro, se houver: ele deixa a legenda exata). Senão, uma
pergunta só (AskUserQuestion, ou texto se a ferramenta faltar): **"De onde a gente parte?"**

| Resposta | O que fazer |
|---|---|
| **Narração pronta** | peça o arquivo (wav, mp3, m4a) e o texto do roteiro; siga para B quando chegarem |
| **Tenho o roteiro, falta a voz** | ajuste o roteiro por A4 se precisar, devolva com as dicas de gravação e peça o arquivo |
| **Quero ideias e roteiro** | vá para A3; se ele não disse a duração, pergunte: o padrão é **40 a 60 s** (as referências têm 39 a 65 s); 20 a 35 s é aceito (planta curta) |

### A2 · Quem fala

A voz é do usuário: gravada por ele ou gerada num TTS de qualidade (ElevenLabs ou similar) e exportada sem música.
Voz de sistema (Luciana no Mac, a voz pt-BR do Windows) serve só de **prévia** de ritmo, e você avisa quando usar.
Se o próprio usuário mandar uma voz de sistema como narração final, avise uma vez que ela soa robótica e siga com
ela (a decisão é dele; não trave o trabalho por isso).

**Voz gerada no Higgsfield** (quando ele pedir e as ferramentas `mcp__higgsfield__*` existirem; testado em
dez/2026):
1. `list_voices` mostra as vozes da conta; a de `voice_type: "element"` com o nome dele é a voz clonada. Use essa,
   não um preset em inglês.
2. Modelo `elevenlabs_v4` (o que melhor fala português lá), texto na forma **falada** do roteiro (o lado direito de
   `[1995|mil novecentos e noventa e cinco]`), `batch_size: 2` para ele escolher.
3. Orce antes com `estimate_audio_cost` (31 s custaram 4,6 créditos as duas) e gere com o `quote_ref`.
4. Baixe para `som/`, transcreva as duas (faster-whisper) para conferir que nada foi pulado nem trocado, diga a
   duração e onde cada uma pausa, e mande os arquivos para ele ouvir: você não ouve o timbre, ele sim.

### A3 · Pauta: 10 ideias

Leia `references/roteiro-e-ideias.md` §1 e `references/impacto-e-estilo.md` §2 (o filtro de impacto: só entra tema que
passa em 4 dos 6 itens; curiosidade sem perigo e sem deboche soa como explicação, não como história). Entregue **exatamente 10 ideias** numeradas, da mais forte para a mais
fraca, cada uma na ficha de lá: título de 5 a 7 palavras, planta, gancho exato de 10 a 16 palavras, objeto-herói,
quem duvida ou o "você", a virada em 1 linha, a causa em palavras de casa, a imagem final, por que anima bem em 3
momentos, e **verdade, lenda ou disputado** com 1 ou 2 fontes. Diga qual você faria e por quê, e peça um número
(ou "mais").

A ideia serve quando tem (padrão dos 5 vídeos de referência): um fato real dramatizado, um **objeto desenhável que
atravessa a história**, uma **causa invisível que a imagem consegue mostrar**, alguém que duvida (ou "você" na cena)
e um **final que é uma imagem física**, não uma conclusão. Uma busca na web por ideia antes de oferecer; lenda viral
não se apresenta como fato. Misture eras, lugares e as duas plantas. Nada gráfico, nada político.

### A4 · Roteiro

Leia `references/roteiro-e-ideias.md` §2 a §9. Só a narração (nenhuma rubrica no texto falado), no alvo de
**3,0 palavras faladas por segundo** (2,9 a 3,2): 40 s ≈ 120 palavras, 60 s ≈ 180. A planta medida, em cinco
tempos:

| Tempo | O que acontece |
|---|---|
| **Gancho** | a 1ª frase, sem preparação, com o objeto e um número ou ameaça; o quadro 0 já mostra isso |
| **Chão** | 1 a 2 frases de contexto: quando, onde, quem, um detalhe concreto |
| **Escada** | 2 a 4 batidas, cada uma maior; alguém duvida ou debocha |
| **Virada** | "Mas…", "Acontece que…": o mecanismo, a causa invisível, com uma analogia de casa |
| **Imagem final** | o payoff: curto, físico, irônico, e são as últimas palavras do vídeo (sem CTA, sem moral) |

Gancho "E se" (quando pedido): a hipótese absurda vira fato real na 2ª frase; regras em `impacto-e-estilo.md` §3.
Escreva para o ouvido: frases de 8 a 16 palavras, números por extenso na fala, nada que descreva o que o espectador
já está vendo. Número ou sigla usa a sintaxe `[mostrado|falado]` do `roteiro.txt` (`[1831|mil oitocentos e trinta e
um]`: a legenda mostra 1831, o alinhamento casa com a fala). Cada fato apresentado como verdade é checado; lenda
ganha o "colchão" honesto ("diz a história que…").

O roteiro volta ao usuário em quatro peças: o texto num bloco copiável, com contagem de palavras e duração
estimada; um parágrafo com o plano visual (os planos que você vai animar); as dicas de gravação (§9 do guia: uma voz
só, calorosa, pausas naturais nos fins de frase, sem música, wav ou mp3); e o pedido: "Grava (ou gera) a narração e
me manda que eu faço o vídeo inteiro." O texto final vira o `roteiro.txt` de B; se a gravação mudou o texto, peça a
versão final.

---

## B · O relógio (a voz chegou)

### B1 · Abrir o projeto

O kit mora em `<skill>/kit/`: `modelo/` = o motor + um `historia.js` de demonstração; `ferramentas/` = os scripts
Python; `acervo/` = os personagens, cenários e objetos já prontos de vídeos anteriores (`acervo/ACERVO.md`);
`<skill>` é a pasta deste ESTILO.md (instalada
em `~/.claude/skills/motor-de-estilos/estilos/ricks-clips`, no Windows `%USERPROFILE%\.claude\skills\motor-de-estilos\estilos\ricks-clips`). O kit é somente
leitura.

```bash
python3 <skill>/kit/ferramentas/novo_projeto.py ~/shorts/<slug> --nome <slug>
cd ~/shorts/<slug> && npm install
node render.mjs at 0.5 3.5        # fumaça: a demonstração tem de renderizar 2 quadros em out/teste/
```

Precisa de (detalhe em `references/motor.md` §11): **Node ≥ 22.12**; **Chrome ou Edge** instalado (o
`puppeteer-core` não baixa navegador; `CHROME_PATH` se estiver em lugar estranho); **ffmpeg** no PATH; **Python 3**
com `numpy`, `opencv-python`, `Pillow`, `soundfile`, `pyloudnorm` e `faster-whisper` (este é opcional: sem ele o
`tempo.py` alinha pelo roteiro, B2). No Windows o comando costuma ser `py` em vez de `python3`. `npm install` que
falha por rede é assunto do usuário: peça a ele, e nunca desligue TLS nem contorne proxy.

Copie a voz para o projeto (`som/narracao.<ext>`) e grave o roteiro final em `roteiro.txt` (UTF-8, a sintaxe de A4).

### B2 · Travar o relógio

```bash
python3 <skill>/kit/ferramentas/tempo.py som/narracao.m4a . --roteiro roteiro.txt --idioma pt
```

O faster-whisper entra só para emprestar os tempos; a grafia vem do `roteiro.txt`. Saem:

| Arquivo | O que é |
|---|---|
| `som/voz.wav` | a voz aparada: 1ª palavra em 0,00 s, 0,20 s de cauda |
| `som/transcricao.json` | o que a transcrição ouviu, bruto |
| `tempo.json` | palavras, frases, cartelas e as medidas de ritmo |
| `planos.json` | troca a demonstração por **um plano por frase**, já com a luz aprovada, para você preencher; se o `planos.json` já é seu, só atualiza `frames` e `cartelas` |

As palavras junto de pausa são encaixadas no silêncio medido pela energia (a transcrição cola a pausa no começo da
palavra seguinte, e a legenda entraria antes da voz).

**Sem transcrição** (`--sem-transcricao`, ou sozinho quando o faster-whisper não está instalado): os tempos saem do
roteiro e das pausas medidas na voz. Cada palavra pesa pelas sílabas, e as frases caem nas pausas. Mesmos arquivos de
saída, com `medidas.modo = "sem_transcricao"` e todas as palavras `estimado`. Medido contra o modo normal em 4 vozes:
os inícios de frase (onde os planos trocam) erram até 2 quadros; uma palavra solta no meio de frase longa, até ~10.
Duas exigências: o `roteiro.txt` tem de ser **exatamente** o que a voz diz (sem transcrição ninguém percebe palavra
trocada; só um ritmo absurdo dispara "ATENÇÃO"), e número lido por extenso vai como `[1995|mil novecentos e noventa
e cinco]`. Sem roteiro, nos dois modos, não há como alinhar: você não ouve áudio, peça o roteiro. Prefira a
transcrição quando ela existe; o modo sem ela é para máquina onde o faster-whisper não instala.

No relatório, confira: palavras faladas por segundo perto de 3,0, pausas nos fins de frase, as palavras "com tempo
estimado" (veja no `tempo.json` se a cartela delas entra junto da voz). Cartelas de uma palavra entre 45 e 65 % é o
normal em português (palavra-função gruda na seguinte); não reagrupe à mão por esse número. Total de quadros =
`frames`. **Daqui em diante o relógio está travado**: qualquer mudança de voz refaz B2, F1 e F2 (ou B3, se a animação
já existe).

### B3 · Voz nova num vídeo já animado

Quando a narração final chega depois (o vídeo foi feito sobre uma prévia), não reescreva a `historia.js`: cada quadro
dela foi casado com a voz antiga, e refazer à mão custa horas. A mesma palavra nas duas vozes vira um par de quadros, e
o motor toca a ação no compasso da voz nova (`"relogio"` no `planos.json`, motor.md §8):

```bash
mkdir -p voz-antiga && cp tempo.json planos.json src/historia.js som/voz.wav voz-antiga/
python3 <skill>/kit/ferramentas/tempo.py som/narracao-nova.mp3 . --roteiro roteiro.txt   # o MESMO roteiro
python3 <skill>/kit/ferramentas/trocar_voz.py . --antigo voz-antiga/tempo.json
```

O `trocar_voz.py` leva planos, estações, viagens, efeitos e marcos para o tempo novo e avisa os trechos em que a ação
passa a andar a mais de 2× ou a menos de 0,5× da velocidade de antes. Depois, o caminho normal: copião (E) olhando
as trocas de plano e os golpes, som (F1), render (F2). Uma voz bem mais rápida encurta as viagens de câmera; se
alguma ficar abaixo de ~10 quadros e parecer um tranco na folha, alongue-a no `planos.json`. Se o roteiro mudou
(palavra nova ou cortada), o script recusa: aí é refazer os planos afetados.

---

## C · Decupagem (antes de qualquer cena)

### C0 · O acervo primeiro (o que já existe não se desenha de novo)

Antes de decidir elenco e cenários, leia `src/acervo/ACERVO.md` (o projeto nasce com uma cópia do acervo do kit) ou
rode `python3 <skill>/kit/ferramentas/acervo.py listar`. Para cada personagem, cenário e objeto da história, a ordem é:
**usar** a peça do acervo como está → **variar** pelas opções dela (`op`: cor, móvel a mais ou a menos) → só então
**desenhar** a peça nova, já no formato do acervo (em `src/acervo/`, com o comentário de cabeçalho), para que ela entre no
acervo no fim do vídeo (F3). A decupagem (C2) também puxa daqui: um cenário do acervo já traz as medidas e os
enquadramentos que funcionaram. Cada vídeo deixa o acervo maior, e o seguinte sai mais rápido.

### C1 · Elenco e ficha

O herói da casa é o personagem aprovado na réplica (cabelo-capacete castanho, camisa azul, rosto na cartilha
medida); ele está no `ELENCO` do modelo e em `PERSONAGENS.heroi` do acervo. Personagem novo usa a mesma estrutura (`roupa`, `cabelo`, `tom`, `traco`,
`feicao`, `olho`, `pernas`) e varia cor, cabelo, roupa e acessório sem sair da cartilha:
- feições como **forma cheia marrom** (nunca traço preto fino);
- sobrancelha em arco grosso, olhos de elipse cheia, boca pequena em "lente";
- sorriso aberto em meia-lua com **4 dentes no meio da faixa escura** (2 retângulos no centro, 2 cunhas nas pontas);
- cabeça um pouco mais larga que alta, cabelo que é a própria elipse da cabeça com mechas finas mais claras.

Com o `ELENCO` escrito, a **ficha** vem antes de tudo o mais, porque os números dela alimentam a decupagem:

```bash
node render.mjs ficha            # todos do ELENCO; ou: node render.mjs ficha heroi vizinha
```

Sai `out/ficha-<nome>.jpg`: o corpo inteiro com régua em metros (topo da cabeça, centro do rosto, queixo, mão), o
close sugerido com as faixas do quadro (rosto 40 a 60 %, legenda 68 a 73 %), cada expressão em close e cada braço do
catálogo, sob a luz do 1º plano do filme. O terminal imprime as alturas e a câmera do close (`alvo`, `dist`): esses
números entram nas estações em vez de chute. Olhe a ficha (Read) e corrija cartilha, cor e proporção ali, onde é
barato. `personagens.md` §10 explica cada painel; expressão feita como objeto no `historia.js` não entra na ficha
(confira com `node render.mjs at` no quadro dela).

### C2 · O `PLANO.md` (a decupagem em si)

Leia `references/camera-e-ritmo.md` (§1 a §7 e §10). Antes de qualquer código, o projeto ganha um `PLANO.md` com
**uma linha por plano**: quadros (`f0`–`f1`), as palavras que caem nele, a **função na história**, cenário, preset de
luz, tamanho (detalhe / close / médio / geral / grande geral), as estações de câmera (onde começa, para onde viaja e
em qual palavra), quem está em cena com que expressão e pose em qual palavra, efeitos (brilho, poeira, arcos…) e a
deixa de som. O que mais pesa na decupagem:

- **Três relógios separados**: plano novo a cada ~3 a 5 s (30 s ≈ 6 a 9 planos, 60 s ≈ 12 a 18), estação nova a cada
  ~1,5 a 1,8 s (30 s ≈ 15 a 20, 60 s ≈ 30 a 38), cartela a cada ~0,35 s (o `tempo.py` já fez). A velocidade vem da
  câmera viajando dentro do cenário, não de cortar mais: imagem nova a cada plano vira slideshow de fusões.
- **O quadro 0 já é o gancho em ação**, com voz e legenda, sem título, sem fade. 4 de 5 referências abrem em close ou
  detalhe e revelam o mundo em 1 a 3 s.
- **Ilustre literalmente** cada substantivo forte no quadro em que é dito; os objetos carregam a piada.
- **O objeto se comporta como coisa de verdade**: aparece antes de ser usado (nunca surge na mão no quadro do uso),
  não some da mão entre dois planos, fica onde foi largado (o plano seguinte no mesmo cenário o mostra lá) e, quando a
  voz conta um ganho ou uma perda (dinheiro, prêmio, a cidade salva), o objeto desse ganho entra no quadro. Anote no
  `PLANO.md` onde cada objeto-chave está no começo e no fim de cada plano.
- **O gesto que volta e o olhar antes do tamanho**: se o roteiro planta um gesto para o payoff
  (`roteiro-e-ideias.md` §5), encene as duas pontas com enquadramento parecido; revelação grande começa no
  personagem olhando (`camera-e-ritmo.md` §4).
- **Varie tamanhos e ângulos**: close na altura dos olhos (`el` 2 a 5), geral em plongée (`el` 20 a 35); nenhum
  ângulo repetido em planos vizinhos; nunca câmera zenital sobre o boneco (ele é um cartão e achata).
- **Composição 9:16**: centro da cabeça entre 40 e 60 % da altura; a faixa de 68 a 73 % é da legenda (cai no
  tronco ou no chão, nunca no rosto).
- **Cada tempo da planta tem o seu andamento**: o falso desfecho respira (o plano mais calmo); a virada acelera
  (planos curtos, mais viagens); a explicação é o plano mais longo (câmera quase parada num lugar-metáfora); o payoff
  é uma revelação física e o vídeo acaba 0,04 a 0,41 s depois da última palavra.
- **A família visual vem da história** (`impacto-e-estilo.md` §4): lâmpada no escuro, épico de época, sol saturado,
  escritório claro ou clima que escala. Escolha pelo lugar e pela aposta, anote no topo do `PLANO.md` com a cor-código
  do vídeo, e não repita a família do vídeo anterior por hábito.
- **A luz conta a história**: a função de cada plano escolhe a luz dele (tabela em `mundo-e-luz.md` §1.7 e §5.5). A
  situação fica na luz-base do vídeo; passado, lembrança ou fogo em `forno`; a explicação em `diagrama` ou `clara`;
  perda, medo ou "deu errado" em `frio`; o payoff volta à base, mais quente. Uma temperatura por momento da
  história: voltar ao momento é voltar à luz, e trocar de luz sem trocar de momento confunde quem assiste.
- **Como um plano entra no outro**: fusão de ~7 quadros é o padrão (o motor já faz se o plano não disser nada).
  Salto de tempo ou de lugar (lembrança, "anos depois", "enquanto isso") entra com
  `"entrada": { "tipo": "clarao" }`: 8 quadros de branco quente por cima da fusão, e a cena nova nasce dele. Corte
  seco (`"corte"`) só quando a troca tem de doer.
- **Nada fica parado**: quadros idênticos abaixo de ~1 % do vídeo; toda estação "parada" tem `deriva`; o
  `finalizar.py` avisa todo trecho quase parado de 4 quadros ou mais.

---

## D · Set e filmagem (o `historia.js` e o `planos.json`)

### D1 · O set: cenários (`src/historia.js › montar(K)`)

Leia `references/mundo-e-luz.md`. Cada cenário é um `THREE.Group`, e `montar` devolve `{ nome: grupo }`; o plano
escolhe o seu por `"cena"`. Cenário e objeto do acervo entram por import (`import cozinha from
'./acervo/cenarios/cozinha.js'`; contrato e exemplo em `src/acervo/ACERVO.md`): o vídeo acrescenta os seus objetos ao
grupo e só depois passa o `contornar`. Peça nova que pode servir a outro vídeo nasce em `src/acervo/` no mesmo formato,
não solta dentro do `montar`.

| Ferramenta | Para quê |
|---|---|
| oficina (`src/lib/oficina.js`): `manchar`, `lapis` | pintar paredes, pisos e papéis à mão |
| `paredePintada`, `lambri`, `papel` | superfícies prontas no estilo |
| de `criarOficina(K)`: `lampada` | a lâmpada desenhada (fio, soquete, bulbo, halos e cone) |
| `penumbra` | a penumbra no chão |
| `semFundo` | piso que não corta as pernas longas do cartão |
| **`pousar(obj, x, y, z)`** | põe a BASE do objeto em `y` |
| primitivas de `formas.js` (`rb`, `cyl`, `sph`, `torno`, `extrusao`, `caixaMacia`…) e materiais `toon` de `mundo.js` | a construção |
| `contornar(grupo, 3)` | o traço; sempre por último, depois de tudo dentro do cenário |

Duas regras que o teste ensinou:
- **`pousar` no lugar de `position.set`** para tudo que fica em pé: `painel()` (quadro-negro, placa, cartaz, régua)
  tem o centro no meio da altura e `position.set(x, 0, z)` enterra metade dele, o erro mais repetido no teste.
- **O que fica em cima de um móvel é filho dele** (`mesa.add(prato)`): escondeu ou moveu a mesa, o prato vai junto.

Monte 3 a 5 camadas de profundidade e um objeto-herói bem desenhado, e reaproveite o mesmo cenário em vários planos
com luz e câmera diferentes.

Já está no código o que a réplica aprendeu com as correções do dono: textura do fundo pintada (manchas + pinceladas,
nunca cor chapada), luz quente de lâmpada caindo para o escuro nos cantos, a lâmpada como desenho (não esfera 3D),
sombra de contato macia sob cada personagem, resolução e subquadros de qualidade final, nenhum desfoque de movimento
(`obturador` 0).

### D2 · A ação (`PLANOS`, `SEGUE`)

Cada plano é uma função pura: `PLANOS[id](q, m, Fi)` recebe o quadro dentro do plano e monta tudo do zero (leia
`references/motor.md` §4 e §5).

- **Repõe o estado-base** do cenário no começo de toda ação (posição de objetos, visibilidades, cores): vários
  planos dividem o mesmo cenário e o render não vai em ordem.
- **Estados discretos pelo quadro inteiro `Fi`** (expressão, piscada, objeto que aparece): com `q` a troca cai no
  meio do quadro e vira fantasma (foi o erro da boca que alternava sorriso aos 36 s da réplica).
- **Personagem**: `m.ator(nome, pose)` soma a "vida" (piscada e respiração) sozinho; reações por quadro
  (`estica`, `pulo`, `treme`, `suor`), olhar (`olhar`, `aperta`), braços e objetos. A mão que segura um cartaz fica
  **atrás** dele (`bracoD_atras` / `bracoE_atras`). Troca de expressão de 0 a 3 quadros antes da palavra.
- **Vida na ação** (`src/lib/gestos.js`, `personagens.md` §7.9): o rosto troca em degrau, o corpo não. Braço que
  aponta, oferece ou empurra anda com `gesto(F, f0)` (recua 3 quadros, vai em 7, passa do ponto e assenta em 4);
  susto, impacto e cabeça que salta já vêm medidos (`susto`, `impacto`, `afundar`); `acento(F, [quadro])` faz a
  cabeça marcar de 1 a 3 palavras fortes do vídeo (a virada, o número), nunca toda frase. A câmera não treme.
- `SEGUE` para a câmera acompanhar quem anda.
- Nunca `Math.random`, nunca variável que acumula entre quadros: `rnd(i)` e funções de `q`.

### D3 · Câmera e luz de cada plano (`planos.json`)

- **Câmera**: `estacoes` com `cam` (`az`, `el`, `dist`, `alvo`, `fov`), `deriva` (creep de segurança) e `viagem` (a
  duração que **termina** no `f` da estação; `f − viagem` ≥ `f` da anterior). Quando a viagem precisa contornar
  (dar a volta no personagem, subir por cima da mesa, passar pela porta em vez de atravessar a parede), a estação
  ganha `"por": [cam, …]`: a câmera passa por esses enquadramentos sem parar, em velocidade contínua. Detalhe e
  números em `camera-e-ritmo.md` §4 e §5.
- **Luz**: `"luz"` (preset de `mundo.LUZ`) + `"luzTroca"` (céu, hemisfério, sol, tinta do elenco e `pos` de imagem)
  + `"foco"` nos closes. O motor repõe todas as opções de imagem a cada plano.

---

## E · Copião (conferir antes do render longo)

```bash
node render.mjs cards                       # um quadro por momento-chave → cards/
python3 <skill>/kit/ferramentas/folha.py cards --saida out/cards-folha.jpg
node render.mjs folha --cada=0.25           # o vídeo inteiro a cada 0,25 s, rascunho → out/folha/
python3 <skill>/kit/ferramentas/folha.py out/folha --saida out/folha.jpg   # parte em folha-1.jpg, folha-2.jpg… (40 por folha)
node render.mjs determinismo                # o mesmo instante tem de sair igual em qualquer ordem
node render.mjs at 3.2 6.0 --manter         # quadros avulsos, em qualidade final, para olhar de perto
```

Olhe as folhas (Read nas imagens) com esta lista de defeitos, todos já vistos neste projeto:

| Onde | O que procurar |
|---|---|
| **Rosto** | sobrancelha encostando na linha do cabelo (alta demais), dentes fora da cartilha, boca ou olho que muda no meio de um quadro, expressão que não lê no tamanho do celular |
| **Personagem** | mão na frente de algo que ela segura; personagem cortado pelo piso (falta `semFundo`); sombra de contato faltando ou dura; cabeça cortada no topo do close; corpo sem cabeça na borda do quadro (câmera baixa num objeto com o herói atrás: tire-o do quadro ou mostre o rosto) |
| **Imagem** | fundo chapado (falta `manchar`), lâmpada sem halo, cena clara demais nos cantos (o estilo cai para o escuro), legenda em cima do rosto, texto espelhado, objeto sem traço (entrou depois do `contornar`), objeto enterrado pela metade no chão ou na mesa (faltou `pousar`), objeto boiando onde havia um móvel escondido |
| **Legenda sobre texto do cenário** | quadro-negro, placa, cota, rótulo: no rascunho de 640 px o branco do giz e o da legenda viram uma coisa só e passa batido. Para todo plano com texto no cenário, renderize um `at` em qualidade final no meio dele; o certo é o texto do cenário ficar fora da faixa de 62 a 78 % da altura |
| **Câmera** | no 9:16 a meia-largura visível é `d·tan(hfov/2)` com `hfov = 2·atan(tan(vfov/2)·0,5625)` (a 4 m e fov 30, ±0,6 m): encene em profundidade, não em largura. Câmera atravessando parede ou objeto, poste na frente do rosto, estação parada sem deriva |
| **Ritmo** | plano de imagem que não muda por mais de ~1,6 s sem um evento, palavra-chave dita sem o objeto na tela |
| **Luz** | olhada de longe, a folha tem de ler como blocos de cor que mudam junto com a história (`mundo-e-luz.md` §5.5) |

**O portão de qualidade** (`references/portao-de-qualidade.md`, obrigatório em todo vídeo): ficha de cada objeto novo em
close antes de usá-lo, cards em qualidade final (um por estação), a lista Q1 a Q14 (atravessamento, rosto cortado na
borda, tronco sem cabeça, objeto mal desenhado, substantivo fraco, plano vazio, repetição, efeito sobre o rosto,
composição, ação que não lê, payoff sem o objeto, imagem que não conta sozinha, objeto sem continuidade), um **crítico independente** que não
construiu o vídeo e, na mesma rodada, um **leitor cego** (`references/leitor-cego.md`): um subagente novo que vê só os
quadros sem legenda e sem som, numa pasta neutra, e conta o que entendeu; a leitura é confrontada com o roteiro frase a
frase. O render final só começa quando uma rodada inteira passa limpa nos dois. A régua é a réplica e a torrada aprovadas. O tempo das etapas se anota,
mas nunca é meta: qualidade antes de velocidade.

Mande ao usuário a folha de cards com uma linha por plano ("o que cada um mostra") e só depois comece o render
final. Ajuste pedido entra antes do render longo.

---

## F · Finalização

### F1 · Som (`som.py` → `mixar.py`)

Leia `references/som.md`. Só com a imagem travada:

```bash
python3 <skill>/kit/ferramentas/som.py .              # trilha e efeitos a partir de planos.json e tempo.json → som/
python3 <skill>/kit/ferramentas/mixar.py som/voz.wav .    # → som/mix.wav e o relatório de níveis
```

Sempre a voz **aparada** (`som/voz.wav`): as cartelas e os planos estão no relógio dela. O relatório do `mixar.py`
tem de imprimir "MIX OK"; os alvos e o porquê de cada um estão em `som.md`. Qualquer mudança de tempo da imagem refaz
o som.

### F2 · Render

**Prévia de 15 s (obrigatória, antes do render completo).** Renderize só os primeiros 15 s no nível final
(`node render.mjs video --de=0 --ate=15`), junte o som do trecho e mande ao usuário com uma linha por plano. Corrija o que ele pedir. O vídeo
completo só começa com o "pode fazer o resto" dele.

Pesado: rode em segundo plano (Bash `run_in_background`), acompanhe pelo aviso de conclusão e não rode outro
processo pesado junto. No Mac M5, 40 s de vídeo levam ~3 min. `--continuar` retoma um render interrompido.

```bash
node render.mjs video                                         # → out/<slug>.mp4 (sem áudio, H.264 CRF 14: o mestre)
```

**Sem placa de vídeo** (servidor, máquina virtual, Windows com driver quebrado): se o WebGL não abrir, o
`render.mjs` reabre sozinho no processador (SwiftShader) e avisa; `--cpu` força esse modo. A imagem sai igual
(medido: diferença média de 1 nível em 255, nenhum pixel acima de 20), mas a conta muda: no M5, 2,1 s por quadro
de rascunho e 3,3 s no final, contra 0,07 s com a placa. 40 s de vídeo viram ~65 min: faça toda a conferência em
`--q=rascunho` e deixe só o final rodando sozinho, com `--continuar` se cair.

### F3 · Fechamento e entrega

```bash
python3 <skill>/kit/ferramentas/finalizar.py .                # junta o som, mede, entrega e confere
```

O `finalizar.py` junta o mestre com `som/mix.wav`, mede o loudness e o pico real **depois** do AAC (o AAC sobe o pico
~0,6 dB; se passar do alvo, ele baixa o som inteiro o necessário e junta de novo), grava `out/<slug>-com-audio.mp4`
e a cópia de entrega `out/<slug>-entrega.mp4` (CRF 20, ~6 Mbps, ~25 MB para 30 s, sem diferença visível do mestre
de ~70 Mbps; guarde o mestre). Depois confere e imprime **QA OK** ou a lista de falhas (sai com erro):

- tamanho, fps e número de quadros iguais ao `planos.json`; duração = voz aparada (≤ 1 quadro);
- nada preto (≥ 0,1 s) nem congelado (≥ 0,4 s); trecho quase parado de 4+ quadros vira aviso (falta deriva ou vida?);
- loudness e pico real dentro do alvo de `som.md`;
- a folha final (`out/folha-final.jpg`, 16 quadros espalhados) e o relatório `out/qa.json`.

O script mede, mas quem vê é você: olhe a folha final (Read) antes de entregar.

A entrega leva o `-entrega.mp4` e a folha final (com SendUserFile, se a ferramenta existir no ambiente; senão, os
caminhos completos), mais poucas linhas sobre o que cada plano mostra e o que ficou diferente do `PLANO.md`. Ofereça
ajustes, a versão sem legenda e a próxima ideia da lista.

**Registrar no acervo** (último passo de todo vídeo): ponha uma foto de cada peça nova em `src/acervo/fotos/`
(`<tipo>-<nome>.jpg`, um quadro do vídeo onde ela aparece bem; a ficha, para personagem), rode
`python3 <skill>/kit/ferramentas/acervo.py registrar ~/shorts/<slug>` e acrescente as linhas no catálogo de
`kit/acervo/ACERVO.md`. Se vários vídeos foram feitos em paralelo, registre um de cada vez, conferindo nomes repetidos.

---

## G · Fora da rota

### G1 · Medir ou estudar uma referência

A skill faz vídeos originais, mas o kit traz as ferramentas com que aprendemos o estilo, úteis para estudar uma
referência nova ou conferir um detalhe contra um quadro de referência:
- desmontar um vídeo: `pericia_frames.py`, `pericia_audio.py`, `linha_do_tempo.py`, `pericia_som.py`,
  `pericia_legenda.py`;
- casar câmera e cabeça quadro a quadro: `casar_camera.py`, `casar_rosto.py`, `casar_cabeca.py`;
- medir feições, linha do cabelo, silhueta, pares original | réplica: `ferramentas/medir/`.

Réplica plano a plano só como estudo
interno, nunca para publicar.

### G2 · O que o motor ainda não faz

Vistas de costas e de perfil do personagem, outros cortes de cabelo no estilo pintado, óculos, braços balançando ao
andar, lágrima, bochecha rosada, Zzz, chuva, faísca, fumaça e luz pontual com sombra radial (lista completa em
`personagens.md` §11 e `mundo-e-luz.md` §7). Se a história precisar de um desses, desenhe a peça nova no mesmo estilo
(forma cheia, cor da cartilha, traço do cenário), teste numa folha e só então use; se for grande, avise o usuário
antes.
