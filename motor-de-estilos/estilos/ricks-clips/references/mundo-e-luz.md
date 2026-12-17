# Mundo e luz: como construir os cenários e a imagem

Como montar o cenário 3D, pintar as texturas, acender a luz e acertar a pós no estilo aprovado. Os 5 vídeos analisados
(`analise/v1` a `v5`) são evidência para calibrar números, não conteúdo para copiar: o seu vídeo tem tema e cenários próprios.

Onde mora cada coisa (caminhos relativos ao projeto criado a partir de `kit/modelo`):

- `src/lib/mundo.js`: material toon, traço, céu, chão, painel pintado, presets de luz (`LUZ`), efeitos 2D.
- `src/lib/formas.js`: primitivas (`rb`, `bx`, `cyl`, `sph`, `torno`...) e `canvasTex`.
- `src/lib/oficina.js`: `manchar`, `lapis`, `papel`, `paredePintada`, `lambri` e, via `criarOficina(K)`, `lampada`,
  `penumbra` e `semFundo`. Foram extraídos sem mudança do `historia.js` da réplica aprovada.
- `src/lib/pos.js`: subquadros, tom, gradação, vinheta, brilho (bloom), grão, profundidade de campo.
- a réplica de estudo (não incluída no pacote): a réplica inteira, para ver cada técnica em uso (não para copiar a cena).

## Sumário

1 · O que os 5 vídeos têm em comum nos ambientes — 2 · Montar um cenário no motor — 3 · Textura pintada à mão —
4 · Materiais, traço, sombras, névoa e foco — 5 · Luz: presets, lâmpada, troca de luz, o mapa de luz — 6 · Pós-produção (`pos.js`) —
7 · Efeitos recorrentes — 8 · Resolução e qualidade — 9 · Checklist antes do render

## 1. O que os 5 vídeos têm em comum nos ambientes

### 1.1 Escala

- O cenário é grande em relação ao personagem nos exteriores: em v1 o portão mede ≈ 8 alturas de personagem e o
  personagem em plano geral ocupa 10 a 20 % da altura do quadro (≈ 390 px de 1920 em v1 aos 28,3 s); em v4 um
  tripulante tem ≈ 6 % do comprimento do navio ("escala de brinquedo"); em v2 os operários têm poucos pixels.
- Nos interiores a escala é doméstica: em v3 a mesa bate no meio do corpo e a porta tem pouco mais que um boneco; em
  v5 a lâmpada pende ≈ 1 cabeça acima da cabeça, o tampo do banquinho tem a largura da cabeça e o personagem sentado
  mede ≈ 1,6× a altura da cadeira.
- Objeto que é o assunto pode ser superdimensionado (v3: o botão ocupa a largura do quadro aos 0,7 s).

Construa em metros reais. O cartão do personagem tem 2,25 m e o herói da casa (`pernas: 215`) tem o topo da cabeça em ≈ 2,3 m e o centro do
rosto em ≈ 2,0 m (meça de novo se mudar `pernas`), então
uma cadeira de assento a 0,58 m e uma parede de 7 m caem na proporção certa sem ajuste. Por quê: a câmera, a sombra e a
névoa são calibradas em metros; um mundo em escala errada muda o tamanho da penumbra e o ponto onde a névoa engole o fundo.

### 1.2 Primitivas e acabamento

- Formas simples: caixas, cilindros, discos, low-poly visivelmente facetado em v2 (paredes do cânion) e v4 (canhão,
  bitácula). Cor chapada com 2 ou 3 degraus de sombra. Nenhuma textura fotográfica nos 5.
- O detalhe vem de linhas e padrões desenhados por cima da forma (v5: tábuas, almofadas do lambri, friso; v3: azulejo
  com variação de tom por peça, forro em grade; v4: tábuas com linhas de tinta) e de texto impresso nos objetos
  (placas, etiquetas, jornal, calendário em v2, v3, v4, v5).
- Exceção de material, uma por vídeo no máximo: o objeto-estrela metálico ou cromado (bolas em v1 e v5), o único com
  reflexo de verdade e, em v5, sem traço.

### 1.3 Profundidade e fundo

- 3 a 5 camadas por plano em todos: um elemento de primeiríssimo plano cortado pela borda (v4 em quase todo plano: panela,
  poste, corda), o assunto no meio, o fundo.
- O fundo distante é pintura chapada em pé, não geometria: céu, montanhas, cidade, multidão (v1), cidade na janela sem
  contorno (v3), adereços de fundo sempre desfocados ou enevoados (v4). Use `painel()` e `serra()` (seção 2).
- Em interior escuro o fundo some no preto nos cantos (v5: borda ÷ centro de luma 0,23 a 0,35) e o personagem é o ponto
  mais claro do quadro (v5 aos 20 s: centro 0,64 contra 0,15 na borda).

### 1.4 Densidade de detalhe

- Alta onde a câmera para, baixa no resto (v3: o tampo da mesa tem fita, post-it, cacto e teia; as paredes são lisas).
- O cenário "de visita" é mais rico que o cenário-base (v5: o cômodo principal tem uns 10 objetos; o laboratório e o
  elevador são cheios).
- Parede de cenário importante tem algo pendurado (v1: estandartes, rosácea, quadro de avisos, floreira).
- Uma piada visual escrita que a narração nunca lê, em 4 de 5 (v2, v3, v4, v5). Texto diegético tem de ler direito.

### 1.5 Quantos cenários e reaproveitamento

- 3 a 12 cenários por vídeo (v1 12, v3 5, v4 3, v5 5; v2 é um mundo contínuo percorrido pela câmera).
- Um cenário-base concentra 35 a 60 % do tempo (v1 34,8 %, v3 45 %, v5 60 %; v4 85 % no mesmo mar em dois estados) e é
  filmado de vários ângulos e em várias luzes. Construa esse cenário com mais cuidado que os outros: ele paga o vídeo.
