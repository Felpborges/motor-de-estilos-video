# O motor: arquitetura, roteiro.json e parâmetros

O motor é three.js renderizado num Chrome sem janela (puppeteer-core), quadro a quadro, juntado pelo ffmpeg. O vídeo inteiro mora no `roteiro.json`. Não se edita código por vídeo: só para criar um tipo de plano novo (§6).

## 1 · Arquivos

| Arquivo | O que faz |
|---|---|
| `render.mjs` | servidor local + Chrome sem janela; modos `at`, `folha`, `cards`, `video` e `determinismo` (cabeçalho do arquivo) |
| `src/main.js` | lê o roteiro, monta os planos e chama `renderAt(t)` (plano + acabamento + transição) |
| `src/lib/pos.js` | profundidade de campo, acabamento (`finalizar`) e transições (`transicao`), cada transição roteirizada por quadro |
| `src/lib/texto.js` | fontes, telas em canvas, tarja de marcador, nota desenhada, linhas de monitor, mãozinha |
| `src/planos/basicos.js` | `preto`, `barras_tv`, `arquivo`, `moldura_fogo` |
| `src/planos/telas.js` | `google_home`, `busca_digitando`, `resultados` (+ `presets/resultados.json`, a trilha medida) |
| `src/planos/plexo.js` | `plexo_logos` |
| `motion.json` | nome, 1920×1080, 25 fps |

**Contrato de tempo.** `renderAt(t)` recalcula o quadro inteiro para o instante t, sem relógio e sem estado acumulado entre quadros. Por isso dá para renderizar qualquer quadro avulso, em qualquer ordem. `node render.mjs determinismo` prova isso.

## 2 · Comandos (de dentro do projeto)

```bash
node render.mjs at 1.0 6.2 9.5           # quadros avulsos em out/teste/
node render.mjs folha --cada=0.25        # miniaturas em out/folha/ → python3 <skill>/kit/ferramentas/folha.py
node render.mjs video --w=960            # rascunho rápido: out/<nome>-rascunho.mp4
node render.mjs video --de=5 --ate=8     # trecho: out/<nome>-trecho.mp4
node render.mjs video                    # final 1920×1080: out/<nome>.mp4 (recusado se faltar imagem)
node render.mjs determinismo
node render.mjs video --roteiro=outro.json --nome=x    # outro roteiro na mesma pasta
```

Rascunho (`--w`) e folha **desenham sempre em 1920×1080** e só reduzem a captura: vários tamanhos do estilo são medidos em px de 1080p (legenda, botões, tarja), e renderizar a cena em resolução menor deformava a composição.

No zsh, uma lista de instantes numa variável precisa de `${=T}` para virar argumentos separados.

## 3 · roteiro.json

```json
{
  "fps": 25, "duracao": 16.32, "tema": "…", "acabamento": {},
  "planos": [ { "id": "p01", "tipo": "preto", "de": 0, "ate": 0.08 }, … ],
  "transicoes": [ { "tipo": "queima", "t": 5.44, "antes": 0.08, "depois": 0.16 }, … ],
  "voz": [ { "arquivo": "som/narracao.wav", "em": 7.94 }, { "arquivo": "som/arquivo.wav", "em": 0.44, "arquivo_de_tv": true } ],
  "som": [ { "tipo": "whoosh", "t": 5.44, "dur": 0.5 }, … ],
  "palavras": "som/palavras.json"
}
```

**Chaves de todo plano:**
- `id`, `tipo`, `de`, `ate` (s): os planos cobrem 0 → `duracao` sem buraco.
- `atraso` (s): o relógio interno do plano começa depois. Serve para o plano já aparecer por baixo de uma transição.
- `acabamento`: sobrepõe o acabamento do tipo (§5).

**Grade de quadros:** escreva todo `de`, `ate` e `t` em múltiplos de 1/fps (0,04 s a 25 fps). O motor arredonda para o quadro mais próximo e o `checar.py` avisa. Com o corte entre dois quadros, o plano repetia e pulava quadros: a digitação andava de 2 em 2 no teste da Embraer.

