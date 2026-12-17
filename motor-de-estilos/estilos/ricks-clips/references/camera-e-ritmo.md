# Câmera e ritmo: planos, cortes, movimento e legenda

Gramática de tempo do short animado. Tudo é contado em quadros a 30 fps (`q`; `f123` = quadro 123). Os números vêm
de cinco shorts de referência lidos quadro a quadro (v1 a v5, em `analise/vN-*/ESTUDO.md` e `linha_do_tempo.md` da
pasta do estudo) e do motor aprovado (`kit/modelo/src/`, o mesmo motor da réplica a réplica de estudo).
Os cinco vídeos são evidência, não conteúdo: copie a gramática, nunca a história, os cenários ou as frases.

## Sumário

1. Três relógios: plano, estação, cartela
2. Os números de ritmo
3. Tamanhos de plano e a ordem ao longo do vídeo
4. Movimento de câmera (e como escrevê-lo no `planos.json`)
5. O `planos.json` campo a campo
6. Transições
7. Sincronia com a voz
8. A legenda queimada
9. `SEGUE` e `AJUSTE`
10. Do roteiro + voz ao `planos.json`, passo a passo
11. Checklist do ritmo antes do render

---

## 1. Três relógios: plano, estação, cartela

O motor trabalha com três unidades encaixadas. Mantenha-as separadas, porque cada uma tem o seu ritmo:

| Unidade | No motor | Nas análises | Ritmo medido |
|---|---|---|---|
| **Plano** | um item de `planos[]`; termina no `f0` do seguinte; entra por fusão ou corte | "plano real", "tomada" | um a cada 3,0 a 4,8 s |
| **Estação** | um item de `estacoes[]`: um enquadramento, ligado ao anterior por viagem de câmera, sem corte | "enquadramento", "beat", "fase de câmera" | um a cada 1,5 a 1,8 s |
| **Cartela** | um item de `cartelas[]` | cartela de legenda | uma a cada 0,33 a 0,37 s |

Por quê: as referências parecem rápidas (imagem nova a cada ~1,6 s), mas trocam de plano devagar (a cada ~4 s). A
velocidade vem da câmera viajando dentro do mesmo cenário. Se cada imagem nova virar um plano novo, sai um slideshow
de fusões, que é justamente o que o estilo evita.

Cuidado com a medição automática (`kit/ferramentas/linha_do_tempo.py`): ela chama de "plano" cada trecho de câmera
assentada e de "chicote"/"viagem" cada movimento rápido. Nos cinco vídeos ela contou demais (33 × 20 planos reais,
51 × 13, 33 × 19, 28 × 15, 16 × 9). Leia os "planos" dela como estações e os "chicotes" como viagens.

## 2. Os números de ritmo

| | v1 | v2 | v3 | v4 | v5 |
|---|---|---|---|---|---|
| Duração · palavras/s | 64,8 s · 3,62 | 65,2 s · 3,34 | 60,5 s · 3,72 | 64,6 s · 3,81 | 39,1 s · 3,66 |
| Planos reais | 20 | 13 | 19 | 15 | 9 |
| Plano: média · mediana | 3,24 · 2,95 s | 4,8 · 4,3 s | 3,0 · 2,4 s | 4,08 · 3,6 s | 4,34 · 3,97 s |
| Plano: mín – máx | 1,27 – 7,0 s | 0,67 – 11,7 s | 0,8 – 12,8 s | 0,7 – 8,4 s | 1,77 – 8,2 s |
| Planos por 10 s | 3,1 | 2,0 | 3,1 | 2,3 | 2,3 |
| Estações (enquadramentos) | 40 (1,62 s) | 42 (1,5 s) | não contadas¹ | ~36 (1,8 s) | 20 na réplica (1,95 s)¹ |
| Palavras por plano | 11,8 | 16,8 | 11,8 | 16,4 | 16,1 |
| Planos por frase | 0,9 | 0,7 | 1,1 | 1,1 | 0,9 |
| Transições | 18 fusões + 1 corte | 11 fusões + 1 clarão | 17 fusões + 1 mergulho | 14 fusões | 7 fusões + 1 corte escondido |
| Duração da fusão | 5–12 q, med. ≈ 7 | 6–8 q | 3–8 q, med. 5 | 4–9 q, med. ≈ 7,5 | 7–9 q |
| Quadros parados | 1,34 % | 0,41 % | 0,28 % | 0,05 % | 0,77 % |

¹ Em v3 e v5 a análise contou "novidades visuais" (chegada de câmera ou ação): uma a cada ~1,5 e ~1,6 s.

**Tradução para um vídeo novo em PT-BR** (2,9 a 3,2 palavras/s, ver `ROTEIROS.md` da análise):

- 60 s: **12 a 18 planos** e **30 a 38 estações**. 40 s: 8 a 12 planos e 20 a 26 estações. 30 s: 6 a 9 planos e 15 a
  20 estações (o teste da torrada, 31 s, ficou bom com 7 e 18).
