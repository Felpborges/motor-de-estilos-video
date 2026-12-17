# Personagens: criar, vestir, posar e animar

O elenco do short animado são bonecos 2D de cabeça redonda, desenhados em canvas e postos no mundo three.js como
cartões que sempre olham para a câmera. O estilo aprovado é o **pintado** (o da réplica de `PL-Yro2meY4`), ligado
por `cabelo.tipo: 'capacete'`. Tudo aqui foi conferido em o motor da réplica de estudo,
`src/historia.js`, `src/main.js` e `METODO-ROSTO.md`; o que as análises (`analise/v1` a `v5`, seção 5 de cada
`ESTUDO.md`) mostram e o código não faz está marcado como "o motor ainda não faz".

## Sumário

1. Onde o personagem mora
2. A cartilha visual (cabeça, cabelo, feições, dentes, corpo, sombra, chão)
3. O elenco: `novo(nome, visual)`
4. Personagens novos sem sair do estilo
5. A pose: `m.ator(nome, pose)`
6. As expressões: `EXPR_PT`, criar uma nova, a régua da pele
7. Animação: vida, piscada, fala, troca de expressão, reações, andar, sentar, gestos (`gestos.js`)
8. Segurar objetos (e a mão atrás do cartaz)
9. Armadilhas
10. Checklist do personagem e ficha (`node render.mjs ficha`)
11. O que o motor ainda não faz

---

## 1 · Onde o personagem mora

- **`lib/boneco.js`** desenha o boneco num canvas de 600 × 1000 unidades (sola dos pés em y = 975), ampliado
  `ESC = 3` vezes na textura. O cartão mede 2,25 m de altura: **1 unidade de desenho = 0,00225 m**. Ele gira só
  no eixo vertical para encarar a câmera, então em plongée o boneco continua de frente, como nas referências (v4).
- O material é `MeshBasicMaterial`: o boneco não recebe luz, é desenho. A luz da cena chega por uma **tinta** que
  multiplica o elenco inteiro (a chave `elenco` da luz do plano, em `mundo.LUZ` ou no `luzTroca` do `planos.json`,
  ou `m.elenco(cor)` na ação).
- **`historia.js`** declara o `ELENCO` e, em cada plano, chama `m.ator(nome, pose)` a cada quadro.
- **`main.js`** cria um ator por entrada do `ELENCO` e, em `m.ator`, soma a "vida" (piscada e balanço) à pose.
- O `boneco.js` do kit (`kit/modelo/src/lib/boneco.js`) já é o do estilo pintado aprovado (`EXPR_PT`, `feicoesPT`,
  `ALIAS_PT`): não troque por outro.
- **Medidas do herói da casa (`pernas: 215`), em metros, para enquadrar:** topo da cabeça ≈ 2,3 · centro do rosto ≈ 2,0 · queixo ≈ 1,63 · ombro ≈ 1,55 · mão solta ≈ 1,0 · fim do tronco ≈ 0,95 · sola no piso (0); medido num render quase ortográfico com régua. Close do rosto: `alvo` y 1,75 a 2,0, `dist` 2,9 a 3,4, `fov` 30 (a 2,9 m e fov 30 o quadro vertical vai de ≈ 0,95 a ≈ 2,5 m). Pernas menores encolhem tudo abaixo da cabeça na mesma proporção.
- Sem `cabelo.tipo: 'capacete'` o motor cai no estilo **legado** (cabeça branca, traço preto, outros cabelos).
  Ele existe no código, mas não foi aprovado. Não use, e nunca misture os dois no mesmo vídeo.

## 2 · A cartilha visual

A regra-mãe do `METODO-ROSTO.md`: **rosto não se acerta no olho, se acerta na medida.** Cada número abaixo saiu
de quadros do original medidos contra a réplica. Números em unidades de desenho.

| Peça | Como é | Por quê |
|---|---|---|
| Cabeça | elipse rx 155 × ry 152,5 (um pouco mais larga que alta), centro em y 321; sem pescoço, cobre ~21 unidades do topo do tronco | medida nos quadros 90, 160, 300, 1130, 1160; "o formato da cabeça não está igual" era isto |
| Cabelo | é a própria elipse da cabeça na cor do cabelo, mais clara no alto e escura na borda (`tonal` 1,1 → 0,8); três pinceladas largas claras e dois fios escuros finos no alto; risca curta do alto até a testa | o cabelo não é uma peruca com contorno próprio; "o cabelo está exagerado" foi corrigido assim |
| Linha do cabelo | curva medida `LC`: testa em arco até 76 acima do centro; costeletas afinando até a altura da boca; do lado da risca (direita de quem vê) o cabelo desce até 15 a mais | assimetria medida: 0,03 a 0,08 da pele mais baixa nas colunas 0,8–0,9 |
| Pele | recortada pela linha do cabelo; degradê radial claro no centro-baixo, rosada e escura na borda; sombra difusa do cabelo na testa | o rosto iluminado das referências |
| Contorno | 13 sobre a pele, na cor `traco`; **9 sobre o cabelo, em `tonal(cor do cabelo, 0,76)`**; tronco 14; braço 18; perna 19; mão = disco de raio 20 | contorno preto no cabelo engrossava o topo ("traço do cabelo muito grosso") |
| Cor das feições | **forma cheia** em `feicao` (padrão `#5c3d2c`), recortada pela pele | nunca traço preto de largura fixa |
| Sobrancelha | arco de pontas cortadas: corda 48, espessura 11,5 no meio e 8,5 nas pontas; centro 55 acima do olho e 5 para dentro | 0,19 da largura da pele |
| Olho aberto | oval cheia de raios 15,4 × 21, sem branco, a ±42,6 do eixo do rosto | |
| Olho fechado | barra de pontas redondas, 46 de comprimento, 9 de espessura | 0,196 da pele |
| Olho meio fechado | a mesma oval cortada por uma pálpebra reta (faixa 8,5) | |
| Boca pequena | "lente": duas curvas que se fecham em ponta, barriga no meio | |
| Boca aberta | crescente de cantos redondos na cor das feições, com 4 dentes (2.1) | |
| Tronco | cápsula 208 × 318 (raio 104), na cor da roupa, degradê radial e véu vertical; o `detalhe` fica recortado dentro | é a identidade do personagem |
| Braço | um traço do ombro (±93 do centro, y 530) à mão; dobra em quina quando o cotovelo passa de 24°, em curva abaixo disso | |
| Perna | traço 19; em pé, pé de 30 para fora; sentado de frente, joelho aberto e pé para dentro | |
| Desfoque de movimento | nenhum (`obturador: 0` no `main.js`) | o original anda 26 px num quadro e sai nítido |

