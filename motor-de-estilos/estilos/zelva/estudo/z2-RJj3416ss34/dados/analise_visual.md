# Perícia visual quadro a quadro: Zelva, "[fala original]" (RJj3416ss34)

*Vertical 1080×1920 (fonte de checagem: AV1 2160×3840), 24 fps, 2404 quadros, 100,17 s. Feita em 2026-12-15.*

**Como ler.** "q412" é o quadro 412 (q = t × 24). Os tempos usam vírgula decimal. "px/q" é a velocidade da câmera em pixels por quadro, na largura de 1080, reconstruída de `quadros.csv` pela fórmula v ≈ hypot(dx, dy) + |escala_pct| × 5,4 + |rot_grau| × 10. "+" quer dizer push (aproxima) e "−" quer dizer recuo.

**Fontes**:
- as 41 pranchas de 60 quadros (`pranchas60/p_001…p_041`), todas lidas;
- `quadros.csv`, `medidas.json`, `planos.json` e `planos.md`, `imagem.json`, `transcricao.json`, `legenda.json` e `som_saida.txt`;
- folhas de contato extraídas por mim em `/private/tmp/claude-501/s/984110479370/scratchpad/visual_z2/*.jpg` (chk_60, neighbor_mouth, sam_cu_368, boy_1040, march_602, march_legs, runner_1760, neighbor_run, trans_A–D, fx_A–B, messenger, river_approach, sam_face_max, glow_max, wink, whistle, trio, sam_1455, sam_2198, miner_walk, hat_check, proportions).

**Limites do estimador de câmera**:
- **Chicote com borrão:** o borrão faz o estimador ler baixo (≈0–80 px/q quando o olho vê um chicote).
- **Personagem dominando o quadro:** quando o personagem ocupa quase tudo (risadas, corredor, cavaleiro), o estimador lê 0 com resíduo alto.

Nesses trechos a câmera é descrita pelo que se vê nas pranchas e marcada **incerto** quando a magnitude não dá para medir.

**Nomes**:
- "Sam" é o dono da loja: a narração o chama assim em q898.
- "escavador/minerador" é o barbudo de boné azul. O mesmo desenho reaparece no rio, no saloon e no fim.
- "vizinho" é o ruivo de camisa laranja ("A neighbor yells", q860).

---

## 0 · DECUPAGEM

**Critério de composição.** Cada linha é um enquadramento que o espectador lê como "uma imagem nova". Ela começa no movimento ou na transição que a traz e vai até o quadro antes da próxima chegada. As 78 composições são contíguas e cobrem q0–q2403.

A coluna "tomada" usa as 46 tomadas de `planos.md`. O detector de cortes juntou dentro de uma tomada várias composições ligadas por chicote ou por crash zoom.