- Por frase: 0,7 a 1,1 plano e ~2 estações. Frases de explicação dividem um plano; frases de escalada ganham vários.
- Plano entre ~0,7 s e ~12 s. A distribuição é torta: muitos de 2 a 4 s e poucos longos (6 a 12 s) que carregam a
  explicação. Exemplo (v4, ordenado): 0,7 · 2,1 · 2,2 · 2,3 · 2,5 · 3,3 · 3,4 · 3,6 · 3,6 · 4,1 · 5,6 · 5,9 · 6,6 · 6,8 · 8,4 s.
- Estação entre ~13 q (0,43 s) e ~5,6 s. Uma estação longa só vale se algo acontece dentro dela: o maior intervalo
  sem novidade visual medido é ~1,6 s (v5); no plano-sequência de 12,8 s de v3 há um evento a cada ~35 q.

## 3. Tamanhos de plano e a ordem ao longo do vídeo

**Vocabulário**, com as frações medidas (o boneco tem cabeça enorme, então os números fogem do cinema):

- **Detalhe**: o objeto ocupa o quadro; personagem fora ou desfocado (um botão, o objeto-chave, um cartão na parede).
- **Close**: o rosto domina; cabeça de ~55 a 100 % da largura (v5: 80 % no f0, 56 % no close final, 100 % no mergulho).
- **Médio / médio de grupo**: personagem inteiro ou dois personagens conversando; push-in lento por cima.
- **Geral**: o cômodo com o personagem no centro; em v5 a cabeça ainda tem ~1/3 da largura, câmera ~35° acima.
- **Grande geral**: personagem pequeno ou silhueta (multidão, paisagem, um veículo inteiro, um corte do terreno).

**Ângulo.** Close na altura dos olhos (`el` 2 a 5); geral em plongée (`el` 20 a 35). Contra-plongée para autoridade e
ameaça (v2, v4). Zenital só sobre objeto (v3, v4), nunca sobre o boneco: ele é um cartão que gira só no eixo vertical
para encarar a câmera (`boneco.js › pose`), então visto muito de cima ele achata. Varie a posição: v3 usa 9 posições
em 19 planos e nenhum ângulo se repete em planos vizinhos.

**Composição no 9:16.** Centro da cabeça entre 40 e 60 % da altura; o assunto entre ~30 e ~62 %. A faixa de 68 a
73 % é da legenda (seção 8): ela cai sobre o tronco ou o chão, nunca sobre o rosto. O quarto de baixo costuma ser
"primeiro plano morto" (chão, convés, mesa) e o de cima, céu ou teto. Close com fundo desfocado (`foco`); geral com
tudo nítido e 3 a 5 camadas de profundidade.

**A ordem típica** (blocos da planta A de `ROTEIROS.md`, a do "teimoso tinha razão"; na planta B, em 2ª pessoa, a
explicação se espalha pelo vídeo e o falso desfecho vira "a parte estranha", mas a câmera segue a mesma lógica):

| Bloco | % | Câmera e plano | Ritmo |
|---|---|---|---|
| Gancho | 0–8 | Quadro 0 já em ação, com voz e legenda, sem título nem fade. 4 de 5 abrem em close ou detalhe; em 1 a 3 s uma viagem revela o mundo (pull-out subindo, órbita). | 2 a 3 estações nos 3 primeiros segundos; um evento visual a cada 20 a 30 q. A imagem mostra o gancho antes de a frase terminar. |
| Contexto e desenvolvimento | 8–45 | Alterna médio (quem fala ou ameaça, com push-in) e geral (consequência, escala, com pull-out). Em v5 a assinatura é o par "close no rosto ↔ geral em plongée". | Planos de 2 a 5 s. Um momento de euforia pode acelerar aqui (v3: quatro planos de 0,8 a 1,6 s com fusões de 3 a 4 q). |
| Falso desfecho / ponto baixo | 45–55 | Quase tudo para: deriva de ~−1,5 %/s, personagem pequeno, um plano só (v1). | O plano mais calmo do vídeo. |
| Virada e escalada | 55–78 | Planos curtos e mais viagens (v4: a tempestade em planos de 2,5 e 0,7 s). | Acelera: em v2 o intervalo entre transições cai de 105 q para 42 q no fim. |
| Mecanismo (explicação) | 78–92 | Respira: plano longo, câmera quase parada num macro ou num lugar-metáfora; os objetos entram no quadro em vez de a câmera ir até eles (v2: 168 q no mesmo macro). | Em 4 de 5 o plano mais longo do vídeo é o da explicação. |
| Payoff | 92–100 | Revelação final (pull-out que mostra o resultado, v4 e v5) ou o cenário mais diferente do vídeo (v1). v5 volta ao enquadramento geral do começo, o que ajuda o laço. | Acaba 0,04 a 0,41 s depois da última palavra; sem fade, sem CTA. |

## 4. Movimento de câmera

### 4.1 O que as referências fazem

A câmera tem dois regimes e só dois: **deriva** (dentro de um enquadramento, lenta e constante) e **viagem** (de um
enquadramento a outro, rápida, com aceleração e freio). Não existe câmera parada.

