# Imagem: traço, cor, luz, sombra, foco e acabamento

**Fontes:**
- Os 5 vídeos medidos com `pericia_quadros.py` (todos os quadros) e `pericia_imagem.py` (um par de quadros em resolução cheia no meio de cada tomada).
- A seção 2 de cada `a decupagem quadro a quadro de cada referência (não acompanha o pacote: refaça com o prompt Raio X)`.
- Larguras em escala de **1080 de largura**.
- As tabelas de receita (§4) e as razões detalhadas (§3) foram medidas no z0. As **regras do §0 valem nos 5** (cruzamento em `ESTUDO-ZELVA.md` §2.5).
- Pranchas do z0: `estudo/z0-TeyquR714aM/pranchas/recortes_1para1_4k.jpg` e `paletas.jpg`.

## 0. As regras que valem nos 5 vídeos

| Regra | Medida nos 5 |
|---|---|
| **Sombra nunca é preta:** azul-marinho, lilás, vinho ou azul-acinzentada. O preto só existe no traço | z3 (32,52,87), z2 (43,56,103), z4 "azul, lilás ou vinho", z1 lilás/azul, z0 índigo |
| **Sombra da pele no mesmo matiz,** mais escura | desvio de matiz −8 a +3°; sombra/luz 0,38–0,65 (z0 0,47/0,44/0,41 · z1 0,62/0,64/0,65 · z2 0,57/0,52/0,47 · z3 0,48/0,43/0,49 · z4 0,38/0,38/0,40) |
| **Luz quente atrás do assunto** (sol baixo, porta, janela, lanterna, holofote) | 50–70 % do tempo em z0, z2, z3, z4; z1 é noturno (65 %, tocha e lua) |
| **Toda fonte de luz tem halo:** bloom, cone e feixes volumétricos, contorno de luz (rim) | nos 5 |
| **Duas cores-base e um acento saturado** | z2 rosa-salmão × azul + ouro; z1 azul × coral + dourado; z3 azul + um acento quente por quadro |
| **Grade** | luz p50 0,40–0,52 · p95 0,69–0,78 · contraste 0,17–0,21 · saturação 0,40–0,57 (`comparacao.md`) |
| **Traço** quase preto, tingido pela cena; largura pelo tamanho na tela | mediana 3–5 px (p25 2,2–4, p75 3,6–6), medida na fonte 4K. Num arquivo 1080 comprimido o mesmo traço lê ~12 % mais grosso (z4: 5,6 contra 5,0): construa pelo número da 4K |
| **Sem grão, sem vinheta, sem papel** | grão 0,04 na fonte 4K (0,06 no arquivo 1080 comprimido); cantos/centro 0,91–1,02 |
| **Efeitos desenhados,** nunca filtro de pós | clarão em estrela, fumaça em fita ou nuvem, poeira, estilhaços, brilho em metal, ouro e bolha, suor |
| **A luz pode mudar dentro de uma tomada:** passagem de tempo, órbita que vira de âmbar para azul | z0 q2091–2099, z1 ciclo dia-noite em ~66 q, z4 fusões dia/noite |

## 1. O que a imagem é (em uma frase)

Desenho 2D de animação "ligne claire": **traço de pincel preto-quente de peso variável e pontas afinadas, cor
chapada com sombra de um só degrau (às vezes um degradê muito leve no rosto), cenário pintado simples que só ganha
profundidade pela câmera (perspectiva, paralaxe, desfoque)**. Sem grão, sem papel, sem hachura de máquina, sem
vinheta de pós. Desfoque de movimento leve, mais em objeto rápido que na câmera.

**Como a referência provavelmente foi feita:** vídeo gerado por IA (tipo Seedance/Kling) a partir de quadros-chave
desenhados, depois ampliado para 4K. Evidências: todo quadro é novo (só 0,5 % repetidos, nenhum desenho "em 2s"),
a câmera atravessa o cenário com paralaxe real em tomadas de até 17 s, e a 4K tem bordas macias de ampliação (o
traço não é vetorial). Isso importa porque o nosso caminho é outro (motor 3D com o elenco riggado): os números
abaixo são o alvo, qualquer que seja o caminho.

## 2. Traço