| # | tomada | de–até (s · quadros) | fala que cai nela | tamanho | ângulo | o que se vê (1º plano) | luz | como a câmera CHEGA (quadros) |
|---|---|---|---|---|---|---|---|---|
| 1 | T01 | 0,00–1,71 s · q0–q40 (41 q) | [fala original] | PP | normal | Sam (dono da loja, cartola) baixa a cabeça de perfil-para-cima até encarar a câmera e sorri de olhos meio fechados; atrás, parede azul com pás penduradas · centralizada | INT loja · sol da janela em faixa rosa diagonal, sombra azul | já começa em movimento: tilt+push que freia (q1–19, 19 q) e segura q20–40 · **movimento contínuo**, 19 q |
| 2 | T01–T02 | 1,71–3,50 s · q41–q83 (43 q) | [fala original] | PG | normal | fachada "GENERAL STORE"; Sam pequeno atrás do balcão visto pela porta; o escavador (barba, boné azul, língua de fora) entra no canto direito — **1º plano:** escavador nítido à direita (q72–83) | EXT dia · paredes rosa ao sol, sombras azuis | recuo contínuo atravessando a porta (corte falso em q65), 37 q (q41–77), freia em 8 q · **atravessa porta**, 37 q |
| 3 | T02 | 3,50–4,58 s · q84–q109 (26 q) | to dig. His | PM | normal | escavador curvado cavando buracos vazios, língua de fora, olhando para a lente; loja ao fundo · centralizada | EXT dia · sol baixo, sombra azul longa | chicote de empurrar: acelera 9 q (7→245 px/q, pico q93) e freia 11 q (q94–107) · **movimento contínuo**, 24 q |
| 4 | T02 | 4,58–4,96 s · q110–q118 (9 q) | store | PC | normal | porta da loja; o rosto do escavador passa raspando a lente — **1º plano:** rosto do escavador desfocado/grande passando (q114–116) | EXT dia | travelling lateral+push passando pelo rosto dele (q110–116, 7 q), para em 2 q · **movimento contínuo**, 7 q |
| 5 | T02 | 4,96–6,00 s · q119–q143 (25 q) | [fala original] | inserto | normal | bateias (pratos de garimpo) penduradas na parede azul; brilho em estrela num deles | INT loja · faixa rosa diagonal | empurra atravessando a porta (q119–121 a 193 px/q) e segue até frear (q122–136, ~15 q) · **atravessa porta**, 18 q |
| 6 | T02 | 6,00–6,79 s · q144–q162 (19 q) | and pickaxes | inserto | normal | prateleira de picaretas; faixa de sol rosa cortando a parede azul | INT loja · sol da janela | pan lateral 12 q (pico 111 em q151), freia 7 q · **movimento contínuo**, 12 q |
| 7 | T02 | 6,79–8,88 s · q163–q212 (50 q) | [fala original] | PM | normal | Sam sentado atrás do balcão, entediado, bico de assobio, olhando para cima; mãos no balcão · centralizada | INT loja · sol da janela, sombra azul | recuo+pan 17 q (pico 98), freia até 0 em q180; segura 33 q · **movimento contínuo**, 17 q |
| 8 | T03–T05 | 8,88–11,33 s · q213–q271 (59 q) | [fala original] | PC | normal | três moradores espiando pela vidraça (padeiro de bigode e touca, velho de barba e chapéu-coco, mulher de óculos e lenço) — **1º plano:** moldura da janela · centralizada | EXT/vidro · vidro rosa, moldura azul, névoa no canto | chicote lateral com borrão (q213–223, ~11 q); deriva 3–4 px/q que morre até 1 · **chicote c/ borrão**, 11 q |
| 9 | T05–T06 | 11,33–12,88 s · q272–q308 (37 q) | [fala original] | PM | normal | Sam de volta ao balcão, sorriso de canto, olhos para o lado · centralizada | INT loja | chicote de volta com borrão (q272–287, 16 q), freia 112→8 em 5 q · **chicote c/ borrão**, 16 q |
| 10 | T06 | 12,88–14,71 s · q309–q352 (44 q) | [fala original] | PD (detalhe) | normal | mão de Sam desliza do balcão para o bolso do colete · centralizada | INT loja | push+tilt para baixo: acelera 10 q, mantém ~7, freia 9 (pico 57) · **movimento contínuo**, 26 q |
| 11 | T06 | 14,71–17,25 s · q353–q413 (61 q) | [fala original] | PP | normal | Sam sorrindo com a garrafinha de ouro em pó na mão em primeiro plano; brilho na garrafa — **1º plano:** garrafa e mão nítidas embaixo · centralizada | INT loja | tilt para cima 17 q (pico 114), depois deriva 1–6 px/q · **movimento contínuo**, 17 q |
| 12 | T07 | 17,25–18,00 s · q414–q431 (18 q) | [fala original], | PM | normal | o minerador barbudo (mesmo desenho do escavador do início) parado de frente, à beira do rio; montanhas, pinheiros, cabana · centralizada | EXT rio · dia claro, céu azul | corte seco (q414) · **corte seco**, 0 q |
| 13 | T07–T08 | 18,00–19,58 s · q432–q469 (38 q) | [fala original], | PG | plongée | saloon escuro: o minerador (mesmo desenho do escavador) entra pela porta e anda até o balcão; dois velhos numa mesa ao fundo | INT saloon · contraluz da porta, facho de luz com poeira | recuo 3 q (q432–434, 32→116 px/q) + troca de fundo atrás do personagem (q435); segue recuando para dentro do saloon q436–447 (paredes escuras entram pelas bordas; o estimador lê 1–2 px/q, magnitude incerta), quadro estável q448–462, aproxima q463–469 · **corte casado / fusão por forma**, 16 q |
| 14 | T08 | 19,58–20,67 s · q470–q495 (26 q) | customers have started paying | PM | sobre o ombro | Sam atrás do balcão; prateleiras de uísque; costas do minerador em 1º plano à esquerda — **1º plano:** costas do minerador (nítidas) | INT saloon · fundo azul escuro, poeira | chicote lateral (q469–477, pico 183) e freia em 6 q · **chicote c/ borrão**, 8 q |
| 15 | T08 | 20,67–21,25 s · q496–q509 (14 q) | for whiskey | PD (detalhe) | POV | Sam serve uísque no copo; as mãos peludas do minerador sobre o balcão — **1º plano:** mãos do minerador | INT saloon · contraluz quente | push+pan que acelera 7 q (12→142) e PARA SECO em q503 · **crash zoom / para seco**, 7 q |
| 16 | T08–T09 | 21,25–22,08 s · q510–q529 (20 q) | with something | PD (detalhe) | zenital | câmera gira (rolagem 18°) até ficar de cima: mãos do minerador, pepitas de ouro sobre o balcão, garrafa e a mão de Sam — **1º plano:** mãos | INT saloon | rolagem + empurrar (q510–522, ~13 q) · **rolagem**, 13 q |
| 17 | T09 | 22,08–22,54 s · q530–q540 (11 q) | that is | detalhe | zenital | uma pepita sobre a madeira · centralizada | INT saloon | empurra acelerando 11 q (5→113) e para seco em q539 · **crash zoom / para seco**, 11 q |
| 18 | T10 | 22,54–22,71 s · q541–q544 (4 q) | — | PD (detalhe) | plongée | a pepita no balcão em 3/4 · centralizada | INT saloon | corte com borrão de movimento (q541) · **corte c/ borrão**, 1 q |
| 19 | T10 | 22,71–23,58 s · q545–q565 (21 q) | definitely not | PD (detalhe) | plongée | a mão de Sam entra e pega a pepita; garrafa de uísque — **1º plano:** dedo do minerador em 1º plano à direita | INT saloon | recuo 16 q (17→63 px/q) que para seco em q561 · **movimento contínuo**, 16 q |
| 20 | T10 | 23,58–24,62 s · q566–q590 (25 q) | money. | PP | normal | Sam ergue a pepita até o rosto e arreganha um sorriso banguela de olhos arregalados — **1º plano:** pepita nítida, rosto desfocado (q589–590) · centralizada | INT saloon · fundo de garrafas desfocado | tilt para cima 13 q + push 10 q (pico 90), entra no corte em alta · **movimento contínuo**, 23 q |
| 21 | T11 | 24,62–24,88 s · q591–q596 (6 q) | One | inserto | frontal | textura macro de pó de ouro preenchendo o quadro · centralizada | — | corte casado moeda→pó de ouro (q591) · **corte casado / fusão por forma**, 0 q |
| 22 | T12 | 24,88–25,12 s · q597–q602 (6 q) | morning, | PD (detalhe) | normal | a garrafa cheia de ouro nas mãos de Sam — **1º plano:** garrafa · centralizada | INT porta escura | corte casado: sai de dentro do ouro (q597) · **corte casado / fusão por forma**, 0 q |
| 23 | T12 | 25,12–27,42 s · q603–q657 (55 q) | [fala original], | PG | normal | Sam marcha para fora da loja "STORE" em direção à câmera, casaco esvoaçando; para no meio da rua e se agacha · centralizada | EXT dia · sol baixo, sombras azuis longas em diagonal | recuo acompanhando-o: salta 134 px em 1 q (q603) e mantém 11–35 px/q por 42 q; freia 3 q (q644–646) · **movimento contínuo**, 44 q |
| 24 | T12–T14 | 27,42–28,46 s · q658–q682 (25 q) | [fala original] | PM | contra-plongée | Sam de pé erguendo a garrafa contra o céu, sorriso · centralizada | EXT dia · céu azul | crash zoom 7 q (27→131) que para seco em q665 · **crash zoom / para seco**, 7 q |
| 25 | T14–T15 | 28,46–29,42 s · q683–q705 (23 q) | and yells, | PP | normal | Sam inspira, bochechas estufadas, olhos espremidos (antecipação) · centralizada | EXT dia | push 6 q (21→188) que para seco em q690 · **crash zoom / para seco**, 6 q |
| 26 | T15 | 29,42–29,96 s · q706–q718 (13 q) | Gold! | PPP | normal | grito: boca escancarada, língua, olhos arregalados, cabelo eriçado; tremor de câmera · centralizada | EXT dia | troca de pose seca no mesmo enquadramento (q705→706), tremor 4–18 px · **troca de pose seca**, 0 q |
| 27 | T16–T17 | 29,96–30,92 s · q719–q741 (23 q) | Gold! | PP | contra-plongée | a mão erguendo a garrafa de ouro contra a loja e o céu — **1º plano:** mão+garrafa (assunto) · centralizada | EXT dia | chicote de tilt para cima (q718–723, 6 q) · **chicote c/ borrão**, 6 q |
| 28 | T17 | 30,92–33,25 s · q742–q797 (56 q) | [fala original] | PG | normal | Sam no meio da rua gritando de braços abertos; moradores surgindo nas laterais · centralizada | EXT dia · sombras longas | recuo 14 q (109→31) que para seco em q756; segura 42 q · **movimento contínuo**, 14 q |
| 29 | T17 | 33,25–33,88 s · q798–q812 (15 q) | The whole | PM | contra-plongée | travelling em arco passando por Sam até o velho de barba branca e gorro, gargalhando — **1º plano:** Sam passa em 1º plano (q803) | EXT dia · céu rosa no horizonte | arco lateral acelerando 11 q (46→129) e parando seco em q809 · **movimento contínuo**, 11 q |
| 30 | T17 | 33,88–34,17 s · q813–q819 (7 q) | — | PM | normal | o minerador barbudo gargalhando | EXT dia | pan 6 q (pico 121), para seco · **movimento contínuo**, 6 q |
| 31 | T17 | 34,17–34,92 s · q820–q837 (18 q) | town laughs | PM | normal | o velho de óculos e chapéu-coco gargalhando · centralizada | EXT dia | pan 10 q (pico 82), para seco · **movimento contínuo**, 10 q |
| 32 | T17 | 34,92–35,58 s · q838–q853 (16 q) | at him. | PM | normal | o padeiro rindo com a mão na barriga; a mulher de óculos entra à direita — **1º plano:** punho do padeiro (q840–842) · centralizada | EXT dia · multidão em silhueta azul | pan curto ~6 q (estimador não lê; resíduo 45) + ajuste de 51 px em q849 · **movimento contínuo**, 6 q |
| 33 | T18 | 35,58–37,00 s · q854–q887 (34 q) | A neighbor yells, | PP | contra-plongée | o vizinho (cabelo laranja espetado, camisa laranja) gargalhando de cabeça para trás; gotinhas brancas voando · centralizada | EXT · céu rosa | corte seco (q854) · **corte seco**, 0 q |
| 34 | T19 | 37,00–37,33 s · q888–q895 (8 q) | — | PP | normal | o vizinho baixa a cabeça para a lente, sorriso banguela · centralizada | EXT · céu rosa | troca de pose seca (q887→888) · **troca de pose seca**, 0 q |
| 35 | T20 | 37,33–37,96 s · q896–q910 (15 q) | Sam! | PP | normal | o vizinho grita "Sam!" com a mão em concha — **1º plano:** mão em concha · centralizada | EXT · céu rosa | troca de pose seca (q895→896) · **troca de pose seca**, 0 q |
| 36 | T20 | 37,96–39,46 s · q911–q946 (36 q) | [fala original] | PM | normal | o vizinho apontando com o polegar para a avó (gorro branco, xale de pele, coxa de frango); multidão atrás | EXT · céu rosa | recuo-chicote 6 q (49→218→131) que para seco em q917 · **crash zoom / para seco**, 6 q |
| 37 | T20 | 39,46–42,38 s · q947–q1016 (70 q) | [fala original] | PP | normal | a avó: dente de ouro com brilho em estrela, morde a coxa de frango e mastiga de bochecha cheia — **1º plano:** mão do vizinho passando desfocada (q953–955) · centralizada | EXT · céu rosa | push 13 q em sino (15→199→7) com a mão do vizinho cruzando a lente · **movimento contínuo**, 13 q |
| 38 | T20–T22 | 42,38–42,83 s · q1017–q1027 (11 q) | — | PM | normal | Sam segurando a garrafa (só de passagem), fundo borrado | EXT · sombra azul | chicote com borrão (q1017–1022, ~6 q) · **chicote c/ borrão**, 6 q |
| 39 | T23 | 42,83–45,21 s · q1028–q1084 (57 q) | Mister, | PM | normal | o menino de boina laranja, mãos juntas, tímido; levanta os olhos e pergunta · centralizada | EXT · céu rosa, multidão atrás | chicote com borrão (q1028); push lento + salto de 30 px em q1057 · **chicote c/ borrão**, 2 q |
| 40 | T23–T25 | 45,21–46,83 s · q1085–q1123 (39 q) | [fala original] He | PM | sobre o ombro | por trás da boina do menino, Sam de baixo para cima com a garrafa, multidão ao fundo; estende a palma — **1º plano:** boina do menino (escura) | EXT · céu rosa | chicote com borrão (q1085–1091, 7 q); depois 0 px/q por 30 q · **chicote c/ borrão**, 7 q |
| 41 | T26–T27 | 46,83–47,71 s · q1124–q1144 (21 q) | [fala original] | PD (detalhe) | normal | mãos: a garrafa inclina sobre a palma aberta, a rolha salta · centralizada | EXT | crash zoom em degraus de 2 q (q1124, q1126, q1128) e freia 4 q (93→17) · **crash zoom / para seco**, 8 q |
| 42 | T27 | 47,71–48,96 s · q1145–q1174 (30 q) | gold dust pours | PD (detalhe) | normal | o fio de ouro cai da garrafa na palma · centralizada | EXT | tilt para baixo em sino 15 q (4→50→4) · **movimento contínuo**, 15 q |
| 43 | T28 | 48,96–50,46 s · q1175–q1210 (36 q) | [fala original] | inserto | plongée | palma cheia de ouro, fio caindo, purpurina flutuando; fundo desfocado · centralizada | EXT | corte seco (q1175) · **corte seco**, 0 q |
| 44 | T28 | 50,46–51,54 s · q1211–q1236 (26 q) | [fala original] | PM | normal | Sam com o ouro na palma e a garrafa; multidão e mastros de navio atrás · centralizada | EXT · céu rosa | recuo+tilt 13 q (salto 162 px em q1215, freia 113→0) · **movimento contínuo**, 13 q |
| 45 | T28 | 51,54–54,62 s · q1237–q1310 (74 q) | [fala original] News | PGG | plongée | aérea: multidão em roda na praça, telhados, baía com veleiros; título "1848 / SAN FRANCISCO"; névoa nos cantos — **1º plano:** névoa nos cantos inferiores | EXT · sol baixo, céu rosa, névoa branca | grua+recuo 38 q (acelera 3, mantém ~7, freia ~23) · **grua**, 38 q |
| 46 | T29 | 54,62–55,42 s · q1311–q1329 (19 q) | crawls | PP | contra-plongée | o mensageiro (cabelo comprido, bigode, olhos fechados) ergue um papel; cabeça do cavalo entra — **1º plano:** cabeça do cavalo desfocada (q1325–1329) · centralizada | EXT · céu azul→rosa, fundo desfocado | corte seco (q1311) · **corte seco**, 0 q |
| 47 | T29 | 55,42–56,33 s · q1330–q1351 (22 q) | [fala original] | PC | contra-plongée | o mensageiro montado no meio da rua, papel no alto · centralizada | EXT · sombras azuis | afastamento (estimador lê 0; o cavalo entra pela frente) · **movimento contínuo**, 8 q |
| 48 | T29 | 56,33–58,12 s · q1352–q1394 (43 q) | [fala original] | PM | contra-plongée | a câmera gira em volta do cavaleiro (frente→perfil→costas) e ele se afasta pela rua · centralizada | EXT · fundo desfocado | órbita ~40 q (incerto: o estimador lê 0 px/q) · **órbita**, 40 q |
| 49 | T29–T30 | 58,12–60,21 s · q1395–q1444 (50 q) | [fala original] | PM | normal | grupo de moradores de braços cruzados, sem se mexer (vizinho, avó, velhos) · centralizada | EXT · céu azul | chicote com borrão (q1395–1401, 7 q) e push 3–6 px/q · **chicote c/ borrão**, 7 q |
| 50 | T30–T31 | 60,21–62,12 s · q1445–q1490 (46 q) | [fala original] | PM | normal | Sam com o ouro brilhando na palma e a garrafa na outra mão · centralizada | EXT · parede azul na sombra | chicote com borrão (q1445–1453, 9 q) · **chicote c/ borrão**, 9 q |
| 51 | T31 | 62,12–63,29 s · q1491–q1518 (28 q) | [fala original] | PP | normal | Sam e a garrafa grande em 1º plano — **1º plano:** garrafa | EXT | push+pan em sino 10 q (31→60→13) · **movimento contínuo**, 10 q |
| 52 | T31–T32 | 63,29–64,08 s · q1519–q1537 (19 q) | is the | PM | normal | Sam de novo com o ouro brilhando · centralizada | EXT | recuo em sino 10 q (15→66→4) · **movimento contínuo**, 10 q |
| 53 | T32–T34 | 64,08–64,50 s · q1538–q1547 (10 q) | proof. | inserto | frontal | mergulho no monte de ouro → textura → esfera dourada com estrela de luz — **1º plano:** ouro (assunto) · centralizada | — | crash zoom 3 q (42→172) + corte casado na textura (q1545) · **corte casado / fusão por forma**, 10 q |
| 54 | T34 | 64,50–65,38 s · q1548–q1568 (21 q) | Upriver, | PG | normal | a esfera de ouro encolhe sobre o rio cintilante; garimpeiros ao longe; pinheiros e montanhas · centralizada | EXT rio · céu rosa, perspectiva aérea | recuo da esfera 10 q (esfera encolhe) · **movimento contínuo**, 10 q |
| 55 | T34 | 65,38–66,46 s · q1569–q1594 (26 q) | men are digging gold | PM | normal | o minerador dentro do rio cata ouro com uma colher de cozinha · centralizada | EXT rio | avanço sobre a água 12 q (paralaxe; estimador lê 1–5) + push 9 q · **movimento contínuo**, 21 q |
| 56 | T34–T35 | 66,46–68,12 s · q1595–q1634 (40 q) | [fala original], | PPP | normal | rosto do minerador com a colher e a pepita na frente da boca; os olhos arregalam — **1º plano:** colher com pepita · centralizada | EXT rio | crash zoom 9 q (pico 278 em q1601) · **crash zoom / para seco**, 9 q |
| 57 | T35–T36 | 68,12–69,58 s · q1635–q1669 (35 q) | [fala original] | PG | plongée | margem do rio com garimpeiros agachados; a câmera corre pela margem | EXT rio · dia claro | push no rosto + fusão "derretida" (q1638) para a margem; travelling 20 q a 20–34 px/q · **corte casado / fusão por forma**, 25 q |
| 58 | T36 | 69,58–70,12 s · q1670–q1682 (13 q) | [fala original] | PG | normal | a loja "STORE" no fim da estrada de terra laranja; Sam na porta | EXT · dia | push 3 q (38) e chegada suave · **movimento contínuo**, 3 q |
| 59 | T36 | 70,12–70,75 s · q1683–q1697 (15 q) | is | PM | normal | Sam de braços abertos na frente da loja, sorriso largo · centralizada | EXT · sol | push que entra a 142 e freia até 23 em 15 q · **movimento contínuo**, 15 q |
| 60 | T36–T37 | 70,75–71,04 s · q1698–q1704 (7 q) | his. | detalhe | frontal | o sorriso de Sam em close extremo (dentes) · centralizada | EXT | crash zoom 3 q (145–155) · **crash zoom / para seco**, 3 q |
| 61 | T38 | 71,04–73,00 s · q1705–q1751 (47 q) | [fala original] | PP | normal | o vizinho gargalhando, multidão atrás · centralizada | EXT · céu azul | corte casado com borrão (sorriso→risada, q1705) · **corte casado / fusão por forma**, 1 q |
| 62 | T39–T40 | 73,00–75,42 s · q1752–q1809 (58 q) | [fala original] | PM | contra-plongée | homem de camisa listrada começa a correr para a lente; o boné voa; fundo desfocado · centralizada | EXT · sombras azuis | chicote com borrão (q1752–1756, 5 q); câmera recua junto (estimador lê 0) · **chicote c/ borrão**, 5 q |
| 63 | T40 | 75,42–76,83 s · q1810–q1843 (34 q) | [fala original] | PG | normal | rua comprida com a multidão correndo para a câmera — **1º plano:** corredores desfocados cruzando | EXT · sol baixo, sombras longas | o corredor atravessa a lente (q1808–1810) · **movimento contínuo**, 3 q |
| 64 | T40–T41 | 76,83–79,04 s · q1844–q1896 (53 q) | [fala original] Within | PM | normal | o vizinho correndo com a avó debaixo do braço; depois língua de fora, olhos arregalados · centralizada | EXT · fundo desfocado | push rápido com borrão (q1844–1846) · **crash zoom / para seco**, 3 q |
| 65 | T42 | 79,04–80,96 s · q1897–q1942 (46 q) | [fala original], | PG | normal | rua vazia; um papel atravessa o chão levado pelo vento; navios ao fundo | EXT · céu azul, sombras longas | chicote com borrão (q1897–1900) + pan 5 q (77→12) · **chicote c/ borrão**, 16 q |
| 66 | T42 | 80,96–82,50 s · q1943–q1979 (37 q) | [fala original] | PG | plongée | fila de gente com sacos na porta da "GENERAL STORE" | EXT · sol | chicote com borrão (q1943–1958) · **chicote c/ borrão**, 16 q |
| 67 | T42 | 82,50–84,17 s · q1980–q2019 (40 q) | [fala original] | PM | sobre o ombro | Sam atrás do balcão segurando bateia "$15"; pilha de bateias "$0.20"; braço do cliente em 1º plano — **1º plano:** braço do cliente; pessoas desfocadas · centralizada | EXT · sombra azul na porta | voo para dentro da fila 24 q (acelera 6, mantém ~7, freia ~9) · **movimento contínuo**, 24 q |
| 68 | T42 | 84,17–84,75 s · q2020–q2033 (14 q) | They | PD (detalhe) | plongée | a bateia "$15" e o braço do cliente despejando ouro — **1º plano:** braço do cliente | EXT | crash zoom 4 q (22→174) que para seco · **crash zoom / para seco**, 4 q |
| 69 | T42 | 84,75–86,46 s · q2034–q2074 (41 q) | pay $15 for | PP | normal | Sam aponta o "$15" na bateia; moedas caindo no balcão — **1º plano:** bateia (assunto) · centralizada | EXT | push/tilt 6 q (73→21) · **movimento contínuo**, 6 q |
| 70 | T42 | 86,46–88,17 s · q2075–q2115 (41 q) | [fala original] | PD (detalhe) | normal | pilha de bateias com "$0.20" flutuando e etiqueta de preço balançando — **1º plano:** etiqueta · centralizada | EXT | chicote lateral 13 q (pico 178) · **chicote c/ borrão**, 13 q |
| 71 | T42 | 88,17–90,42 s · q2116–q2169 (54 q) | [fala original] | PD (detalhe) | normal | Sam empilha moedas; a coluna cresce e surge "x75" — **1º plano:** moedas | EXT · fundo desfocado | pan curto (63) e truck lento 9–13 px/q · **movimento contínuo**, 3 q |
| 72 | T42 | 90,42–92,92 s · q2170–q2229 (60 q) | [fala original] [fala original] | PM | normal | Sam de sorriso convencido · centralizada | EXT · porta da loja | truck lateral que acelera 22 q (10→120) e freia 6 q · **movimento contínuo**, 29 q |
| 73 | T42 | 92,92–94,08 s · q2230–q2257 (28 q) | first millionaire. | PG | normal | Sam atrás do balcão coberto de barras de ouro, fachada "GENERAL STORE" — **1º plano:** barras de ouro · centralizada | EXT · sol | recuo 28 q (pico 72) com freada longa (~21 q); as barras sobem em 1º plano · **movimento contínuo**, 28 q |
| 74 | T42–T44 | 94,08–94,38 s · q2258–q2264 (7 q) | — | PP | normal | zoom em degraus no rosto de Sam que vira o rosto triste do minerador · centralizada | EXT | crash zoom em degraus (q2259, q2261) + borrão (q2263) · **corte casado / fusão por forma**, 7 q |
| 75 | T44 | 94,38–95,25 s · q2265–q2285 (21 q) | The real | PM | normal | o minerador triste no rio segurando a bateia vazia · centralizada | EXT rio · dia claro | recuo 6 q (63→130→7) · **movimento contínuo**, 6 q |
| 76 | T44 | 95,25–96,12 s · q2286–q2306 (21 q) | gold wasn't in | PD (detalhe) | plongée | a bateia vazia pingando água · centralizada | EXT rio | tilt para baixo em sino 14 q (4→95→9) · **movimento contínuo**, 14 q |
| 77 | T44–T46 | 96,12–96,54 s · q2307–q2316 (10 q) | the river. | PD (detalhe) | plongée | mergulho no fundo da bateia (desfocado) que vira a bateia de Sam · centralizada | — | push 5 q + fusão por desfoque (q2312–2315) · **corte casado / fusão por forma**, 10 q |
| 78 | T46 | 96,54–100,17 s · q2317–q2403 (87 q) | [fala original] | PM | normal | Sam na loja segurando a bateia; parede de pás; termina em close com piscadela — **1º plano:** bateia (assunto) · centralizada | INT loja · faixa rosa diagonal, fundo desfocado no fim | recuo 10 q (132→4) e push lento 3–14 px/q até o fim · **movimento contínuo**, 10 q |