| Movimento | Duração | Velocidade (escala da imagem) | Curva | Para quê | Onde |
|---|---|---|---|---|---|
| Deriva de aproximação | o enquadramento todo | +3 a +12 %/s (v3 e v4 chegam a +18) | constante | todo enquadramento "parado"; quem fala, explica ou ameaça | todos |
| Deriva de afastamento | idem | −2 a −12 %/s | constante | revelar escala ou consequência; fins de plano | v1, v4, v5 |
| Pull-out / push-in grande | 24 a 38 q | ×0,4 a ×1,6; pico de 2,6 a 4,6 % por quadro | sino | rosto → cenário (revelar) e cenário → rosto (reação) | v5 |
| Crash zoom / snap | 6 a 10 q | até ×1,2 por quadro (v3) | sino ou acelera | a palavra-soco | v1, v3, v4 |
| Grua (sobe ou desce) | 18 a 26 q | — | sino | revelar multidão, céu, mancha no mar | v1, v4 |
| Órbita | 39 a 45 q para 90° a 180°; lenta: 35° em ~170 q | — | sino ou linear | trocar o fundo sem cortar; ilustrar "em volta de" | v1, v2, v5 |
| Voo de ligação / segue o objeto | 13 a 68 q | até 9,6 % por quadro | sino | ligar dois pontos do mesmo cenário; ir junto com o que viaja (óleo, gancho) | v2, v4 |
| Mergulho para dentro | 9 a 49 q | +65 a +245 %/s | acelera | entrar numa tela, pupila ou janela | v3, v5 |
| Recuo de revelação | 17 a 38 q | −35 a −78 %/s | sino ou freia | partir de um detalhe e mostrar quem está em volta | v3, v5 |
| Passar pelo personagem | 7 a 9 q | — | — | o cartão cresce e sai pela borda; na volta entra grande | v2, v4 |

Regras que valem nos cinco:

- **Nunca pare.** Quadros parados: 0,05 a 1,34 % do vídeo; a parada mais longa medida tem 5 a 7 q. O motor anima
  pouco (bonecos são cartões que trocam de pose, a boca não fala), então é a câmera que dá vida contínua. Paradas
  quase totais só em quatro casos: o ponto mais baixo da história, o macro da prova, a subjetiva (v5, em que a
  máscara de pálpebras anima) e quando o próprio cenário se move (a onda cresce, o elevador desce).
- **Aproxime para afirmar, afaste para revelar.** Push-in em quem fala, ameaça ou zomba; pull-out para mostrar a
  consequência, e a revelação cai na palavra que nomeia o que foi revelado.
