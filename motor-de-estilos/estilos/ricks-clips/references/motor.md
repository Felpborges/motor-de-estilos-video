# O motor do short animado: manual técnico

Para quem vai escrever um `historia.js` e um `planos.json` **novos**. O motor é `kit/modelo/` (`render.mjs`,
`src/index.html`, `src/main.js`, `src/lib/*.js`): **não se edita**. A história mora em `src/historia.js`
(cenários, elenco e a ação de cada plano) e o tempo mora em `planos.json` (planos, câmera, transições, legenda).
O exemplo completo de todas as técnicas é a réplica de estudo (não incluída no pacote) (a réplica de estudo, plano a plano).
Tudo aqui foi conferido no código da réplica (a réplica de estudo), que é a versão aprovada do motor.

## Sumário

1. Arquitetura e o contrato do tempo
2. `render.mjs`: modos, opções, saídas e quanto demora
3. Parâmetros de URL da página
4. O contrato do `historia.js`
5. O contexto `M` entregue às ações
6. Catálogo das libs
7. Auxiliares da réplica que valem para qualquer história
8. `planos.json` campo a campo
9. Ferramentas Python
10. Armadilhas conhecidas
11. Requisitos, instalação e Windows

---

## 1 · Arquitetura e o contrato do tempo

```
render.mjs (Node)   servidor HTTP na RAIZ do projeto + Chrome sem cabeça (puppeteer-core)
 └─ src/index.html  importmap: "three" → /node_modules/three/build/three.module.js · "three/addons/" → .../examples/jsm/
     └─ src/main.js     o motor (não editar)
         ├─ lib/ camera · pos · texto · boneco · mundo · formas · tempo · planos · legenda · oficina
         ├─ fetch('/planos.json') → prepararPlanos()
         └─ historia.js     ELENCO · montar · PLANOS · SEGUE · AJUSTE · sobre
```

**Partida do `main.js`, na ordem:** lê a URL → baixa e valida o `planos.json` → cria o renderer (WebGL, sombra
PCF, `preserveDrawingBuffer`), a cena, as luzes (`mundo.montarLuzes`) e a câmera perspectiva (perto 0,05, longe
600) → cria um ator para cada entrada de `ELENCO` (semente de vida `i*3+1`) → `await historia.montar(K)` e põe
cada cenário devolvido na cena, invisível (a Montserrat 900 da legenda já foi carregada antes do `montar`) →
`mundo.ajustarTraco(W, H)` → cria o pipeline de imagem (12 subquadros no final, 3 no rascunho) → publica o contrato
em `window` → `renderer.compileAsync` → desenha um quadro → `window.ready = true`.

**Um quadro (`renderAt(t)`):** `emCena(planos, t*FPS)` diz que plano está na tela (ou dois, na fusão). Para cada
plano, `umPlano` zera as opções de imagem (luz do plano + `imagem` do plano + foco) e chama o pipeline, que,
**a cada subquadro**, roda `estadoDoPlano`:

1. só o cenário `p.cena` fica visível;
2. câmera = `cameraDoPlano` (estações do `planos.json`) + `SEGUE[id]` + `AJUSTE[id]` (ou a câmera de inspeção `?cam=`);
3. `luzes.aplicar(p.luz, alvo da câmera, p.luzTroca)` (o sol e a sombra acompanham o alvo); tinta do elenco;
4. **todos os atores escondidos**; câmera aplicada;
5. `PLANOS[id](q, M, Math.round(q))`: a sua ação monta o estado do instante.

Depois soma os subquadros, aplica tom → sRGB → gradação → vinheta → grão, copia para uma tela 2D e, por cima,
desenha `historia.sobre` e a legenda (nítidos, sem grão). Na **fusão**, o plano que sai é renderizado inteiro,
guardado, o que entra é renderizado e o que sai é pintado por cima com alfa `1 − smoothstep(k)` e um clarão
aditivo de `0,14·sen(πk)`. Quadro de fusão custa o dobro.

### O contrato: `renderAt(t)` é função pura do tempo

O quadro do instante `t` sai **sempre igual**, sozinho, fora de ordem. Por quê: o `render.mjs` pede quadros
avulsos (`at`, `cards`), trechos (`--de/--ate`), retoma (`--continuar`) e reparte entre páginas (`--paralelo`);
cada quadro roda a ação uma vez por subquadro (3 a 20) e mais uma no fim; e na fusão a ação do plano que sai roda **depois** de o
próximo ter começado. Qualquer memória entre quadros quebra isso. Proibido dentro de `renderAt`/ações:

- `Math.random()` sem semente (inclusive addons do three que sorteiam ao serem criados: crie dentro de `tempo.comSemente`);
- `Date.now`, `performance.now`, `clock.getDelta` (a única exceção é o `?toca` do navegador, fora do render);
- `+=`, contadores, física em passos, "posição do quadro anterior";
- deixar de repor uma propriedade que alguma ação mexe: os objetos persistem na cena entre quadros, então o valor
  do último quadro renderizado vaza para o próximo. Toda ação começa repondo o estado-base do cenário (ver §7).

Prova: `node render.mjs determinismo` renderiza 5 instantes em duas ordens e reprova se mudar.

### O contrato com o `render.mjs` (`window`)

| Nome | O que é |
|---|---|
| `renderAt(t)` | desenha o instante `t` (segundos) na tela 2D |
| `grab(q, tipo)` | devolve a tela em base64 (`'jpeg'` com qualidade `q`, ou `'png'`) |
| `DURATION` | `planos.json › frames / fps` (a duração vem daqui, não do áudio) |
| `FPS` | quadros por segundo (da URL) |
| `KEYS` | momentos-chave para os cards: o meio de cada estação, `{ id, t, f }` (id = plano + a, b, c…) |
| `SHOTS` | início de cada plano em segundos (o `render.mjs` não usa hoje) |
| `FALTAM` | lista de peças faltando; no motor é sempre `[]` |
| `gpuInfo` | nome da placa (o render avisa se for SwiftShader/llvmpipe = sem GPU) |
| `ready` | `true` quando a cena terminou de montar |
| `ELENCO_NOMES`, `fichaPaineis(nome)`, `renderFicha(nome, k)` | o modo `ficha`: os nomes do elenco, a lista de painéis com as medidas e o desenho do painel `k` (palco neutro, luz do 1º plano) |

---

## 2 · `render.mjs`: modos, opções, saídas e quanto demora

Formato, fps e nome vêm de `motion.json` (`{ nome, largura: 1080, altura: 1920, fps: 30 }`). Rodar na raiz do projeto.