### CONTAGENS

**Composições: 78** em 2404 q. A duração média é de 30,8 q (1,28 s) e a mediana de 26 q (1,08 s).
- A mais curta tem 4 q: #18, q541–544.
- A mais longa tem 87 q: #78, q2317–2403.

Para comparar, `planos.md` dá 46 tomadas, com mediana de 1,73 s.

**Por tamanho (nº · quadros · % do tempo)**

| tamanho | nº | quadros | % tempo |
|---|---|---|---|
| PM | 27 | 925 | 38,5 % |
| PP | 14 | 442 | 18,4 % |
| PG | 11 | 406 | 16,9 % |
| PD (detalhe de mão/objeto) | 13 | 300 | 12,5 % |
| inserto (objeto/textura sem gente) | 5 | 96 | 4,0 % |
| PC | 3 | 90 | 3,7 % |
| PGG | 1 | 74 | 3,1 % |
| PPP | 2 | 53 | 2,2 % |
| detalhe extremo (pepita, dentes) | 2 | 18 | 0,7 % |

Fechados (PP + PPP + PD + detalhe + inserto) somam **37,8 %** do tempo. Abertos (PG + PGG) somam **20,0 %**. O PM sozinho fica com 38,5 %.

**Por ângulo (nº · % tempo)**