**Caminhos:** as imagens começam em `/assets/…` (servidas da raiz do projeto); os sons, em `som/…`. Imagem que falta vira um cartão cinza "FALTA", e o render final é recusado.

## 4 · Os tipos de plano

Os padrões já são os valores calibrados. Só passe o que muda.

### `preto`
Sem parâmetros.

### `barras_tv`
Procedural, sem parâmetros: 9 q (3 de sintonia, 3 de barras limpas, 3 cinzentos), linhas a 9 px. Para o vídeo final, prefira um clipe licenciado de barras com defeito num `arquivo` com `seq` e `acabamento: { "linhas": 0, "grao": 0 }`.

### `arquivo` (vídeo ou foto como imagem de TV)

| Parâmetro | Padrão | O que é |
|---|---|---|
| `seq` | — | `{ "pasta": "/assets/x", "n": 66, "primeiro": 1, "passo": 1, "velocidade": 1 }`: quadros `f0001.jpg…` (use `extrair_quadros.py`) |
| `img` | — | foto (em vez de `seq`) |
| `enquadra` | [0, 0] | desloca o centro dentro do excesso coberto (−0,5 a 0,5) |
| `zoomPorQuadro` | 1,0 | 1,0003 = plano médio quase parado; 1,0017 = aproximação do plano aberto |
| `desvioYPorQuadro` | 0 | deriva vertical em fração da altura por quadro |
| `legendas` | — | `[{ "de", "ate", "texto" }]`, em segundos do plano |
| `legenda` | medida | `{ "fonte": "400 44px Inter", "espaco": 1.07, "base": "alphabetic", "x": .5, "y": .8917, "cor": "#f6f1f2" }` |
| `logoSelo` | — | ícone do selo (PNG com transparência; pinta na cor do anel) |
| `selos` | — | `[{ "t", "x", "y", "tam", "entrada": "pop"\|"gira"\|"escala"\|"nenhuma", "halo": [g0, σ], "trilha": [[q, x_px, y_px, esc?]…], "saida": { "t", "apaga": 13, "alfa": 0, "gira": false } }]`; `tam` 0,14 a 0,18 = diâmetro de 0,062 a 0,083 da largura |
| `corAnel` / `corAnelInt` / `corDisco` / `corIcone` | #2372ca / #3f93f0 / #f0f1f3 / #1f6fe6 | cores do selo |
| `credito`, `creditoNaTela` | — / false | "linha 1\|linha 2"; o crédito vai na descrição, e na tela só se pedido |
| acabamento do tipo | `{ linhas .36, periodo 4.94, vinheta .35, grao .014, preto .025, teto .80, gama 1.45, desfoque .25 }` | |

### `moldura_fogo` (fotos P&B emolduradas sobre brasa)

| Parâmetro | Padrão | O que é |
|---|---|---|
| `fotos` | — | `[{ "img", "de", "ate", "moldura": [w, h], "centro": [x, y], "giro": °, "foco": [x, y], "cor": 0 }]`; moldura em fração do quadro (medidas: [.68,.815], [.70,.815], [.61,1.05], [.74,.815]) |
| `zoomPorQuadro` | 1,0025 | aproximação de cada foto |
| `giro` | 0,35° | giro padrão da moldura |
| `luzMoldura` | perfil medido | luz da brasa na moldura (`false` = papel liso) |
| `fogoSeq` | — | `{ "pasta", "n", "ini": 0 }`: **fogo filmado** em "tela" (use `camada_de_luz.py`); sem ele, o fogo é procedural (rascunho) |
| `semFogo` | false | sem fogo nenhum |
| acabamento do tipo | vinheta .45 (0 com `fogoSeq`), periodo 13.6, linhas .02, saturacao 1.15 (1 com `fogoSeq`) | |

### `google_home` (página inicial do buscador, tema escuro)