| Modo | Comando | Saída |
|---|---|---|
| cards (padrão) | `node render.mjs cards [id ...]` | `cards/<id>.jpg`, um por momento-chave (a pasta não é limpa) |
| at | `node render.mjs at 0.5 2.3 ...` | `out/teste/tSSS.SS.jpg`; **limpa a pasta a cada chamada** (`--manter` acumula); imprime ms por quadro |
| folha | `node render.mjs folha [--cada=0.25]` | `out/folha/`, 640 px de largura, rascunho; junte com `folha.py` |
| video | `node render.mjs video` | `out/<nome>.mp4` (detalhes abaixo) |
| determinismo | `node render.mjs determinismo` | ok / REPROVADO com os instantes que mudam |
| ficha | `node render.mjs ficha [nome ...]` | `out/ficha-<nome>.jpg` (painéis de 540 × 960, 8 por linha: régua, close sugerido, cada expressão, cada braço, `vira: -1`) e as alturas e a câmera do close no terminal; nome fora do `ELENCO` = erro e saída 1. Padrão: rascunho |
| peca | `node render.mjs peca NOME` | **não funciona neste motor** (`src/banco.html` e `src/pecas/` não existem) |

| Opção | Efeito |
|---|---|
| `--q=rascunho\|final` | rascunho = 3 subquadros, sem profundidade de campo. Padrão: `final` (folha: `rascunho`) |
| `--w=540` | largura do render; a altura segue o formato, sempre par |
| `--p="a=1&b=2"` | parâmetros extras da página (§3). Aspas obrigatórias por causa do `&` |
| `--cam=az,el,dist,x,y,z,fov` | câmera de inspeção fixa (ignora estações, `SEGUE` e `AJUSTE`) |
| `--png` | quadros sem perda (mais lento) |
| `--de=3 --ate=5` | só um trecho, em segundos (`video`) |
| `--manter` | não apaga os quadros (`at`: acumula; `video`: mantém `out/frames/`) |
| `--continuar` | `video`: pula os quadros que já estão em `out/frames/` (retomar render interrompido) |
| `--paralelo=N` | N páginas (máx. 8). Padrão 1: medido, não acelera (a placa de vídeo é o gargalo) |
| `--cpu` | desenha no processador (SwiftShader), sem placa de vídeo. Sem a opção, o render já cai nesse modo sozinho quando o WebGL não abre, e avisa |
| `--alfa`, `--com-substitutos` | existem no código mas não têm efeito neste motor (o `main.js` ignora `alfa`) |

Não existe `--roteiro` no `render.mjs` (é opção do `tempo.py`).

**Nome do vídeo:** `out/<nome>.mp4` só no final, largura cheia e sem trecho. Trecho acrescenta `-trecho`;
rascunho ou `--w` acrescenta `-rascunho` (`out/<nome>-trecho-rascunho.mp4`). O `--p` **não** muda o nome.
Codificação: H.264 CRF 14 `slow`, yuv420p, convertido e marcado BT.709 faixa de vídeo, `+faststart`. **Sem
áudio** (o `finalizar.py` junta, §9). Os quadros vão para `out/frames/` e são apagados no fim.

**Quanto demora** (medido num Mac Apple M5, Metal): cena pronta em ~0,4 s depois de o Chrome abrir;
quadro avulso (`at`) 15 a 55 ms; filme de 39 s (1172 quadros) em 159 a 195 s no final e 31 a 37 s no rascunho;
trecho rascunho de 474 quadros em 24 s. Fusão custa o dobro; plano com `foco` sobe para 20 subquadros.
**No processador** (`--cpu`, mesmo Mac): cena pronta em ~14 s, 2,1 s por quadro de rascunho e 3,3 s no final
(contra 0,07 s com a placa); a imagem sai igual (diferença média de 1 nível em 255, nenhum pixel acima de 20).

---

## 3 · Parâmetros de URL da página

O `render.mjs` monta `src/index.html?w=&h=&fps=&q=` e acrescenta `--cam` e `--p`. O `main.js` lê:

| Parâmetro | Efeito |
|---|---|
| `w`, `h`, `fps` | tamanho e fps (padrão 1080 × 1920 × 30) |
| `q=rascunho` | 3 subquadros e sem foco; qualquer outro valor = final (12) |
| `semlegenda` | não desenha a legenda (minúsculo; basta estar presente). `historia.sobre` continua |
| `semAjuste=1` | desliga `historia.AJUSTE` (para medir a câmera de novo). Qualquer valor desliga, até `0` |
| `obturador=0.5` | fração do quadro com obturador aberto (desfoque de movimento). Padrão **0**: as referências não têm borrão |
| `cam=az,el,dist,x,y,z,fov` | câmera de inspeção |
| `t=2.5` / `f=75` / `toca` | no navegador: mostra um instante, um quadro, ou toca em laço (usa relógio: só para olhar) |

Para abrir no navegador é preciso servir a **raiz do projeto** (o servidor do `render.mjs` fecha quando ele
termina), por exemplo `python3 -m http.server 8000` e `http://localhost:8000/src/index.html?t=2.5`.

---

## 4 · O contrato do `historia.js`

```js
export const ELENCO = { heroi: { roupa: { cor: '#4a6399' }, cabelo: { tipo: 'capacete', cor: '#5e3d29' }, tom: '#f7ddd0' } };
export async function montar(K) { /* constrói tudo UMA vez */ return { quarto, lab }; }
export const PLANOS = { A(q, m, Fi) { /* estado do instante */ } };
export const SEGUE  = { F(q) { return [dx, dy, dz, fatorDist]; } };   // opcional
export const AJUSTE = { A(q) { return [fator, sx, sy]; } };           // opcional
export function sobre(ctx, f, m) { /* desenho 2D por cima */ }        // opcional
```

**`ELENCO`** — `{ nome: visual }`. O `main.js` cria um ator por entrada (`elenco.novo(nome, visual)`). O
formato de `visual` e de pose é assunto da referência dos personagens (`boneco.js`).

**`montar(K)`** — roda uma vez, pode ser `async` (a réplica faz `fetch('/camera-medida.json')` aqui: o servidor
serve qualquer arquivo da raiz do projeto). `K = { THREE, mundo, formas, tempo, scene, W, H, FPS }`. Devolve
`{ nomeDoCenario: THREE.Group }`; o nome é o que `planos.json › cena` cita. Construa geometria, texturas em
canvas e materiais **aqui**, nunca nas ações. Chame `mundo.contornar(grupo, 3)` no fim de cada cenário. O que
for adicionado direto em `K.scene` aparece em todos os cenários. Guarde as referências que as ações vão mexer
num objeto de módulo (a réplica usa `const R = {}`).