**Posição do rosto.** O rosto "escorrega" dentro da cabeça: centro em x = 300 + 42·`olhar[0]`, y = centro da
cabeça + 18 + 26·`olhar[1]`. Os olhos ficam 8 acima desse centro e a boca 55 abaixo dos olhos. É assim que o
boneco faz o 3/4 falso das referências (v1, v3) sem girar.

**Proporção.** Em pé e sem `pernas`, o boneco tem ~2,5 cabeças de altura. Com `pernas: 215` (o herói), ~3,2
cabeças, perto das ~3 medidas em v1 e v2. O tronco tem 0,67 da largura da cabeça; as análises dão 0,59 a 0,62.

### 2.1 Dentes: a regra exata

Dentes só existem dentro de `bocaAberta()`, e seguem a cartilha do original ("os dentes não seguem a cartilha"
foi uma correção do dono):

- **Quatro dentes, nunca mais:** dois retângulos no centro e duas **cunhas** nas pontas, que afinam até zero no
  canto da boca ao longo de `dCunha`.
- **Vãos de 5,5 entre eles, inclusive no meio** (não há dente central).
- **No meio da faixa escura:** o topo dos dentes fica 6,5 abaixo da borda de cima e acompanha a curva dela; a
  faixa escura aparece em volta. Altura do dente: 10.
- Cor `#fbeadc` (creme, nunca branco puro), sem contorno, sem riscos entre os dentes, sem língua.
- A faixa é da cor das feições (marrom), não preta nem vermelha.

As duas bocas abertas aprovadas:

```js
sorrisao: bocaAberta(g, bx - 2, my - 8, { meia: 66, fundo: 32, dMeia: 47, dCunha: 19, dGap: 25 })      // alegre, euforia, radiante
malicia:  bocaAberta(g, bx + 1, my - 1, { meia: 52, inc: -0.2, cima: -2.2, fundo: 14, dTopo: 6.4, dAlt: 5.6, dMeia: 29.6, dCunha: 9, dGap: 19.3, dVao: 6 })   // o sorriso torto de gênio (q90, 3 s)
```

As bocas `dentes` (grade) e `sorrisao` (faixa branca com riscos) da tabela legada `EXPR` não seguem a cartilha.

### 2.2 Sombra e chão

O boneco assenta no cenário com três camadas, e as três precisam estar lá ("além da sombra" foi correção do dono):

1. **Aura** (só no estilo pintado): um halo escuro desfocado em volta da silhueta inteira, `rgba(14,8,6,0.45)` com
   desfoque de 14 unidades de desenho, mais um desfoque leve (0,8 unidade) que amacia o traço. `aura: 0` desliga; outro número
   muda a opacidade. É o que tira a cara de recorte colado.
2. **Mancha de contato**: uma elipse radial de 1,5 × 0,7 m deitada no piso (y = 0,014), opacidade 0,6.
   `sombra: 0` esconde. Quem senta com a sola abaixo do piso mantém a mancha no piso.
3. **Sombra projetada**: o cartão projeta sombra de verdade das luzes da cena (`castShadow` com recorte pelo alfa).

**Pousar no chão.** A origem do cartão é a sola: `y = 0` põe os pés no piso. Sentado, abaixe o corpo até o quadril
encostar no assento (na réplica, `y + SY` com `SY = -0.315` para `pernas: 215` e assento a 0,58 m). As pernas
longas passam do piso; para elas não serem cortadas, piso e tapete não gravam profundidade (`semFundo` em
`historia.js`).

## 3 · O elenco: `novo(nome, visual)`

Na prática você não chama `novo` direto: declare o elenco em `historia.js` e o `main.js` cria os atores.

```js
// historia.js
const HEROI = { roupa: { cor: '#4a6399' }, cabelo: { tipo: 'capacete', cor: '#5e3d29' }, tom: '#f7ddd0', traco: '#4a2c27', feicao: '#5a3c2e', olho: 1, pernas: 215 };
export const ELENCO = {
  heroi: HEROI,
  edison: { roupa: { cor: '#2e2221', detalhe: 'borboleta', cor2: '#14100f' }, cabelo: { tipo: 'capacete', cor: '#b5ab9c' }, tom: '#f3e2cc', traco: '#2a1a16', olho: 1, pernas: 215 },
};
```

O herói é o molde: cápsula azul lisa, cabelo castanho, pele rosada, traço marrom. O Edison é o mesmo molde com três
trocas: cabelo cinza-bege, terno escuro com gravata-borboleta, pele mais quente (v5 confirma: a diferença entre os
dois é só cabelo, roupa e tom).

Por baixo: `criarElenco(scene, { tinta })` devolve `{ novo, todos, esconderTodos(), tinta(cor) }`, e cada ator tem
`pose(p, camera)`, `mao(lado)`, `maoMundo(lado)`, `esconder()`, `grupo` e `mesh`.