| Medida | Referência | No motor |
|---|---|---|
| Largura mediana (todas as tomadas) | **3,6 px** (p25 2,8, p75 5,0) | |
| Por tamanho de plano | plano aberto 2,0 a 3,0 px · médio 3,0 a 4,2 px · close 5,0 a 6,4 px · detalhe até 10 px | A largura acompanha o tamanho do objeto na tela, como num desenho: `w = clamp(k × altura_do_rosto_na_tela, 2, 7)`, com k ≈ 0,012 como ponto de partida (rosto de 450 px → 5,4 px), calibrado plano a plano com `pericia_imagem.py` até cair na faixa da coluna ao lado. Nunca largura fixa em pixels. |
| Cor | mediana RGB (18, 11, 10) = **#120B0A**, preto quente; vai a #030000 no miolo dos traços grossos | Linha #120B0A. Não use preto azulado nem cinza. |
| Peso | variável: engrossa no lado da sombra e nas curvas, afina nas pontas | Modular a largura pela face em sombra (+40 %) e afinar onde a linha termina. |
| Linhas internas | rugas, dobras de roupa, pelos de braço, sobrancelha: **traços curtos desenhados**, 2 a 4 px | Vêm da textura/arte do personagem, não de efeito de tela. |
| Hachura de máquina | **não existe** (a hachura que aparece é DESENHADA e localizada: rugas, barba, tábua, palha) | Desligar qualquer hachura procedural uniforme nos personagens e no cenário. |
| Cobertura de tinta | mediana 2,9 % da tela (0,6 % em planos de céu, 10 % em multidão) | Medir com `pericia_imagem.py` no nosso quadro. |

## 3. Luz e sombra

**Sombra própria = o mesmo matiz, mais fundo e mais saturado.** Razão sombra/luz por canal (R, G, B), medida em
pixels fora do traço, mediana das tomadas:

| Matiz | Luz (RGB) | Sombra (RGB) | Razão R G B | Leitura |
|---|---|---|---|---|
| Pele rosada (330°) | 230 133 150 | 117 73 88 | 0,51 0,50 0,55 | escurece por igual, puxa um fio para o ameixa |
| Pele/areia salmão (0°) | 239 162 126 | 87 58 44 | 0,43 0,43 0,37 | sombra mais saturada (o azul cai mais) |
| Mostarda/palha (30°) | 246 192 111 | 108 87 35 | 0,48 0,49 0,37 | vira marrom, nunca cinza |
| Azul (210°) | 129 155 198 | 38 47 76 | 0,35 0,37 0,44 | azul mais fundo e mais saturado |
| Lilás/roxo (240 a 300°) | ~137 120 150 | ~48 40 52 | ~0,37 | |

**Sombra projetada no cenário ao sol = bloco azul-índigo duro** sobre chão quente (medido no estudo anterior:
chão ao sol 99 89 68 → sombra 36 40 53). A pele do personagem **nunca** fica azul: só o chão e as paredes.

**Close:** a pele fica quase chapada (variação de 10 % no rosto inteiro); o volume vem do traço e de um blush.