- **O olhar vem antes do tamanho.** Para revelar algo grande ou ameaçador (a onda, a multidão, o navio inimigo), mostre
  primeiro o personagem olhando para fora do quadro e reagindo (olhos abertos, `olhar` na direção, sobrancelha subindo),
  por 12 a 20 q; só então a câmera vira, sobe ou recua e mostra o que ele viu. O público ganha a pergunta ("o que ele
  está vendo?") antes da resposta, e o tamanho pesa mais. Regras: a direção do olhar bate com o lado da tela de onde a
  coisa entra; a reação cai de 0 a 3 q antes da palavra que a provoca, e a revelação na palavra que nomeia a coisa;
  depois da revelação, volte ao rosto só se a reação mudou (do espanto ao medo, por exemplo). Uma ou duas vezes por
  vídeo: em toda revelação vira tique.
- **Transforme verbo e preposição em movimento** (v1): "em volta" vira órbita, "explodir de rir" vira pull-out
  brusco, "lá dentro" vira fusão para dentro, "embaixo deles" vira descida.
- **Sem tremor aleatório.** Impacto se conta com o personagem esticando e com arcos 2D. Quando há tranco, é um
  deslocamento direcional que morre em ~5 q (v3: 0,071 da altura, depois 0,053 · 0,032 · 0,021 · 0,015). Tremor com
  rotação só quando o texto descreve trepidação (v2).
- **Sem borrão de movimento** na maioria (v3, v4, v5 nítidos no pico; v1 e v2 só em crash zoom e voo). A velocidade
  vem de objetos passando rente à lente, não de borrão.
- **Roll raro**: v1 gira −38° dentro de um mecanismo, v4 usa horizonte inclinado como tom, v5 nunca.

### 4.2 Como isso vira `estacoes` (conferido em `kit/modelo/src/lib/planos.js`)

Cada estação é `{ f, viagem, curva, por, cam, deriva | ate }`, com `f` relativo ao início do plano.

- **`cam`** = `{ az, el, dist, alvo: [x,y,z], fov, rolo }`. `az` em graus (0 = olhando de +z para o alvo, cresce
  para +x), `el` graus acima do horizonte, `dist` distância ao alvo, `fov` vertical em graus (padrão 30), `rolo`
  inclinação do horizonte em graus. `alt` existe em `camera.js` mas só serve para câmera ortográfica, que o `main.js`
  não usa.
- **`deriva`** (% por segundo, padrão +5): a distância encolhe `dist·(1 − deriva/100)^segundos`. Positivo aproxima,
  negativo afasta, 0 parado. A escala aparente cresce `1/(1 − d)`: abaixo de 10 % é praticamente o mesmo número que
  as análises medem (deriva 9 ≈ +10 %/s de escala). A deriva só mexe em `dist`; para derivar ângulo ou alvo use `ate`.
- **`ate`** (no lugar de `deriva`): a câmera vai em linha reta de `cam` até `ate` do início da estação até o começo
  da próxima viagem (ou o fim do plano). Escreva `ate` completo, com pelo menos `az`, `el` e `dist`: `entreCameras`
  lê esses três sem padrão e daria `NaN`. Serve para deriva lateral, giro lento, subida lenta (v2 e o piloto
  `quebrar-o-passo` usam).
- **`viagem`** (quadros, padrão 12; a 1ª estação não tem): a câmera sai de onde a deriva anterior parou, começa a
  andar em `f − viagem` e chega em `cam` no quadro `f`. Se `f − viagem` cair antes do `f` da estação anterior, o motor
  para com erro.
- **`curva`** da viagem: `sino` (padrão, acelera e freia), `freia` (sai rápido e assenta), `acelera` (sai devagar e
  chega rápido), `linear`. Use `freia` para o recuo que nasce em movimento depois de um corte escondido e `acelera`
  para o mergulho que termina dentro de algo.
- **`por`** (opcional): `[cam, …]`, enquadramentos por onde a viagem passa **sem parar** antes de chegar em `cam`.
  Serve para contornar o que a linha reta atravessaria (dar a volta no personagem, subir por cima da mesa, passar
  pela porta em vez da parede) e para órbita de mais de 180°. A curva passa por cada ponto (erro medido de 0,01) e a
  velocidade não dá salto ao cruzá-lo (1,02× entre quadros vizinhos, contra 1,47× de uma Catmull-Rom comum); a
  `curva` da estação continua mandando no acelera e freia da viagem inteira. `dist` anda em escala log, então um
  ponto de passagem distante não concentra o zoom no fim. Escreva cada ponto completo (`az`, `el`, `dist`, `alvo`).
  Um ponto basta quase sempre; dois no máximo, senão a viagem vira passeio.

Armadilhas do interpolador (`camera.js › entreCameras`):

- O azimute vai sempre pelo lado mais curto. Uma órbita de mais de 180° precisa de um `por` no meio (ou de estações
  intermediárias, se a câmera deve parar).
- `dist` é interpolada em linha reta. Como a escala é `1/dist`, uma viagem de 40 para 1,3 concentra quase todo o
  zoom nos últimos quadros. Para um mergulho de razão grande (acima de ×4), encadeie estações em progressão
  geométrica (40 → 13 → 4 → 1,3) ou faça o zoom no `SEGUE` com distância exponencial (seção 9).
- O `fov` também interpola; prefira mudar `dist` e deixar `fov` fixo dentro do plano (~30 a 35 em close e médio, 40 a
  50 em geral com profundidade, 70 a 90 só em subjetiva).

Exemplo (abrir no rosto, revelar o cômodo, voltar ao rosto para a reação; tirado da forma do plano A da réplica):

```json
"estacoes": [
  { "f": 0,              "cam": { "az": 0, "el": 2,  "dist": 3.3,  "alvo": [0, 1.85, 0.24], "fov": 30 }, "deriva": 4 },
  { "f": 30,  "viagem": 29, "cam": { "az": 0, "el": 20, "dist": 7.65, "alvo": [0, 1.15, 0.1],  "fov": 30 }, "deriva": 3.8 },
  { "f": 110, "viagem": 30, "cam": { "az": 0, "el": 4,  "dist": 4.2,  "alvo": [0, 1.7, 0.24],  "fov": 30 }, "deriva": 4 }
]
```

## 5. O `planos.json` campo a campo

Conferido em `planos.js`, `main.js`, `tempo.py` e `som.py`. Campo fora desta tabela não é lido por ninguém.

| Campo | Onde | Quem lê | O que faz |
|---|---|---|---|
| `fps` | topo | motor, `som.py` | 30. Tem de ser igual ao `motion.json` (o motor reclama no console). |
| `frames` | topo | motor, `som.py` | duração total em quadros; o `tempo.py` escreve (voz + 0,2 s). |
| `planos` | topo | motor | lista em ordem de `f0`. |
| `cartelas` | topo | motor | `[{ f0, f1, txt }]` em ordem. O motor usa só `f0` e `txt`: mostra a última cartela com `f0 ≤ quadro`. `f1` é informativo. |
| `marcos` | topo | `som.py` | `{ virada_f, payoff_f }`: onde a cama musical fica tensa e onde suspende. O motor não usa. |
| `legenda` | topo | você, raramente | sobrepõe campos de `LEGENDA` (`legenda.js`) no vídeo inteiro (corrigido no kit; antes não tinha efeito). O padrão já é o medido nas referências: só mexa com motivo. |
| `id` | plano | motor | chave de `historia.PLANOS`, `SEGUE` e `AJUSTE` e nome dos cards. |
| `f0` | plano | motor, `som.py` | quadro absoluto em que o plano começa (centro da fusão de entrada). |
| `cena` | plano | motor | nome de um cenário devolvido por `historia.montar`; só ele fica visível. |
| `luz`, `luzTroca`, `imagem` | plano | motor | estado de luz, ajustes de luz e de pós-produção do plano (assunto da referência de luz e cor). |
| `foco` | plano | motor | `{ alvo: [x,y,z], abertura }` profundidade de campo; sem `foco`, tudo nítido. Só no render final, e sobe os subquadros para 20 (mais lento). |
| `entrada` | plano | motor, `som.py` | `{ tipo, quadros }`. O motor distingue `corte` (0 q), `clarao` (fusão de 8 q com branco quente por cima) e o resto (fusão de `quadros`, padrão 7). O 1º plano é sempre corte. |
| `estacoes` | plano | motor | obrigatório, ao menos uma (seção 4.2). |
| `efeitos` | plano | `som.py` | `[{ f, efeito, pan, ganho }]` com `f` ABSOLUTO; deixas de som da ação. |
| `fala` | plano | ninguém | o `tempo.py` escreve a frase ali como anotação. |

`tipo` aceita qualquer texto; os rótulos usados são `fusao`, `casada`, `clarao` e `corte`. A diferença entre `fusao`
e `casada` é só para o `som.py` (sopro comum × sopro grave) e para quem lê o arquivo; na imagem as duas são a mesma
fusão. `clarao` muda a imagem (tabela abaixo) e o `som.py` lhe dá sempre o sopro grave.

## 6. Transições

| Tipo | Quando | Duração | Evidência | No motor |
|---|---|---|---|---|
| **Fusão** | toda troca de cenário ou de ponto de vista radical | 5 a 9 q, mediana ~7; 3 a 4 q só no trecho acelerado; 10 a 12 q numa passagem temática (pela poeira, para o subsolo) | 67 das 71 transições dos cinco vídeos (casadas incluídas) | `entrada: { tipo: "fusao", quadros: 7 }` |
| **Fusão casada** | o mesmo objeto ou cabeça no mesmo lugar e tamanho, cenário novo em volta | 5 a 8 q | 1 a 2 por vídeo em 4 de 5 | `tipo: "casada"`; o casamento é seu enquadramento: confira o último quadro do plano que sai e o primeiro do que entra lado a lado (`?f=`) |
| **Corte seco à vista** | quase nunca | — | 1 em 5 vídeos (v1, no meio de uma cartela) | `tipo: "corte"` |
| **Passagem por dentro** | entrar na cabeça, na tela, na janela; a transição vistosa do vídeo, uma vez | 4 a 9 q, no fim de um mergulho | v3 (tela branca do celular), v5 (pupila) | última viagem com `curva: "acelera"` até uma área lisa encher o quadro, `corte` no quadro seguinte, e o plano novo já começa recuando com `curva: "freia"` (réplica, planos F e G) |
| **Clarão** | salto de tempo ou de lugar: lembrança, "anos depois", "enquanto isso"; no v2, o desastre final | 8 q | v2 (explosão) | `tipo: "clarao"`: a fusão de 8 q com um branco quente `#fff6e6` por cima, pico de 85 % no meio; a luz da cena nova nasce dele. Uma vez por vídeo, duas no máximo. Explosão dentro do plano continua na ação (`m.imagem({ exposicao })`) |
| **Chicote** | — | — | 0 em 5 como transição; os "chicotes" da medição automática eram viagens | não existe; use viagem rápida de 6 a 10 q |

Por que fusão e não corte: a narração é colada (pausa máxima de 0,3 a 0,5 s), e cortes secos picariam a voz em
slides. A fusão curta, com a câmera andando dos dois lados, faz o vídeo parecer um plano contínuo num mundo só.

**Como o motor faz a fusão** (`planos.js › emCena` e `main.js › renderAt`):

- A fusão é centrada no `f0`: metade dos quadros antes, metade depois.
- Os dois planos são renderizados no mesmo instante, cada um com a sua câmera. O que sai continua a deriva para além
  do fim (inclusive o `ate`, que é extrapolado de propósito); o que entra começa com a 1ª estação extrapolada para
  trás. Medido nas referências: o plano que sai ainda empurra (+0,4 a +0,7 % por quadro) e o que entra já chega se
  movendo. Por isso a última estação de cada plano precisa ter deriva diferente de 0 ou `ate`.
- Mistura com curva suave (smoothstep) e um clarão aditivo de `0,14·sin(π·k)` no meio, como as referências (luma
  sobe de 8 a 26 % no miolo). Esse brilho é fixo; o branco forte é o tipo `clarao`, por cima dele.
- A legenda é desenhada por cima depois da mistura: ela atravessa a fusão sem piscar, como nas referências.
- O desenho 2D de `historia.sobre` só é feito sobre o plano que entra: o do plano que sai some no primeiro quadro
  da fusão, e o do que entra aparece inteiro desde ali. Termine um antes e comece o outro depois da fusão.
- O borrão de movimento é global (parâmetro `obturador` da página, padrão 0). Não há borrão por plano.

Som: o `som.py` põe um sopro com pico ~3 q antes do meio de 4 em cada 5 fusões (sopro grave nas casadas) e nada nos
cortes.

## 7. Sincronia com a voz

A palavra manda. Cada troca acontece em cima da palavra que a imagem nova mostra, nunca no silêncio entre frases.

**Troca de plano (fusão).** Dois padrões, nos cinco vídeos:

1. **Começo de frase** (v1: 14 de 18 fusões; v2: 8 de 12; v3: 11 de 18; v4: 6 de 14; v5: metade). A 1ª palavra da frase nova,
   quase sempre um conector ("Então", "Mas", "Semanas depois"), ainda toca sobre a imagem velha; a fusão começa 1 a 6 q
   depois dela e a imagem fica limpa na 1ª palavra de conteúdo.
2. **Meio de frase**, no começo do grupo de palavras que nomeia a imagem nova, logo depois de "e" ou de uma vírgula.
   A fusão termina de 0 a 6 q antes do início dessa palavra.

Nenhuma fusão termina mais de ~11 q antes da palavra que serve (v3) e nenhuma antecipa a frase seguinte em mais de
1 q (v4). Em números: com fusão de 7 q, ponha o `f0` de 4 a 10 q antes do `f_ini` da palavra-imagem; a fusão
termina mais ou menos quando a cartela dessa palavra entra (ela entra 3 q antes da voz).

**Viagem dentro do plano.** Começa de 0 a 7 q antes da palavra que a motiva e chega (`f` da estação) na palavra que
nomeia o que ela revela, com tolerância de 0 a 3 q (v1, v4). Na réplica, as cinco viagens grandes começam entre 3 q
antes e 2 q depois do início da palavra que as motiva.

**Ação dentro do plano** (assunto de `historia.js`, mas o relógio é o mesmo): a ação física termina de 0 a 5 q antes
da palavra que a descreve; um letreiro entra no mesmo quadro da cartela; um objeto que só precisa "estar lá" entra
~1 s antes. A imagem pode adiantar o gancho inteiro: em v5 o mecanismo todo acontece em 3 s, antes de a narração
explicar.

**Cartela.** Entra de 3 a 5 q antes do início da palavra (medido: v1 4 a 6, v3 mediana 4, v4 média 3,6, v5 mediana 5)
e nunca depois.

## 8. A legenda queimada

Medida por pixel nas cinco referências e implementada em `kit/modelo/src/lib/legenda.js`:

| Item | Referências | No motor (`LEGENDA`) |
|---|---|---|
| Posição | centralizada; centro óptico em 70,2 a 70,5 % da altura nos cinco; linha de base em y ≈ 1376 de 1920; nunca se move, nem para desviar de um objeto | `base: 1376` (escala com a altura) |
| Fonte | sem serifa geométrica, peso Black, "a" de dois andares (família não confirmada; parece Montserrat ou Poppins) | Montserrat 900, carregada pelo `main.js`; reserva "Arial Black" |
| Tamanho | altura da maiúscula de 52 a 65 px (~2,8 % da altura); a cartela mais larga ocupa ~55 % da largura | `corpo: 77` px (maiúscula ≈ 54 px); encolhe sozinha se passar de `largMax: 0.86` da largura |
| Cor e acabamento | branco puro; contorno preto de ~6 px; sombra preta macia para baixo e para a direita (v2 usa sombra em bloco, mais dura) | contorno de 12 px de traço (6 px para fora), sombra de 60 % com desfoque 7 e deslocamento (3, 4) |
| Destaque | nenhum: 0 palavras coloridas em ~850 cartelas; sem emoji, sem caixa de fundo, sem pop, sem fade | não há modo de destaque |
| Caixa e pontuação | como na frase: minúscula, maiúscula só em início de frase e nome próprio; vírgula e ponto aparecem | o `txt` é desenhado como está |
| Troca | seca, em 1 quadro; sempre uma cartela na tela, do quadro 0 ao último | cartelas contíguas: cada uma fica até a próxima entrar |

**Quantas palavras por cartela** (v1 a v5): 1,22 a 1,32 palavra por cartela; 70 a 80 % das cartelas com uma
palavra; o resto com duas; três no máximo (2 a 4 por vídeo); sempre uma linha. Palavra de conteúdo fica sozinha;
artigo, preposição, pronome ou auxiliar gruda na vizinha; nunca atravessa pontuação.

**Quanto dura**: média 9,9 a 11 q (0,33 a 0,37 s); mínimo 1 a 3 q (palavras-função); máximo 24 a 30 q. A cartela que
fecha a frase dura mais (14 a 16 q com ponto, contra ~10 sem pontuação): a ênfase vem do tempo de tela e de a palavra
estar sozinha, não de cor.

Por quê: a 3,3 a 3,8 palavras/s só uma palavra se lê num relance, e o olho volta para a imagem. Fixa a 70 %, a
legenda cai no tronco ou no chão (o rosto fica entre 40 e 60 %) e o olho sabe onde procurar.

**Como as cartelas são geradas.** `kit/ferramentas/tempo.py` transcreve a voz, alinha com o roteiro (a grafia sai do
roteiro) e agrupa: palavra-função de até 3 letras puxa a seguinte; três palavras só se as duas primeiras tiverem até 2
letras; no máximo 15 caracteres; nunca atravessa pontuação. Cada cartela entra `--adianto` quadros (padrão 3) antes
da 1ª palavra, a 1ª começa no quadro 0 e nenhuma dura menos de 2 q. Números: escreva `[1831|mil oitocentos e trinta e
um]` no roteiro e a legenda mostra "1831". Em PT-BR há mais palavras-função (de, a, o, que, pra), então a fatia de
cartelas de uma palavra cai: o piloto `quebrar-o-passo` deu 63 % e a torrada, 47 %. De 45 a 65 % é o normal do
agrupamento em português; não reagrupe à mão por causa desse número, só se uma cartela ler mal.

Para conferir sem legenda: o parâmetro da página é `semlegenda` (minúsculo), por exemplo `--p="semlegenda=1"`.

## 9. `SEGUE` e `AJUSTE`

Os dois moram em `historia.js` do projeto e são aplicados pelo `main.js` por cima da câmera do `planos.json`, nesta
ordem: estação → `SEGUE` → `AJUSTE`.

**`SEGUE`**: `export const SEGUE = { idDoPlano: q => [dx, dy, dz, fatorDist] }`. Recebe o quadro relativo do plano
(fracionário; negativo ou além do fim durante as fusões, então trate esses casos) e soma `[dx, dy, dz]` ao `alvo`;
o 4º valor, opcional, multiplica a `dist`. O deslocamento também é somado ao alvo do `foco`. Use para:

- acompanhar quem anda (piloto: `p03: q => [q * 0.03, 0, 0]`, a tropa marchando a 0,03 unidade por quadro);
- zoom contínuo de razão grande com distância exponencial (réplica, plano F: o mergulho do diagrama até o rosto);
- o tranco de um impacto, quando o texto pede: um deslocamento num sentido só que morre em ~5 q, por exemplo
  `dy = q < q0 ? 0 : amp * Math.exp(-(q - q0) / 2.5)` (o `tempo.baque` de `lib/tempo.js` oscila; não é a mesma coisa).

**`AJUSTE` e `camera-medida.json`**: só para réplica de uma referência. `camera-medida.json` traz, por plano, pontos
`[q, fator de distância, desvio x, desvio y]` (desvios em frações da tela; fator < 1 aproxima; + empurra o conteúdo
para a direita e para baixo), medidos por `casar_camera.py` (pelo tronco) ou `casar_rosto.py` (pela pele) comparando
a réplica com o original. O `historia.js` da réplica carrega a tabela com `carregarAjuste`; `?semAjuste=1` desliga.
Num vídeo novo não há original para medir: não use. A câmera inteira vem do `planos.json`. (Os docstrings dessas
ferramentas falam em `semLegenda=1`, mas o motor lê `semlegenda`.)

## 10. Do roteiro + voz ao `planos.json`, passo a passo

1. **Roteiro fechado** em PT-BR, 2,9 a 3,2 palavras/s (60 s ≈ 175 a 190 palavras), com números no formato
   `[mostra|fala]`.
2. **Voz → relógio.** `python3 kit/ferramentas/tempo.py VOZ PROJETO --roteiro roteiro.txt`. Sai `som/voz.wav`
   aparada (1ª palavra em 0,00 s, 0,2 s de cauda), `tempo.json` (palavras com `f_ini`/`f_fim`, frases, cartelas,
   medidas) e, se não existir, um `planos.json` esqueleto: um plano por frase, `f0` no início da 2ª palavra, câmera
   genérica, `cena: "TROCAR"`. Leia o que ele imprime: palavras/s, % de cartelas de uma palavra, pausas acima de
   0,5 s e palavras com tempo estimado (confira essas no `tempo.json`).
3. **Decupagem no papel, frase por frase.** Para cada frase, marque a palavra-imagem (substantivo concreto ou verbo
   físico) e decida: muda o cenário ou o ponto de vista radicalmente? É plano novo. É o mesmo lugar? É estação nova,
   com viagem. Some e confira contra a seção 2 (12 a 18 planos e 30 a 38 estações em 60 s).
4. **Funda e parta os planos do esqueleto.** Frases que dividem cenário (explicação) viram um plano só; frases que
   atravessam cenários (escalada) viram dois ou três. Ajuste cada `f0` pela seção 7: 4 a 10 q antes do `f_ini` da
   palavra-imagem, ou deixando o conector de abertura da frase sobre a imagem velha.
5. **Entradas.** Fusão de 7 q por padrão; 3 a 5 q no trecho da escalada; 8 a 9 q nas viradas de capítulo; uma
   passagem por dentro (corte escondido) se a história tiver um "entrar"; no máximo um corte seco à vista.
6. **Estações de cada plano.** Escolha tamanho e ângulo pela seção 3. Para cada viagem, ache no `tempo.json` a
   palavra que a motiva e a que nomeia o que ela revela: `f − viagem` = 0 a 7 q antes da primeira, `f` = a segunda
   (relativo ao `f0` do plano). Dê deriva a todas (positiva na maioria; negativa para revelar e no final), com a
   última estação sempre em movimento.
7. **Marcos e som.** `marcos.virada_f` = início da frase da virada ("Até que, numa noite…"); `marcos.payoff_f` =
   onde começa o payoff (a última frase ou o último plano; os dois pilotos usaram um e outro). Deixas de som da ação em `efeitos` de cada plano, com `f` absoluto.
8. **Cards antes do vídeo.** `node render.mjs cards` gera um JPG no meio de cada estação (id do plano, com letra se ele tiver mais de uma: `C`, `Aa`, `Ab`…);
   `node render.mjs at 4.0 4.1` tira quadros avulsos (use nos meios de fusão). Para achar um enquadramento, abra a
   página com `?cam=az,el,dist,x,y,z,fov` e `?f=quadro`.
9. **Se a voz mudar**, rode o `tempo.py` de novo: ele atualiza `frames` e `cartelas` e não toca nos planos. Os `f0`
   e os `f` das estações ficam velhos: refaça o passo 4 a 6 nas frases que mudaram.

## 11. Checklist do ritmo antes do render

Relógio e legenda
- [ ] `fps` 30 no `planos.json` e no `motion.json`; `frames` igual ao do `tempo.json`.
- [ ] 1ª cartela em f0; cartelas em ordem; uma linha, até 3 palavras e ~15 caracteres; nenhum nome ou número com a
      grafia da transcrição em vez da do roteiro.
- [ ] Cartelas de uma palavra entre ~45 e 65 % (PT-BR); as que fecham frase duram mais.

Planos e estações
- [ ] 2 a 3 planos por 10 s; nenhum acima de ~12 s; nenhum abaixo de ~0,7 s sem motivo.
- [ ] 5 a 6,5 estações por 10 s; nenhum trecho de mais de ~1,6 s sem chegada de câmera ou ação nova.
- [ ] Quadro 0 em ação, em close ou detalhe, com 2 a 3 estações nos primeiros 3 s.
- [ ] Revelação grande com o olhar antes: personagem olha e reage, depois a câmera mostra (1 ou 2 por vídeo).
- [ ] O gesto que volta (se o roteiro tem) é encenado com o mesmo enquadramento ou parecido nas duas pontas.
- [ ] O plano mais calmo está no ponto baixo ou na explicação; a escalada tem os planos e as fusões mais curtos.

Câmera
- [ ] Toda estação tem deriva diferente de 0 ou `ate` (exceções: subjetiva, ou plano movido por `SEGUE`).
- [ ] A última estação de cada plano está em movimento quando a fusão começa.
- [ ] Viagens de 6 a 40 q; nenhum giro de mais de 180° numa viagem só; mergulho de razão grande em degraus.
- [ ] Nenhum tremor fora de um impacto pedido pelo texto; zenital só sobre objeto.
- [ ] Rosto entre 40 e 60 % da altura; nada essencial na faixa de 68 a 73 %.

Transições e sincronia
- [ ] Fusões de 5 a 9 q (3 a 4 só na escalada, até 12 numa passagem temática); no máximo um corte seco à vista.
- [ ] Cada fusão termina entre ~6 q antes e o início da palavra-imagem; nenhuma cai no silêncio entre frases.
- [ ] Fusões casadas conferidas lado a lado; desenhos de `sobre` terminam antes da fusão de saída.
- [ ] `marcos` preenchidos; o vídeo acaba até 0,4 s depois da última palavra, sem fade.

Para os números do topo, cole isto num arquivo temporário e rode com o caminho do `planos.json` (lê o `tempo.json`
ao lado, se existir, e mostra as palavras faladas em cada fusão):

```python
import json, sys, os
pj = sys.argv[1]; d = json.load(open(pj)); P = d['planos']; fps = d.get('fps', 30); N = d['frames']; s = N / fps
tj = os.path.join(os.path.dirname(pj), 'tempo.json'); pal = json.load(open(tj))['palavras'] if os.path.exists(tj) else []
E = sum(len(p['estacoes']) for p in P)
print(f"{s:.1f} s · {len(P)} planos ({10*len(P)/s:.1f}/10 s) · {E} estações ({10*E/s:.1f}/10 s; alvo 5 a 6,5)")
for i, p in enumerate(P):
    f1 = P[i + 1]['f0'] if i + 1 < len(P) else N; ent = p.get('entrada', {})
    n = 0 if i == 0 or ent.get('tipo') == 'corte' else ent.get('quadros', 7); av = []
    if (f1 - p['f0']) / fps > 12: av.append('plano > 12 s')
    if n and not 3 <= n <= 12: av.append(f'fusão de {n} q')
    for a, b in zip(p['estacoes'], p['estacoes'][1:]):
        if abs(b['cam']['az'] - a['cam']['az']) > 180: av.append(f"giro > 180° em f{b['f']}")
    u = p['estacoes'][-1]
    if 'ate' not in u and u.get('deriva', 5) == 0: av.append('última estação parada: de propósito? SEGUE?')
    fala = ' '.join(w['p'] for w in pal if p['f0'] - n / 2 - 3 <= w['f_ini'] <= p['f0'] + n / 2 + 8)
    print(f"{p['id']:>4} f{p['f0']:>5} {(f1 - p['f0']) / fps:5.2f} s {len(p['estacoes'])} est. {n:>2} q « {fala} » {' · '.join(av)}")
C = d.get('cartelas', [])
print(f"cartelas {len(C)} · {sum(len(c['txt'].split()) == 1 for c in C) * 100 // max(1, len(C))} % de 1 palavra"
      f" · máx. {max((len(c['txt'].split()) for c in C), default=0)} palavras")
```

Na réplica aprovada ele dá 9 planos (2,3 por 10 s), 20 estações (5,1 por 10 s) e 69 % de cartelas de uma palavra;
no piloto `quebrar-o-passo`, 7 planos, 4,6 estações por 10 s (abaixo do alvo) e 63 %.