| Parâmetro | Padrão | O que é |
|---|---|---|
| `logo` | (texto "Google") | logo; vira branco-acinzentado #d4d6da |
| `botoes` | ["Pesquisa Google", "Estou com sorte"] | rótulos |
| `topoDireita` | "Gmail     Imagens" | |
| `dur` | 2,04 | duração do zoom (s) |
| `zoomTotal` | 1,375 | zoom acumulado (perfil que acelera e freia) |
| `ancora` | [.498, .437] | para onde o zoom puxa |
| `maoEntra` / `maoChega` | 0,70 / 1,0 | mãozinha (s) |
| `mao` | [.3378, .84, .2478, .555] | trajeto da mãozinha (x0, y0, x1, y1) |
| `desfoqueBase` | 1,8 | piso de desfoque (px); o foco "procura" por 17 q |
| `layout` | medido | `{ "logo": [cx, cy, larg], "logoBrilho", "barra": [x0, x1, cy, alt], "botoes": [xA, xB, y, larg, alt, fonte] }` |
| `atraso` | — | use 0,24 quando entra por um glitch (o glitch cobre o começo) |

### `busca_digitando` (close da busca sendo digitada)

| Parâmetro | Padrão | O que é |
|---|---|---|
| `texto` | — | **a frase dita**, em caixa-alta automática |
| `caracteresPorQuadro` | 1,9 | velocidade |
| `digitaDe` | 0 | início (s) |
| `pesoTexto` | 600 | Montserrat |
| `espacoLetras` | 0 | px |
| `cursorPisca` | 8 | meio-período do cursor (q) |
| `panDigitando` / `panDepois` / `panAte` | 0,0217 / 6,6 / calculado | corrida da câmera (fração da largura por quadro; quadros depois de digitar) |
| `desfoqueMax` / `desfoquePerto` | 3,5 / 1,3 | profundidade de campo |
| `linhasAlfa` / `periodoLinhas` | 0,2 / 9,3 | linhas de monitor na página |
| `inclina` | −14° | inclinação da página |
| `focoInicio` / `focoQuadros` | 0 / 8 | foco procurando na entrada |
| `layout` | medido | logo, caixa, lupa, texto, botões (ver `LAYOUT_BUSCA` em `telas.js`) |
| `logo`, `botoes` | | como no `google_home` |

### `resultados` (página de resultados em perspectiva)

| Parâmetro | Padrão | O que é |
|---|---|---|
| `perguntas` | — | 4 perguntas do "Pessoas também perguntam" |
| `perguntasTitulo` | "Pessoas também perguntam" | |
| `resultados` | — | `[{ "url": "dominio › caminho", "titulo", "resumo": ["linha com **negrito**", "@linha-link"] }]`; data no começo ("Jun 12, 2022 — …") sai em cinza |
| `acima`, `tabelaAcima` | — | rodapé de um destaque acima das perguntas (aparece desfocado no alto) |
| `trilha` | `presets/resultados.json` | pose e rolagem medidas (3 degraus e giro de saída) |
| `corTitulo` | #b8ceff | |
| `pontoFoco`, `faixaNitida`, `desfoqueLonge`, `desfoquePerto`, `desfoqueMax` | [620, 500], .03, 50, 90, 24 | profundidade de campo do plano inclinado |

### `plexo_logos` (rede de pontos com logos e tarjas)

| Parâmetro | Padrão | O que é |
|---|---|---|
| `logos` | — | `[{ "nome", "img", "t", "altura": 7, "branco": false, "dy": 0 }]`; `t` 0,1 a 0,5 s **antes** do nome; ≈ 0,52 s entre logos |
| `notaImg` | — | **foto de uma cédula** (sem ela, a nota é desenhada: rascunho) |
| `espacoLogos` / `logoY` / `tarjaY` | .29 / .405 / .545 | composição final |
| `tarjaAltura` | 104 px | |
| `inclinaFileira` | 2° | |
| `atrasoTarja` | 3 q | a tarja revela depois do logo |
| `nevoa` / `nevoaCentro` / `nevoaLargura` | .17 / [.25, .25] / 1 | luz clara fora do centro |
| `pontos` / `ligacao` / `opacidadeFios` / `triangulos` | 380 / 10,5 / .45 / .16 | densidade do plexo |
| `corFundo` | 0x2c2c2c | polígonos do fundo |
| `camadasNotas` | [[-48,-24,5,44],[-12,4,4,30],[-2,6,3,16]] | [z0, z1, quantas, meia-altura] |
| `notasFrenteDe` / `distMacro` / `desfoqueChegada` / `atrasoRecuo` | 10 / 6 / 70 / 1 | chegada pela lente. Com `atrasoRecuo` 0 a câmera já recua no k+1 (zoom 0,83; ref 0,63); com 1 ela para no k+1 |
| `macroEspelho` | false | a cédula da entrada vem pelo outro lado. Num 2º plexo do mesmo vídeo, use com outra `semente`: senão a chegada repete a 1ª (correlação 0,99) |
| `semente`, `distanciaFinal`, `deriva` | 11, 52, 11 | |