**`PLANOS[id](q, m, Fi)`** — a ação do plano `id`, chamada a cada subquadro:
- `q` = quadro **relativo** ao início do plano, em ponto flutuante. Na fusão ele fica **negativo** (o plano que
  entra começa meia fusão antes do `f0`) e **passa do fim** (o que sai continua andando): limite com `cl`/`ss`.
- `m` = o contexto (§5).
- `Fi = Math.round(q)` = o quadro **inteiro**. Use-o para tudo que troca em degrau: expressão, piscada, olho,
  visibilidade, índice de tabela medida. Motivo: com obturador ou subquadros, `q` varia dentro de um quadro;
  `Math.floor(q)` trocaria a expressão no meio do quadro e a soma dos subquadros mostraria duas caras
  sobrepostas (fantasma). Contínuo (posição, ângulo) usa `q`; discreto usa `Fi`.
- A réplica soma o `f0` para pensar em quadros absolutos: `const F = q + 119, Fi = Math.round(q) + 119`.
- Ator que a ação não chamar com `m.ator()` **some** (todos são escondidos antes da ação).
- Plano sem ação: loga `[cena] plano X ainda sem ação`; cena inexistente: loga erro.

**`SEGUE[id](q)`** → `[dx, dy, dz, fatorDist?]`: soma ao alvo da câmera e multiplica a distância (zoom
contínuo). Também desloca o alvo do foco. Para a câmera acompanhar quem anda.

**`AJUSTE[id](q)`** → `[fator, sx, sy]`: correção medida na referência; multiplica a distância e desloca o
quadro em frações da tela. A réplica preenche `AJUSTE` com `carregarAjuste(camera-medida.json)` dentro de
`montar` (§7). História original, sem referência para casar, não precisa.

**`sobre(ctx, f, m)`** — desenho 2D na tela final, depois do grão e **antes** da legenda (não dá para cobrir a
legenda). `f` = quadro absoluto inteiro. Roda uma vez por quadro; na fusão roda por cima das duas imagens e
`m.plano` é o plano que entra. A câmera está no instante exato: `naTela(m.camera, m.W, m.H, ponto)` projeta um
ponto 3D para desenhar rótulos e linhas que acompanham a cena. Use `m.W`/`m.H` (o render pode estar em `--w`).

---

## 5 · O contexto `M` entregue às ações

| Membro | O que faz |
|---|---|
| `m.THREE`, `m.mundo`, `m.tempo` | os módulos (não há `m.formas`: importe `./lib/formas.js` se precisar) |
| `m.cenas` | `{ nome: Group }` devolvido por `montar` |
| `m.camera` | a câmera já posicionada neste subquadro |
| `m.W`, `m.H`, `m.FPS` | tamanho do render e fps |
| `m.plano` | o objeto do plano atual (com `id`, `f0`, `f1`, `cena`, `luz`, `i`…) |
| `m.ator(nome, pose)` | põe o personagem em cena neste quadro e devolve o ator (ou `null` + erro se não está em `ELENCO`). Soma a `vida` (piscada, balanço em degraus de 2 quadros) a menos que `parado: true`; `gira`, `inclina` e `pulo` da pose somam aos da vida; `pisca` da pose vence. O ator devolvido tem `maoMundo('d'|'e')` → `[x, y, z]` para prender objetos 3D na mão |
| `m.atores` | `{ nome: ator }` |
| `m.elenco(cor)` | tinge todo o elenco neste quadro (a luz já tingiu com `LUZ.elenco`; isto sobrescreve) |
| `m.imagem(o)` | muda as opções do pipeline neste quadro: `exposicao`, `contraste`, `saturacao`, `vinheta`, `tinta: [r, g, b]`. Veja a armadilha 7 antes de mexer em outras |

---

## 6 · Catálogo das libs

### `mundo.js` — a linguagem 3D (cor chapada, traço, luz por estado, efeitos 2D de pico)

```js
toon(cor, { emissivo, forca=1, mapa, lados=false, transparente=false, opacidade=1 })  // toon de 3 degraus: o material padrão
metal(cor, { brilho=90 })                // Phong com especular branco: o objeto-herói polido
cromado(desenhar, { px=1024 })           // espelho: envMap equiretangular pintado em canvas 2:1; não leva traço
matTraco(esp=3, cor=0x1d1622)            // material do traço (casca invertida; px medidos num quadro de 1080)
ajustarTraco(W, H)                       // o main.js chama depois de montar(): escala todo traço ao render
contornar(obj, esp=3, cor=0x1d1622)      // traço em toda malha do grupo (pula semTraco, transparente e instanciada)
semTraco(obj)                            // marca obj e filhos para o contornar() pular; devolve obj
ceu(topo, base, { meio })                // textura de degradê vertical (o main usa via LUZ.ceu)
chao(cor, tamanho=80, { desenhar, rep=8 })   // piso deitado, recebe sombra, sem traço; desenhar repete rep×rep
PADRAO.tabuas | lajes | terra | grama (cor, risco)  // desenhos prontos para o `desenhar` do chao()
painel(larg, alt, desenhar, { px=1024, emissivo=true })  // cartão 2D em pé pintado em canvas, sem luz, base em y=0
serra(cores, semente=3)                  // montanhas em camadas, para usar no painel()
LUZ                                      // os estados de luz (abaixo)
montarLuzes(scene)                       // o main.js chama: { hemi, sol, aplicar(nome, alvo, troca), subquadro(i, n, raio=0.9) }
brilho(cor) · pulsarBrilho(sp, q, q0, dur=12, tam=0.9)        // estrela de 4 pontas aditiva quando o objeto "importa"
halo(cor=0xffe9a8, tam=2.2)              // halo aditivo de fonte de luz (o "bloom" desenhado)
coneDeLuz(raio=2.2, alt=4, cor, opacidade=0.16)              // cone aditivo pendurado (grupo)
poeira(n=7, cor) · soltarPoeira(grupo, q, q0, dur=22, raio=1.1)  // nuvem que cresce e some
arcos(cor) · soltarArcos(grupo, q, q0, dur=26, tam=3)        // 3 arcos de impacto; nunca tremor de câmera
```