| Campo do `visual` | Valores aceitos | Nota |
|---|---|---|
| `cabelo.tipo` | `'capacete'` | liga o estilo pintado; é o único cabelo desse estilo |
| `cabelo.cor` | hex | base; mechas, risca e borda derivam dela por `tonal` |
| `cabelo.risca` | número, padrão 50 | x da risca a partir do centro; a assimetria da linha do cabelo fica sempre à direita |
| `roupa.cor` | hex, padrão `#3b6fd1` | cor do tronco |
| `roupa.detalhe` | `gravata` · `faixa` · `botoes` · `avental` · `armadura` · `listras` · `jaleco` · `borboleta` · `macacao` · nenhum | desenhado dentro do tronco |
| `roupa.cor2` | hex, padrão `#e0b33a` | cor do detalhe (gravata, faixa, botões, avental, placas, listras, borboleta, macacão) |
| `roupa.longa` | `true` | túnica trapezoidal até o chão; esconde as pernas (e o `passo`) |
| `roupa.corSaia` | hex | cor da túnica; padrão = `roupa.cor` |
| `tom` | hex, padrão `#f7f4ee` | pele |
| `traco` | hex, padrão `#241a2e` (nanquim, nunca preto puro) | contorno, braços, pernas, mãos |
| `feicao` | hex, padrão `#5c3d2c` | olhos, sobrancelhas e boca, todos juntos |
| `olho` | número, padrão 1 | escala dos olhos |
| `pernas` | unidades, padrão 0 | perna mais longa; acima de 100 o desenho encolhe na sola e o cartão cresce o mesmo tanto (a cabeça mantém o tamanho no mundo) |
| `chapeu` | `{ tipo, cor, cor2 }`, tipo: `quepe` · `capacete` · `coroa` · `cartola` · `bone` · `palha` · `gorro` · `bicorne` · `lenco` · `chef` | feito para o estilo legado; não validado no pintado (teste na folha) |
| `barba` | `'bigode'` · `'cavanhaque'` | **quebrado**: lança `bx is not defined` (conferido). Não use até consertar |
| `aura` | 0 a 1 | ver 2.2 |

Qualquer campo de pose também pode morar no `visual` como padrão (a pose faz `{ ...visual, ...pose }`), menos os
de lugar, que o código lê só da pose: `x`, `y`, `z`, `escala`, `gira`, `pulo`, `sombra`, `visivel`.

## 4 · Personagens novos sem sair do estilo

As cinco referências fazem a mesma coisa: **mesma cabeça, mesmo corpo, mesmo rosto; a identidade vem do cabelo (ou
chapéu), da cor da roupa e de um adereço** (v1, v2, v3, v4, v5). Siga isso, porque é o que faz o espectador
reconhecer o mundo e é o que o motor sabe desenhar bem.

- **Cabelo:** mude só a cor. Preto, castanho, ruivo, loiro e grisalho funcionam porque mechas e borda derivam da
  base por proporção (`tonal`). No estilo pintado não há outro corte (careca, coque, longo, repartido ao meio): o
  motor ainda não faz.
- **Roupa:** uma cor de tronco por pessoa, nunca repetida no mesmo quadro (v3). O `detalhe` diz a função: `jaleco`
  (cientista, médico), `borboleta` (elegante, antigo), `gravata` (escritório), `avental` (cozinheiro, artesão),
  `macacao` (operário), `armadura` (soldado), `faixa` e `roupa.longa` (túnica de época).
- **Idade:** cabelo grisalho e roupa sóbria. O rosto não envelhece (sem rugas, sem barba): é o mesmo molde.
- **Criança:** `escala` menor e `pernas` curtas dão cabeça proporcionalmente maior. Não foi testado: confira na
  folha de elenco.
- **Pele:** o degradê da pele soma e subtrai luminosidade fixa; tons escuros não foram testados e as feições
  marrons perdem contraste neles. Se usar, escureça `feicao` e confira na folha.
- **Adereço:** o que a pessoa segura (seção 8) conta mais que o figurino. Óculos, crachá e brinco: o motor ainda
  não faz.

```js
// exemplos dentro da linguagem (comece por aqui e aprove na folha de elenco)
chefe:      { roupa: { cor: '#2f3550', detalhe: 'gravata', cor2: '#a83a32' }, cabelo: { tipo: 'capacete', cor: '#9c958a' }, tom: '#f3e0cf', traco: '#2c2024', pernas: 215 },
cientista:  { roupa: { cor: '#3f7f7a', detalhe: 'jaleco' }, cabelo: { tipo: 'capacete', cor: '#2b211d', risca: 30 }, tom: '#f5dccb', traco: '#3a2622', pernas: 215 },
cozinheira: { roupa: { cor: '#c9a24a', detalhe: 'avental', cor2: '#f1ece0' }, cabelo: { tipo: 'capacete', cor: '#8a4326' }, tom: '#f7ddd0', traco: '#4a2c27', pernas: 215 },
```

Roupa muito escura (como o terno do Edison) fica quase preta na borda, porque o degradê do tronco usa `sombrear`
(soma, não multiplica). Se o tronco virar uma mancha preta, clareie um pouco a `roupa.cor`.

## 5 · A pose: `m.ator(nome, pose)`

```js
const a = m.ator('heroi', { x: 0, y: 0, z: 0.2, expr: 'serio', bracoD: [50, 6], olhar: [-0.14, -0.14], parado: true });
// devolve o ator (para a.maoMundo('d')) ou null, com erro no console, se o nome não estiver no ELENCO
```

Chame a cada quadro, na ação do plano. O redesenho do canvas só acontece quando algo visível muda (seção 9, cache).

**Lugar e corpo**

| Campo | O que faz | Unidade | Faixa útil |
|---|---|---|---|
| `x`, `y`, `z` | posição da sola no mundo | metros | `y = 0` pousa no piso |
| `escala` | tamanho do cartão | multiplicador | 0,6–1,5 (a réplica usa 1,5 no diagrama do mar) |
| `visivel` | `false` esconde | booleano | |
| `gira` | gira o cartão inteiro no plano dele, pivô na sola; positivo = anti-horário | graus | ±60 (tombar como peça) |
| `pulo` | levanta o desenho sem mexer a mancha de contato | metros | 0–0,3 |
| `esmaga` | achata (+) ou estica (−) o boneco inteiro em torno da sola: largura × (1 + e/2), altura × (1 − e) | fração | −0,2 a 0,2 |
| `estica` | só no pintado: o tronco cresce para cima e leva ombros e cabeça junto | unidades | 0–60 |
| `sombra` | 0 esconde a mancha de contato | número | 0 ou 1 |
| `aura` | opacidade da aura | 0–1 | 0,45 padrão |
| `vira` | `-1` espelha o desenho inteiro; `1` desloca o rosto 16 para a direita | ±1 | ver armadilha 8 |
| `parado` | `true` não soma a vida (seção 7.1) | booleano | |