## 5 · Acabamento (chaves)

O acabamento mescla, na ordem: o padrão global → o `acabamento` do roteiro → o do tipo → o do plano.

| Chave | O que é |
|---|---|
| `grao` | grão (0 a ~0,03) |
| `linhas`, `periodo` | força e período (px) das linhas de varredura |
| `vinheta`, `vinhetaRaio`, `vinhetaCentro` | força, raio e centro deslocado ([x, y], com y para cima) |
| `ca` | aberração cromática |
| `desfoque` | desfoque geral (px) |
| `contraste`, `saturacao`, `brilho`, `gama` | |
| `tinta` | [r, g, b] |
| `preto`, `pretoCor`, `teto` | levanta o preto, tinge o preto, comprime as altas |
| `bloom`, `limiar` | brilho nas luzes |
| `linhasSobre` | 1 = as linhas de varredura passam por cima da sobreposição (tarja do plexo); 0 = sobreposição limpa (padrão do `arquivo`: a legenda da ref não tem linhas) |
| `borda` | |
| `pronta` | placa já tratada: passa intacta e só a camada de cima recebe linhas e grão (usado na calibração) |

## 6 · Transições

`{ "tipo", "t", "antes", "depois", "seq"? }`. O valor `t` tem de cair num corte entre planos. Receitas quadro a quadro em `GRAMATICA.md` §6.

| Tipo | Janela típica |
|---|---|
| `corte` | nenhuma (é o padrão; não precisa declarar) |
| `queima` | antes 0,08 · depois 0,16 |
| `glitch` | antes 0,24 · depois 0,28 |
| `lente` | antes 0,04 · depois 0,04 |
| `flash` | antes 0 · depois 0,04. Com halo: antes 0,04 · depois 0,12 · `"branco": 1` · `"halo": [0.3, 0.35, 0.1]` (A clareado no k−1, B clareado nos 2 quadros depois do branco; medido na ref) |
| `estouro` | antes 0,12 a 0,24 · depois 0,16 a 0,24. `branco` (2): quadros brancos no platô (ref 2–3); a descida chega em B sem degrau |
| `fade` | antes e depois de 1,0 a 1,6 |

`seq: { "pasta", "n", "k0" }` troca a transição por uma **camada de luz filmada** (PNG `m0001…` e `a0001…`, aplicada como fundo·m + a). `k0` é o quadro do 1º PNG em relação ao corte. Fora da faixa da camada, vale a receita procedural.

## 7 · Som (`kit/ferramentas/som.py`, rodar de dentro do projeto)

Lê `voz`, `som` e `transicoes` do roteiro. Escreve `som/trilha.wav`, `som/efeitos.wav`, `som/voz.wav` (a narração tratada, para medir) e `som/mix.wav`, com master a −11,6 LUFS e pico **real** ≤ −1,5 dBTP (limitador com antecipação de 2 ms; o joelho por amostra deixava +0,1 dBTP).

**Entradas de `voz`:** `arquivo`, `em`, `arquivo_de_tv` (filtro de TV), `ganho` e `passaBaixa` (Hz; para trecho de arquivo com música, que a saturação enche de agudos: 1200).

**Eventos de `som`:**
- `chiado_tv` (dur)
- `whoosh` (dur, pan)
- `impacto`
- `foto`
- `glitch` (dur)
- `brilho` (dur)
- `teclado` (n, passo)
- `pop`
- `plateia` (arquivo, leito [início, ganho])

Todos aceitam `ganho`.