Os `soltar*`/`pulsarBrilho` são funções puras de `q` (escondem fora da janela `q0..q0+dur`): chame em todo quadro.
`LUZ` tem `dia, nublado, entardecer, amanhecer, noite, tempestade, interior, interior_escuro, forno, frio,
diagrama, clara`; cada estado = `{ ceu: [topo, base], hemi: [céu, chão, intensidade], sol: [cor, intensidade,
[dx, dy, dz]], nevoa: [cor, perto, longe] | null, elenco: cor, pos: { exposicao, contraste, saturacao, vinheta } }`.
O sol fica em `alvo + 1,6·[dx, dy, dz]` e a sombra cobre ±14 m em volta do alvo da câmera (mapa 2048); a cada
subquadro ele sorteia um ponto num disco de 0,9 m (sombra macia).

### `formas.js` — geometria, texturas e materiais em código

```js
sh(m)                                   // liga castShadow e receiveShadow; devolve m
rb(w, h, d, mat, x=0, y=0, z=0, r=0.035)   // caixa arredondada centrada em (x, y, z)
bx(x0, x1, y0, y1, z0, z1, mat)         // caixa por limites (paredes, pisos, lajes)
cyl(rTopo, rBase, h, mat, x, y, z, seg=48) · sph(r, mat, x, y, z, seg=48) · cap(r, comp, mat, x, y, z)
torno(perfil, mat, seg=96)              // revolução de [[raio, altura], ...] de baixo para cima (prato, garrafa)
extrusao(pontos, prof, mat, chanfro=0.02)  // forma 2D (anti-horária) extrudada com chanfro
tubo(pontos, raio, mat, seg=96)         // tubo por pontos 3D (cabo, alça, trilho)
comPivo(obj, pivo)                      // grupo que gira em torno de `pivo` (porta, tampa, junta)
caixaMacia(w, h, d, mat, { expoente=4, seg=28 })  // superelipse de faces estufadas (corpo de brinquedo)
naCaixaMacia(w, h, d, dir, expoente=4)  // ponto da superfície da caixaMacia na direção dir
canvasTex(w, h, desenhar, { srgb=true, repetir=true })  // CanvasTexture; desenhar(g, w, h)
tom(hex, dl, ds=0)                      // desloca luminosidade/saturação em HSL (SOMA: armadilha 5)
granulado(semente=11, n=900)            // pontilhado para bumpMap
M(cor, { r, m, bump, rep, bs, e, ei, verniz, vr, transmissao, espessura, ior, transp })  // PBR com cache (não é o visual toon)
texMat(tex, rx, ry, { r, m })           // MeshStandard com textura repetida
muitos(geo, mat, itens)                 // InstancedMesh; itens = [{ p, r, s, cor }] (não recebe traço)
```

### `camera.js` — câmera em números medíveis

`az` em graus (0 = câmera em +z olhando para o alvo, cresce para +x) · `el` graus acima do horizonte · `dist` ·
`alvo [x, y, z]` · `fov` vertical (padrão 30) · `rolo` graus · `alt` (só ortográfica).

```js
criarCamera(W, H, { orto=false, perto=0.1, longe=400 })
aplicarCamera(cam, W, H, { az, el, dist, alvo, fov, alt, rolo })
entreCameras(a, b, k)                    // interpola dois enquadramentos (az pelo caminho curto)
porCaminho([a, ...meio, b], k)           // passa pelos do meio sem parar: Hermite com inclinação por distância, velocidade contínua
cameraPorChaves(chaves, t)               // plano-sequência: [{ t, cam, curva }]; segura antes e depois
cameraDeTexto('az,el,dist,x,y,z,fov')    // a câmera de inspeção
naTela(cam, W, H, ponto, objeto=null)    // → { x, y, atras }: ponto do mundo (ou local do objeto) em pixels
enquadrar(cam, W, H, p, caixa, margem=1.12)  // devolve p com alvo e dist para a Box3 caber
```

### `tempo.js` — tudo função pura

```js
cl(x, a=0, b=1) · mix(a, b, t) · remap(x, a, b, c, d) · seg(t, t0, d) · ss(t, a, b)   // smoothstep entre dois instantes
linear · inQuad · outQuad · inCubic · outCubic · outQuart · outExpo · inOut            // curvas 0..1 já limitadas
outBack(t, c=1.70158) · inBack(t, c)       // passa do ponto e volta · antecipa
mola(t, freq=3, amort=6)                   // chega em 1 oscilando
baque(t, t0, amp=0.03, freq=6, amort=9)    // tremor que morre (encaixe, pouso)
quique(t)                                  // queda com 3 rebotes
degrau(t, porSegundo)                      // animação "em 2" alinhada à virada do quadro
escalonar(t, t0, i, passo, d, curva=outCubic)   // atraso do item i
mulberry32(semente)                        // gerador com estado: só em montar() ou recriado a cada uso
ruido1(x, semente=0)                       // ruído suave 1D determinístico (-1..1)
halton(i, base) · fase(t, dur)             // pontos espalhados · fase de laço 0..1
planoEm(planos, t) · mapaDeTempo([[tNovo, tOriginal], ...])   // plano ativo · reescala de tempo
comSemente(semente, fn)                    // roda fn com Math.random semeado (addons que sorteiam)
```

### `texto.js`, `legenda.js`, `planos.js`, `pos.js`

```js
carregarFontes([{ familia, peso, url, estilo }])   // FontFace de arquivo local; lança se não carregar
criarTexto(familia, S=1, corPadrao='#111')         // → texto(ctx, str, x, y, { peso=800, tam=60, esp, cor, alinha, alfa, max, base, italico }) → largura
quebrar(ctx, str, max)                    // linhas que cabem em max px
zonaSegura(W, H)                          // { x0, x1, y0, y1, largura, altura } (vertical reserva 12 % em cima, 15 % embaixo)

LEGENDA = { familia: 'Montserrat', peso: 900, corpo: 77, base: 1376, contorno: 12, largMax: 0.86 }
desenharLegenda(ctx, W, H, texto, o)      // branca, contorno preto, sombra; base em y = 1376 de 1920; encolhe se passar de 86 %

prepararPlanos(doc)                       // valida e completa (f1, entrada, viagens); devolve { fps, frames, planos, cartelas, marcos }
cameraDoPlano(p, q, fps)                  // câmera do plano no quadro relativo q (estações, viagens, deriva)
emCena(planos, f)                         // → { a, b, k }: plano(s) na tela e quanto do b já entrou
cartelaEm(cartelas, f)                    // a última cartela com f0 <= f
momentos(doc)                             // os KEYS dos cards

r2(i, du=0.5, dv=0.5)                     // sequência R2 para sorteios por subquadro
criarPipeline(renderer, W, H, opcoes)     // → { render, grab, tela, ctx, opcoes } (o main.js usa)
luzDeArea(luz, centro, raio, alvo)        // → fn(i): luz direcional que sorteia ponto num disco (penumbra)
sol(cor, intensidade, posicao, { meia=8, mapa=4096, perto, longe, bias, normalBias, raio })  // sol com sombra justa
```