**Cabeça** (todas giram ou escalam em torno do queixo)

| Campo | O que faz | Unidade | Faixa útil |
|---|---|---|---|
| `inclina` | tomba a cabeça; positivo = horário na tela | graus | ±15 (dormindo: −10 a −13) |
| `afunda` | a cabeça desce sobre o corpo (+) ou sobe (−) | unidades | −15 a 64 (dormindo: 64) |
| `cabDx` | desloca a cabeça para o lado | unidades | ±30 (dormindo: 25) |
| `zoomCab` | a cabeça vem para a câmera | multiplicador | 0,95–1,15 |
| `achataCab` | achatamento vertical extra da cabeça | multiplicador | 0,85–1 (sorriso: 0,85) |

**Rosto**

| Campo | O que faz | Unidade | Faixa útil |
|---|---|---|---|
| `expr` | nome de `EXPR_PT` ou um objeto de expressão (seção 6) | | |
| `olhar` | `[x, y]`: o rosto desliza 42·x e 26·y; as pupilas andam 6·x e 4·y (no anel, 10·x e 8·y) | fração | ±0,4 |
| `aperta` | só no pintado: aproxima os olhos (separação 42,6 × aperta), ajuda o 3/4 | multiplicador | 0,9–1 |
| `pisca` | fecha os dois olhos em barra | booleano | 2–3 quadros |
| `fala` | abre a boca em "o" | 0–1 | ver 7.3 |

**Braços e mãos**

| Campo | O que faz | Unidade | Faixa útil |
|---|---|---|---|
| `bracoE`, `bracoD` | nome de `BRACO` ou `[ombro, cotovelo]`; 0° = para baixo, positivo abre para fora; o cotovelo soma ao ombro | graus | ombro −20 a 165 |
| `alcance` | comprimento do braço (1 = 230 unidades); número ou `[esq, dir]` | multiplicador | 1–1,25 |
| `bracoE_atras`, `bracoD_atras` | desenha o braço atrás do tronco | booleano | |
| `semMao` | não desenha a mão de um lado | `'e'` ou `'d'` | só um lado por vez |
| `objeto`, `objetoChave` | função `(g, { e, d })` que desenha um objeto 2D nas mãos; a chave força o redesenho | | seção 8 |

Poses nomeadas em `BRACO`: `solto` [8, 6] · `cintura` [38, −118] · `aponta` [86, 4] · `aponta_alto` [128, 2] ·
`cima` [162, 6] · `acena` [140, 40] · `queixo` [30, 150] · `cabeca` [150, 120] · `frente` [60, −20] · `segura`
[55, 70] · `cruza` [20, −105] · `para` [100, 60] · `oferece` [70, 40] · `tras` [−20, −10] · `empurra` [92, −8] ·
`despeja` [70, −50]. Nome troca em degrau; para o braço andar suave, use arrays e interpole (7.8).

**Pernas**

| Campo | O que faz | Unidade | Faixa útil |
|---|---|---|---|
| `pernas` | perna mais longa (ver seção 3) | unidades | 0–215 |
| `sentado` | `'frente'` = sentado de frente, joelhos abertos; qualquer outro valor verdadeiro = pernas em L para o lado de `vira` | | |
| `passo` | fase do ciclo de andar: a perna balança ±34 e o pé levanta até 16 | 0–1 por ciclo | ver 7.6 |

**Efeitos**