| ângulo | nº | % tempo |
|---|---|---|
| normal (altura dos olhos) | 51 | 70,8 % |
| plongée | 10 | 12,1 % |
| contra-plongée | 8 | 9,9 % |
| sobre o ombro | 3 | 4,4 % |
| zenital | 2 | 1,3 % |
| frontal abstrato (textura/transição) | 3 | 1,0 % |
| POV | 1 | 0,6 % |

O contra-plongée aparece nos momentos de poder ou deboche:
- a garrafa erguida, #24 e #27;
- o vizinho rindo, #33;
- o mensageiro, #46–48;
- o corredor, #62.

O plongée aparece no saloon, no balcão, na praça aérea, na margem do rio, na fila e na bateia vazia.

**Primeiro plano ocupado: 22 composições, 31,2 % do tempo.** Só conta um objeto ou personagem entre a câmera e o assunto. Não conta o próprio assunto em close.
- **Nítido:**
  - o escavador (#2) e as costas do minerador (#14);
  - as mãos do minerador (#15, #16) e o dedo dele (#19);
  - a pepita (#20) e a garrafa (#11, #51);
  - Sam passando (#29) e o punho do padeiro (#32);
  - a boina do menino (#40) e a colher (#56);
  - o braço do cliente (#67, #68), as moedas (#71) e as barras de ouro (#73);
  - a moldura da janela (#8).
- **Desfocado ou passando rente à lente:**
  - o rosto do escavador, q114–116;
  - a mão do vizinho, q953–955;
  - a cabeça do cavalo, q1325–1329;
  - corredores cruzando, q1808–1810;
  - névoa nos cantos, #45.

**Centralizadas: 55 de 78, 72,6 % do tempo.** O assunto fica no eixo vertical do quadro. As não centralizadas são:
- passagens de câmera;
- PGs de cenário: fachada, aérea, rua vazia, fila, margem;
- os sobre o ombro, que põem o assunto num terço.

**POV ou sobre o ombro de mão/objeto: 5.** Não há arma no vídeo.
- #14: costas do minerador.
- #15: mãos do minerador sobre o balcão, o POV dele.
- #40: boina do menino.
- #67 e #68: braço do cliente.

**Tempo médio entre composições:** 30,8 q (1,28 s). Contando só as 8 mudanças sem movimento de câmera, o intervalo médio é de ≈ 300 q (12,5 s): 4 cortes secos, 3 trocas de pose e 1 corte com borrão.

**Catálogo de transições: 77 mudanças de composição, tipo → vezes → quadros típicos**

| tipo de chegada | vezes | duração da chegada (mediana, faixa) | exemplos |
|---|---|---|---|
| movimento contínuo (o próprio movimento troca o quadro: push, recuo, pan, tilt, truck) | 33 | 13 q (3–44) | q309–334, q603–646, q1647–1666, q2170–2198 |
| chicote com borrão de movimento (corte escondido no borrão) | 13 | 8 q (2–16) | q213–223, q272–287, q470–477, q1017–1028, q1085–1091, q1395–1401, q1445–1453, q1752–1756, q1897–1912, q1943–1958, q2075–2088 |
| crash zoom curto que para seco | 10 | 6,5 q (3–11) | q496–502, q530–538, q658–664, q684–689, q911–916, q1124–1131, q1595–1603, q1698–1704, q1844–1846, q2020–2023 |
| fusão por forma ou objeto (match/morph, troca de fundo) | 8 | 8,5 q (0–25) | q432–436, q591, q597, q1538–1547, q1635–1639, q1700–1706, q2258–2264, q2307–2317 |
| corte seco | 4 | 0 | q414, q854, q1175, q1311 |
| troca de pose seca no mesmo enquadramento (sem intervalos) | 3 | 0 | q705→706, q887→888, q895→896 |
| atravessar porta (passagem 3D por uma abertura) | 2 | 18–37 q | q41–77 (o detector marca um corte falso em q65), q119–121 |
| rolagem para zenital | 1 | 13 q | q510–522 (≈18°) |
| corte com borrão | 1 | 1 q | q541 |
| grua aérea | 1 | 38 q | q1237–1274 |
| órbita em volta do cavaleiro | 1 | ≈40 q, **incerto** (o estimador lê 0) | q1352–1394 |

**Texto na imagem.** Só legenda e texto que pertence ao mundo. Não há card gráfico.
- **Placas:**
  - "GENERAL STORE" (letras rosa sobre tábua) em q66–100 e q1959–2003, voltando no PG final das barras, q2230–2257;
  - "STORE" na loja rosa de celeiro em q603–800 e q1676–1690.
- **Título 1848:** "1848 / SAN FRANCISCO" em serifa didone branca condensada, composto dentro da aérea. Aparece em q1252, fica parado e sai por cortina em q1296–1307.
- **Preços:**
  - "$15" na bateia de Sam, q2004–2074;
  - "$0.20" e uma etiqueta de preço balançando, q1997–2115;
  - "x75" sobre a coluna de moedas, q2144–2169.
- **Rótulos de uísque:** ilegíveis, q470–590.
- **Legenda queimada:** 190 cartelas, 88,6 % dos quadros, com 1 ou 2 palavras cada e duração mediana de 0,208 s.
  - Estilo: sans arredondada bold em mostarda RGB (215, 174, 18) com contorno preto.
  - Posição: centro em y = 0,826 da altura, 75 px de altura.
  - Entra cerca de 0,068 s depois do início da palavra.

**Luz por hora do dia (composições · % do tempo)**

| luz | nº | % tempo | evidência |
|---|---|---|---|
| EXT rua/praça/fachada: sol baixo, sombras azuis longas, céu azul que fica rosa no horizonte | 52 | 69,6 % | q603–797, q1897–1942 |
| INT loja: sol da janela numa faixa rosa diagonal na parede azul | 8 | 15,1 % | q0–212, q2317–2403 |
| EXT rio: dia claro, céu azul, montanhas com perspectiva aérea | 7 | 7,6 % | q414–431, q1548–1634, q2265–2306 |
| INT saloon: escuro, contraluz da porta, facho com poeira | 8 | 6,6 % | luz média 0,316 em q436–469; mínimo do vídeo 0,263 em q461 |
| abstrato dourado (textura/esfera/desfoque) | 3 | 1,1 % | q591–596: luz 0,697, sat 0,753, calor 0,679 |

- **Noite:** 0 %.
- **Hora real do dia:** **incerta**. O sol baixo combina com manhã ou fim de tarde. A narração diz "One morning" em q593, e a luz não muda entre a "manhã" e o resto.

**Fichas resumidas** (detalhe nas seções 3 e 4)
- **Personagens:**
  - **Sam:** cartola, cabelo preto encaracolado, sobrecasaca verde, colete preto, olhos meio fechados.
  - **Escavador/minerador:** barba castanha enorme, boné azul, xadrez azul, suspensórios, calça cáqui remendada.
  - **Vizinho:** cabelo laranja espetado, cabeça quadrada rosa, camisa laranja, banguela.
  - **Avó:** touca branca, rugas, um dente de ouro, xale de pele, vestido azul.
  - **Menino:** boina laranja, sardas, camisa roxa, suspensórios.
  - **Padeiro:** touca de chef, bigodão, avental.
  - **Mulher:** cabelo preto cacheado, lenço, óculos redondos.
  - **Velho de chapéu-coco:** óculos, barba branca longa.
  - **Velho de gorro:** barba branca, suéter azul.
  - **Mensageiro:** cabelo comprido, bigode, casaco cáqui, cavalo marrom.
  - **Corredor listrado:** careca, bigode, boné de marinheiro.
  - Figurantes: careca roxo, mulher de penteado alto azul.
- **Cenários:**
  1. loja por dentro: parede azul de tábuas com pás, bateias e picaretas;
  2. fachada "GENERAL STORE";
  3. loja "STORE" em celeiro rosa, com caixotes laranja;
  4. saloon escuro;
  5. rio, versão A: água azul, mata, cabana;
  6. rio, versão B: pastel, pinheiros, névoa;
  7. rua e praça com multidão;
  8. aérea de San Francisco com a baía e veleiros;
  9. rua vazia com mastros;
  10. margem de cascalho vista de cima, com estrada até a loja.

---

## 1 · CÂMERA

Números de `medidas.json`:
- velocidade p50 2,4 px/q, p90 59,3, p99 149,3;
- tempo parada 31,0 %, em deriva 31,1 %, em movimento 37,9 %.

Em `planos.md`, a mediana de um "move" é de 6 q, com pico em 0,475 do trecho e pico mediano de 75 px/q.

### 1.1 Prancha a prancha (60 q cada)

| prancha | quadros | o que a câmera faz (px/q) |
|---|---|---|
| P01 | q0–59 | Começa em movimento: tilt+push em Sam q1–17 a 7–35 px/q (+) e freia em q17–19. Parada q20–40 (0). Recuo atravessando a porta a partir de q41, crescendo de 5 a 70 px/q (−) |
| P02 | q60–119 | O recuo chega ao pico de 160 em q68, ao passar pela porta (corte falso do detector em q65), e freia em q69–77 (136→16). Parada q78–83. **Chicote de push** q84–107: acelera 7→245 até q93 e freia exponencialmente (123, 52, 46, 22, 18, 14, 13, 9, 7, 5). Passa pelo rosto do escavador q110–116 (14→157); q119 a 241 |
| P03 | q120–179 | Atravessa a porta q120–121 (193, 174). Push q123–140 com pico de 155 em q132, freando até 7 em q138. Pan em S nas picaretas q143–155 (até 111 em q151). Recuo+pan q163–179 (98 em q167) que morre em 7 |
| P04 | q180–239 | **Parada total 33 q** (q180–212, 0 px/q, com o assobio animado). Chicote com borrão q213–222 (leituras irregulares de 14 a 143). Deriva de push de 3–4 px/q até o fim |
| P05 | q240–299 | Deriva 4→1 px/q até q272. Chicote de volta q273–286 (33, 89, 169, …, 112, 81, 58, 29, 8). Parada q287–299 |
| P06 | q300–359 | Parada até q308. **Push+tilt em sino** q309–333 (6→57→6, platô de 52–57 em q318–324). Parada q334–352. Tilt para cima começando em q353 (20→114) |
| P07 | q360–419 | Freia de 98 a 3 em q360–370. Deriva lenta de push de 2–6 px/q por 43 q (q370–413). Corte seco em q414. Tremor pequeno de 3–9 px no minerador do rio |
| P08 | q420–479 | Tremor 3–9 até q431. Recuo q432–434 (32, 40, 96, 116). Troca de fundo em q435. q436–468 lê 1–2 px/q, mas nas pranchas a câmera recua para dentro do saloon (q436–447, magnitude **incerta**) e depois fica estável. Chicote q469–477 (35, **183**, 135, 101, 105, 68, 39, 22) |
| P09 | q480–539 | Deriva de push de 3–4. **Push que acelera e para seco:** q496–502 (12→142), q503 = 3. Rolagem para zenital q510–522 (leituras isoladas de 24 a 116, rotação de ≈18°). Push acelerando q527–538 (5→113) que para seco em q539 |
| P10 | q540–599 | Corte com borrão em q541. Recuo q545–560 (26→63) que **para seco** em q561. Tilt+push q566–588 (103→41, reacelera até 90 e entra no corte em alta). Fusões casadas em q591 e q597 |
| P11 | q600–659 | **Salto de 135 px em q603**, depois recuo constante de 11–35 px/q por 42 q acompanhando a marcha. Freia em 3 q (q644–646). Parada q647–657 enquanto Sam se agacha. O crash zoom começa em q658 |
| P12 | q660–719 | Crash zoom em degraus q658–664 (27, 41, 54, 46, 87, 49, **131**) e parada seca em q665. Push q684–689 (21→188), seco em q690. **Tremor** q700–717 (oscila de 3 a 23 px). q718: 146 (início do chicote de tilt) |
| P13 | q720–779 | Chicote de tilt q718–723 que para em q724. Deriva de 1–5. Recuo q742–755 (111→31) que **para seco** em q756. Parada q756–797 (1 px/q) |
| P14 | q780–839 | Parada. **Arco** q798–808 (46→129) que para seco em q809. Dois pans curtos de "passeio pela multidão", q813–818 e q820–829 (até 121 e 82), cada um parando seco |
| P15 | q840–899 | Praticamente parada (0–3): o vizinho gargalhando é animação pura. Ajuste de 51 px em q849 |
| P16 | q900–959 | Parada. **Recuo-chicote** q911–916 (49, 172, **218**, 171, 130, 131), seco em q917. Deriva de 3–4. **Push em sino** q947–959 (15→199→7, ≈6 q subindo e 5 descendo) |
| P17 | q960–1019 | Parada q960–979. Recuo lentíssimo de 2–9 px/q q980–1005, enquanto a avó mastiga. Chicote com borrão q1017–1019: o estimador lê só 23–30, mas o borrão é visível |
| P18 | q1020–1079 | Salto de 83 em q1032 (fim do chicote). Parada de 1–3. Salto de push de 30 px em q1057, junto com a piscada do menino |
| P19 | q1080–1139 | Chicote com borrão q1085–1091 (o estimador lê ≤ 23). **Parada de 36 q** (q1092–1127). Crash zoom em degraus q1124–1131: montagem em q1124 e q1128, freada 93→17 |
| P20 | q1140–1199 | **Tilt em sino** q1145–1159 (4, 18, 26, 35, 41, 45, 48, **50**, 45, 43, 38, 36, 25, 18, 4), simétrico. Parada de 40 q no inserto do ouro |
| P21 | q1200–1259 | Parada. Salto de 163 em q1215, depois recuo q1218–1223 (113→4). Parada. **Grua** a partir de q1237 (5, 39, 86, 128), com 3 q lendo ≈1 em q1241–1243 (**incerto**) e depois 115–120 até q1249, freando |
| P22 | q1260–1319 | **Freada longa da grua**, 24→2 em q1260–1273 (≈20 q no total). Parada de 37 q com o título 1848. Corte em q1311. Pequeno ajuste de 13–34 no mensageiro (q1312–1316) |
| P23 | q1320–1379 | O estimador lê 0–2 o tempo todo. As pranchas mostram o afastamento até o cavaleiro e a órbita em volta dele: **incerto** em magnitude |
| P24 | q1380–1439 | Lê 0 até q1401 (órbita e saída do cavaleiro, **incerto**). Fim do chicote em q1402 (54). Deriva de push de 3–6 px/q por 43 q |
| P25 | q1440–1499 | Chicote com borrão q1445–1453 (lê 48 e 70). Parada de 1–3 sob o brilho dourado. Push em sino q1491–1500 (31→60→13) |
| P26 | q1500–1559 | Parada. **Recuo em sino** q1519–1527 (15→66→4). Crash zoom q1535–1540 (42, 80, **172**) que mergulha no ouro. Leituras soltas em q1541–1547 (textura e esfera). A esfera encolhe com a câmera quase parada |
| P27 | q1560–1619 | Quase parada (1–6) até q1585: o avanço sobre a água é paralaxe, e o estimador não pega. Push q1586–1594 (≈13–28). **O crash zoom mais rápido do vídeo:** q1601 = **278**, depois 186, 90, 27, 11, 4. Para em q1607 |
| P28 | q1620–1679 | Deriva de 2–3. Fusão "derretida" q1635–1638 (28, 47, 103, 37). **Travelling pela margem** q1647–1666, de 34 a 5 px/q em freada lenta. Push curto em q1673–1675 |
| P29 | q1680–1739 | **Entra a 142 em q1683** e freia até 23 em 14 q, com Sam de braços abertos. Crash zoom q1698–1700 (145, 146, 155). Fusão com borrão q1701–1706. Deriva de push de 7–23 na risada do vizinho |
| P30 | q1740–1799 | Push de 10–38 até q1751. Chicote em q1752 (73). Depois lê **0** enquanto o corredor vem para a lente: a câmera provavelmente recua junto, **incerto** |
| P31 | q1800–1859 | Lê 0–2: a multidão correndo e o vizinho correndo dominam o quadro, **incerto** |
| P32 | q1860–1919 | Lê 0–1 até q1895. Chicote em q1896 (70). Pan na rua vazia q1907–1912 (77, 66, 42, 40, 12) que freia |
| P33 | q1920–1979 | Parada. Chicote q1943–1958 (4→70, …, 126, 49). Quase parada de 1–3 sobre a fila |
| P34 | q1980–2039 | **Voo para dentro** q1980–1985 (5→89), montagem em q1986–1988, depois 117 freando até 9 em q2003. Deriva de 3–5. Crash zoom q2020–2023 (22, 80, 166, **174**) **seco** em q2024. Push/tilt q2034–2039 (73→21) |
| P35 | q2040–2099 | Parada de 1–2 por 35 q. Chicote lateral em 2 tempos: q2075–2079 (11→178) e q2081–2087 (136, 116, 118, 84, 120, 84, 39) |
| P36 | q2100–2159 | Parada. Pan curto em q2115–2116 (26, 63). **Truck lento** de 10–13 px/q a partir de q2143 |
| P37 | q2160–2219 | **Truck com aceleração longa** q2160–2192 (9→120 em 33 q) e freada curta (120→31 em 5 q). Para em q2198. Parada |
| P38 | q2220–2279 | **Recuo** q2229–2256 (4→72→4), com freada de ≈21 q enquanto as barras de ouro sobem. Degraus em q2258–2261 (27, 126, 61). Recuo q2265–2270 (63, 130, 109, 126, 32, 7), com oscilação |
| P39 | q2280–2339 | **Tilt em sino** q2286–2299 (4→95→9). Push para o desfoque q2307–2311 (8→66). **Recuo de entrada** q2318 = 132, freando até 4 em q2327. Push lento de 7–14 |
| P40–41 | q2340–2403 | **Push lento e contínuo de 2–7 px/q até o último quadro**, sobre o close de Sam com piscadela |

### 1.2 Padrões de curva

Medi 36 movimentos selecionados à mão. Aceleração = quadros até ≥ 80 % do pico. Sustentação = quadros em ≥ 80 % do pico. Freada = quadros do último ≥ 80 % até v ≤ 4.

| medida | mediana | p25 | p75 |
|---|---|---|---|
| aceleração | **4 q** | 2 | 8 |
| sustentação | **3 q** | 1 | 6 |
| freada | **4,5 q** | 0 | 9 |

Numa varredura automática (v > 4 com pico > 20, cortes excluídos), N = 67 trechos:
- aceleração mediana 3 q, freada mediana 2 q, duração mediana 7 q;
- pico mediano 103 px/q.

**Cinco formas de curva**:
1. **Sino simétrico**, curto e "de explicação": q947–959 (15→199→7), q1145–1159 (4→50→4), q1491–1500, q1519–1527, q2286–2299 (4→95→9). Sobe em 5–8 q e desce em 4–6 q. Aparece em tilts para seguir um objeto: o ouro caindo, a bateia pingando.
2. **Entra no pico e só freia** (o corte esconde a aceleração): q603 (135→34 em 1 q), q1215–1223 (163, 113→4), q1683 (142→23 em 14 q), q1989 (117→9 em 14 q), q2318 (132→4 em 9 q). A freada é exponencial, com razão de ≈0,5–0,8 por quadro.
3. **Acelera e para seco** (freada = 0): q496–502 (12→142, depois 3), q527–538 (5→113, depois 2), q545–560, q798–808, q1979–1985, q2018–2023 (22→174, depois 1), q2075–2079 (11→178, depois 1). É o crash zoom ou arco que "bate" no enquadramento.
4. **Freada longa** (grua, recuo de revelação): q1244–1273, com o pico de 120 sustentado por ≈7 q e freada de ≈20 q até 2; q2230–2256, freada de ≈21 q; q1647–1666, travelling que decai de 34 a 5 em 20 q.
5. **Aceleração longa e freada curta**: o truck q2144–2197, com 49 q de aceleração (10→120) e 5 q de freada.

**Chicote** (whip):
- Pico de 139 a 278 px/q: q93 = 245, q218 = 143, q275 = 169, q470 = 183, q913 = 218, q1601 = 278, q2079 = 178.
- Duração total de 5 a 16 q, com borrão de movimento visível em 2–6 q (folhas trans_A–D).
- No meio do borrão está o corte: o quadro novo aparece já borrado e assenta em 3–6 q.
- Exemplos: q213–223, q272–287, q1017–1028, q1085–1091, q1395–1401, q1445–1453, q1752–1756, q1897–1912, q1943–1958.

**Como a câmera pousa** (os 67 trechos automáticos):
- **22 param seco.** O último quadro passa de 25 px/q e o seguinte fica abaixo de 4. Os pousos mais nítidos são q503, q539, q561, q589, q665, q690, q756, q809, q917, q1986, q2024 e q2080. **Não há ease-out: o enquadramento "bate" e trava.**
- **30 pousam suave**, com ease-out exponencial (ex.: q93→q107: 245, 123, 52, 46, 22, 18, 14, 13, 9, 7, 5).
- **15 terminam numa transição** (corte, chicote ou fusão).
- **Só 10 de 67 têm reversão ou overshoot** depois do pouso: q84–104, q2265–2270 (63, 130, 109, 126, 32, 7) e q2318–2327. O overshoot não é regra.
- **Depois do pouso a câmera "respira".** Em boa parte dos planos segurados ela continua derivando de 1 a 6 px/q por 20–45 q: q223–265 (3–4), q370–413 (2–6), q478–495 (3–4), q920–946 (3–4), q1403–1444 (3–6), q2328–2403 (2–14).
- **Paradas totais (0 px/q) só quando o personagem carrega a ação**: q180–212 (assobio), q840–910 (risada e grito do vizinho), q960–979 (avó), q1092–1127 (menino pergunta), q1160–1214 (ouro na palma), q1274–1310 (título).
- **Tremor de câmera só no grito**: q700–717, 3–23 px, e um tremor leve no minerador do rio, q420–431, 3–9 px.

---

## 2 · LUZ, SOMBRA E EFEITOS

### 2.1 Esquema de luz
- **Duotone fixo.** Superfície ao sol é **rosa/salmão**, superfície na sombra é **azul**. As cores medidas em `imagem.json`:
  - luz: #F6878B;
  - azuis de parede e sombra: #335CAC e #4F6AA9;
  - sombras projetadas: RGB (43, 56, 103), (54, 74, 128) e (64, 86, 145).
  
  O vídeo não usa preto nem cinza neutro para sombra. Exemplos: a parede da loja em q0–212, a rua em q603–797 e a fila em q1943–1979.
- **Sol baixo e lateral** em todos os exteriores:
  - sombras azuis longas em diagonal no chão (q603–646, q742–797, q1897–1942);
  - céu azul que esquenta para rosa no horizonte (q854–946 e q1311–1394 usam céu rosa de fundo).
- **Luz motivada por janela ou porta**:
  - na loja, uma faixa rosa diagonal corta a parede azul (q0–212, q2317–2403);
  - no saloon, contraluz da porta com facho de luz e poeira (q436–480). É o trecho mais escuro: luz média 0,316 e mínimo do vídeo de 0,263 em q461.
- **Números globais** (`medidas.json`):
  - luz p50 0,523, saturação p50 0,459;
  - vinheta média 1,048, ou seja, **praticamente sem vinheta**;
  - grão com desvio-padrão 0,04, ou seja, quase limpo.
- **Saltos de brilho** (variação da luz média acima de 0,06 entre quadros vizinhos):
  - **q591**, mergulho no ouro: 0,553→0,702, calor 0,67;
  - **q1543–1544**, esfera de ouro: 0,44→0,729;
  - q722–723, o tilt mostra o céu: 0,487→0,659;
  - q2263, quadro borrado da fusão;
  - fora esses, os saltos coincidem com corte ou chicote (q65, q277, q414, q1024, q1087, q1311, q1640, q1755, q2315).
- **Momentos de cor extrema**:
  - **o quadro mais claro do vídeo é q1545** (0,765), na esfera dourada;
  - **o mais saturado e quente é a textura de ouro q591–596** (sat 0,753, calor 0,679, contra a mediana de 0,459 do vídeo).

  O ouro é o único acento quente-saturado fora do rosa: #E69E2F e #EEC33E em T11. Um laranja #E74E2E aparece em T18, a camisa e o cabelo do vizinho.

### 2.2 Sombra no personagem
- Cel-shading de 2 tons: o lado iluminado em rosa ou cor local, o lado da sombra em azul sobre pele e roupa. Exemplos: Sam em q1220 e q1456, o vizinho em q1850.
- Blush rosa aerografado nas bochechas e no nariz de quase todos (sam_face_max, boy_1040).
- Linha de tinta preta (≈#181B15) com espessura mediana de ≈5 px a 1080. A linha engrossa nos contornos externos e afina nas rugas e no cabelo.

### 2.3 Catálogo de efeitos (com quadros)

| efeito | onde | observação |
|---|---|---|
| brilho em estrela de 4 pontas | bateia q134–144, garrafa q392–396, dente de ouro q976–980 | o brilho aparece e some em ≈4–10 q, sempre num objeto de ouro ou metal |
| textura de purpurina dourada (mídia mista, quase fotográfica) | garrafa (q351–413, q597–602), fio de pó (q1145–1210), palma, monte de ouro | contrasta com o resto, que é chapado |
| partículas de purpurina flutuando | q1176–1199 | em volta do fio de ouro, no inserto |
| halo e bloom dourado com raios | palma de Sam q1455–1490, monte q1538 | o fundo continua chapado; só o ouro brilha |
| esfera dourada com estrela de luz e lens flare | q1546–1557 | a esfera encolhe sobre o rio, q1548–1557 |
| cintilação na água | q1548–1575 | pontos brancos no rio |
| névoa nos cantos inferiores | aérea q1260–1310 | moldura de névoa branca na grua |
| título dentro da cena, com saída por cortina | "1848 / SAN FRANCISCO" q1252–1307 (sai em q1296–1307) | serifa didone branca condensada; único texto "editorial" |
| gotinhas brancas (lágrima ou cuspe de riso) | q854–860 | traços brancos curtos em volta da cabeça do vizinho |
| desfoque de profundidade (DoF) | q589–590 (pepita nítida, rosto mole), q1175–1210, q1311–1330, q1780–1809, q1850+, q2116–2190, q2380–2403 | usado em close de objeto e em fundo de corrida |
| borrão de movimento | todos os chicotes (q213–223, q272–287, q470–477, q1017–1028, q1085–1091, q1395–1401, q1445–1453, q1752–1756, q1897–1912, q1943–1958, q2075–2087) | borrão direcional, 2–6 q por chicote |
| desfoque como ponte de fusão | q1700–1706, q2258–2264 (q2263 todo borrado), q2307–2317 | "mergulha" num objeto desfocado e sai em outro |
| tremor de câmera | q700–717 | só no grito |
| movimento secundário de objetos | casaco esvoaçando q603–646, rolha saltando q1136–1139, boné voando q1775–1789, papel no vento q1917–1927, etiqueta balançando q2105–2114, moedas quicando q2040, água pingando q2290–2306, cabelo eriçado q706–718 | ver seção 4 |

**Ausentes.** Não há glow nem bloom no cenário, vinheta, flicker, granulação forte, aberração cromática, letterbox ou noite. Também não há luz de vela, nem mesmo no saloon. O "efeito" fica concentrado no ouro.

---

## 3 · CENÁRIOS

### 3.1 Profundidade: 3D de verdade ou camadas?

A maioria dos movimentos é **3D com paralaxe real**: o primeiro plano anda mais rápido que o fundo e o resíduo local sobe. O resíduo mediano do vídeo é 6,71. Nas fases "+paralaxe" de `planos.md` ele fica entre 8 e 56. Provas visuais:
- **Passagem pela porta** q41–77: a moldura cresce e sai pelas bordas, e o interior fica para trás. O detector lê isso como corte em q65, mas é um movimento só.
- **Grua aérea** q1237–1274: telhados, praça e mastros se deslocam em velocidades diferentes, e a névoa dos cantos acompanha.
- **Travelling pela margem** q1647–1666: o cascalho do primeiro plano corre mais que o rio.
- **Voo para dentro da fila** q1980–2003: as pessoas desfocadas do primeiro plano passam rente.
- **Truck** q2143–2199 e **marcha** q603–646: a loja recua mais devagar que o chão e as sombras.

Há também **trocas de fundo 2D**, em que o personagem fica e o cenário troca:
- q432–436: o minerador anda e o fundo passa do rio ou deserto ao saloon;
- q1635–1639: o rosto "derrete" na margem.

Elas funcionam como fusões, não como câmera.

**Camadas.** Em geral são três: personagem nítido, meio-plano com figurantes ou objetos, e fundo chapado. O fundo só desfoca nos closes de objeto e nas corridas (ver 2.3). Nos PG o fundo fica nítido até o horizonte, com perspectiva aérea: as montanhas clareiam e azulam no rio B, q1548–1594.

### 3.2 Textura e acabamento
- **Tábuas** (loja, fachada, saloon, celeiro): textura de pincel e hachura de linha preta fina, seguindo o veio.
- **Chão de terra**: rosa com salpicado (ruído de pontos) e sombras azuis chapadas por cima.
- **Céu**: chapado com degradê suave do azul para o rosa, sem nuvens desenhadas nas pranchas. **Incerto** se há nuvens fora dos trechos vistos.
- **Mídia mista**: só o ouro (garrafa, pó, pepita, barras, moedas) tem textura quase fotográfica de purpurina. Todo o resto é ilustração chapada.

### 3.3 Fichas de cenário

| cenário | quadros | o que tem | luz | escala e enquadramento típico |
|---|---|---|---|---|
| Loja por dentro (azul) | q0–40, q119–212, q272–413, q2317–2403 | parede de tábuas azuis com pás, bateias e picaretas penduradas em fileira; balcão de madeira; vidraça | faixa de sol rosa diagonal vinda da janela | PP e PM de Sam; insertos de ferramentas |
| Fachada "GENERAL STORE" | q41–118, q1943–2033, q2230–2257 | fachada de tábuas rosa, porta escura, placa; chão de terra | sol baixo | PG frontal; plongée na fila |
| Loja "STORE" (celeiro rosa) | q603–797, q1670–1697 | celeiro de tábuas claras, placa rosa, caixotes laranja à direita, prédios azuis ao lado | sombras azuis longas | PG frontal e simétrico; Sam no eixo |
| Rua e praça | q742–1236, q1311–1537, q1683–1942 | prédios em silhueta azul, multidão, mastros de navio ao fundo (q1211–1236, q1897–1942) | céu rosa no horizonte | PM de reação; PG de multidão |
| Aérea de San Francisco | q1237–1310 | praça com multidão em roda, telhados, baía com veleiros, névoa | sol baixo | PGG em plongée, com o título 1848 |
| Saloon | q432–602 | balcão, prateleiras de uísque (rótulos ilegíveis), mesa com dois velhos, porta clara | escuro, contraluz e poeira | PG em plongée; PM sobre o ombro; PD e zenital no balcão |
| Rio A | q414–431, q2265–2306 | água azul, mata, montanhas, cabana | dia claro | PM frontal do minerador |
| Rio B (pastel) | q1548–1634 | rio cintilante, pinheiros, montanhas enevoadas, garimpeiros ao longe | dia claro, perspectiva aérea | PG; PM; PPP |
| Margem de cascalho | q1635–1669 | garimpeiros agachados vistos de cima; estrada laranja até a loja | dia claro | PG em plongée e travelling |
| Rua vazia | q1897–1942 | rua deserta, papel no vento, mastros | céu azul | PG |

**Escala.** A cidade é baixa, de 1 ou 2 andares (silhuetas em q742–797 e q1897–1942). Os PG põem o personagem pequeno, com ≈20–35 % da altura do quadro (q636, q780), e centralizado. Não dá para medir a escala do personagem contra a porta, porque ele está à frente dela (**incerto**).

---

## 4 · PERSONAGENS

### 4.1 Fichas

| personagem | aparece | desenho | proporção (aprox.) |
|---|---|---|---|
| **Sam** (protagonista, dono da loja) | quase todo o vídeo | cartola preta; cabelo preto encaracolado com textura verde-escura e cachos laterais; barba por fazer em pontinhos; olhos amendoados **meio fechados**, pupila pequena e olheira; nariz longo em uma linha; blush rosa; sobrecasaca verde, colete preto, camisa branca, calça cinza | ≈1:6–7 cabeças (corpo inteiro em q636 e q780). Cartoon semi-realista, o mais "bonito" do elenco |
| Escavador/minerador | q41–118, q414–590, q813–819, q1569–1634, q2265–2285 | barba castanha enorme; boné azul; camisa xadrez azul; suspensórios; braços rosa peludos; calça cáqui com remendos; nariz vermelho bulboso; língua de fora em q93–116 | ≈1:5 (q436–447) |
| Vizinho | q854–946, q1395–1444, q1705–1751, q1844–1896 | cabelo laranja espetado; cabeça quadrada rosa; bochechas com círculo vermelho; nariz vermelho; banguela; camisa laranja; suspensórios; calça marrom remendada | ≈1:4. Traço **mais grosso e gráfico** que o de Sam (q1850) |
| Avó | q911–1016, q1100, q1395–1444, q1844–1896 | touca branca; muitas rugas; olhos caídos; nariz bulboso; **um dente de ouro**; xale de pele; vestido azul; coxa de frango | ≈1:4 |
| Menino | q1028–1123 | boina laranja; franja em cuia; olhos redondos e arregalados com pupila mínima; sardas; camisa roxa; suspensórios; bermuda cáqui | ≈1:3,5–4 (q1040) |
| Padeiro | q213–271, q838–853 | touca de chef; bigodão; avental | **incerto** |
| Mulher de óculos | q213–271, q838–853 | cabelo preto cacheado; lenço azul; óculos redondos | **incerto** |
| Velho de chapéu-coco | q213–271, q820–837 | chapéu-coco; óculos; barba branca longa; nariz laranja | **incerto** |
| Velho de gorro | q798–812 | gorro de tricô; barba branca; suéter azul | **incerto** |
| Mensageiro e cavalo | q1311–1394 | cabelo preto comprido; bigode; casaco cáqui; bolsa a tiracolo; olhos fechados de cansaço; cavalo marrom | ≈1:6 (q1340) |
| Corredor listrado | q1752–1843 | careca; bigode; boné de marinheiro; camisa de listras azuis e brancas | **incerto** |
| Figurantes | multidões | careca roxo; mulher de penteado alto azul; homens de chapéu | variados |

**Estilo misto dentro do elenco.** Sam e o mensageiro são semi-realistas. O vizinho, o menino e a avó são caricatos, de cabeça grande. Alguns figurantes têm acabamento quase pintado (q1040, q1850). A linha preta e o duotone rosa/azul unificam tudo.

**Continuidade de figurino.** Sam usa cartola em todas as cenas de exterior e da loja (q1025, q1100, q760, q1220, q1456), mas **aparece sem cartola no saloon, q470–590** (q580: cabelo cacheado à mostra). Não dá para afirmar se é intencional, por estar num interior, ou se é um erro de geração: **incerto**.

### 4.2 Expressões e poses (com quadros)
- **Sam, sorriso convencido de olhos meio fechados.** É a expressão-assinatura: abre em q0–40, depois volta em q272–308, q368–413, q1211–1236, q1455–1490, q2170–2229 e q2317–2403. O sorriso fica de canto, as pálpebras a meio mastro, a sobrancelha sobe de leve em q394–402.
- **Sam, tédio e assobio** (q180–212): olhar para cima, boca em bico "o", cabeça quase parada.
- **Sam, ganância** (q579–590): olhos arregalados, sorriso banguela, a pepita na frente do rosto.
- **Sam, antecipação e grito:** bochechas estufadas e olhos espremidos em q683–705, depois boca escancarada, língua, olhos arregalados e cabelo eriçado em q706–718.
- **Sam, boas-vindas** (q1683–1697): braços abertos e sorriso largo. No fim (q2386–2403) faz uma **piscadela**.
- **Trio na janela** (q224–271): cara fechada. A mulher franze a sobrancelha de q248 em diante.
- **Multidão gargalhando:** velho de gorro (q798–812), minerador (q813–819), velho de chapéu-coco (q820–837), padeiro de mão na barriga (q838–853).
- **Vizinho:**
  - gargalhada de cabeça para trás em q854–887;
  - sorriso banguela para a lente em q888–895;
  - grito com a mão em concha em q896–910;
  - polegar apontando para a avó em q911–946;
  - de novo gargalhando em q1705–1751;
  - língua de fora e olhos arregalados correndo em q1872–1896.
- **Avó:** emburrada em q960–979; mordida e mastigação de bochecha cheia em q1003–1016.
- **Menino:** tímido, mãos juntas e cabeça baixa; levanta os olhos e pergunta em q1028–1084.
- **Grupo de braços cruzados, indiferente** (q1402–1444).
- **Minerador:**
  - zangado na entrada do saloon;
  - sorriso de olhos arregalados com a colher em q1619–1634;
  - triste com a bateia vazia em q2264–2299.
- **Mensageiro:** olhos fechados de exaustão, braço erguido com o papel, q1311–1351.

### 4.3 Animação (contagens de quadros)

**"Em dois" nos planos parados.** A coluna `dif` alterna entre quadro novo e quadro repetido em:
- q181–212, o assobio;
- q288–308, Sam convencido;
- q897–909, o grito do vizinho;
- q961–979, a avó;
- q1099–1121, o menino perguntando.

Nas ações grandes a animação passa a ser **em um**: marcha, corrida, despejo de ouro, crash zooms. A fração de quadros repetidos no vídeo inteiro é só **5,2 %**, porque a câmera quase sempre deriva e "quebra" a repetição.

**Troca de pose seca, sem intervalos.** A pose muda de um quadro para o outro:
- a garrafa surge na mão de q350 para q351;
- o grito, de q705 para q706–707;
- o vizinho baixa a cabeça, de q887 para q888;
- a mão vira concha, de q895 para q896;
- a boca fecha, de q905 para q906.

**Antecipação.**
- Sam se agacha por 12 q (q646–657) antes de saltar de pé (q658–664).
- Ele estufa as bochechas por 23 q (q683–705) antes do grito (q706).

**Overshoot de personagem:** não vi nenhum claro nas folhas, nem no grito nem nos saltos. **Incerto** em ações rápidas sob borrão.

**Boca e lip sync.** Os diálogos dublados têm sincronia labial real.
- **Vizinho** (q917–948): a forma da boca muda a cada 1–3 q, com o "o" redondo em "only" e "gold" (q920–922, q929–932), dentes em "this" (q940–944) e boca toda aberta em "town" (q945–948).
- **Menino:** mexe a boca em q1077–1085, em "Mister…".
- **Avó:** mastiga de bochecha cheia em q1003–1016.
- **Sam no grito:** a boca abre em q706. No áudio, o ataque do grito sobe de 57 para 77 dB relativos entre q706 e q709, então **a imagem chega 1–3 q antes do som**.
- A narração (voz em off, terceira pessoa) não tem boca na tela.

**Piscadas.**
- **Menino:** olhos fechados em q1057–1060 e abertos arregalados em q1061, no mesmo quadro de um salto de push de 30 px.
- **Sam:** não vi nenhum piscar completo nos trechos checados quadro a quadro: q368–413, q1455–1490 e q2198–2229. As pupilas correm de lado em q2203–2214 e a sobrancelha sobe em q394–402.
- **Piscadela final de Sam:** o olho começa a fechar em q2383, fecha em q2386 e **segura fechado até o último quadro (q2403, ≥ 18 q)**, junto com o push lento.

**Ciclos de caminhada e corrida.**
- **Vizinho correndo com a avó no braço:** a sola alterna a cada 5 q (q1861–62, q1866–67, q1871–72, q1876–77, q1886–87), o que dá um **ciclo de 10 q**. A autocorrelação tem picos em k = 6 e k = 11.
- **Corredor listrado:** ≈4–5 q por passo, com pico fraco de autocorrelação em k = 9 (aproximado).
- **Marcha de Sam:** ≈5–6 q por passo, **incerto**, sem periodicidade clara na autocorrelação.
- **Minerador entrando no saloon** (q436–469): passos visíveis, cadência **incerta**.

**Movimento secundário.**
- Casaco esvoaçando na marcha, q603–646.
- Rolha saltando, q1136–1139.
- Boné voando do corredor, q1775–1789.
- Papel rolando na rua vazia, q1917–1927.
- Etiqueta de preço balançando, q2105–2114.
- Moedas quicando no balcão, q2040.
- Água pingando da bateia, q2290–2306.
- Cabelo eriçado no grito, q706–718.
- Gotinhas de riso, q854–860.

### 4.4 Artefatos de IA
- **Q1638, quadro de morph "derretido":** o rosto do minerador escorre para a margem do rio. É o único quadro claramente "sujo" de interpolação.
- **Q1702–1704:** no zoom extremo do sorriso, as linhas ficam moles e com cara de upscale.
- **Q2263:** quadro inteiro borrado na fusão rosto→rosto. Pode ser desfoque intencional (**incerto**).
- **Q435:** o fundo troca atrás do minerador sem a câmera mudar. Funciona como transição, mas é um corte de fundo, não um movimento.
- **Cartola ausente no saloon**, q470–590 (ver 4.1).
- **Legenda contra fala:** a legenda diz "grandma's" e a transcrição diz "grandpa's" (q962–984). A imagem mostra uma avó.

---

## 5 · RITMO DE EDIÇÃO

### 5.1 Durações
- **Composições:** 78, com média de 1,28 s (30,8 q), mediana de 1,08 s (26 q) e faixa de 4–87 q.
- **Tomadas** (`planos.md`): 46, com mediana de 1,73 s e p90 de 5,30 s. As tomadas acima de 4 s ocupam 43,2 % do tempo, porque os chicotes e crash zooms juntam várias composições numa tomada só. Exemplo: T42, q1900–2260, tem 15,1 s.
- **Fases de câmera** (`planos.md`): segura 25,2 %, deriva 26,6 %, move 40 %.
- **Curva de densidade:**
  - **Mais rápido:** q496–602 (saloon e ouro). São 8 composições em 107 q, uma a cada ≈13 q.
  - **Também rápido:** q798–946 (multidão e vizinho). São 8 composições em 149 q, uma a cada ≈19 q.
  - **Mais lento:** q1145–1310 (o ouro na palma e a aérea de 1848). São 4 composições em 166 q, uma a cada ≈41 q.
  - **O fim também é lento:** q2317–2403 é uma composição só, de 87 q, com o push e a piscadela.

### 5.2 Imagem × fala

Como as medidas foram feitas:
- palavra em quadro = início × 24 (`transcricao.json`);
- fala: 259 palavras, 2,59 palavras/s;
- 31 pausas, com mediana de 0,44 s e máximo de 1,88 s.

**Início de composição × palavra mais próxima** (77 mudanças):
- deslocamento mediano de **0 q** e desvio absoluto mediano de **3 q**;
- **44 de 77 caem a ±3 q de um início de palavra**.

Em `planos.md`:
- corte − início da palavra: mediana de +0,042 s (1 q);
- **42,2 % dos cortes caem no meio da frase**, não na pausa.

**A imagem chega na palavra ou antes dela, nunca muito depois.** Exemplos:

| palavra (quadro) | imagem | diferença |
|---|---|---|
| "pans" q143 | brilho na bateia q134–144 | o brilho fecha na palavra |
| "pickaxes" q159 | prateleira de picaretas a partir de q144 | a imagem antecipa ≈15 q |
| "bottle" q308 | push para o bolso a partir de q309 | na palavra |
| "smiles" q344 | a garrafa surge na mão q351 | +7 q |
| "whiskey" q506 | uísque servido a partir de q496 | a imagem antecipa 10 q |
| "Gold!" (transcrição q718; ataque de áudio q707–709) | pose de grito q706 | a imagem antecipa 1–3 q do som |
| "Sam!" q898 | troca de pose seca q896 | −2 q |
| "tooth" q976–984 | brilho no dente q976–980 | na palavra |
| "gold dust pours" q1150 | tilt acompanhando o fio a partir de q1145 | −5 q |
| "It's 1848" q1240–1273 | grua a partir de q1237; título q1252 | na palavra |
| "San Francisco" q1280–1299 | o título sai em q1296–1307 | sai quando a palavra acaba |
| "[fala original]" q1453–1490 | brilho na palma q1455–1490 | na frase inteira |
| "kitchen spoons" q1614 | crash zoom na colher q1595–1603 | a imagem antecipa ≈13 q |
| "$15" (frase a partir de q2033) | o texto "$15" está na cena desde q2004 | o texto antecipa ≈29 q |
| "75 times" q2140 | "x75" surge em q2144 | +4 q |
| "first millionaire" q2201–2267 | recuo para as barras de ouro q2230 | no meio da frase |
| "[fala original]" q2278 | minerador triste no rio a partir de q2265 | a imagem antecipa 13 q |

**Som × corte** (`planos.json`): dos 8 ataques fora da fala, 4 ficam a ≤ 0,2 s de uma mudança de imagem:
- 17,43 s: −0,17 s;
- 37,35 s: +0,01 s, o "Sam!" com a troca de pose;
- 77,05 s: −0,11 s;
- 78,91 s: +0,20 s.

**Legenda:** 1–2 palavras por cartela, com mediana de 0,208 s. Entra ≈0,068 s (≈1,6 q) **depois** da palavra. Ou seja, a imagem costuma chegar antes do som e a legenda chega depois.

---

## 6 · REGRAS VERIFICÁVEIS (17)

**R1. Quase não há corte seco.** Das 77 mudanças de imagem, só 8 acontecem sem movimento:
- 4 cortes secos: q414, q854, q1175, q1311;
- 3 trocas de pose: q706, q888, q896;
- 1 corte com borrão: q541.

As outras 69 chegam com câmera: 33 por movimento contínuo, 13 por chicote, 10 por crash zoom, 8 por fusão de forma, mais porta, rolagem, grua e órbita.

**R2. O chicote com borrão é o corte padrão.** Há 13 deles, com pico de 139–278 px/q e duração de 5–16 q. O corte fica escondido no meio do borrão. Exemplos: q213–223, q272–287, q470–477, q1017–1028, q1085–1091, q1395–1401, q1445–1453, q1752–1756, q1897–1912, q1943–1958, q2075–2088.

**R3. O movimento é curto e violento.** Duração mediana de 7 q, aceleração de 3–4 q, freada de 2–4,5 q, pico mediano de 103 px/q (67 trechos; 36 medidos à mão).

**R4. Há pouso seco, sem ease-out.** 22 dos 67 trechos vão de mais de 25 px/q a menos de 4 em 1 quadro: q503, q539, q561, q589, q665, q690, q756, q809, q917, q1986, q2024, q2080.

**R5. Depois de um corte, o movimento entra no pico e só freia, com decaimento exponencial.** O corte "esconde" a aceleração. Casos: q603 (135→34), q1215–1223 (163, 113→4), q1683 (142→23 em 14 q), q1989 (117→9 em 14 q), q2318 (132→4 em 9 q).

**R6. A câmera respira depois do pouso.** Ela segue derivando 1–6 px/q por 20–45 q em q223–265, q370–413, q478–495, q920–946, q1403–1444 e q2328–2403. Parada total (0 px/q) só acontece quando o personagem carrega a ação: q180–212, q840–910, q960–979, q1092–1127, q1160–1214.

**R7. O tilt que acompanha um objeto é um sino simétrico de 10–15 q.** Exemplos: q1145–1159 (4→50→4), q2286–2299 (4→95→9), q947–959 (15→199→7), q1491–1500, q1519–1527.

**R8. Ação forte é pose seca, antecipação e, no auge, tremor.**
- Antecipação de 12–23 q: agacha em q646–657, estufa as bochechas em q683–705.
- Troca de pose seca em q705→706.
- Tremor de 3–23 px em q700–717. É o único tremor forte do vídeo.

**R9. Personagem parado é animado em dois; ação grande é animada em um.** Os trechos em dois são q181–212, q288–308, q897–909, q961–979 e q1099–1121. A fração de quadros repetidos no total é só 5,2 %, porque a câmera quase sempre deriva.

**R10. Os diálogos têm lip sync real; a narração fica em off.** O vizinho muda a forma da boca a cada 1–3 q em q917–948 ("o" em q920–922 e q929–932, dentes em q940–944). O menino mexe a boca em q1077–1085.

**R11. A imagem chega na palavra ou antes dela.**
- Deslocamento mediano de 0 q, desvio absoluto mediano de 3 q, 44 de 77 a ±3 q.
- Quando diverge, a imagem antecipa: o grito q706 chega antes do ataque de áudio em q707–709; "Sam!" q896 antes de q898; a colher q1601 antes de q1614; o "$15" q2004 antes de q2033.
- A legenda entra cerca de 0,07 s depois.

**R12. O mundo é duotone fixo: luz rosa-salmão (#F6878B), sombra azul.** As sombras são (43,56,103) e (54,74,128). O sol é baixo e as sombras projetadas são longas em diagonal (q603–797, q1897–1942). Não há preto de sombra nem noite. A vinheta é 1,048 (nula) e o grão 0,04.

**R13. O ouro é o único acento saturado e o único que ganha efeito.**
- A textura de purpurina em q591–596 tem sat 0,753 e calor 0,679, contra a mediana de 0,459.
- A esfera em q1545 é o quadro mais claro do vídeo (0,765).
- O brilho em estrela aparece só em ouro ou metal: q134–144, q392–396, q976–980.
- Há halo em q1455–1490 e lens flare em q1546–1557.

**R14. Transição por forma ou objeto: entrar num objeto e sair em outro.**
- moeda → pó de ouro → garrafa, q591–597;
- monte de ouro → esfera → rio, q1538–1557;
- rosto → margem, q1635–1639;
- sorriso → risada, q1700–1706;
- rosto de Sam → rosto do minerador, q2258–2264;
- bateia → bateia, q2307–2317.

**R15. A composição é centralizada e o PM é o tamanho-base.**
- 72,6 % do tempo o assunto está centralizado.
- O PM sozinho é 38,5 %. Os fechados somam 37,8 % e os abertos 20,0 %.
- Os ângulos fortes ficam reservados a poder e deboche: contra-plongée em 9,9 % (garrafa erguida, vizinho rindo, mensageiro) e plongée em 12,1 % (saloon, aérea, fila, bateia vazia).

**R16. Texto na imagem só quando é objeto do mundo, mais a legenda.** O texto aparece em placas, no título 1848 composto dentro da aérea (q1252–1307), nos preços na bateia ("$15" q2004–2074, "$0.20" q1997–2115) e no "x75" (q2144–2169). Não há card nem caixa de texto.

**R17. O vídeo fecha em espelho com a abertura.** Mesmo cenário (loja azul com faixa de sol rosa), mesmo personagem em close, mesmo sorriso de olhos meio fechados: q0–40 e q2317–2403. O fim tem push lento contínuo de 2–7 px/q e piscadela que segura fechada de q2386 até o último quadro.