Opções do pipeline (`pipe.opcoes`): `sub`, `obturador`, `tom` (`neutro`|`aces`|`reinhard`|`linear`),
`exposicao`, `contraste`, `pivo` (0,42), `saturacao`, `piso`, `teto`, `tinta`, `brilho` (bloom, 0 desliga),
`brilhoLimiar` (0,55), `brilhoRaio`, `vinheta`, `grao`, `foco`, `msaa`.

### `boneco.js`

Só o que o motor usa: `criarElenco(scene, { tinta })` → `{ novo, todos, esconderTodos, tinta }` e
`vida(t, semente, { fps })` → `{ pisca, gira, inclina, pulo }` (piscada de 3 quadros a cada 2,3 a 4,1 s,
balanço em degraus de 2 quadros) e `medidas(visual)` → `{ topo, rosto, queixo }` em metros acima da sola (o que a
ficha desenha). O resto (poses, expressões, `maoMundo`) está na referência dos personagens.

### `gestos.js` — vida na ação

Funções puras do quadro que devolvem campos de pose (ou um 0..1 para interpolar braço): `gesto(F, f0, dur=7,
{ antecipa=0.12, passa=0.1, assenta=4 })`, `susto(Fi, f)`, `impacto(Fi, f)`, `afundar(Fi, f, de=64)`,
`acento(F, quadros, unidades=12)`. Números e regras em `personagens.md` §7.9.

---

## 7 · Auxiliares da réplica que valem para qualquer história

Os genéricos já saíram da réplica para **`kit/modelo/src/lib/oficina.js`** (mesmo código, sem mudar o desenho):

```js
import { cl, mix, ss, mixA, rnd, manchar, lapis, papel, lambri, paredePintada, criarOficina } from './lib/oficina.js';
// dentro de montar(K):
const { semFundo, lampada, penumbra } = criarOficina(K);
```

Os marcados com **(montar)** abaixo precisam de `K` (por isso vêm de `criarOficina(K)`); os demais são de módulo
(`lambri` e `paredePintada` vêm pelos dois caminhos: tanto faz).

- **`pousar(obj, x, y, z)` (montar)** — põe o objeto com a BASE em `y` e o centro em `x`/`z`, medindo a caixa dele.
  Use no lugar de `position.set` para tudo que fica em pé no chão ou sobre um móvel (quadro-negro, placa, régua,
  jaleco, cartaz): `painel()` tem o centro no meio da altura e `position.set(x, 0, z)` enterra metade dele. Chame
  depois de montar o objeto. O que fica EM CIMA de um móvel vai como filho dele (`mesa.add(prato)`): esconder ou
  mover o móvel leva junto.
Os que continuam só em a réplica de estudo (não incluída no pacote) (específicos daquela história, mas bons de copiar
como padrão): `experimento`, `kit`/`quartoBase`, `noMundo`, `voo`, `em`, `carregarAjuste`, `cabeca`.

```js
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));   // iguais aos de tempo.js: prefira importar de lá
const mix = (a, b, k) => a + (b - a) * k;
const ss = (x, a, b) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mixA = (a, b, k) => a.map((v, i) => mix(v, b[i], k));          // mix de arrays (ângulos de braço)
const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
```

- **`rnd(i)`** — hash 0..1 sem estado: o "aleatório" seguro em qualquer lugar (mesmo `i`, mesmo número). Use
  `rnd(i + k)` com deslocamentos diferentes para eixos diferentes.
- **`manchar(g, w, h, { n=240, forca=0.05, semente=1, tam=0.1, pinceladas=0 })`** — manchas radiais claras e
  escuras + pinceladas finas: tira a cara de fundo chapado de parede, piso, papel.
- **`lapis(g, x0, y0, x1, y1, tremor=1.2, semente=0)`** — linha "a lápis" em pedaços de ~46 px que tremem;
  usa o `strokeStyle`/`lineWidth` atuais do contexto.
- **`papel(g, w, h)`** — papel creme com degradê e borda (cartões, bilhetes).
- **`semFundo(mesh, ordem)` (montar)** — clona o material, desliga `depthWrite` e põe `renderOrder = ordem`
  (negativo). Para piso e tapete: o cartão do personagem sentado tem pernas que passam abaixo do piso e, sem
  isso, sairia cortado.
- **`lampada(y=2.45, raio=2.5, topo=8, { cone=0.17 })` (montar)** — lâmpada pendente desenhada (fio, soquete,
  bulbo em cartão), 3 halos e um cone aditivo de opacidade `cone`; devolve o grupo com `userData.cone`. Não
  ilumina nada: a luz vem de `luz`/`luzTroca`.
- **`penumbra(r0, r1, forca=0.8)` (montar)** — plano de chão 44 × 44 com escuro radial de `r0` a `r1` m: a
  poça de luz em volta da lâmpada.
- **`paredePintada({ cima, baixo, friso, risco, luz, alturaFriso, altura, largura, semente })`** e
  **`lambri(cor, escuro, risco, rodape, sombra)`** — desenhos de parede para `painel()` (de módulo).
- **`experimento({ bancos })` (montar)** — o padrão "kit de adereços": uma função que constrói o conjunto e
  devolve `{ g, ...partes }`; é instanciada em cada cenário onde o conjunto volta.
- **Estado-base** — `kit(k)` e `quartoBase()` repõem tudo que alguma ação do cenário mexe (posição de bolas e
  pratos, visibilidades, cor das paredes, opacidade do cone). Toda ação de plano chama a sua no começo: é o que
  mantém a função pura quando vários planos dividem o mesmo cenário.
- **`noMundo(obj, x, y, z)`** — põe `obj` numa posição de MUNDO mesmo sendo filho de um grupo deslocado.
- **`voo(obj, a, b, F, f0, f1, alt=0.45)`** — arco de `a` a `b` entre os quadros `f0` e `f1`, com altura `alt`.
- **`em(F, ...quadros)`** — `true` se o quadro inteiro de `F` está na lista (piscadas pontuais:
  `pisca: em(Fi, 129, 130)`).
- **`carregarAjuste(tabela)` e `cabeca(plano, Fi, base)`** — leem `camera-medida.json` (vira `AJUSTE`) e
  `cabeca-medida.json` (zoom, afunda, deslocamento e achatamento da cabeça por quadro). Só para casar com uma
  referência.