- O mesmo objeto-herói ou kit de adereços volta em vários cenários, reiluminado (v1: o jarro em 12 de 20 tomadas, cinza
  `#8d8c92` no salão, `#ada7a7` ao sol, `#9f7565` ao amanhecer; v5: o mesmo kit em 4 cenários). Monte o kit como função
  que devolve um grupo novo a cada chamada (como `experimento()` no exemplo) para poder pô-lo em qualquer cenário.

### 1.6 O que se mexe no cenário

Fontes de luz, água, bichos, poeira, portas, ponteiros, folhas de calendário. Arquitetura, móveis e multidões ficam
imóveis e o movimento de fundo vem da câmera (v1, v3); em v5 a lâmpada não balança. Nada oscila sem significar algo.

Objeto que cai acelera e assenta com um quique que decai, nunca para seco nem flutua (aprendizado da réplica: "as
movimentações dos objetos estão muito diferentes"). No exemplo, a queda usa `mix(y0, repouso, u*u)` e o quique soma
`0.012 * exp(-(q - q1) / 3) * |sin((q - q1) * 0.9)|` metros depois do pouso; um prato tomba girando e assenta com
amplitude 0,02 e decaimento de 2,2 quadros. Tudo em função do quadro, sem estado acumulado.

### 1.7 Paleta por tipo de cena

Números globais medidos (`analise/MEDIDAS-POR-VIDEO.json`): luma média 0,25 a 0,51; saturação 0,41 a 0,64; contraste
0,18 a 0,22; p5 0,06 a 0,18; p95 0,67 a 0,81. Nenhum vídeo estoura o branco nem esmaga o preto no quadro todo.

| Tipo de cena | Evidência | Preset |
|---|---|---|
| Exterior de dia | v1 portão: céu `#5d9fd9`, a cena mais saturada e limpa, sem vinheta; v4 plano A: luma 0,43, sat 0,60, borda ÷ centro 1,02 | `dia` |
| Dia encoberto, luz difusa | v1 sacada: pedra `#b9b5b9`, céu `#d9e2ea`, sem sombra dura | `nublado` |
| Pôr do sol, contraluz | v1 encosta: céu `#f49b8c` → `#feefc0`, personagem em silhueta | `entardecer` |
| Manhã enevoada, catástrofe | v1 ruínas: `#f5d48d`, `#fbcbb4`, contraste baixo, poeira dourada | `amanhecer` |
| Noite | v1 muralha: céu `#235bc7`, a cabeça branca vira `#d2afe5`; v3 exterior: `#09195e` a `#2588ed` com uma janela âmbar | `noite` |
| Tensão, tempestade | v4: luma 0,19 a 0,31 e saturação 0,67 a 0,82; escuro e mais saturado, nunca cinza | `tempestade` |
| Interior morno | v1 salão: pedra `#6f5a61`, tochas quentes | `interior` |
| Interior escuro, uma fonte | v5 cômodo: luma 0,23 a 0,27, sat 0,36 a 0,41, cantos quase pretos | `interior_escuro` |
| Âmbar, passado, vela, fogo | v5 laboratório: monocromático `#7a4a22`/`#2a130b`, sat 0,71 a 0,75; v1 taça à luz de vela | `forno` |
| Frio, perda, afundar | v5 elevador: luma 0,16 a 0,19, rosto `#9a9be8`; v3: a mesma sala em azul e verde-água | `frio` |
| Explicação, ideia, alívio | v5 cortiça, a cena mais clara (0,46); v4 cozinha +20 de calor e a sopa com luma 0,79 | `clara` |
| Infográfico, corte, diagrama | v5 diagrama `#0f1d44` → `#05060f`; v1 corte geológico | `diagrama` |

Regras de cor que valem nos 5: uma temperatura por momento da história (v1 passa por 7); a mesma sala muda de emoção
só pela luz (v3 usa 4 graduações no mesmo depósito); os acentos quentes continuam quentes dentro da cena fria (v1 aos
42 s, v3 aos 37 s); cada lado de um conflito tem a sua paleta (v2: herói laranja, rival azul e roxo); um código de cor
pode atravessar o vídeo (v5: roxo = o conceito central em 4 cenários). Verde quase não aparece em v2; reserve cor rara
para o que precisa saltar.

## 2. Montar um cenário no motor

`historia.montar(K)` devolve `{ nomeDoCenario: THREE.Group }`; o `main.js` mostra só o cenário do plano atual. `K` traz
`THREE`, `mundo`, `formas`, `tempo`, `scene`, `W`, `H`, `FPS`. Monte cada cenário assim:

1. Chão: `mundo.chao(cor, tamanho = 80, { desenhar, rep = 8 })`, com um `PADRAO` (`tabuas`, `lajes`, `terra`,
   `grama`) e `manchar` por cima (seção 3). O chão recebe sombra e não leva traço.
2. Paredes e fundo: `mundo.painel(larg, alt, desenhar, { px = 1024, emissivo = true })`, em pé com a base em y = 0.
   Com `emissivo: true` é desenho puro (MeshBasic, sem luz): sai quase a cor pintada (só o pós mexe), e a luz da cena
   tem de estar pintada nele. Com `emissivo: false` vira toon e reage à luz; sombra, só ligando `receiveShadow`.
3. Montanhas e horizonte: `painel(L, A, mundo.serra(['#cor1', '#cor2', ...], semente))`, camadas de silhueta com
   contorno de 4 px já desenhado.
4. Céu: vem do preset de luz (`LUZ.x.ceu`), aplicado por `montarLuzes().aplicar` como degradê vertical em
   `scene.background`. Em interior, sobrescreva com quase preto (a réplica usou `["#060509", "#0a0a0e"]`).
5. Objetos: `formas.rb(w, h, d, mat, x, y, z, r)` (caixa arredondada), `bx(x0, x1, y0, y1, z0, z1, mat)` (caixa por
   limites: paredes, lajes), `cyl(rTopo, rBase, h, mat, x, y, z, seg)`, `sph(r, mat, x, y, z, seg)`,
   `cap(r, comp, mat, ...)`, `torno(perfil, mat, seg)` (pratos, copos, garrafas), `extrusao(pontos, prof, mat, chanfro)`,
   `tubo(pontos, raio, mat)` (cabos, alças), `comPivo(obj, pivo)` (portas, tampas, ponteiros), `caixaMacia(w, h, d,
   mat, { expoente })`. Todas projetam e recebem sombra. Material: `mundo.toon(cor, ...)` (seção 4).
6. Traço: no fim, `mundo.contornar(grupoDoCenario, 3)`. Marque com `userData.semTraco = true` (ou `mundo.semTraco(obj)`)
   o que não leva traço: painéis, chão, objeto cromado, peças finas demais.
7. Piso e tapete com `semFundo(malha, ordem)` (de `criarOficina(K)`): eles não gravam profundidade, então o cartão do
   personagem sentado, cujas pernas passam do piso, não é cortado. A réplica usou ordem −4 no piso e −3 no tapete.
8. Objeto que o personagem segura (cartaz, folha, placa): um `painel` posto em `ator.maoMundo('d')`, uns 5 cm à frente
   do cartão do personagem na direção da câmera, com `renderOrder` alto (9 na réplica), e a pose com `semMao: 'd'` para
   a bolinha da mão não ser desenhada. A mão fica atrás do cartaz, como na referência (aprendizado da réplica).

Construa só o que a câmera vê. O quadro vertical mostra muita altura e pouca largura: a réplica fez o cômodo com três
painéis de 13 × 7 m e piso de 44 × 44 m, sem teto, porque nenhuma câmera olhava para cima; o elevador ganhou teto porque
a lente de 50° o mostrava. Atrás de portas e vãos, ponha um plano escuro para a câmera nunca enxergar o vazio do mundo.
Não use `formas.M`, `texMat` nem `granulado`: são materiais PBR de acabamento plástico, e a réplica não usou nenhum.

## 3. Textura pintada à mão

### O que o original faz

Nenhum dos 5 usa foto. A superfície é cor chapada com variação pintada: pontilhado nas sombras da pedra e granulado nas
camadas de solo (v1), facetas com manchas de sombra pintadas, faixas de cor e rachaduras em linha fina (v2), padrão
repetido com variação de tom por peça (v3), tábuas com linha de tinta e variação de tom (v4), linhas desenhadas por cima
das formas, cortiça pontilhada e cartões com sombra de papel (v5).

### Como o motor faz (`src/lib/oficina.js`)

- `manchar(g, w, h, { n = 240, forca = 0.05, semente = 1, tam = 0.1, pinceladas = 0 })`: `n` manchas radiais que
  alternam claro quente e escuro, mais `pinceladas` riscos finos curvos. É o que tira a cara de fundo chapado.
  Valores aprovados na réplica: parede `n: 520, forca: 0.045, tam: 0.07, pinceladas: 900`; piso de tábuas `n: 60,
  forca: 0.07, tam: 0.2, pinceladas: 160`; tapete `n: 160, forca: 0.06, tam: 0.08`; papel `n: 40, forca: 0.035,
  tam: 0.3`. Mantenha `forca` entre 0,03 e 0,08: acima disso vira sujeira, abaixo some no vídeo comprimido.
- `lapis(g, x0, y0, x1, y1, tremor = 1.2, semente = 0)`: um segmento partido a cada ≈ 46 px, com cada ponto tremido.
  Use para toda linha de detalhe desenhada (almofadas de lambri com tremor 3, pautas de caderno com 1,5). Linha reta
  perfeita denuncia vetor; a tremida lê como desenho.
- `papel(g, w, h)`: creme `#efe2c4`, luz de canto em diagonal e borda escura. Base de cartaz, bilhete, cartão.
- `paredePintada({ cima, baixo, friso, risco, luz = 0.2, alturaFriso = 1.33, altura = 7, largura = 13, semente })`:
  devolve o desenhador de uma parede com degradê escuro no alto, manchas e pinceladas, lambri riscado a `lapis`, friso,
  rodapé e a luz da lâmpada pintada no meio caindo para o escuro nos cantos. `luz` regula o quanto a parede acende.
- `lambri(cor, escuro, risco, rodape = 0.2, sombra = 0.5)`: versão simples, painéis retos e sombra nas bordas.
- `mundo.PADRAO.tabuas | lajes | terra | grama (cor, risco)`: padrões de chão em linha.

Outras técnicas da réplica, todas dentro do desenhador do canvas: a trama do tapete é feita de 150 arcos finos
acompanhando os anéis (`rgba` 0,08 a 0,10); a cortiça é 26 000 pontinhos de 2 a 5 px em dois tons; o quente da lâmpada
sobre o tapete é um degradê radial laranja com alfa 0,17 pintado na textura.

Por que pintar a luz em vez de calcular: o painel emissivo não recebe luz nem sombra, e a referência tem a queda de luz
de um quadro pintado (claro no meio, escuro nos cantos e no alto). Pintar dá esse controle e sai igual em qualquer
ângulo. A textura do fundo, com manchas, pinceladas e lápis, e a luz pintada na parede vieram da correção do dono:
"a textura do fundo, a qualidade da luz... estão muito diferentes" (aprendizado da réplica). Para apagar uma parede
pintada no meio do plano (tudo some no preto), multiplique a cor do material: `mat.color.setScalar(0.07)` e volte a 1.

Desenhe as espessuras de linha como fração de `w` (`g.lineWidth = w * 0.0011`), não em pixels fixos: assim, quando você
subir o `px` do painel para ganhar nitidez, o traço não afina.

## 4. Materiais, traço, sombras, névoa e foco

### Materiais

- `mundo.toon(cor, { emissivo, forca, mapa, lados, transparente, opacidade })`: `MeshToonMaterial` com sombra em 3
  degraus (47 %, 77 % e 100 % da cor iluminada). É o material de tudo. `emissivo` faz a peça acender sozinha (tela,
  brasa, código de cor como o trilho que muda de cor com a temperatura em v2).
- `mundo.metal(cor, { brilho = 90 })`: Phong com reflexo branco forte, para o objeto-herói. Pega a cor da luz de cada
  cenário, como o jarro de v1.
- `mundo.cromado(desenhar, { px = 1024 })`: espelha um ambiente pintado num canvas 2:1 (teto em cima, chão embaixo).
  Pinte nele as fontes de luz da cena, para o reflexo bater com o lugar. Não leva traço.
- Superfície facetada (v2, v4): o `toon()` não expõe `flatShading`; ligue depois com `mat.flatShading = true;
  mat.needsUpdate = true` e use poucos segmentos.

### Traço

`mundo.contornar(obj, esp = 3, cor = 0x1d1622)` põe uma casca invertida com espessura constante em pixels de tela
(medida num quadro de 1080 de largura; o `main.js` chama `ajustarTraco(W, H)`). Medido: 2 a 5 px nos objetos 3D (v1, v3,
v4, v5), contra 8 a 16 px no personagem, proporção de 1 para 4 ou 5. A cor é nanquim marrom-arroxeado, nunca preto puro
(v1 `#2d223d`, v4 `#1a1020`). Em 4 de 5 vídeos o 3D tem traço; v2 não tem. Mantenha 3 como padrão: é ele que cola o
mundo 3D no personagem desenhado. O traço pula malhas transparentes e instanciadas: se um objeto importante precisa de
contorno, não o faça `transparente`. Arquitetura distante e painéis não levam traço de malha; a linha deles é pintada.

### Sombras

O que os vídeos mostram: suaves e de contato. Elipse borrada sob móveis e personagens (v1, v5), sombras de pernas
projetadas nas tábuas (v4), sombras radiais das pernas da cadeira no tapete (v5 de 1,0 a 2,0 s). Sombra dura e longa
só no exterior de sol forte (v2: grade do teto de vidro, postes). Nenhum mostra sombra dura recortada do corpo 2D.
Como o motor faz:

- O sol de `montarLuzes` projeta sombra num mapa de 2048 px cobrindo ±14 m em volta do alvo da câmera, com `bias`
  −0,00008, `normalBias` 0,02, `radius` 2. Não suba o `bias`: −0,0004 numa faixa de 60 m descola a sombra 2,4 cm do pé
  e abre uma fresta de luz no contato, visível em plano fechado (comentário de `pos.js`). Se aparecer listra, suba o
  `normalBias` aos poucos.
- Borda macia: a cada subquadro `luzes.subquadro(i, n, raio = 0.9)` sorteia o sol num disco de 0,9 m (sequência R2, que
  espalha bem com poucas amostras; Halton em base alta fazia a sombra sair em rastros). A penumbra só fica lisa com os
  12 subquadros do render final; no rascunho (3 subquadros) ela sai em degraus.
- Personagem: o cartão projeta a sombra do desenho (máscara por `alphaTest`) e tem uma mancha de contato radial
  (opacidade 0,6 sobre um degradê de 0,55 no centro), sempre no piso mesmo com as pernas abaixo dele. O campo `sombra`
  da pose regula a opacidade da mancha (0 desliga), e ela clareia sozinha quando o boneco sobe no `pulo`.
- Interior com uma fonte: `penumbra(r0, r1, forca)` (de `criarOficina`) põe no chão um disco claro até `r0` que
  escurece até `forca` em `r1` metros. A réplica usou `penumbra(1.3, 4.4, 0.86)` no cômodo e `(2.0, 6.0, 0.5)` no
  laboratório. É ela que faz o "palco iluminado num quarto escuro".
- Escuridão da sombra: a área em sombra fica só com a luz do `hemi`. A razão aproximada é hemi ÷ (hemi + sol); a réplica
  usou hemi 0,5 e sol 1,7 no interior. Para clarear a sombra suba o `hemi`; para escurecer, baixe.
- Direção: em interior com lâmpada à vista, ponha o sol quase a pino, sob a lâmpada (a réplica usou `[0.2, 8, 1.2]`),
  para a sombra cair embaixo dos objetos como numa luz pendente. O dono reprovou "a sombra muito diferente"; o que ficou
  aprovado é este conjunto: sol a pino, disco macio, `penumbra` e mancha de contato (aprendizado da réplica).
- Raio de sol de borda dura na parede (v3, usado como "holofote do bom humor") não é sombra: é um painel pintado com o
  polígono do raio, `blending` aditivo, sem desfoque.

### Névoa

Medido: perspectiva atmosférica nas montanhas e poeira dourada (v1); o abismo azul apaga o fundo (v2); o escritório
desbota para o branco ao fundo (v3); camada azul-violeta que reduz navios a silhueta (v4); em v5, só o cone da lâmpada e
os raios no diagrama. O motor aplica `THREE.Fog` linear com `LUZ.x.nevoa = [cor, perto, longe]`. Faça a cor da névoa
igual à base do céu, para o fundo derreter no céu. Os painéis emissivos recebem névoa; `halo`, `brilho` e o cone não.
Em interior onde a parede do fundo precisa ficar nítida, desligue com `"nevoa": null` no `luzTroca` (a réplica desligou
em todos os interiores).

### Profundidade de campo

Medido: forte e constante nos closes de v1 (fundo e primeiro plano desfocados, gerais nítidos); "foco em funil" em v4
(nitidez centro ÷ borda de 18 a 47 nos gerais de tempestade, contra 1,2 onde tudo está em foco); só nos planos de
objeto-herói em v3; raro em v2; leve e em 3 lugares em v5 (barriga em primeiro plano com nitidez 127 contra ≈ 1000 no
resto). Regra comum: close de objeto ou com primeiro plano perto da lente = desfoque; geral = tudo nítido.

No motor: no `planos.json`, `"foco": { "alvo": [x, y, z], "abertura": 0.05 }` por plano. É lente fina por subquadro
(o `main.js` sobe para pelo menos 20 subquadros quando há foco e desliga o foco no rascunho). O `alvo` acompanha o
`SEGUE` do plano. A réplica não usou `foco` em nenhum plano, então `abertura` não tem valor validado: comece em 0,03 a
0,05, confira num quadro final e meça a nitidez da borda contra o centro se tiver a referência.

## 5. Luz

### 5.1 Os presets (`mundo.LUZ`)

Cada preset é uma temperatura inteira: `ceu` [topo, base], `hemi` [céu, chão, intensidade], `sol` [cor, intensidade,
direção], `nevoa` [cor, perto, longe] ou `null`, `elenco` (a tinta que mergulha o personagem na luz) e `pos`
(exposição, contraste, saturação, vinheta). A maioria dos céus saiu das cenas medidas (tabela 1.7).

| Preset | Hemi / sol | Vinheta | Use para |
|---|---|---|---|
| `dia` | 1,15 / 2,6 | 0,06 | exterior aberto, abertura feliz, mundo "normal" |
| `nublado` | 1,25 / 1,2 | 0,12 | exterior sem sombra dura, rotina |
| `entardecer` | 0,95 / 2,4, sol baixo | 0,18 | declínio, exílio, contraluz |
| `amanhecer` | 1,1 / 2,0, sol baixo | 0,12 | depois da catástrofe, névoa dourada |
| `noite` | 0,9 / 1,3 | 0,3 | aviso ignorado, segredo; elenco `#c8b6ee` |
| `tempestade` | 0,85 / 1,1 | 0,32 | pico de tensão; saturação 1,3, nunca cinza |
| `interior` | 0,7 / 2,0 | 0,5 | salão, escritório, casa com luz morna |
| `interior_escuro` | 0,35 / 2,2, a pino | 0,68 | uma fonte de luz no quadro, cantos pretos |
| `forno` | 0,8 / 2,1 | 0,6 | âmbar: passado, vela, fogo, cozinha |
| `frio` | 0,6 / 1,2 | 0,5 | perda, sono, afundar; elenco `#9a9be8` |
| `diagrama` | 1,3 / 1,0, sem névoa | 0,38 | infográfico, corte, mapa |
| `clara` | 1,4 / 1,8, sem névoa | 0,26 | explicação, ideia, payoff alegre |

Escolha o preset pelo estado da história, não pelo lugar: a mesma sala pode passar por três presets. Depois ajuste com
`luzTroca` (abaixo); os presets são ponto de partida, não valor final.

### 5.2 Ajuste por plano: `luz`, `luzTroca`, `imagem`

No `planos.json`, cada plano tem `"luz": "nomeDoPreset"` e opcionalmente `"luzTroca": { ... }`, que substitui campos
inteiros do preset (`ceu`, `hemi`, `sol`, `nevoa`, `elenco`, `pos`), e `"imagem": { ... }` com chaves do pós aplicadas
por último (a réplica usou `"imagem": { "tinta": [1.04, 0.98, 0.88] }` para esquentar um plano).

Cuidados que custam caro se esquecidos:

- `luzTroca.pos` substitui o `pos` inteiro do preset: liste todas as chaves que quer (`exposicao`, `contraste`,
  `saturacao`, `vinheta`, `brilho`, `brilhoLimiar`, `brilhoRaio`, `grao`).
- A cada plano o `main.js` do kit repõe TODAS as opções de imagem no padrão antes de aplicar `luzTroca.pos` e
  `imagem` (na réplica só repunha algumas, por isso ela repete `brilho` e `grao` em cada plano). O que o plano não
  declarar volta ao padrão: declare o que você quer, plano a plano.
- **A luz aprovada está pronta em `luz-aprovada.json`** (na raiz de todo projeto novo). O `tempo.py` já a põe em cada
  plano do esqueleto; para outra luz, troque `luz` e ajuste ou apague o `luzTroca`.

Calibração aprovada na réplica para interior escuro com uma lâmpada (aprendizado da réplica: "a qualidade da luz"):
preset `interior_escuro` com `hemi` `["#fff0dc", "#1a1418", 0.5]`, `sol` `["#ffe2bd", 1.7, [0.2, 8, 1.2]]`, `nevoa`
`null`, `elenco` `#fff8ee` e `pos` `{ exposicao: 1.0, contraste: 1.08, saturacao: 0.84, vinheta: 0.22, brilho: 0.16,
brilhoLimiar: 0.72, brilhoRaio: 1.0, grao: 0.03 }`. Repare: o preset traz vinheta 0,68 e saturação 1,1, e o aprovado
usa 0,22 e 0,84. O escuro dos cantos saiu da cena (parede pintada que escurece, `penumbra` no chão), não do filtro.
Isso bate com v5: "metade pós-produção e metade iluminação de cena". Vinheta forte de pós em cima de cena clara lê como
filtro de aplicativo.

### 5.3 A lâmpada desenhada (aprendizado da réplica)

O dono reprovou "o desenho da lâmpada". A solução aprovada é `lampada(y = 2.45, raio = 2.5, topo = 8, { cone = 0.17 })`,
de `criarOficina(K)`:

- o corpo é um cartão pintado de 25 × 50 cm (fio, soquete de latão com frisos, bulbo em pera com degradê do branco ao
  âmbar e filamento), não uma esfera 3D: malha dura de lâmpada parece de outro desenho;
- três halos aditivos sobrepostos (`halo(0xffe6ae, tam)`: 0,62 m com opacidade 0,5 atrás, 1,4 m com 0,1 atrás e
  0,3 m com 0,5 na frente): núcleo estourado, borda larga e fraca;
- o cone de luz é um painel trapezoidal desenhado com `filter: blur`, degradê de 0,95 a 0 de cima para baixo, `blending`
  aditivo, opacidade 0,17. O `mundo.coneDeLuz()` 3D existe, mas tem borda dura de geometria; prefira o cartão borrado;
- o fio é um cilindro fino sem traço e sem sombra.

O mesmo esquema serve para qualquer fonte de luz à vista (tocha, lanterna, janela, lua, tela): desenho em cartão + halos
+ feixe borrado aditivo + luz pintada no que está em volta + `penumbra` no chão. O `cone` fica em `g.userData.cone`
para você mexer na opacidade quando a cena apaga.

### 5.4 Troca de luz

- Entre planos: cada plano tem a sua luz; a fusão de 7 a 9 quadros cruza os dois e o `main.js` soma um clarão aditivo
  de 0,14·sin(πk) no miolo. Medido em v5: a luma do miolo sobe de 0,272 para 0,294 e de 0,296 para 0,373.
- Dentro do plano, gradual: na ação, `m.imagem({ exposicao, tinta, ... })` e `m.elenco(cor)`. A réplica esfria um plano
  em ≈ 1 s e aquece de volta em 5 quadros, medido em v5: `frio = ss(F, f0, f1)`, elenco de `#fff3e2` para `#9a9be8`,
  `exposicao: 1 - 0.22 * frio`, `tinta: [1 - 0.18 * frio, 1 - 0.1 * frio, 1 + 0.1 * frio]`. Chame em todo quadro
  do trecho: o `main.js` restaura exposição e tinta do plano a cada quadro.
- Dentro do plano, em degrau: troque cor de material (`mat.color.setScalar(k)`), a opacidade do cone, a visibilidade de
  um painel. Estados discretos mudam no quadro inteiro, nunca no meio.
- O personagem leva a cor da cena (v1, v3, v4): `LUZ.x.elenco` e `m.elenco(cor)` multiplicam o cartão inteiro. É uma
  tinta uniforme: o motor não faz o degradê de luz no rosto que v4 e v3 mostram (borda de baixo lilás, reflexo laranja
  onde o sol bate).
- Entre planos, salto de tempo ou de lugar: `"entrada": { "tipo": "clarao" }` (8 quadros, branco quente `#fff6e6`
  com pico de 85 % no meio, por cima da fusão). A troca de temperatura fica escondida no branco, e a luz nova parece
  nascer dele. É a porta de entrada natural do `forno` (lembrança, origem) e da volta ao presente.

### 5.5 A luz conta a história: o mapa de luz

A luz é a segunda narração do vídeo: quem assiste sem som tem de sentir em que momento da história está. Por isso a
luz se escolhe no `PLANO.md`, pela **função** de cada plano, antes do cenário e da câmera:

| Momento da história | Luz | Como ela entra |
|---|---|---|
| Situação, gancho, o "agora" | a base do vídeo (`luz-aprovada.json`: `interior_escuro` com lâmpada) | o 1º plano já nasce nela |
| Passado, lembrança, a origem ("em 1995…") | `forno` (âmbar monocromático, v5 laboratório) | `clarao` na ida; `clarao` ou fusão na volta |
| Explicação, o porquê, a conta | `diagrama` (corte, infográfico) ou `clara` (a ideia que acende) | fusão |
| Tensão, a virada | `tempestade`, ou a base com `luzTroca` mais escura e mais saturada (v4: luma 0,19 a 0,31, sat até 0,82) | fusão, planos curtos |
| Perda, medo, "deu errado" | `frio`, ou esfriar a base dentro do plano em ~1 s (§5.4) | gradual, dentro do plano |
| Payoff, alívio | volta à base; `clara` se o payoff é a ideia | fusão |

Regras que vêm das referências (tabela 1.7): uma temperatura por momento (v1 passa por 7); a mesma sala muda de
emoção só pela luz (v3: 4 graduações no mesmo depósito); voltar a um momento é voltar à luz dele; os acentos
quentes seguem quentes dentro da cena fria; um código de cor pode atravessar o vídeo (v5: roxo = o conceito
central). O vídeo da torrada é o exemplo pronto: base escura no gancho, `forno` na história de 1995, `diagrama` na
explicação da física e a base de volta no payoff.

Confira no copião (SKILL, parte E): olhada de longe, ela tem de ler como blocos de cor que mudam junto com a história.
Dois momentos diferentes com a mesma cor, ou a cor mudando no meio de um momento sem motivo, é luz que não está
contando nada.

## 6. Pós-produção (`pos.js`, `criarPipeline`)

Ordem: subquadros somados em ponto flutuante → brilho → exposição → tom → sRGB → tinta → contraste → saturação →
piso/teto → vinheta → grão → tela 2D com legenda e desenhos de `sobre` por cima, nítidos.

| Opção | O que faz | Faixa |
|---|---|---|
| `sub` | subquadros por quadro: antisserrilhado, sombra macia, foco | 12 no final, 3 no rascunho (`main.js`) |
| `obturador` | fração do quadro em que o tempo anda entre subquadros | 0 (aprendizado da réplica) |
| `tom` | `neutro` (preserva matiz e saturação), `aces`, `reinhard`, `linear` | `neutro` |
| `exposicao` | multiplica a luz antes do tom | 0,92 a 1,08 |
| `contraste`, `pivo` | em espaço de exibição, em torno de `pivo` 0,42 | 1,04 a 1,10 |
| `saturacao` | 1 = original | 0,84 a 0,98 nos interiores aprovados; até 1,3 na tempestade |
| `tinta` | [r, g, b] multiplicado depois do sRGB | ±10 % por canal |
| `piso`, `teto` | levanta o preto, baixa o branco | 0 e 1 (os vídeos não lavam) |
| `vinheta` | fração que o canto extremo escurece | 0 no dia aberto; 0,22 a 0,38 na réplica |
| `brilho`, `brilhoLimiar`, `brilhoRaio` | bloom: o que passa do limiar vaza luz | 0,16 a 0,2 · 0,72 · 1 |
| `grao` | ruído por pixel | 0,03 no máximo |
| `foco` | profundidade de campo (preenchido pelo plano) | seção 4 |

Por quê de cada escolha:

- Obturador 0: o original sai nítido mesmo em movimento rápido. Em v5, a cabeça anda 26 px por quadro e sai nítida;
  v3 e v4 também não têm borrão (v3 com panorâmica de ≈ 90 px por quadro). Só v1 e v2 borram, e só nos voos e crash
  zooms mais rápidos. A velocidade se vende com um objeto passando rente à lente (v4), não com borrão. O dono pediu
  isso explicitamente (aprendizado da réplica); o `main.js` usa `obturador: 0` e só aceita outro valor por
  `?obturador=`. Os subquadros continuam, para serrilhado, sombra e foco.
- Vinheta: a fórmula é `1 − vinheta · smoothstep(0,45; 1; r)`, com r = 0 no centro e 1 no canto. Meta da referência =
  1 − (cantos ÷ centro); se a cena já escurece os cantos com luz pintada e `penumbra`, use menos (seção 5.2). Medido:
  v1 0,85, v2 0,91, v3 0,90, v4 0,77, v5 0,42 de borda ÷ centro no vídeo todo; por cena, de 0,23 (v5 interior) a 1,02
  (v4 dia).
- Brilho: halo ou bloom em toda fonte de luz nos 5 vídeos. O halo desenhado (`halo()`) faz o grosso; o `brilho` do pós
  só deixa o branco vazar um pouco. Acima de 0,2 não foi testado; bloom forte deixa o quadro leitoso.
- Grão: nenhum dos 5 tem grão visível. Os 0,03 da réplica servem só para quebrar faixas de degradê no escuro; não suba.
- Tom: fique no `neutro`, que deixa a cor quase como foi pintada; `aces` dessatura os claros (só para noite com neon).

## 7. Efeitos recorrentes

Regra dos 5: efeito gráfico 2D é raro e só no pico (v1: linhas de velocidade uma única vez em 65 s); nada fixo em tela.

| Efeito | Nos vídeos | No motor |
|---|---|---|
| Halo em fonte de luz | 5 de 5: chamas, lua, janela, farol, lâmpada | `mundo.halo(cor, tam)`, sprite aditivo sem névoa; empilhe 2 ou 3 tamanhos |
| Feixe ou cone de luz | v1 raios entrando de cima, v2 feixes, v4 raios sobre o sobrevivente no payoff, v5 cone da lâmpada | cone em cartão borrado aditivo (`lampada`); para raios diagonais, o mesmo truque: `painel` com degradê e `blur`, `blending` aditivo, `depthWrite: false` |
| Estrela de 4 pontas | v3 na chave e no dente, v4 no gancho e na tigela, v5 nas bolas (10 a 15 quadros) | `mundo.brilho(cor)` + `pulsarBrilho(sp, q, q0, dur = 12, tam = 0.9)` a cada quadro |
| Nuvem de poeira | v1 em 4 quedas, v3 na marretada | `mundo.poeira(n = 7, cor)` + `soltarPoeira(grupo, q, q0, dur = 22, raio = 1.1)` |
| Arcos de impacto, som | v5 (no lugar do tremor de câmera) | `mundo.arcos(cor)` + `soltarArcos(grupo, q, q0, dur = 26, tam = 3)`: 3 arcos abertos para cima que crescem em sequência |
| Bokeh de fundo | v5 laboratório: 5 a 7 pontos com halo | vários `halo()` pequenos (0,16 a 0,34 m) presos no fundo, posições por `rnd(i)` |
| Reflexo cromado | v1 e v5, objeto-estrela | `mundo.cromado(desenhar)` |
| Visão interna, raio-x | v5: silhueta translúcida com órgãos e um "nervo" aceso ou apagado | dois `painel` pintados (aceso e apagado) trocados em 1 ou 2 quadros, cena escurecida por `mat.color`; exemplo em `historia.js` |
| Varredura, máscara de pálpebras, linha que se desenha | v5 | `historia.sobre(ctx, f, m)`, desenho 2D por cima do quadro; projete pontos do mundo com `naTela(m.camera, W, H, [x, y, z])` (`lib/camera.js`); varredura com `globalCompositeOperation = 'lighter'` |
| Barbante ou linha 3D que cresce | v5 | cilindro com a base no ponto A, escalado de 0 ao comprimento ao longo do tempo |
| Clarão de fusão | v5 nas 7 fusões | automático no `main.js` |
| Relâmpago | v4: 3 a 6 quadros, luma de 0,27 para 0,40 | não há função; `m.imagem({ exposicao })` nesses quadros. A exposição age em luz linear: ≈ 2,4 dá ≈ 1,5× na luma exibida; meça |
| Partículas no ar, chuva, faíscas, fumaça, bolhas, linhas de velocidade | v1, v2, v4, v5 | não há função pronta; desenhe em `sobre` (2D por cima) ou com sprites de semente fixa. A chuva de v4 tem duas camadas, riscos inclinados ≈ 15°, longos e nítidos na frente, curtos e fracos atrás |
| Suor, tremor do personagem | v1, v3, v5 | no boneco (`suor`, `treme`): ver a referência de personagens |

**Efeito em objeto pequeno** (uma torrada, uma chave, uma pena: ~20 cm). Os padrões acima são para pessoa e móvel; num
objeto pequeno a `poeira` padrão vira bolhas de desfoque na frente da câmera. O que funcionou no teste da torrada:
`brilho` com `tam` 0,11 a 0,2; `arcos` num grupo em escala 0,35 com `tam` 1,2; poeira só com o grupo em escala ≤ 0,15 e
`raio` ≤ 0,3, ou nenhuma (a mancha no chão e os arcos já contam o impacto).

Qualquer efeito novo tem de ser função pura do quadro (posição, tamanho, opacidade calculados de `q - q0`), com sorteio
por `rnd(i)` de semente fixa. Nunca `Math.random` nem `+=` entre quadros: o render tira quadros fora de ordem.

## 8. Resolução e qualidade: o que separa o final do rascunho

O dono reprovou a primeira versão por "resolução", "traços, detalhes" e "qualidade" (aprendizado da réplica). O que
resolveu:

- Render nativo 1080 × 1920, `setPixelRatio(1)`, alvo de meio-float com MSAA 4 e 12 subquadros deslocados em subpixel.
  Não renderize menor e amplie.
- Cartão do personagem em `ESC = 3` no `boneco.js` (1800 × 3000 px; a versão anterior usava 2). O personagem em close chega a 600 px de cabeça: textura menor que isso borra o traço.
- Texturas com densidade compatível com a distância. A densidade na tela é 1920 ÷ (2 · d · tan(fov/2)) px por metro;
  com fov 30 e câmera a 3,3 m, ≈ 1085 px/m. Use o plano mais fechado em que a superfície aparece e dê à textura pelo
  menos metade disso (o desenho pintado tolera um pouco de ampliação; linha fina não). Valores aprovados: parede do
  fundo 4096 px para 13 m (≈ 315 px/m, vista sempre a 6 m ou mais), paredes laterais 2048, tapete 2048 para 5 m,
  ladrilho do piso 512 px repetido 16× em 44 m, cortiça 2048 para 13 m, cartão da lâmpada 512 px para 25 cm (a câmera
  chega perto). Se a câmera vai encostar num objeto, suba o `px` daquele painel, não de todos.
- `canvasTex` já usa anisotropia 8; não desligue, é ela que mantém o piso nítido em ângulo rasante.
- Detalhe desenhado (manchas, pinceladas, `lapis`, trama, frisos): superfície lisa lê como rascunho em qualquer
  resolução. Mais: traço 3D de 3 px em tudo, fontes de luz desenhadas com halo (5.3), sombra macia colada no pé (4),
  obturador 0 (6).

Julgue nitidez, sombra e traço só em quadros finais 1080 (`node render.mjs cards` ou `node render.mjs at 2.5`). A
`folha` sai em 640 de largura e em rascunho (3 subquadros, sem foco): serve para conferir enquadramento e tempo, nunca
acabamento. Compare com o quadro cheio da referência lado a lado, no mesmo tamanho.

## 9. Checklist antes do render

Cenário

- [ ] Cada cenário foi construído em metros, com o personagem de ≈ 1,95 m como régua, e só com o que a câmera vê.
- [ ] 3 a 5 camadas por plano, com primeiro plano cortado pela borda onde couber; fundo distante em painel pintado;
      plano escuro atrás de portas e vãos.
- [ ] Toda superfície grande tem `manchar` (`forca` 0,03 a 0,08) e linhas a `lapis`; nada liso, nada fotográfico.
- [ ] Detalhe concentrado onde a câmera para; o cenário-base é o mais caprichado; há uma piada escrita legível.
- [ ] Objetos 3D em `toon()`, com `contornar(grupo, 3)`; só o objeto-estrela é metal ou cromado, sem traço.
- [ ] Piso e tapete com `semFundo` se houver personagem sentado ou de pernas longas.
- [ ] Objetos que caem aceleram e assentam com quique que decai; nada balança sem motivo.

Luz e imagem

- [ ] Cada plano tem um preset escolhido pelo estado da história, e a sequência de temperaturas conta o arco.
- [ ] Todo `luzTroca.pos` lista as chaves que o plano quer (as que faltam voltam ao padrão, não ao plano anterior).
- [ ] Interior escuro: escuro dos cantos vindo da cena (parede pintada, `penumbra`), vinheta de pós moderada.
- [ ] Fonte de luz à vista desenhada em cartão, com halos, feixe borrado e luz pintada em volta.
- [ ] Sol na direção da fonte visível; sombra macia e colada no contato; `bias` não foi aumentado.
- [ ] Névoa com a cor da base do céu, ou `null` no interior; `foco` só em close de objeto ou com primeiro plano perto.
- [ ] O personagem é o ponto mais claro do quadro e está tingido com o `elenco` da cena.
- [ ] Efeitos 2D só nos picos, todos função do quadro com semente fixa.
- [ ] Brilho entre 0,16 e 0,2, grão até 0,03, obturador 0, tom `neutro`.

Conferência

- [ ] `node render.mjs cards` em qualidade final, olhado em tamanho cheio, ao lado de um quadro de referência.
- [ ] Luma média, saturação e borda ÷ centro dentro das faixas da seção 1.7 para o tipo de cena.
- [ ] `node render.mjs determinismo` passa (prova que brilho, grão e efeitos não dependem da ordem dos quadros).