| Campo | O que faz |
|---|---|
| `suor` | duas gotas azuis na têmpora direita de quem vê; acompanham a cabeça |
| `treme` | três risquinhos curvos de cada lado da cabeça (raiva, vibração); posição fixa, não acompanha `afunda`, `estica` nem `inclina` |
| `agua` | número (fase): véu azul com bolhas por cima do boneco (debaixo d'água); `null` desliga |

`semCabeca` e `semCorpo` entram na chave de cache, mas o desenho não os usa: o motor ainda não faz.

## 6 · As expressões

O motor não interpola rosto: a expressão é uma consulta a uma tabela e troca **em degrau**, como em todas as
referências. No estilo pintado o nome é procurado primeiro em `EXPR_PT`; um objeto pode ser passado direto em `expr`.

### 6.1 Os campos de uma expressão

| Campo | Valores | O que faz |
|---|---|---|
| `olhos`, `olhoD` | `ponto` · `tampa` · `linha` · `arco` · `aro` · `iris` | tipo do olho; `olhoD` troca só o direito (de quem vê) |
| `tampa`, `tampaD` | 0–1 | fração da oval escondida pela pálpebra |
| `incO`, `incOD` | graus | inclinação da pálpebra ou do olho fechado |
| `curvaO` | número | curva do olho fechado (`linha`); positivo = arco para baixo |
| `linhaL` | unidades, padrão 23 | meio comprimento do olho fechado |
| `olhoK` | multiplicador | escala da oval aberta (`ponto`) |
| `aro`, `aroY` | multiplicadores | tamanho do anel e achatamento vertical dele (0,45 = quase fechando) |
| `brilho` | `true` | pontinho claro no olho de pálpebra (`tampa`) |
| `sobr`, `sobrD` | `[altura, inclinação]` em unidades | altura: positivo **desce**, negativo sobe; inclinação: positivo = ponta de dentro desce (bravo), negativo = sobe (aflito) |
| `arq`, `arqD` | multiplicador, padrão 1 | curvatura da sobrancelha |
| `boca` | `linha` · `bico` · `tracinho` · `sorriso` · `torto` · `triste` · `onda` · `sorrisao` · `malicia` · `o` | forma da boca |

Campos terminados em `D` valem para o lado direito de quem vê; sem eles, os dois lados usam o mesmo valor.

### 6.2 A tabela `EXPR_PT`

| Nome | Desenho | Quando usar | Origem |
|---|---|---|---|
| `neutro` | ovais, sobrancelhas no lugar, lente fina | repouso, padrão quando o nome não existe | — |
| `serio` | pálpebra quase no topo (0,19), sobrancelha direita mais baixa, boca em bico | o "sério explicando": ouvir ou acompanhar a narração | q165–260 (v5 nº 5) |
| `esperto` | pálpebras a 0,25/0,33, uma sobrancelha arqueada, meio sorriso torto | convencido, o "gênio"; payoff | q1160 (v5 nº 4) |
| `simpatico` | ovais, sobrancelhas no mesmo nível, lente fina | neutro simpático, cumprimentar | q186–194 (v5 nº 6) |
| `feliz` | olhos em arco "^ ^", sorriso pequeno | contente, depois de uma ação dar certo | q200 (v5 nº 7) |
| `sonolento` | pálpebra pesada (0,45), boca em bico | logo antes de dormir | q300 (v5 nº 8) |
| `irritado` | pálpebra a 0,36, sobrancelhas em V soltas da pálpebra, boca triste em cunha | raiva contida; combine com `treme` | q590 (v5 nº 9) |
| `susto` | anéis com pupila, sobrancelhas altas, boca em onda | acordar de repente, levar um susto | q80 (v5 nº 3) |
| `incomodado` | olhos fechados curvos e inclinados, boca em onda | sono ruim, desconforto de olhos fechados | v5 nº 2 |
| `euforia` | anéis maiores (1,12), sorriso aberto com dentes | euforia maníaca, a ideia chegando | q1097 (v5 nº 11) |
| `alegre` | ovais, sorriso aberto com dentes | alegria aberta, final feliz | q1130 (v5 nº 12) |
| `radiante` | olhos fechados em barra, sorriso aberto | rir de satisfação | q1100 |
| `malicia` | olhos em barra, sobrancelha esquerda escondida no cabelo, sorriso aberto pequeno e torto | o sorriso de quem teve uma ideia esperta | q90 (3 s) |
| `satisfeito` | olhos em barra, sorriso pequeno | contentamento calmo | q1168 |
| `piscadela` | olho esquerdo em barra, direito de pálpebra, meio sorriso | cumplicidade, "de propósito" | Edison f674 (v5 nº 13) |
| `transe` | olho realista (esclera, íris azul raiada, reflexo), boquinha | hipnose, mergulho; **no máximo uma vez por vídeo** | v5 nº 10 |
| `dorme` | olhos em barra curva, sobrancelhas baixas, boca em tracinho | dormindo sereno; com `afunda: 64` e `inclina` | q5 (v5 nº 1) |

As trocas finas do original foram feitas com objetos por quadro, não com nomes. Exemplos da réplica (plano A):
anel achatando no meio do susto `{ olhos: 'aro', aroY: 0.78, ... }`; pálpebra quase aberta com brilho entre a
malícia e o convencido `{ olhos: 'tampa', tampa: 0.12, brilho: true, ... }`. Copie esse jeito.

### 6.3 Criar uma expressão nova

1. Parta da expressão aprovada mais próxima e mude o mínimo. Só use as famílias de forma que existem (oval, pálpebra,
   barra, arco, anel, lente, faixa, `bocaAberta`): uma forma nova de traço preto sai do estilo.
2. Escreva como objeto na ação; quando for reusar, mova para `EXPR_PT` com o comentário **no fim da linha** e o
   quadro de origem.
3. Renderize um close e compare com as aprovadas na folha de elenco (seção 10). Se houver referência, meça com
   `medir-rosto/fmed.py` e ajuste até as listas baterem em ±0,01 da largura da pele.
4. Confira se a sobrancelha não entrou no cabelo (armadilha 4) e se a boca aberta segue 2.1.

```js
// exemplo: aflito (sobrancelhas de dentro subindo, olhos abertos, boca em onda)
const aflito = { olhos: 'ponto', sobr: [-10, -14], boca: 'onda' };
m.ator('heroi', { ..., expr: aflito });
```

### 6.4 A régua: a largura da pele

Tudo é medido em **frações da largura da pele** (o oval claro do rosto, no ponto mais largo, perto da boca), porque
é a única régua que não muda com câmera, zoom ou resolução: um close e um plano geral dão os mesmos números. No
desenho, essa largura vale **~280 unidades** com `zoomCab: 1`, então 0,01 da pele ≈ 2,8 unidades. Por isso uma
diferença medida de 0,036 numa sobrancelha vira `sobr` ± 10. Os números de chegada da réplica estão no
`METODO-ROSTO.md` §3.

## 7 · Animação

### 7.1 A vida: `vida(t, semente)`

`m.ator` soma a vida à pose, a menos que `parado: true`. É função pura do tempo, como todo o motor.

- **Piscada:** 3 quadros fechados a cada 70–123 quadros (2,3 a 4,1 s), período diferente por personagem.
- **Balanço em degraus de 2 quadros** ("animação em dois"): `gira` ±1,6°, `inclina` ±2°, `pulo` até 0,012 m.
- `gira`, `inclina` e `pulo` da pose **somam** aos da vida; `pisca` da pose manda (`pisca: false` cala a piscada).
- A semente de cada um vem da ordem no `ELENCO` (1, 4, 7…): mudar a ordem muda quando cada um pisca.

A réplica usa `parado: true` em tudo, porque o v5 não tem balanço confirmado, e põe as piscadas à mão nos quadros
medidos. Num vídeo original, use a vida nos planos parados (v3 confirma balanço lento do tronco no ócio) e
`parado: true` quando a pose for coreografada quadro a quadro.

### 7.2 Piscadas

As análises medem piscadas de **2 quadros** (v2, v3, v4; uma de 3 q em v4) e de 2 a 3 quadros no v5, que é o estilo
pintado. A vida fecha 3. Para piscar à mão, como a réplica:

```js
const em = (F, ...qs) => qs.includes(Math.floor(F + 1e-6));
m.ator('heroi', { ..., pisca: em(Fi, 129, 130, 182, 183, 212, 216, 220, 221), parado: true });
```

Frequência medida: no v5, ~9 piscadas em 39 s, às vezes em pares próximos (f1165 e f1168–1169).

### 7.3 Fala

```js
import { falando } from './lib/boneco.js';
fala: falando(t, t0, t1)   // segundos; fora de [t0, t1] devolve 0
```

`falando` troca a abertura a cada 3 quadros na sequência 0,9 · 0,3 · 0,65 · 0,15 · 1,0 · 0,45. No estilo pintado,
`fala` acima de 0,15 só abre bocas `linha`, `bico` e `tracinho` num "o" de tamanho proporcional; com 0,15 a boca
volta à da expressão. Sorrisos e bocas abertas não falam.

A regra das referências é dura: **a boca só bate quando a narração cita a fala daquele personagem** (v1, v3, v4:
3–4 formas trocando a cada 2–4 quadros). Quando a narração só descreve, a boca fica parada; no v5 ela nunca fala:
a expressão conta a emoção, a voz em off conta o texto. Na dúvida, não use `fala`.

### 7.4 Trocas de expressão e a palavra falada

- **Cadência:** uma expressão nova a cada ~3 s (13 expressões em 39 s no v5).
- **Em cima da palavra:** a cara nova entra **no mesmo quadro da cartela** da palavra que ela ilustra ("a genius"
  em f93; "purpose" em f674). No v4, o quadro-chave cai na entrada da cartela do verbo.
- **Rosto que prepara a frase** entra de 5 a 9 quadros antes (sonolento 9 q antes de "Then you just"; irritado
  5 q antes de "the worst nap ever").
- **Ação física** (cair, acordar) termina de 0 a 5 quadros antes da palavra que a descreve (olhos abrem em f80 para
  "wake" em f85).
- **Troca por piscada** (v5): a cara nova passa por 1 a 3 quadros de olho fechado ou semicerrado (f90–92,
  f577–580, f1094–1096). No v1–v4 a troca é corte seco de 1 a 3 quadros. Use a piscada no estilo pintado.

Pegue os quadros das cartelas no `planos.json` e escreva a troca por quadro inteiro (`Fi`, armadilha 1):

```js
const e = Fi < 1094 ? AR : Fi < 1095 ? { ...AR, aroY: 0.45 } : Fi < 1096 ? { ...S, olhos: 'linha' } : 'alegre';   // anel → quase fechado → fechado → cara nova
```

### 7.5 Reações

| Reação | O que o original faz | Como fazer no motor |
|---|---|---|
| Susto, acordar | a cabeça sobe ~99 unidades em 2 quadros e assenta em ~8; o corpo alonga ~20 % num quadro (v5 f80, f536, f1017) | 60 % em `estica`, 40 % em `y`; olhos em `aro`; tabela `ALTURA_A` da réplica |
| Cabeça afundada que salta | dormindo, a cabeça afundada volta com um passo além do ponto | `afunda` 64 → 34 → −12 → −5 → 0 em quadros seguidos (`afundar(Fi, f)`) |
| Impacto | o personagem estica um quadro; a câmera nunca treme (v5 regra 9) | `esmaga` −0,17 → −0,09 → −0,03 em 3 quadros (padrão `estica(F, f)` da réplica, hoje sem uso) |
| Sorriso que avança | a cabeça vem para a câmera | `zoomCab` 1,03 → 1,13 em 4 quadros, segura 3, volta em ~7 (`ZOOM_A`) |
| Sorriso achatado | a cabeça achata | `achataCab: 0.85` (q200) |
| Raiva | risquinhos de vibração dos dois lados (v5 f581–616) | `treme` aceso em quadros alternados de 3: `treme: Math.floor(Fi / 3) % 2 === 0` |
| Medo, esforço | gota azul na têmpora (v5 f1034–1060) | `suor: true` |
| Tombar, rodar | o sprite inteiro gira como peça (v1 ~60°, v2 ~45°, inventor girando no ar) | `gira` (pivô na sola) + `pulo` |
| Dormir | olhos em risco, cabeça tombada ~10° | `dorme` + `afunda: 64`, `inclina: -10` a `-13`, `cabDx: 25` |

### 7.6 Andar

`passo` é a fase do ciclo (0 a 1; cada ciclo são dois passos). A perna balança ±34 e o pé levanta até 16, só em pé
e sem `roupa.longa`. O motor move só as pernas: o deslocamento é seu (anime `x`/`z`) e o sobe-e-desce também
(`pulo`). Um ciclo cobre ~0,3 m × `escala`; deslizar um pouco é do estilo (v4: "desliza pelo cenário com as pernas
alternando"). O motor ainda não balança os braços: se quiser, alterne `bracoE`/`bracoD` com arrays.

```js
const d = mix(-1.2, 0.4, ss(F, 30, 90));                // anda 1,6 m em 2 s
m.ator('heroi', { x: d, z: 0.2, passo: (d + 1.2) / 0.3, pulo: Math.abs(Math.sin(Math.PI * (d + 1.2) / 0.15)) * 0.02 });
```

### 7.7 Sentar

- `sentado: 'frente'` desenha as pernas de frente. Abaixe o corpo (`y + SY`) até o quadril encostar no assento.
- O original senta em ~7 quadros (v5 f183–190): interpole `x`, `y`, `z` em 7 quadros e troque `sentado` no meio.
  A réplica decide `sentado: senta > 0.5` pelo tempo contínuo; com obturador acima de 0, decida por `Fi`.
- Atalho da réplica: `sentar(m, nome, x, y, z, extra)` já põe `sentado: 'frente'`, braços em `[27, 0]`,
  `alcance: 1.22` e `parado: true`.
- Sentado de perfil (pernas em L) existe (`sentado: true` + `vira`), mas o tronco e a cabeça continuam de frente.
  O v5 usa um desenho de perfil próprio e esconde a troca atrás de um efeito: o motor ainda não faz perfil.

### 7.8 Membros e corpo interpolam; rosto não

O braço se estende em 6 a 8 quadros (v5 f214–221) e o corpo se desloca suave (v3). Interpole arrays de braço:

```js
const mixA = (a, b, k) => a.map((v, i) => mix(v, b[i], k));
bracoD: mixA([8, 6], [50, 6], ss(F, 216, 224))      // solto → estendido em 8 quadros
```

Rosto, piscada e troca de pose-chave ficam em degrau.

### 7.9 Vida na ação: `src/lib/gestos.js`

O personagem do estilo é recortado, mas não é rígido: o rosto troca em degrau e o corpo reage com números que se
repetem nas referências. `gestos.js` guarda esses números como funções puras do quadro, para espalhar na pose:

```js
import { gesto, susto, impacto, afundar, acento } from './lib/gestos.js';
import { BRACO } from './lib/boneco.js';
import { mix } from './lib/tempo.js';
const mixA = (a, b, k) => a.map((v, i) => mix(v, b[i], k));
m.ator('heroi', { ...HEROI,
  bracoD: mixA(BRACO.solto, BRACO.aponta, gesto(F, 214)),   // recua, vai, passa do ponto, assenta
  ...susto(Fi, 80), ...impacto(Fi, 300), ...acento(F, [199]) });
```

| Função | O que faz | De onde vem |
|---|---|---|
| `gesto(F, f0, dur = 7, { antecipa, passa, assenta })` | 0 → 1 para `mixA`: recua 12 % nos 3 quadros antes, vai em `dur`, passa 10 % e assenta em 4 | o braço que se estende em 6 a 8 q é medido (v5 f214–221); o recuo e a passada são adaptação, discretos de propósito. `antecipa: 0, passa: 0` = o gesto medido, liso |
| `susto(Fi, f)` | `estica` e `pulo`: a cabeça sobe ~99 unidades em 2 q e assenta em 8 | medido (v5 f80, f536, f1017), 60 % tronco e 40 % corpo |
| `impacto(Fi, f)` | `esmaga` −0,17 → −0,09 → −0,03 em 3 q | medido (v5, regra 9); a câmera não treme |
| `afundar(Fi, f, de = 64)` | a cabeça afundada volta passando do ponto: 64 → 34 → −12 → −5 → 0 | medido |
| `acento(F, [quadros], unidades = 12)` | a cabeça marca a palavra com um aceno curto (6 q, começando 2 antes) | adaptação: de 1 a 3 palavras fortes por vídeo (a virada, o número); em toda frase vira tique |

Regras: o que o rosto faz continua em degrau (§7.4); só membros e corpo usam estas curvas. Use `F` (contínuo) no
`gesto` e no `acento` e `Fi` (quadro inteiro) nos três medidos, que trocam de valor a cada quadro. Nada de tremor
aleatório: o estilo não treme a câmera nem o boneco fora do `treme` de raiva. E nada parado: entre um gesto e outro,
a vida (`vida`, §7.1) e a deriva da câmera seguram o quadro; o `finalizar.py` avisa os trechos quase parados.

## 8 · Segurar objetos (e a mão atrás do cartaz)

Regra do estilo (v5): **a mão não agarra.** A bolinha da mão pousa sobre o objeto; quem se move é o objeto, que voa
até a mão e ganha um brilho de estrela ao chegar. Nunca há animação de pegar.

- **Objeto 3D na mão:** `ator.maoMundo(lado)` devolve `[x, y, z]` da mão no mundo. A réplica põe a bola 0,088 m
  abaixo e 0,03 m atrás, para a mão ficar em cima dela (`naMao`). `ator.mao(lado)` dá a posição relativa à base.
- **Cartaz, folha, placa:** a mão fica **atrás** do cartaz (correção do dono). Esconda a mão daquele lado com
  `semMao` e ponha o cartaz um pouco à frente da ponta do braço:

```js
const a = m.ator('heroi', { ..., bracoD: [111, 49], alcance: [1.22, 1.24], semMao: 'd', parado: true });
const [x, y, z] = a.maoMundo('d');
R.folha.position.set(x + 0.01, y + 0.29, z + 0.05); R.folha.renderOrder = 9;     // o cartaz cobre o fim do braço
```

- **Objeto 2D desenhado no cartão:** `objeto(g, { e, d })` recebe a posição das mãos em unidades e desenha depois
  dos braços e antes da cabeça, então cobre a mão sozinho. Mude `objetoChave` sempre que o desenho mudar, senão o
  canvas não é refeito.
- **Poses de segurar da réplica:** duas bolas sentado `[27, 0]` com `alcance: 1.22`; folha erguida `[111, 49]` com
  `alcance: 1.24`. Aproxime o objeto da mão, não a mão do objeto.

## 9 · Armadilhas

1. **Estado discreto pelo quadro inteiro.** Expressão, piscada, `sentado`, `treme`, visibilidade: decida por `Fi =
   Math.round(q) + f0` (ou o 3º argumento da ação), nunca pelo tempo contínuo. Aos 36 s a boca alternava sorriso e
   sem sorriso porque a troca caía no meio dos subquadros do borrão. Movimento contínuo (posição, braço) usa `F`.
2. **`tonal` × `sombrear`.** `tonal(hex, m)` multiplica a luminosidade; `sombrear(hex, k)` soma. Num marrom escuro,
   `sombrear(-0.3)` vira preto: foi a faixa preta grossa no topo do cabelo. Para escurecer cor de cabelo ou feição,
   use `tonal`. O tronco ainda usa `sombrear`, por isso roupa escura vira preto na borda.
3. **Comentário `//` que engole código.** Comentário só no fim da linha. Aconteceu no `boneco.js` da réplica (a linha
   que enfraquece a mancha de contato no `pulo` ficou dentro de um comentário); no kit já está corrigido e roda.
4. **Sobrancelha que encosta no cabelo.** As feições são recortadas pela linha do cabelo. Com `olhar` neutro, uma
   altura de `sobr` mais negativa que ~−20 já começa a sumir no cabelo; `olhar[1]` negativo antecipa o corte. Esconder de propósito é
   permitido (a `malicia` usa −70). Na medida, `franja.py` mostra a coluna que afunda.
5. **Nome da tabela legada.** Se o nome não existe em `EXPR_PT`, o pintado usa `EXPR`. Funcionam `atento`, `bravo`,
   `surpreso`, `triste`, `sono`, `pensando`, `sereno`. Os que sairiam sem olho ou sem
   boca (olhos `meia`/`x`, bocas `dentes`/`riso`/`zigue` não existem no pintado) agora viram a expressão pintada mais
   próxima (`ALIAS_PT` em `boneco.js`): `sorridente`→`simpatico`, `riso`→`radiante`, `convencido`→`malicia`,
   `desconfiado`→`incomodado`, `furioso`→`irritado`, `medo`/`grito`→`susto`, `entediado`→`sonolento`, `tonto`→`transe`.
   Prefira escrever o nome de `EXPR_PT` direto: o apelido é rede de segurança, não sinônimo exato.
6. **Cache do desenho.** O canvas só é refeito quando muda a chave da pose. Ficam fora dela: `roupa`, `cabelo`,
   `chapeu`, `feicao`, `olho`, `traco`, `aura` e a função `objeto`. Trocar só isso no meio do plano não aparece (use
   `objetoChave` para forçar). A chave também arredonda: `fala` em passos de 0,34, `olhar` de 0,04, `inclina` de 2°,
   `passo` de 1/16, `esmaga` de 0,02. Variações menores que isso não redesenham.
7. **`barba` quebra o quadro** (`bx is not defined`, conferido). Não use.
8. **`vira: -1` espelha tudo, inclusive o sinal de `olhar[0]`,** e o deslocamento fixo do rosto continua para a
   direita de quem vê. Para virar o rosto, use `olhar` e `aperta`.
9. **`treme` em lugar fixo:** os risquinhos não seguem `afunda`, `estica`, `inclina` nem `cabDx`. Use com a cabeça
   no lugar.
10. **Estilo misturado.** Um personagem sem `cabelo.tipo: 'capacete'` sai no estilo legado ao lado dos pintados.
11. **Chapéu no pintado.** Os chapéus foram desenhados para a cabeça legada (raio 172); no pintado (155) podem
    sobrar ou cobrir a testa. Aprove na folha antes.
12. **Uma máquina de 16 GB:** um render por vez. O Chrome sem cabeça trava quando dois renders rodam juntos.

## 10 · Checklist do personagem e ficha

**Ficha do personagem (obrigatória antes de usar um personagem novo ou uma expressão nova).** Um rosto errado custa
uma rodada inteira de render; na ficha ele aparece em um minuto. Com o personagem no `ELENCO`:

```bash
node render.mjs ficha heroi vizinha        # sem nomes: todo o ELENCO
```

`out/ficha-<nome>.jpg` traz, sob a luz do 1º plano do filme: o corpo inteiro com régua em metros (topo da cabeça,
centro do rosto, queixo, mão), o close sugerido com as faixas do quadro (rosto 40 a 60 %, legenda 68 a 73 %), cada
expressão de `EXPR_PT` em close, cada braço de `BRACO` e o `vira: -1`. O terminal imprime as alturas e a câmera do
close (no herói: topo 2,30 m, rosto 1,96, queixo 1,61; close com `alvo` y 1,91 e `dist` 3,1): use esses números nas
estações. As alturas vêm de `medidas(visual)` em `boneco.js`, que você também pode chamar no `historia.js`. Olhe a
ficha (Read), corrija o visual e aprove com o dono antes de animar. Expressão feita como objeto no `historia.js`
(seção 6.3) não entra na ficha: confira-a com `node render.mjs at` no quadro em que ela aparece.

**Checklist antes do render**

- [ ] `boneco.js` do projeto tem `EXPR_PT`, `feicoesPT` e `bocaAberta` (seção 1).
- [ ] Todo personagem tem `cabelo.tipo: 'capacete'`, `tom`, `traco` marrom-escuro e `pernas: 215` (ou o
      combinado na folha); nenhum usa `barba`.
- [ ] Cada personagem se distingue por cabelo, cor de roupa e um adereço; nenhuma cor de tronco repetida no quadro.
- [ ] Ficha aprovada (`node render.mjs ficha`): rosto, sobrancelhas fora do cabelo, dentes com a regra 2.1, contorno do cabelo fino.
- [ ] Toda expressão usada existe em `EXPR_PT` ou é objeto com campos da seção 6.1 (nenhum nome legado quebrado).
- [ ] Estados discretos decididos por `Fi`; contínuos por `F`.
- [ ] Trocas de expressão no quadro da cartela (ou 5–9 q antes, se preparam a frase), passando por 1–3 q de olho
      fechado; cadência de ~3 s.
- [ ] Boca só fala quando a narração cita o personagem.
- [ ] Piscadas de 2–3 quadros, nunca no meio de uma troca que já usa olho fechado.
- [ ] Sombra completa: aura ligada, mancha de contato no piso, cartão projetando sombra; pés pousados (`y = 0`) ou
      quadril no assento.
- [ ] Objeto seguro: o objeto vai até a mão; cartaz com `semMao` e na frente do braço.
- [ ] Nenhum comentário `//` no meio de linha de objeto.
- [ ] Um personagem por plano como regra (v5); no máximo 2 atuando ao mesmo tempo e 4 legíveis (v4).

## 11 · O que o motor ainda não faz

Visto nas análises e ausente no código. Se o roteiro precisar, construa e aprove na folha antes.

- **Bocas no estilo pintado:** grade de dentes cerrados (medo, raiva, esforço: v2, v3, v4), boca de berro com
  língua (v4), boca em zigue-zague. Existem só no legado.
- **Olhos no estilo pintado:** "><" (susto, v2), olhos em X, meia-pálpebra com branco (v1). Só no legado ou nenhum.
- **Marcas de emoção:** bochecha rosada (v1, v4), lágrimas (v1), Zzz (v1), vapor (v2), bochecha inflada (v4),
  rosto mudando de cor como líquido subindo (v2). Dá para trocar `tom` por quadro (cor chapada), não o líquido.
- **Vistas:** costas (v1, v3, v4), perfil (v5 usa um desenho próprio), deitado visto de cima (v3), pés na mesa (v3).
- **Cabelo e rosto:** cortes além do `capacete` no pintado (careca, coque, longo, repartido ao meio, tufo), cabelo
  arrepiado (v1), bigode e barba (o código existe e quebra), óculos (v3), barba por fazer (v1).
- **Mãos e braços:** mão com dedo apontando (v1), as duas mãos escondidas ao mesmo tempo (`semMao` é um lado só),
  balanço de braços ao andar.
- **Física dos adereços:** chapéu que dobra ou voa com a piada (v2, v4).
- **Sombra que enfraquece no pulo** (a linha existe, comentada por engano) e `semCabeca`/`semCorpo` (só na chave).