---

## 8 · `planos.json` campo a campo

Tudo em **quadros** (30 por segundo), porque cartelas e palavras também estão em quadros. JSON puro, sem
comentários; os `//` abaixo são só explicação.

```js
{
  "fps": 30,                    // igual ao motion.json (se diferir, o main só avisa no console)
  "frames": 1172,               // duração total → window.DURATION
  "marcos": { "virada_f": 619, "payoff_f": 1092 },   // só o som.py lê (estados da cama)
  "planos": [ /* em ordem de f0 */ ],
  "cartelas": [ { "f0": 0, "f1": 6, "txt": "Se" }, ... ]   // escritas pelo tempo.py
}
```

**Plano:**

| Campo | Obrigatório | O que é |
|---|---|---|
| `id` | sim | chave de `PLANOS`, `SEGUE`, `AJUSTE` e dos cards (`A`, `Ba`, `Bb`…) |
| `f0` | sim | quadro absoluto em que começa; o fim (`f1`) é o `f0` do próximo ou `frames` |
| `cena` | sim | nome de um cenário devolvido por `montar` |
| `luz` | não | chave de `mundo.LUZ` (padrão e desconhecida = `dia`) |
| `luzTroca` | não | substitui campos inteiros do estado de luz: `ceu`, `hemi`, `sol`, `nevoa` (`null` = sem névoa), `elenco`, `pos`. É raso: um `pos` aqui troca o `pos` inteiro |
| `imagem` | não | opções do pipeline aplicadas depois de `pos` (ex.: `{ "tinta": [1.04, 0.98, 0.88] }`) |
| `foco` | não | `{ "alvo": [x, y, z], "abertura": 0.05 }`: profundidade de campo (só final; força 20 subquadros) |
| `entrada` | não | `{ "tipo": "fusao" \| "casada" \| "clarao" \| "corte", "quadros": 7 }`. Padrão fusão de 7; `clarao` = fusão de 8 com branco quente `#fff6e6` por cima (pico de 85 % no meio), para salto de tempo ou lugar. O 1º plano é sempre corte; `corte` zera os quadros; qualquer outro tipo se comporta como fusão centrada na fronteira (metade antes do `f0`, metade depois). `casada` é só um nome: o "casamento" (mesma pose nos dois lados) é a história que faz |
| `estacoes` | sim | ≥ 1 enquadramento (abaixo); sem isto o `prepararPlanos` lança erro e a cena não abre |
| `efeitos` | não | `[{ "f": 483, "efeito": "baque", "pan": 0, "ganho": 1 }]`, quadro ABSOLUTO; só o `som.py` lê. Efeitos: `sopro, sopro_grave, baque, estrondo, tinido, metal, estalo, brilho, subida, tique, agua, ferida` |
| `fala` | não | texto da frase (o esqueleto do `tempo.py` escreve; informativo) |

**Estação** (enquadramento dentro do plano; entre estações a câmera viaja, nunca corta):

| Campo | O que é |
|---|---|
| `f` | quadro RELATIVO ao plano em que a câmera já chegou aqui (1ª: 0) |
| `viagem` | quadros da viagem que chega aqui (padrão 12; a 1ª não tem). A viagem começa em `f − viagem`, que não pode ser antes do `f` da estação anterior (erro) |
| `curva` | curva da viagem: `sino` (padrão), `freia`, `acelera`, `linear` |
| `por` | não: `[cam, ...]`, enquadramentos por onde a viagem passa sem parar (contornar, subir, órbita > 180°). Cada um completo (`az`, `el`, `dist`, `alvo`) |
| `cam` | `{ az, el, dist, alvo: [x, y, z], fov, rolo }` (§6, camera.js) |
| `deriva` | % por segundo enquanto assentada: + aproxima, − afasta, 0 parada. Padrão **+5** |
| `ate` | em vez de `deriva`: outra `cam` para onde ela desliza linearmente até a próxima viagem ou o fim (e continua na fusão) |

A viagem parte de onde a deriva anterior terminou. `cartelas`: `{ f0, f1, txt }` contíguas; o motor só usa `f0`
(vale a última com `f0 <= f`); `txt` vazio = quadro sem legenda. Campos desconhecidos são ignorados. Um campo
opcional `legenda` no topo do `planos.json` sobrepõe o estilo de `LEGENDA` (`legenda.js`) para o vídeo inteiro
(corrigido no kit: antes o `prepararPlanos` descartava o campo).

**Voz trocada depois (`relogio`, escrito pelo `trocar_voz.py`; SKILL B3).** `"relogio": [[novo, antigo], …]` no
topo e `"f0_antigo"` em cada plano. Câmera, fusões, efeitos e legenda já estão no tempo novo; o `main.js` passa a
chamar `PLANOS[id]`, `SEGUE`, `AJUSTE` e `historia.sobre` com o quadro levado de volta ao tempo da voz antiga, por uma
curva monótona e lisa pelos pares (`criarRelogio` em `planos.js`). Por isso a `historia.js` não muda. Duas
consequências: o 3º argumento da ação (o quadro inteiro) é o quadro antigo arredondado, e numa voz mais rápida um
estado de 1 quadro pode pular; e o `f` do `sobre` chega fracionário, então compare com `<`/`>`, nunca com `===`.
Sem `relogio`, nada muda.

---

## 9 · Ferramentas Python (`kit/ferramentas/`)

Rodar com `python3 <caminho>/script.py`. A ordem de um vídeo novo:

```bash
python3 F/novo_projeto.py ~/shorts/meu-video [--nome meu-video]   # copia kit/modelo, nomeia, cria som/ e out/
cd ~/shorts/meu-video && npm install                               # three, puppeteer-core, fonte da legenda
python3 F/tempo.py narracao.m4a . --roteiro roteiro.txt [--idioma pt] [--modelo small] [--adianto 3] [--fps 30] [--cauda 0.2] [--sem-transcricao]
#   → som/voz.wav (aparada: 1ª palavra em 0 s), som/transcricao.json (a transcrição bruta), tempo.json, planos.json
#     (esqueleto com a luz aprovada, ou só frames + cartelas). As fronteiras de palavra junto de pausa são encaixadas no
#     silêncio medido pela energia: a transcrição cola a pausa no começo da palavra seguinte
#   roteiro: "[1831|mil oitocentos e trinta e um]" mostra 1831 na legenda e casa com a fala por extenso
#   --sem-transcricao (ou faster-whisper ausente): tempos pelo roteiro (peso por sílaba) e pelas pausas da voz, sem
#     transcricao.json; exige --roteiro idêntico à fala. Medido em 4 vozes: início de frase ≤ 2 q, palavra ≤ ~10 q
# ... escrever src/historia.js e completar planos.json; revisar com cards / folha / at; video --q=rascunho
python3 F/som.py . [--tom Dm] [--bpm 100] [--semente 7]          # → som/cama.wav, som/efeitos.wav, som/deixas.json
python3 F/mixar.py som/voz.wav . [--cama -20] [--efeitos -6] [--lufs -16]   # → som/mix.wav, som/mix.json ("MIX OK")
node render.mjs video
python3 F/finalizar.py .                                     # → -com-audio, -entrega, folha-final.jpg, qa.json ("QA OK")
```