**Cadeia da narração** (`"somVoz"` no roteiro, opcional):
- `casarAr` (true): leva a presença (2–6 kHz, ±6 dB) e o ar (acima de 6 kHz, −8 a +10 dB) de cada frase à mediana das frases. Gerações diferentes do TTS chegavam com o 6–10 kHz até 16 dB diferente.
- `nivelarFrases` (true): leva cada frase ao mesmo volume, no máximo ±6 dB. O TTS saía com 6,2 dB entre frases (ref 2,8).
- `agudos3k` (−2 dB) e `ar` (0,6): presença e ar. No teste da Embraer, a voz clonada do Higgsfield ficou em `{"agudos3k": -8, "ar": 1.6}` (crítico r2).
- No plexo a voz recua 2,5 dB e o grave 8 dB, e os dois voltam depois do último plexo.
- Meça depois de mixar, nos trechos com voz: centroide de 530 a 690 Hz, 2–6 kHz entre −17,6 e −19 dB e 6–16 kHz entre −14 e −16 dB (ref). A medida de banda pede filtro íngreme (ordem 16): o suave mede o vazamento das bandas vizinhas.

**Limite:** a trilha sintetizada segue o molde da abertura: drone até a 1ª queima, depois pulso em Sol menor a 126 BPM. Num vídeo longo, use música licenciada como trilha e o `som.py` só para efeitos e mixagem (§10 da gramática lista o que ainda não bate).

**Para juntar imagem e som:**

```bash
ffmpeg -i out/<nome>.mp4 -i som/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -shortest out/<nome>-com-som.mp4
```

## 8 · Criar um tipo de plano

1. Escreva em `src/planos/<arquivo>.js` uma função `export async function meu_tipo(ctx, p)`.
   - `ctx` traz `{ THREE, renderer, W, H, FPS, pos, DOC }`.
   - Carregue tudo na criação (imagens, fontes, geometria).
2. Devolva `{ acabamento, desenhar(tl, alvo), sobre?(tl, alvo) }`.
   - `tl` é o tempo do plano em segundos.
   - `desenhar` usa `ctx.pos.desenharCena(cena, cam, alvo, { dof? })`.
   - `sobre` desenha a camada de cima, acima da gradação (texto, logos).
3. Registre o arquivo no `import` de `src/main.js`, se for um arquivo novo.
4. Escreva **padrões medidos** no código, com o comentário de onde vieram. Nada de `Math.random` sem semente nem `Date.now`.
5. Teste com `node render.mjs at …` e `node render.mjs determinismo`, e acrescente o tipo ao `TIPOS` de `checar.py`.

## 9 · Armadilhas conhecidas

- **Pasta sincronizada:** com "otimizar armazenamento", o iCloud tira `node_modules` e as imagens do disco ("dataless"), e o render morre com `ETIMEDOUT`. Projeto em `~/documentarios/<slug>` (Windows: `%USERPROFILE%\documentarios\<slug>`). Para recuperar: `find . -flags +dataless` e ler os arquivos (`cat`) até baixarem.
- **Um processo pesado por vez:** render, ffmpeg, mixagem. Dois Chromes sem janela numa máquina de 16 GB podem travar tudo.
- **JSON não aceita `.2`:** escreva `0.2`.
- **Chrome por software** (o aviso "renderizando por software" aparece no início): fica muito lento. Confira a placa de vídeo, ou defina `CHROME_PATH`.
- **O ffmpeg do Homebrew pode vir sem `drawtext`:** rótulos de texto, faça em PNG (Pillow) e sobreponha.

## 10 · Requisitos e onde foi testado

**Requisitos:**
- Node 18+;
- Chrome ou Edge;
- ffmpeg no PATH;
- Python 3.9+ com Pillow (ferramentas), e numpy, soundfile e pyloudnorm para o `som.py`.

**Testado só em macOS** (Apple M5, Chrome por Metal):
- `render.mjs` já procura o Chrome e o Edge nos caminhos do Windows e do Linux;
- os scripts Python usam `pathlib` e não chamam comandos de shell.

**Ainda não rodou em Windows nem em Linux.**