No motor (`ink()` do `engine.js`), personagem: `litC = base × 1,08; shC = pow(base, 1,4) × 0,8` (ajuste 1, medido:
pele na luz 255 159 160 contra 252 151 162; na sombra 163 81 81 contra 181 83 91). Cenário: sombra projetada
multiplicada por um tom índigo (#3A4466 a ~70 %).

## 4. Cor e grade

| Medida (por quadro) | p10 | p50 | p90 |
|---|---|---|---|
| Luz média (0 a 1) | 0,24 | **0,41** | 0,55 |
| Saturação média (HSV) | 0,36 | **0,47** | 0,60 |
| Contraste (desvio da luz) | 0,15 | **0,20** | 0,25 |
| Calor (R − B médio) | −0,08 | **+0,05** | +0,20 |
| Preto (p5 da luz) | 0,00 | 0,08 | 0,21 |
| Branco (p95 da luz) | 0,55 | 0,74 | 0,84 |

Preto e branco quase nunca encostam: o p95 mediano é 0,74. Saturação alta, mas sem neon.

**Receita de cor por cena (uma cor de fundo grande, 20 a 66 % do quadro, + a pele + um complemento):**

| Cena (tipo) | Luz / sat / calor | Fundo dominante | Pele | Complemento |
|---|---|---|---|---|
| Pôr do sol, chegada da ameaça | 0,35 / 0,42 / +0,11 | índigo crepuscular #32344E | rosa #C48B9E / #C76C7B | marrom #825642 |
| Dia de lembrança (flashback) | 0,56 a 0,62 / 0,32 / +0,03 | céu claro lavado #A1BEE0 | salmão #F1A58D | branco #EFDED1 |
| Close de soco (rosto enche a tela) | 0,58 / 0,47 / +0,30 | a própria pele #C07488 | — | cabelo mostarda #A8832B |
| Montagem de tempo, dia | 0,54 / 0,25 / +0,05 | oliva #524F3C, branco #E6E1DD | — | céu #B0C8D4 |
| Montagem de tempo, noite | 0,12 / 0,77 / −0,13 | azul-marinho #0D2135 / #03111F | — | azul #113160 |
| Lugar de autoridade, dia | 0,41 a 0,49 / 0,50 / −0,05 | índigo jeans #384770 | pêssego #EFA78A | céu #83A7CB |
| Noite com janela acesa | 0,19 a 0,37 / 0,60 / −0,03 | marinho #171F35 / #192241 | — | laranja de lamparina #EE915C, #CB4E3B |
| Close de vilão (fundo de cor) | 0,30 a 0,42 / 0,55 / +0,15 | ameixa #784760 | rosa #EA838F | vermelho #EB6158 |
| Cidade ao meio-dia | 0,58 a 0,62 / 0,38 / +0,16 | areia pêssego #F0C0AC / #F4BEAA | — | céu #8DAEDA, azul #345B96 |
| Interior à noite, lampião | 0,26 a 0,32 / 0,47 / +0,17 | marrom-escuro #321F1B / #331F20 | — | âmbar #C3854A |
| Desfecho (mascote, festa) | 0,32 a 0,59 / 0,50 / −0,05 | rosa #F1CFD5 + cobalto #3870C3 | — | marinho de estádio #13172E, magenta #8C446A |

**Contraluz é a assinatura:** em 39 de 81 composições a fonte de luz aparece no quadro ou vem de trás do assunto
(sol no fundo, janela acesa, lampião). Por hora do dia: poente 24, dia 28, noite 29 composições. As sombras de
ambiente são sempre frias.

**Uma luz por cena e um salto de luz por corte:** cada corte seco troca de receita (dia ↔ noite, dourado ↔ azul).
Dentro de uma tomada contínua a luz muda só com motivo: passagem de tempo (mesmo quadro, luz trocada) ou uma órbita
que passa de uma fonte de luz para outra (§0).

## 5. Foco, desfoque e acabamento

- **Profundidade de campo rasa em close e plano médio:** o fundo vira mancha (no recorte 1:1 do céu não sobra
  nenhum detalhe). Nitidez p98/mediana dos blocos de 64 px chega a 400 nos closes e fica abaixo de 20 nos planos
  abertos (tudo nítido). No motor: DOF ligado em close/médio com o foco nos olhos; plano aberto nítido.
- **Primeiro plano desfocado** passando perto da lente (mão, ombro, aba de chapéu, cerca) em boa parte dos planos
  (contagem na `decupagem.md`).
- **Desfoque de movimento leve.** Medido pela nitidez do centro de cada quadro contra a dos 24 vizinhos da mesma
  tomada: parada ou devagar 1,00; 20 a 40 px/q 0,99; 40 a 80 px/q 0,98; chicote (> 80 px/q) **0,96**. A câmera
  quase não borra; o borrão forte aparece em **objeto** que passa rápido (o chapéu na noite, no recorte 1:1). No
  motor: motion blur de câmera fraco (só acima de ~40 px/q, curto) e borrão por objeto quando houver.
- **Sem grão:** o desvio do passa-alta em áreas lisas é 0,04 nível de 255 (não há ruído nenhum) e não se correlaciona
  entre quadros. **Desligue o grão** do motor.
- **Sem vinheta de pós:** a razão cantos/centro média é 0,89 e varia com a luz da cena (0,2 na noite, 2,2 num
  contraluz). O escurecimento vem da luz pintada, não de máscara.
- **Céu quase chapado** com degradê muito leve e disco de sol macio (um pouco de brilho é permitido).
- **Sem textura de papel ou de pincel nas áreas lisas:** os recortes 1:1 mostram cor lisa.

## 6. Desenho dos personagens (o que a medida diz)

- Pele sempre rosada ou salmão (matizes 330° e 0°), com blush redondo nas bochechas dos jovens.
- Proporções de caricatura: cabeça pequena e corpo grande (adultos durões) ou cabeça grande (criança, mascote).
- Olhos: pontos pretos sob pálpebra pesada (expressão neutra e seca) ou brancos lilás quando assustados.
- Detalhes desenhados à mão no próprio personagem: sardas pontilhadas, barba por fazer em traços curtos, pelos do
  braço, rugas em feixes de 3 a 6 traços.
- O elenco aprovado do projeto ("Variação A", Seu Dirceu, Bia, prefeito Américo, Dona Zuleide) já segue essa
  linguagem: o motor tem de **preservar** a arte dele (textura chapada), nunca redesenhar.