(`F` = pasta `kit/ferramentas`. O `finalizar.py` junta o som, corrige o pico depois do AAC, grava a entrega e
confere tudo; a tabela abaixo diz o quê.) Use a voz **aparada** (`som/voz.wav`) no `mixar.py`: as cartelas estão no relógio dela.

| Script | O que faz | Comando |
|---|---|---|
| `finalizar.py` | junta mestre + `som/mix.wav`, mede loudness e pico real depois do AAC (corrige o ganho se passar), grava `-com-audio` e `-entrega` (CRF 20) e confere tamanho, fps, quadros, duração, preto, congelado, quase parado (aviso), som; folha final e `out/qa.json`; sai 1 se falhar | `finalizar.py . [--crf 20] [--quadros 16] [--pico -1.0]` |
| `folha.py` | folha de contato de uma pasta de quadros, com o nome em cada um | `folha.py PASTA [--saida X.jpg] [--colunas 8] [--altura 480]` (padrão: `PASTA/../folha.jpg`) |
| `trocar_voz.py` | leva um vídeo já animado para uma voz nova do mesmo roteiro (pares de palavra → `relogio`; planos, estações, efeitos e marcos no tempo novo). Rodar depois do `tempo.py` com a voz nova | `trocar_voz.py . --antigo voz-antiga/tempo.json [--tolerancia 3] [--folga 3]` |
| `casar_camera.py` | segue uma mancha de cor (o tronco) na referência e na réplica e escreve `[q, fator, sx, sy]` por plano | `casar_camera.py REF.mp4 REPLICA.mp4 planos.json --faixas A:0-113,B:124-314 [--saida camera-medida.json] [--matiz 100-120] [--passo 3] [--base anterior.json]` |
| `casar_rosto.py` | o mesmo pela pele do rosto, para closes; compõe com a tabela existente | `casar_rosto.py REF.mp4 out/teste planos.json camera-medida.json --faixas D:566-612 [--passo 2] [--listar] [--fps 30]` |
| `casar_cabeca.py` | mede a caixa da pele e escreve `[zoom, afunda, dx, achatamento]` por quadro; rodar 2 a 3 passadas | `casar_cabeca.py REF.mp4 out/teste planos.json cabeca-medida.json --faixas B:124-316 [--listar] [--fps 30]` |
| `pericia_frames.py` | lê todos os quadros: pranchas 10 × 6, `metricas.csv`, `cortes.json`, um quadro por plano | `pericia_frames.py VIDEO.mp4 DIR` |
| `pericia_audio.py` | áudio, transcrição com tempo (faster-whisper), métricas por quadro, resumo | `pericia_audio.py VIDEO.mp4 DIR [idioma=en] [modelo=medium]` |
| `linha_do_tempo.py` | cruza imagem, som e fala em planos e transições (precisa dos dois acima no mesmo DIR) | `linha_do_tempo.py VIDEO.mp4 DIR` |
| `pericia_som.py` | o que há por baixo da voz (canal lateral, sub-grave, F0); precisa de `linha_do_tempo.json` | `pericia_som.py VIDEO.mp4 DIR` |
| `pericia_legenda.py` | mede as cartelas queimadas (faixa y 1150–1500 de um quadro 1080 × 1920); precisa de `transcricao.json` | `pericia_legenda.py VIDEO.mp4 DIR` |

As faixas dos `casar_*` são quadros ABSOLUTOS do vídeo. O ciclo de medida (zsh), com a réplica renderizada
**com** a tabela atual:

```bash
K=…/kit/ferramentas/casar_cabeca.py
T=$(python3 $K REF.mp4 out/teste planos.json cabeca-medida.json --faixas B:124-316 --listar)
node render.mjs at ${=T} --p="semlegenda=1"
python3 $K REF.mp4 out/teste planos.json cabeca-medida.json --faixas B:124-316
```

Para o `casar_camera.py`, a réplica é renderizada **sem** a correção: `node render.mjs video --w=540
--p="semAjuste=1&semlegenda=1"` (o `--w` evita sobrescrever o `out/<nome>.mp4` final).

---

## 10 · Armadilhas conhecidas

1. **Comentário `//` no meio de uma linha** de objeto engole o resto da linha. Ou a cena não carrega (erro de
   sintaxe), ou, pior, uma propriedade some em silêncio (aconteceu: a cabeça saiu cortada). Comentário só
   depois do último caractere de código da linha.
2. **zsh não separa `$T`**: a lista de tempos vai como `${=T}`. Em bash, `$T` sem aspas.
3. **Um render por vez.** O Chrome sem cabeça pode travar ao abrir se outro render estiver rodando (e a
   máquina é de 16 GB). Espere um terminar.
4. **Referência em pasta sincronizada** (Desktop/Documentos no iCloud): o OpenCV pode estourar o tempo de
   leitura. Copie o vídeo para um disco local antes de medir.
5. **`sombrear(hex, k)` soma** `k` à luminosidade (`boneco.js`; `formas.tom` também soma): num marrom escuro,
   `-0,3` vira preto puro. Para escurecer em proporção use **`tonal(hex, m)`**, que multiplica.
6. **Estado discreto usa o quadro inteiro** (`Fi`, o 3º argumento): expressão, piscada, olho, troca de
   visibilidade. Com `q` ou `Math.floor(q)` a troca cai no meio do quadro e vira fantasma.
7. **Opções de imagem por plano** (corrigido no kit): o motor repõe TODAS as opções de imagem no padrão a cada
   plano (`exposicao`, `contraste`, `pivo`, `saturacao`, `piso`, `teto`, `vinheta`, `grao`, `brilho`,
   `brilhoLimiar`, `brilhoRaio`, `tom`, `tinta`) antes de aplicar `luzTroca.pos` e `imagem`. Na réplica isso
   ainda vazava; por isso ela repete `brilho` e `grao` em cada `luzTroca`. Em vídeo novo: declare no plano o que
   ele usa; o que ele não declarar volta ao padrão. `m.imagem(...)` dentro da ação vale só para aquele quadro.
8. **Fusão estica o plano**: `q` vai abaixo de 0 e acima da duração. Ação que indexa tabela por quadro precisa de
   limite (a réplica usa `Fi < 72 ? 16 : Fi > 98 ? 9 : TAB[Fi]`).
9. **Ator não chamado some; objeto não reposto vaza.** Toda ação repõe o estado-base do cenário (§7).
10. **Fonte de texto em textura:** a Montserrat 900 já está carregada quando `montar()` roda (corrigido no kit).
    Outra fonte de arquivo: `await carregarFontes([...])` dentro do `montar` antes de desenhar. Nome de fonte do
    sistema (`"Helvetica Neue"`, `"Bodoni 72"`, usados na réplica) só existe no Mac: no Windows cai na reserva;
    para texto que precisa sair igual nos dois, use a Montserrat ou carregue um .woff2.
11. **`painel()` põe a base em y = 0** (`position.y = alt/2`); ao dar `position.set` você sobrescreve isso e o painel
    fica metade enterrado. Foi o erro mais repetido no teste da torrada (5 vezes). Use **`pousar()`** da oficina.
12. **`contornar` uma vez, no fim de cada cenário.** O que entrar depois fica sem traço; material transparente
    e `InstancedMesh` nunca recebem.
13. **`mulberry32` tem estado**: use em `montar` (roda uma vez) ou recrie com a mesma semente a cada uso; nas
    ações, prefira `rnd(i)` ou `ruido1`.
14. **`at` limpa `out/teste/`** a cada chamada: para juntar várias chamadas, `--manter`.
15. **`semlegenda`** (o kit também aceita `semLegenda`); **`semAjuste`** desliga com qualquer valor.
16. **`--p` não muda o nome do vídeo**: um `video` final com `--p` sobrescreve `out/<nome>.mp4`.
17. **`python3 -I`** ignora os pacotes instalados com `pip install --user` (neste Mac, `numpy`, `cv2` e `PIL`
    somem e o script quebra). Rode sem `-I` os scripts do kit.
18. **Projeto em pasta sincronizada (iCloud "Otimizar armazenamento", OneDrive, Dropbox)**: o sistema tira do
    disco os arquivos pouco usados do `node_modules`; o Chrome sem cabeça pede o `three.module.js`, o arquivo
    precisa ser baixado de volta e o render fica parado a 0 % de CPU ("travou na abertura"). Foi a causa real dos
    travamentos da réplica: o `node_modules` dela tinha 5,6 MB no disco de 59 MB. Crie o projeto do vídeo numa
    pasta local fora da sincronização (ex.: `~/shorts/<slug>` no Mac, `%USERPROFILE%\shorts\<slug>` no
    Windows) e copie só o MP4 final para onde o usuário quiser.
19. **Viagem de câmera antes da estação anterior**: `viagem` é a duração que TERMINA no `f` da estação, então
    `f − viagem` tem de ser ≥ o `f` da estação anterior (senão o `prepararPlanos` para com erro). Para uma
    viagem que começa no quadro 10 e dura 50, a estação é `{ "f": 60, "viagem": 50 }`.
20. **Fusão é o padrão**: plano sem `entrada` entra por fusão de 7 quadros. Corte seco precisa de
    `"entrada": { "tipo": "corte" }`.

---

## 11 · Requisitos, instalação e Windows

| Peça | Versão / onde | Para quê |
|---|---|---|
| Node.js | **≥ 22.12** (exigência do puppeteer-core 25.19; testado com 26) | `render.mjs` |
| npm | `npm install` na raiz do projeto | `three@0.187.0`, `puppeteer-core`, `@fontsource/montserrat` |
| Chrome ou Edge | instalado no sistema (o puppeteer-core não baixa navegador) | render |
| ffmpeg | no PATH (Mac: `brew install ffmpeg` · Windows: `winget install Gyan.FFmpeg`) | vídeo, `tempo.py`, `mixar.py`, perícias |
| Python 3 | `numpy`, `opencv-python`, `Pillow` | `folha`, `casar_*`, `pericia_frames`, `pericia_legenda` |
| | `soundfile`, `pyloudnorm` | `som.py`, `mixar.py` |
| | `faster-whisper` | `pericia_audio.py`; no `tempo.py` é opcional (sem ele, `--sem-transcricao`) |
| | `librosa` | `pericia_audio.py`, `pericia_som.py` |

**Como o `render.mjs` acha o navegador**, na ordem: variável `CHROME_PATH`; Chrome do Mac
(`/Applications/Google Chrome.app/...`); `Google\Chrome\Application\chrome.exe` dentro de `%PROGRAMFILES%`,
`%PROGRAMFILES(X86)%` e `%LOCALAPPDATA%`; Linux `/usr/bin/google-chrome`, `google-chrome-stable`,
`chromium-browser`, `chromium`; Edge do Mac; `Microsoft\Edge\Application\msedge.exe` nas mesmas pastas do
Windows. Nenhum achado: erro pedindo Chrome/Edge ou `CHROME_PATH`. No Mac liga `--use-angle=metal`; nos demais,
o ANGLE padrão. Se o WebGL não abre (sem placa, driver quebrado, máquina virtual), fecha e reabre sozinho com
SwiftShader e avisa; `--cpu` força esse modo. Em SwiftShader/llvmpipe ele avisa que fica muito lento (§2).

**Windows: nada disso foi rodado no Windows.** Só no macOS (Apple M5). O código prevê o Windows (Edge como
reserva, caminhos do `%PROGRAMFILES%`, dica do `winget`), mas não foram testados: o render no ANGLE/Direct3D
(o pipeline precisa de alvo de ponto flutuante com soma, `EXT_float_blend`), a queda automática para o processador (no Mac só
foi simulada, forçando a falha do WebGL; o `--cpu` foi medido), as conversões de cor do ffmpeg, os
scripts Python (lá o comando costuma ser `py`/`python`), o faster-whisper (se não instalar, o `tempo.py` segue
sem transcrição), a fonte de sistema dos textos
pintados da réplica (armadilha 10), a passagem de lista de tempos (`${=T}` é do zsh; no PowerShell é outra
sintaxe) e as aspas do `--p="a=1&b=2"` no cmd/PowerShell. Linux idem: os caminhos estão no código, sem teste.
