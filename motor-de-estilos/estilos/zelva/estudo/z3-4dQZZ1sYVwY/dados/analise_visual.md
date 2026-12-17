# Análise visual quadro a quadro — z3 · 4dQZZ1sYVwY (Zelva)

*Short vertical animado, 1080×1920, 23,976 q/s, 2047 quadros (85,38 s). Quadro = segundo × 23,976. "q" = quadro, "px/q" = pixels por quadro medidos a 1080 de largura (velocidade ≈ hypot(dx,dy) + 6,5·|escala %|, a partir de `quadros.csv`). Tudo o que está aqui saiu dos quadros (pranchas em `/private/tmp/claude-501/s/984110479370/scratchpad/visual_z3/`) e dos números de `dados/` (planos, medidas, imagem, legenda, transcrição). O que não deu para ver está marcado **incerto**.*

**Fontes e convenções**
- Pranchas de conferência: `s_AAAA_BBBB.jpg` (transições, quadro a quadro), `R1–R3.jpg` (um quadro por composição), `K1.jpg` (proporções com grade de 100 px), `W.jpg`/`L.jpg` (ciclos de andar/correr), `B_*`/`E_*` (piscadas e boca), `A1–A7`, `B1`, `B2`, `C`, `D`, `F1`, `G`, `H1`, `I` (varreduras por tomada).
- Tamanhos: **PG** = ambiente domina, gente pequena; **PC** = corpo(s) inteiro(s) com ambiente; **PM** = da cintura para cima; **PP** = do peito para cima (busto); **PPP** = só o rosto ou parte dele; **detalhe** = objeto/parte do corpo; **inserto** = objeto isolado que interrompe a ação.
- "Composição" = cada enquadramento que se lê como imagem nova (onde a câmera pousa ou que um corte traz). Como a câmera viaja sem cortar, uma tomada (T, de `planos.json`) contém várias composições.
- Rastreador global: falha em órbitas (velocidade baixa com resíduo alto = paralaxe), em zooms rápidos sobre superfície lisa (q120–q128 aparece "0") e em fundo desfocado uniforme (q1298–q1345). Nesses trechos a descrição vem das pranchas.
- Ajuste ao `planos.json`: o corte que o detector põe em q127 é, nos quadros, o fim do empurrão pela janelinha; o corte real é em **q129** (histograma 0,906, dif 39,6 — `s_0120_0131.jpg`).

---

## 0 · Decupagem (58 composições)

| # | tomada | de–até | fala | tamanho | ângulo | o que se vê | luz | como a câmera CHEGA (quadros) |
|---|---|---|---|---|---|---|---|---|
| C01 | T01 | 0,00–1,96 s · q0–q46 (47 q) | [fala original] | PP | frontal, nível | Diretor em busto no corredor, armários azuis; legenda já na tela [centro] | corredor frio, contraluz quente no fundo | Abre já em movimento: recuo lento de 1–17 px/q |
| C02 | T01 | 1,96–3,34 s · q47–q79 (33 q) | while everyone else runs | PC | plongée alta (quase zenital) | Diretor andando visto de cima; crianças cruzam em sentido contrário (ruiva, de amarelo, de rosa) [centro; 1ºp: crianças passam por cima/baixo do quadro] | corredor azul frio | Chicote em grua q41–q54 (6→72 px/q em 9 q, 71→52 em 5 q) e parada SECA em q55 (52→0,4) — 14 q |
| C03 | T01 | 3,34–4,38 s · q80–q104 (25 q) | [fala original] | PG | plongée | Corredor em perspectiva; menina de verde correndo ao fundo; ombro/cabeça do diretor no canto direito [centro; 1ºp: ombro do diretor (direita)] | corredor azul frio | Órbita contínua sem corte (vel. 1–4 px/q, resíduo 22–34 = paralaxe) ~25 q |
| C04 | T01–T02 | 4,38–5,38 s · q105–q128 (24 q) | Inside a classroom, | detalhe | frontal, nível | Porta da sala com a janelinha acesa (quente) no centro [centro] | azul frio + janelinha quente | Passa por cima da cabeça e empurra pelo corredor (q100–q119); empurrão acelerado com borrão e queda de saturação 0,46→0,15 (q120–q128) |
| C05 | T02 | 5,38–6,17 s · q129–q147 (19 q) | a 16 | PC | lateral/¾, nível | Sala: garoto de rifle à esquerda, crianças agachadas, janelões de outono | golden hour em contraluz; sombras longas dos caixilhos | CORTE em q129 no fim do empurrão borrado (o detector marcou q127; real q129); move 42–59 px/q (q137–q142) e para SECO em q143 |
| C06 | T02 | 6,17–8,01 s · q148–q191 (44 q) | [fala original] | PM | frontal, nível | Garoto de frente, rifle atravessando o 1º plano, dentes à mostra, olheiras [centro; 1ºp: rifle; POV: arma no 1º plano] | contraluz quente | Arco 18→98 px/q (q148–q165, 18 q), parada SECA em q166 (24→1,8 px de dx); depois push 10–18 px/q freando 13,10,5,3 (q170–q191) |
| C07 | T02 | 8,01–9,55 s · q192–q228 (37 q) | 15 kids. | PG | plongée | Garoto de pé ao fundo; crianças de mãos levantadas no 1º plano [centro; 1ºp: mãos e cabeças das crianças; POV: mãos] | contraluz quente, poeira no ar | Recuo grande para trás e para cima: acelera 8→149 px/q em ~10 q, freia 134→8 em ~16 q (q192–q217) |
| C08 | T02 | 9,55–10,84 s · q229–q259 (31 q) | [fala original] | PC | sobre o ombro (OTS), nível | Nuca do garoto desfocada em 1º plano, porta ao fundo [1ºp: nuca/ombro do garoto; POV: eixo do rifle (q232)] | interior quente | Chicote 47→113 px/q em 3 q (q229–q231) e parada SECA em q232 (113→0) — sobre o ombro/eixo do rifle |
| C09 | T02 | 10,84–11,93 s · q260–q285 (26 q) | shot two students. | PC | frontal, nível | Porta aberta; diretor de corpo inteiro entrando [centro] | interior, corredor frio ao fundo | Truck: a nuca sai pela direita (q260); câmera quase parada, quem chega é o personagem andando (~30 q) |
| C10 | T02 | 11,93–13,01 s · q286–q311 (26 q) | [fala original] | PP | frontal, nível | Diretor em busto, porta à esquerda [centro] | interior quente | Personagem termina a caminhada até o PP (q290); câmera parada |
| C11 | T02 | 13,01–15,01 s · q312–q359 (48 q) | [fala original] No | PP | frontal, nível | Diretor frontal; levanta as mãos (q350–q359) [centro] | interior quente | Recuo curto 30→14 px/q (q312–q318, 7 q) e deriva |
| C12 | T02 | 15,01–17,52 s · q360–q419 (60 q) | [fala original] The | PM | contra-plongée | Diretor com as duas mãos enormes levantadas no 1º plano [centro; 1ºp: mãos do diretor; POV: mãos] | interior quente, teto visível | Sem corte: arco lento 1–18 px/q até ¾ (~60 q) |
| C13 | T02 | 17,52–19,39 s · q420–q464 (45 q) | [fala original] | PPP | perfil, nível | Rosto de perfil, cano do rifle encostado na têmpora, gota de suor, rubor pontilhado [1ºp: cano do rifle; POV: arma no 1º plano] | interior quente | Cano entra pela esquerda e a câmera dá a volta até o perfil (q420–q439, ~20 q) |
| C14 | T03 | 19,39–20,73 s · q465–q496 (32 q) | [fala original], | PC | lateral, nível | Os dois de corpo inteiro de perfil, como palco; janelões ao fundo | golden hour em contraluz | CORTE SECO em q465; quase parado ~32 q |
| C15 | T03 | 20,73–24,19 s · q497–q579 (83 q) | [fala original] [fala original] | PP | ¾, nível | Diretor ¾ com fundo desfocado; cano à esquerda; piscadas q539–q542 e q560–q562 [1ºp: cano do rifle; POV: arma no 1º plano] | contraluz quente, fundo em desfoque | Empurrão acelerando 7→55 px/q em 19 q (q497–q515) e parada SECA em q516 (16→1,6 de dx) |
| C16 | T03 | 24,19–25,57 s · q580–q612 (33 q) | Fine, go, | PM | frontal, nível | Garoto segurando o rifle diz "Fine. Go." [centro; 1ºp: vulto desfocado no canto inferior (incerto)] | interior quente | Órbita até o garoto (q580–q591, vel. 1–4 px/q, resíduo 48–57) + solavanco de 68 px/q em q592 |
| C17 | T03–T04 | 25,57–26,44 s · q613–q633 (21 q) | go! | PM | frontal, nível | Menina de jaqueta jeans andando na direção da câmera; crianças atrás [centro; 1ºp: costas do diretor (cortina)] | contraluz, sombras de caixilhos no chão | Costas do diretor passam como CORTINA (q613–q616) e corte escondido em q617; câmera recua no ritmo da menina |
| C18 | T04 | 26,44–27,11 s · q634–q649 (16 q) | Now | PM | perfil → costas | Menina vira a cabeça (q634–q640) e sai pela porta [centro] | interior, contraluz | Órbita acompanhando a menina (q634–q649, ~15 q) |
| C19 | T04 | 27,11–28,45 s · q650–q681 (32 q) | [fala original] | PC | frontal, nível | Porta: crianças passam em 1º plano (q650–q671), depois porta vazia [1ºp: crianças passando] | interior | Personagens cruzam o quadro; pan 9, 22, 42 px/q até a janela |
| C20 | T05 | 28,45–29,45 s · q682–q705 (24 q) | the gunman. For | PC | contra-plongée | Sala pelo fundo: diretor à esquerda, garoto à direita mirando; teto visível [1ºp: carteiras] | contraluz quente | Chicote com CORTE ESCONDIDO no borrão (q680–q682) |
| C21 | T05–T06 | 29,45–30,70 s · q706–q735 (30 q) | 40 minutes, | inserto | frontal, nível | Relógio de parede; ponteiros giram em timelapse (q720–q735) [centro] | feixe de sol diagonal na parede | Chicote 35→147 px/q (q706–q707) com CORTE ESCONDIDO em q709 |
| C22 | T06 | 30,70–33,62 s · q736–q805 (70 q) | [fala original] | PC | plongée leve | Diretor sentado numa cadeira, relógio acima; ombro do garoto entra em OTS (q786–q805) [centro; 1ºp: ombro do garoto (fim)] | sol diagonal na parede | Tilt descendo até ele (q738–q741); recuo q754–q802: entra abrupto 1→27, mantém 27–31 por ~25 q, freia 25→2 em ~20 q |
| C23 | T07 | 33,62–36,08 s · q806–q864 (59 q) | [fala original] | PM | contra-plongée | Garoto gritando "I want a boombox…", rifle no 1º plano [1ºp: rifle; POV: arma no 1º plano] | contraluz amarela: rim light na jaqueta | CORTE SECO em q806; push de 2–3 px/q |
| C24 | T07–T08 | 36,08–37,50 s · q865–q898 (34 q) | I'll tell them. | PC | frontal, nível (leve contra) | Diretor de corpo inteiro na janela, mão em "pare" [centro; 1ºp: cano do rifle (início); POV: arma no 1º plano] | janelões de outono, contraluz | Truck pelo cano do rifle (q865–q873; o detector marca corte em q868 — visualmente contínuo, incerto); chega rápido e freia 67→7 px/q em 20 q |
| C25 | T08 | 37,50–38,37 s · q899–q919 (21 q) | (sem palavra nova) | PM | ¾, nível | Diretor virando, mão em concha na boca; garoto ao fundo | interior quente | Órbita de ~90° ou mais (q899–q914, 53–127 px/q) e parada SECA em q915 (36→0,1) |
| C26 | T08 | 38,37–41,25 s · q920–q988 (69 q) | [fala original] | PM | frontal (de fora), nível | Diretor emoldurado pela janela, visto de fora, parede de tijolo; grita para fora [1ºp: moldura da janela/tijolo] | externa: tijolo quente | Recuo ATRAVÉS da janela para fora (q918–q929, 36→10 px/q, ~12 q) |
| C27 | T08 | 41,25–42,29 s · q989–q1013 (25 q) | [fala original] | PG | frontal, nível | Sala inteira: garoto no centro, chefe aparecendo na porta [centro] | interior, sol no chão | Empurrão acelerando 1→43 px/q em ~28 q (q966–q994) ATRAVÉS da janela |
| C28 | T08 | 42,29–43,71 s · q1014–q1047 (34 q) | [fala original] | PP | frontal, nível | Garoto de olhos arregalados, sem piscar; cano no 1º plano [centro; 1ºp: cano do rifle; POV: arma no 1º plano] | interior | Fim do empurrão (q996–q1010, 22→2 px/q, ~15 q) |
| C29 | T08–T09 | 43,71–45,30 s · q1048–q1085 (38 q) | [fala original] | PC | frontal, nível | Chefe de polícia agachado entrando de corpo inteiro [centro; 1ºp: casaco do garoto (cortina)] | interior, sol no chão | Chicote/órbita atrás da cabeça do garoto; casaco vira CORTINA (q1049–q1054), corte escondido em q1050; câmera treme 2–11 px/q |
| C30 | T09 | 45,30–46,88 s · q1086–q1123 (38 q) | [fala original] | PM | frontal, leve contra-plongée | Chefe agarra o garoto por trás; rifle vai à vertical em 1 quadro (q1117–q1118) [centro] | interior | Sem corte; câmera acompanha o agarrão (pico 85 px/q em q1097, freia em ~28 q) |
| C31 | T09–T10 | 46,88–48,38 s · q1124–q1159 (36 q) | [fala original] | PG | baixo, rente ao gramado | Externa: prédio de tijolo, árvores laranja, morros com névoa, viaturas com luzes vermelha/azul [1ºp: folhas do gramado desfocadas] | dia externo, luz difusa (hora incerta) | Pan até as janelas (q1124–q1131) + clarão/borrão (q1132–q1133) com corte escondido em q1132; empurrão 114→10 px/q depois do corte |
| C32 | T10 | 48,38–50,68 s · q1160–q1214 (55 q) | All 15 kids are safe. | PC | frontal, nível | Crianças abraçadas no gramado (morph q1151–q1161), adultos atrás [centro] | dia externo | Fim do empurrão (q1161–q1164, 15→3 px/q) e deriva |
| C33 | T11 | 50,68–54,14 s · q1215–q1297 (83 q) | [fala original] | PPP | frontal, nível | Rosto do diretor enchendo o quadro até os olhos (halftone visível) [centro] | interior, luz suave e quente | CORTE SECO em q1215; empurrão ease-in exponencial: 1–4 px/q por ~45 q, depois 5→49 px/q em ~35 q; termina no pico (67 px/q) com corte seco em q1298 |
| C34 | T12 | 54,14–55,01 s · q1298–q1318 (21 q) | 28 years | PP | frontal, leve contra-plongée | Diretor jovem rindo de olhos fechados, camiseta branca, multidão desfocada [centro] | dia, céu azul | CORTE SECO em q1298; quase parado (animação em dois) |
| C35 | T13 | 55,01–56,14 s · q1319–q1345 (27 q) | earlier, in college, | PC | frontal, nível | Grupo de seis amigos; ele no centro rindo [centro] | dia, céu azul | Corte de salto que abre o quadro (saltos em q1317 e q1319; o rastreador mostra 0) |
| C36 | T13 | 56,14–56,68 s · q1346–q1358 (13 q) | he | PG | sobre o ombro (OTS) | Praia e mar; nuca dele desfocada à direita [1ºp: nuca do diretor jovem] | fim de tarde, céu azul | Ele vira para o mar (expressão de alarme) e a câmera orbita (q1341–q1349) |
| C37 | T13–T15 | 56,68–58,18 s · q1359–q1394 (36 q) | sees a wave drag a man | PC | ¾, leve plongée | Penhasco ao pôr do sol: homem de xadrez vermelho na rocha; ondas, brilhos especulares (q1380–q1394) [1ºp: nuca (cortina)] | pôr do sol, sol em disco com halo | CORTINA (nuca, q1359–q1364) que some em 1 q (q1364→q1365) = corte escondido |
| C38 | T16 | 58,18–59,10 s · q1395–q1416 (22 q) | [fala original] | PC | plongée | Homem engolido; espuma desenhada como nuvens cumulus com contorno; ele rola ~20 q | pôr do sol | CORTE SECO em q1395 |
| C39 | T17–T18 | 59,10–60,10 s · q1417–q1440 (24 q) | Another student tries | PM | frontal, nível (subaquático) | Água vazia teal com raios (3 q) e o homem entra pela direita/baixo, assenta em q1423; bolhas [centro] | subaquático teal, raios de luz | CORTE SECO para água vazia; o personagem entra (q1419–q1422); câmera sobe e desfoca |
| C40 | T18–T19 | 60,10–61,06 s · q1441–q1463 (23 q) | [fala original] | PG | lateral, nível | Loiro na rocha mergulha (arco de ~5 q, q1455–q1459) | fim de tarde | Transição pelo DESFOQUE da superfície (q1444–q1446) |
| C41 | T19 | 61,06–62,10 s · q1464–q1488 (25 q) | [fala original] | PG | plongée leve | Mar revolto; nadador sendo engolido (q1480–q1488) | pôr do sol, sol na água | Pan rápido 48 px/q em q1464 com ease-out até 2 px/q em ~18 q |
| C42 | T20 | 62,10–62,52 s · q1489–q1498 (10 q) | too. | PG | nível | A espuma floresce até cobrir o quadro (q1493–q1498) [1ºp: espuma (cortina)] | pôr do sol | Corte (q1489, detector "montagem"; incerto) e espuma vira CORTINA |
| C43 | T21 | 62,52–63,48 s · q1499–q1521 (23 q) | His girlfriend | PC | frontal, nível | Grupo na praia de mãos na boca; a namorada corre (q1512–q1521) [centro] | pôr do sol em contraluz | CORTE escondido na cortina de espuma (q1499); salto de 193 px/q em q1500 |
| C44 | T22 | 63,48–63,81 s · q1522–q1529 (8 q) | begs | PP | ¾, sobre o ombro | Namorada ruiva de lenço amarelo, ombro dele no 1º plano [1ºp: ombro/braço dele] | pôr do sol | Corte de ângulo em q1522 + órbita rápida até a frente dela |
| C45 | T22 | 63,81–64,90 s · q1530–q1555 (26 q) | [fala original] | PP | ¾, sobre o ombro | Namorada chorando, lágrimas escorrendo, boca falando (formas q1524–q1554) [1ºp: ombro/braço dele] | pôr do sol | Fim da órbita (contínuo) |
| C46 | T22 | 64,90–65,40 s · q1556–q1567 (12 q) | He ties | PM | frontal, nível | Torso dele (cabeça fora do quadro), mão dela no braço, corda na mão [centro] | pôr do sol | Tilt descendo para a cintura |
| C47 | T22 | 65,40–66,40 s · q1568–q1591 (24 q) | [fala original] | detalhe | frontal, nível | Mãos amarrando a corda na cintura; o nó aparece por metamorfose (q1582–q1591) [centro; POV: objeto (nó)] | pôr do sol | Continuação do tilt até o nó (contínuo) |
| C48 | T23 | 66,40–68,15 s · q1592–q1633 (42 q) | [fala original] He | PC | frontal, leve plongée | Ele corre para a câmera gritando, punho para cima, corda na cintura; mergulho q1617–q1627, splash em coroa q1626–q1631 [centro] | pôr do sol | CORTE POR CORRESPONDÊNCIA no nó (q1591→q1592); câmera recua com ele |
| C49 | T24 | 68,15–68,65 s · q1634–q1645 (12 q) | grabs the | PM | frontal (subaquático) | Ele nadando de frente, expressão determinada; braçada ~6 q [centro] | subaquático teal | CORTE SECO em q1634 |
| C50 | T25 | 68,65–72,41 s · q1646–q1735 (90 q) | [fala original] The man | PC | frontal (subaquático) | Resgate no fundo: ele puxa o homem pela corda esticada; raios, bolhas, algas [centro] | subaquático teal, raios | CORTE SECO em q1646; quase parado |
| C51 | T26–T27 | 72,41–72,82 s · q1736–q1745 (10 q) | lives. | detalhe | vertical, subindo (incerto) | Parede de água verde borrada com a corda subindo [centro] | borrão (sem luz definida) | CORTE em q1736 já dentro de um chicote pela corda; rompe a superfície (q1742–q1745) |
| C52 | T28 | 72,82–73,16 s · q1746–q1753 (8 q) | (sem palavra nova) | PG | frontal, nível | Mar com o sol baixo; espirro; namorada sentada à direita | pôr do sol, sol em disco | CORTE em q1746 (detector "montagem") |
| C53 | T28 | 73,16–76,28 s · q1754–q1828 (75 q) | [fala original] [fala original] | PC | frontal, nível | Os três sentados num tronco (namorada, homem resgatado, diretor jovem) [centro] | pôr do sol em contraluz | Pan para a direita 100 px/q em q1754 com ease-out 63,47,30,21,13,6,2 (8 q); segura ~65 q |
| C54 | T29–T30 | 76,28–76,87 s · q1829–q1842 (14 q) | medal for | PG | incerto | Plano-ponte todo borrado (ginásio/plateia) | borrão | Chicote em 2 etapas (138 px/q em q1828) com CORTE ESCONDIDO em q1829 |
| C55 | T30 | 76,87–80,50 s · q1843–q1929 (87 q) | heroes. [fala original] Only six | PC | frontal, nível | Palco: medalha colocada no diretor (q1846–q1860 e q1898–q1919), púlpito laranja, plateia de mãos levantadas [centro; 1ºp: cabeças e mãos da plateia] | holofote volumétrico com partículas, cortina azul-marinho | Aterrissa por FOCO na cerimônia (q1842–q1843) |
| C56 | T30 | 80,50–82,17 s · q1930–q1969 (40 q) | [fala original] | PM | frontal, nível | Diretor de frente com duas medalhas no peito [centro] | holofote | Empurrão em curso: 3–7 px/q, depois 14→52 px/q (q1903–q1963, ~60 q) |
| C57 | T30 | 82,17–83,42 s · q1970–q1999 (30 q) | twice. His name | detalhe | frontal, nível | As duas medalhas; brilho em estrela de 4 pontas cruzando (q1987–q2000) [centro] | holofote, brilho especular | Freada em ease-out de ~30 q até 0 em q1997 |
| C58 | T30 | 83,42–85,38 s · q2000–q2046 (47 q) | [fala original] | PP | frontal, nível | Rosto final do diretor com óculos âmbar; piscada lenta q2035–q2040 [centro] | holofote | Tilt para cima: acelera ~12 q, pico 118 px/q em q2012, freia ~16 q até q2029; segura até o fim |

**Por tamanho** (composições · quadros · % do tempo):

| tamanho | n | quadros | % tempo |
|---|---|---|---|
| PG | 10 | 216 | 10,6% |
| PC | 19 | 796 | 38,9% |
| PM | 13 | 449 | 21,9% |
| PP | 9 | 340 | 16,6% |
| PPP | 2 | 128 | 6,3% |
| detalhe | 4 | 88 | 4,3% |
| inserto | 1 | 30 | 1,5% |

**Por ângulo** (classe dominante de cada composição):

| ângulo | n |
|---|---|
| frontal, nível | 30 |
| plongée (alta, leve ou quase zenital) | 8 |
| contra-plongée (inclui "leve") | 6 |
| perfil/lateral | 5 |
| sobre o ombro (OTS) | 4 |
| ¾ | 2 |
| incerto | 2 |
| baixo (rente ao chão) | 1 |

- **1º plano ocupado:** 25 de 58 composições (48,3% do tempo): C02, C03, C06, C07, C08, C12, C13, C15, C16, C17, C19, C20, C22, C23, C24, C26, C28, C29, C31, C36, C37, C42, C44, C45, C55.
- **Centralizadas** (sujeito principal entre ~40% e ~60% da largura, a olho nas pranchas R1–R3): 37 de 58 (68,9% do tempo).
- **POV / eixo de arma, mão ou objeto:** 10 — C06 (arma no 1º plano), C07 (mãos), C08 (eixo do rifle (q232)), C12 (mãos), C13 (arma no 1º plano), C15 (arma no 1º plano), C23 (arma no 1º plano), C24 (arma no 1º plano), C28 (arma no 1º plano), C47 (objeto (nó)).
- **Tempo entre composições:** média 35,3 q (1,47 s); mediana 30,5 q (1,27 s); p25–p75 23–44 q; mín. 8 q (C44, C52); máx. 90 q (C50). Por bloco: escola C01–C33 39,3 q (1,64 s); faculdade/praia C34–C54 26,0 q (1,08 s); cerimônia C55–C58 51,0 q (2,13 s).
- **Início da composição × palavra mais próxima:** |Δ| mediano 3 q; 64% dentro de ±3 q; 84% dentro de ±6 q; 41% começam ANTES da palavra.

**Catálogo de transições** (como cada uma das 57 composições, de C02 a C58, chega):

| tipo | vezes | composições | quadros típicos |
|---|---|---|---|
| Movimento de câmera contínuo, sem corte (chicote, órbita, empurrão, recuo, pan, tilt, truck, ou o personagem caminha até o quadro) | 32 | C02–C04, C06–C13, C15, C16, C18, C19, C22, C24–C28, C30, C32, C36, C41, C45–C47, C53, C56–C58 | chicote 2–14 q (q229–q231 = 3 q; q41–q54 = 14 q); órbita 12–25 q; empurrão/recuo 7–60 q |
| Corte seco visível | 11 | C14 (q465), C23 (q806), C33 (q1215), C34 (q1298), C38 (q1395), C39 (q1417), C42 (q1489, incerto), C44 (q1522, corte de ângulo), C49 (q1634), C50 (q1646), C52 (q1746) | 0 q |
| Corte escondido no borrão de um chicote/empurrão/clarão | 6 | C05 (q129), C20 (q680–q682), C21 (q706–q709), C31 (q1132–q1133), C51 (q1736), C54 (q1828–q1842, plano-ponte borrado) | borrão de 2–4 q; o plano-ponte da C54 dura 14 q |
| Corte escondido em cortina de 1º plano (costas, casaco, nuca, espuma) | 4 | C17 (costas do diretor q613–q616), C29 (casaco q1049–q1054), C37 (nuca q1359–q1364), C43 (espuma q1493–q1498) | 4–6 q de cortina |
| Transição por desfoque/foco | 2 | C40 (superfície da água q1444–q1446, nit ~1–3), C55 (aterrissa por foco q1842–q1843) | 2–3 q |
| Corte por correspondência | 1 | C48 (o nó, q1591→q1592) | 0 q |
| Corte de salto que abre o quadro | 1 | C35 (saltos em q1317 e q1319) | 2 saltos em 2 q |

- Das 25 trocas de tomada (cortes de qualquer tipo + desfoque), **13 são escondidas ou ligadas** (6 borrão, 4 cortina, 2 foco/desfoque, 1 correspondência) e 11 são cortes secos; a C35 é um salto.
- **Distribuição por bloco:** escola (q0–q1297): 3 cortes secos e 6 escondidos em 54,1 s — o resto é câmera viajando. Faculdade/praia (q1298–q1842): 8 cortes secos, 4 escondidos, 1 correspondência, 1 desfoque, 1 salto em 22,7 s. Cerimônia (q1843–q2046): entra por foco (C55) e daí até o fim não há corte nenhum — um único plano de 8,5 s com empurrão e tilt.
- "Fusões" que o detector apontou (q59, 117, 258, 283, 649, 662, 718, 1372, 1385, 1514): nas pranchas não há dupla exposição; são movimentos contínuos. Nenhuma fusão real no vídeo.

**Texto na imagem**
- Só a legenda queimada: amarela (222,180,2) com contorno preto, centro em y = 0,80 da altura e x = 0,50, altura mediana de 72 px, 117 cartelas, 0,5 s cada (mediana), 1–2 palavras (máx. 5), 9 caracteres medianos (máx. 23), presente em 94% dos quadros (`legenda.json`). Entra 0,036 s depois da palavra (mediana); o 1º quadro de cada cartela sai semitransparente (fade de 1 quadro); 16,4% das trocas não têm buraco entre cartelas.
- Nenhum título, número gráfico, seta ou cartela fora a legenda. Texto diegético legível: nenhum (o relógio de q727 tem marcas, não números legíveis — incerto). A bandeira dos EUA aparece na sala (q1006), sem texto.

**Luz por hora do dia** (classificação da coluna "luz", em quadros):

| luz | composições | quadros | % |
|---|---|---|---|
| Interior com sol baixo em contraluz (golden hour pelos janelões, sombras longas dos caixilhos) | C05–C30 | 995 | 48,6% |
| Pôr do sol externo (sol em disco com halo, céu laranja-rosa) | C37–C38, C40–C48, C52–C53 | 334 | 16,3% |
| Palco com holofote (hora incerta) | C55–C58 | 204 | 10,0% |
| Corredor frio com contraluz quente no fundo | C01–C04 | 129 | 6,3% |
| Subaquático teal com raios | C39, C49–C50 | 126 | 6,2% |
| Dia externo, luz difusa (hora incerta) | C31–C32 | 91 | 4,4% |
| Interior sem sol direto (PP final da escola) | C33 | 83 | 4,1% |
| Dia com céu azul (faculdade) | C34–C36 | 61 | 3,0% |
| Borrão (sem luz definida) | C51, C54 | 24 | 1,2% |

→ **Sol baixo (interior + externo) = 64,9% do vídeo.** Nenhuma cena noturna confirmada.

**Fichas de personagem** (conferidas em R1–R3, K1, A–I)

| personagem | aparece | desenho |
|---|---|---|
| **Diretor (Dan, adulto)** | C01–C33, C55–C58 | Torso enorme e cabeça pequena e quadrada: na grade de K1 (q890) a cabeça tem ~150 px de largura e os ombros ~790 px (≈ 5 larguras de cabeça); altura ≈ 5 cabeças. Corte militar castanho com laterais grisalhas hachuradas; óculos de aro fino com lente âmbar; bigode grosso hachurado; barba por fazer pontilhada; rubor laranja pontilhado; pele rosa; camisa azul de colarinho abotoado, mangas dobradas; gravata preta com respingos laranja; calça cinza, cinto marrom, sapato marrom; braços peludos (hachura). |
| **Diretor jovem** | C34–C36, C46–C53 | Mesmo princípio (cabeça pequena, torso largo: ombros ≈ 3,2 larguras de cabeça em q1330); queixo quadrado, cabelo curto castanho, sem óculos nem bigode; camiseta branca, calça cáqui/mostarda. |
| **Garoto atirador** | C05–C31 | Magro, pescoço comprido; cabelo preto bagunçado com fios verde-limão; olhos brancos grandes de pupila mínima, SEM óculos (conferido em q178, q847, q1037); olheiras em traço; pintas; dentes tortos à mostra (q178); gota de suor (q847); jaqueta xadrez verde-limão grande demais; camiseta preta; jeans rasgado; tênis grosso. Segura o rifle com as próprias mãos no 1º plano (q1037). |
| **Menina** | C17–C18 | Olhos redondos grandes de pupila pequena; sardas; rabo de cavalo com xuxinha roxa; jaqueta jeans; jeans rasgado no joelho. |
| **Chefe de polícia** | C27–C31 | Redondo (≈ 2,3 cabeças agachado, q1065); farda azul-marinho; quepe com distintivo dourado; bigode grisalho; rosto vermelho, bravo. |
| **Namorada** | C35, C43–C47, C52–C53 | Ruiva, lenço amarelo na cabeça, sardas, olhos aqua, gola Peter Pan; lágrimas em C44–C45. |
| **Homem que se afoga** | C37–C39, C50, C53 | Cabelo crespo, camisa xadrez vermelha, botas. |
| **Estudante loiro** | C40–C41 | Corte curto loiro, camiseta branca, calça cáqui, tênis de lona (≈ 5,4 cabeças, q1450). |
| **Figurantes** | C02–C07, C19, C31–C32, C35, C43, C55 | Crianças e adultos com o mesmo traço; muitas cores chapadas (ruiva, amarelo, listrado vermelho, rosa). |

**Fichas de cenário**

| cenário | composições | elementos |
|---|---|---|
| Corredor da escola | C01–C04 | Armários azuis, piso xadrez escuro, porta com janelinha acesa; contraluz quente no fundo. |
| Sala de aula | C05–C30 | Janelões com árvores de outono (laranja/amarelo), teto de placas com pontilhado, carteiras de madeira, relógio de parede, quadro verde, bandeira; sol baixo desenhando sombras de caixilho no chão. |
| Fachada da escola | C26 (de fora), C31–C32 | Parede de tijolo, prédio baixo, árvores laranja, morros com névoa, viaturas com luzes vermelha/azul, gramado com folhas. |
| Faculdade (dia) | C34–C36 | Grupo de amigos, céu azul chapado, multidão desfocada, praia ao fundo. |
| Costão / praia ao pôr do sol | C37–C48, C52–C53 | Rochas escuras com borda iluminada, ondas desenhadas como padrão de células, espuma como nuvens cumulus com contorno, sol em disco, praia de seixos, tronco. |
| Subaquático | C39, C49–C51 | Água teal, raios de luz de cima, bolhas, algas, corda esticada. |
| Palco da cerimônia | C54–C58 | Cortina azul-marinho, holofote volumétrico com partículas, púlpito laranja, plateia de mãos levantadas. |

---

## 1 · Câmera, prancha por prancha

*Valores em px/q (1080 de largura). "Para seco" = cai de > 36 px/q para < 4 px/q em 1 quadro. Prancha de conferência entre parênteses.*

**T01 · q0–q128 (5,3 s; escala total −55,5%; vel. média 1,9; resíduo 14,5)**
- q0–q46: recuo lento de 1–17 px/q sobre o PP frontal do diretor.
- q41–q54: chicote em grua por cima dele: 6, 16, 25, 25, 27, 29, 40, 57, 72, 69, 71, 63, 58, 52 px/q (dy −40 → −25). Para SECO em q55: dx/dy −5,8/−25,4 → 0,1/−0,3 (`s_0048_0059`). Sem quique.
- q55–q99: plongée alta orbitando. Velocidade 1–4 px/q, mas resíduo 18–42, ou seja, paralaxe; as crianças correm no sentido contrário (`W4`).
- q100–q119: a câmera passa por cima da cabeça e empurra pelo corredor.
- q120–q128: empurrão acelerado até a janelinha acesa da porta, com borrão; a saturação cai de 0,46 para 0,15. O rastreador mostra "0" aqui (superfície lisa), então o valor é incerto. Corte em q129 (`s_0120_0131`).

**T02 · q129–q464 (14,1 s, a tomada mais longa; vel. média 2,4)**
- q137–q142: move a 42–59 px/q; para seco em q143 (54 → 0,7); segura q143–q147.
- q148–q165: arco 18 → 98 px/q (dx/dy 22/16 → 29/26, escala +5 → +9 %/q); para seco em q166 (dx 24 → 1,8).
- q170–q191: push de 32 px/q freando 13, 10, 5, 3 (ease-out de ~18 q).
- q192–q217: recuo grande para trás e para cima. Acelera 8, 16, 29, 58, 94, 121, 137, 144, 147, 149 (10 q) e freia 134 … 11, 8 (16 q).
- q218–q231: deriva de 6–41 px/q; chicote dx 47 → 79 → 113 em 3 q; para seco em q232 (dx 113 → 0) sobre o ombro, no eixo do rifle (`s_0226_0237`).
- q240–q259: OTS quase parado. Em q260 há um truck (a nuca sai pela direita) e o diretor entra andando até q290.
- q312–q318: recuo 30 → 14 px/q (dx 9 → 3; escala −3,3 → −1,3 %/q); em q319 cai para 1,2.
- q360–q419: arco lento de 1–18 px/q até o ¾ em contra-plongée.
- q420–q439: órbita até o perfil. q440–q464: PPP de perfil, quase parado.

**T03 · q465–q616 (6,3 s; escala total +78,5%)**
- q465–q496: plano lateral "de palco", quase parado (resíduo 3,3).
- q497–q515: empurrão acelerando 7 → 55 px/q (escala +5,1 → +6,2 %/q; dx −13 → −16). Para seco em q516 (dx −1,6; escala 0,06), exatamente na palavra "principal" (q516) (`s_0510_0519`).
- q516–q524: continua derivando −1 a −2 px/q (não zera).
- q580–q591: órbita até o garoto (velocidade 1–4, resíduo 48–57); solavanco de 68 px/q em q592 (`s_0586_0597`).
- q613–q616: as costas do diretor viram cortina (`s_0610_0621`).

**T04–T05 · q617–q708**
- A câmera recua no ritmo da menina. Órbita q634–q649 (resíduo médio 26,2).
- Pan de 9, 22, 42 px/q que vira chicote, com corte escondido em q680–q682 (`s_0676_0687`).
- Na T05, PG pelo fundo; chicote de 35 → 147 px/q em q706–q707, com corte escondido em q709 (`s_0702_0713`).

**T06 · q709–q805 (escala total −65,5%)**
- Inserto do relógio com timelapse dos ponteiros (q720–q735).
- Tilt descendo até o diretor sentado (q738–q741).
- Recuo q754–q802:
  - entra abrupto: 1 → 27 px/q em 2 q;
  - mantém 27–31 px/q por ~25 q;
  - freia de modo quase linear, 25 → 2, em ~20 q (dy 6,2; 5,6; 5,3; 4,8; 3,0; 2,6; 1,9; 0,9 em q795–q802);
  - para em q803.

**T07 · q806–q867**
- Push de 2–3 px/q (resíduo 2,4).
- q865–q873: truck pelo cano do rifle. O detector marca corte em q868; nos quadros parece contínuo, então fica incerto (`s_0862_0873`).

**T08 · q868–q1049 (7,6 s; escala total +73,9%; vel. média 6,9, a tomada mais movimentada)**
- Chegada rápida que freia: 67, 51, 44, 36, 30, 25, 22, 24, 20, 18, 20, 21, 24, 23, 23, 21, 19, 14, 10, 7 (q875–q895).
- Órbita q899–q914: dx 101 em q908, depois 65, 47, 37. Para seco em q915 (0,1).
- Recuo ATRAVÉS da janela, de dentro para fora, q918–q929 (36 → 10 px/q) (`s_0918_0929`).
- Segura q930–q965 (ele grita para fora).
- Empurrão de volta através da janela, acelerando 1 → 43 em 28 q (q966–q994), e 22 → 2 em q996–q1010.
- PP q1014–q1047 quase parado.
- Chicote em q1048 (53 px/q) + cortina do casaco (`s_1044_1055`).

**T09 · q1050–q1131**
- Tremor de 2–11 px/q (resíduo 12,8), como câmera na mão.
- Pico de 85 px/q em q1097, que freia em ~28 q até q1125, acompanhando o agarrão.
- Pan para as janelas q1124–q1131 (`s_1124_1135`).

**T10 · q1132–q1214**
- Empurrão que entra a 114 px/q e cai para 10 em 5 q (q1137–q1141); depois, deriva.

**T11 · q1215–q1297 (escala total +129,2%)**
- Ease-in exponencial: 1–4 px/q por ~45 q, depois 5 → 49 px/q em ~35 q; o último quadro chega a 67 px/q.
- Corta seco em q1298, NO PICO, sem frear (`s_1292_1303`).

**T12–T13 · q1298–q1360**
- O rastreador fica cego (fundo desfocado uniforme). Nas pranchas: quase parado; a abertura "em escada" vem de dois saltos (q1317, q1319) (`s_1312_1323`); órbita q1341–q1349.

**T14–T16 · q1361–q1416**
- Cortina (`s_1356_1367`).
- PG do penhasco com resíduo médio 23,3 e velocidade de 2,05, ou seja, órbita lenta com paralaxe.
- O rolar na espuma (velocidade média 3,1).

**T17–T19 · q1417–q1488**
- Água vazia por 3 q (`s_1413_1424`).
- Sobe 39 → 11 px/q em 3 q (q1424–q1427); sobe de novo a 33 px/q (q1438–q1441).
- Desfoque da superfície q1444–q1446 (`s_1440_1451`).
- Pan q1464: dx −39 estável por 5 q (q1464–q1468), depois −35, −33, −25, −18, −12, −13, −8, −12, −7, −8, −6, −7, −4 … −1 em q1489 (ease-out de ~18 q).
- A partir de q1474, o resíduo alterna entre ~1–3 e ~25–42 a cada quadro: os personagens estão "em dois" enquanto a câmera é contínua.

**T20–T21 · q1489–q1521**
- Cortina de espuma (`s_1488_1499`).
- Salto de 193 px/q em q1500 (`s_1500_1505`); depois, quase parado (velocidade média 0,67, resíduo 27,6, que é gente se mexendo).

**T22–T23 · q1522–q1633**
- Órbita rápida (`s_1518_1529`), tilt até o nó (`s_1588_1599`).
- Na T23 o rastreador vê o fundo quase parado (velocidade média 0,66) enquanto ele corre para a câmera. Se a câmera recua junto ou só o personagem cresce no quadro fica incerto.

**T24–T25 · q1634–q1735**
- Movimento de 56 px/q em q1636 que ainda está em 44 px/q em q1640 e cai para 0,3 em q1641 (para seco) (`s_1630_1641`).
- T25: 16,8 → 5 px/q em 10 q (q1647–q1660) e depois quase parado (resíduo 2,4) (`s_1642_1653`).

**T26–T28 · q1736–q1828**
- Chicote pela corda (velocidade média 38 na T27) (`s_1734_1745`).
- Pan em q1754: −100, −0,5, −63, −47, −30, −21, −13, −6, −1,8, 0,1. O par −100/−0,5 mostra que o início da própria câmera foi animado em dois; depois, ease-out de 8 q (`s_1746_1757`).
- Segura ~65 q (resíduo 0,9).

**T29–T30 · q1829–q2046 (escala total +234%)**
- Plano-ponte borrado (resíduo 48,1) (`s_1826_1837`).
- Aterrissa por foco (`s_1838_1849`); quase parado q1843–q1902.
- Empurrão q1903–q1963: 3–7 px/q, depois 14 → 52 (60 q).
- Freia q1963–q1997: escala +1,45; +0,91; +0,87; +0,70; +0,34; +0,23; +0,11; +0,05 %/q em q1990–q1997.
- 1 q de pausa (q1998).
- Tilt q1999–q2029:
  - dy 2,8; 5,9; 11,1; 19,8 …;
  - pico de 118 px/q em q2012 (na palavra "Dan", q2012);
  - … 75; 53; 50; 39; 33; 25; 19; 12; 5,1; 1,8; 0,1 (q2020–q2030).
- Segura q2030–q2046 (dif 0,1–0,7) com piscada.

### Padrões de curva
1. **Parada SECA depois de movimento rápido, sem ease-out e sem quique.** 7 casos dentro da mesma tomada: q55 (52 → 0,4), q143 (54 → 0,7), q166 (87 → 3,7), q232 (140 → 1,3), q516 (58 → 2,0), q915 (56 → 0,7), q1641 (44 → 0,3).
   - A aceleração antes deles dura 3 q (q229–q231), 4 q (q138–q142), 8 q (q41–q49), 13 q (q149–q162) ou 17–19 q (q497–q515).
   - Em nenhum dos 9 fins conferidos o sinal de dx/dy se inverte, ou seja, não há overshoot.
2. **Ease-out longo nos movimentos "de respiração":** 18 q (q170–q188), 16 q (q201–q217), 35 q (q765–q800), 20 q (q875–q895), 28 q (q1097–q1125), 18 q (q1464–q1482), 8 q (q1754–q1762), 30 q (q1963–q1997), 16 q (q2012–q2028).
   - A forma é aproximadamente geométrica: cada quadro vale ≈ 0,6–0,8 do anterior (63 → 47 → 30 → 21 → 13 → 6 → 2; 75 → 53 → 50 → 39 → 33 → 25 → 19 → 12 → 5 → 2).
3. **Arranques de três tipos:**
   - abrupto: 27 px/q em 2 q (q754), 39 px/q em 1 q (q1464), 100 px/q em 1 q (q1754);
   - ease-in de 10–28 q: q192–q201, q966–q994, q1903–q1963 (este com 60 q);
   - um ease-in exponencial de ~80 q que termina em corte no pico (q1215–q1298).
4. **Assimetria.** O pico mediano dos trechos de "move" é 31,3 px/q, na posição 0,4 do movimento (`planos.json`). Nos ease-outs a câmera acelera mais depressa do que freia; nos chicotes de parada seca o pico fica no último quadro.
5. **A câmera deriva em vez de parar:**
   - por fases (`planos.json`): segura 18,7%, deriva 35,1%, move 38,4%;
   - por quadro (`medidas.json`): parada (< 1 px/q) 23,4%, deriva 39,9%, movendo 36,7%;
   - parada real só em q143–q147, q166–q169, q232–q259, q465–q496, q930–q965, q1014–q1047, q1646–q1735, q1762–q1828 e q2030–q2046;
   - velocidade p50 2,3, p90 27,8, p99 101,7 px/q.
6. **Órbitas com personagem 2D.** Em q55–q99, q580–q591, q634–q649, q899–q914 e q1341–q1349 a câmera gira em volta de personagens desenhados e o fundo mostra paralaxe (resíduo 22–57 com velocidade de 1–4). O desenho do personagem é refeito no novo ângulo; não é um recorte plano girando.
7. **Atravessar matéria:** por cima da cabeça (q100–q119), pela janela de dentro para fora (q918–q929) e de fora para dentro (q966–q1010), pelo cano do rifle (q865–q873), pela corda dentro da água (q1736–q1745).

---

## 2 · Luz, sombra e efeitos

**Números globais** (`medidas.json` / `imagem.json`):
- Luminância p50 = 0,397; saturação p50 = 0,475; calor −0,04 (levemente frio).
- Vinheta = 1,014, ou seja, nenhuma.
- Traço de contorno: ~4 px a 1080, cor ~#07030A (preto puxado para o violeta), cobrindo 4,7% dos pixels.

**Paleta**
- Dominante: matiz 210 (azul). Luz típica ~(118,148,200), sombra ~(32,52,87).
- Pele/pêssego (matiz 0): luz ~(250,175,140).
- Nas tomadas subaquáticas (T17, T18, T24, T25) o matiz vai para 180 (teal), com sombra (12,34,41). A T26 vai para o verde (matiz 150).
- **A sombra nunca é preta:** em todas as tomadas a sombra mais escura é azul-marinho ou teal.
- Acentos quentes, sempre em pequenas áreas:
  - laranja das árvores (q129, q1124);
  - amarelo da jaqueta e da legenda;
  - vermelho do xadrez (q1359+);
  - laranja do púlpito (q1843+);
  - respingos laranja na gravata.

**Por tomada** (`planos.json`)

| tomada | luz | sat | calor | o que explica |
|---|---|---|---|---|
| T11 (PP final da escola) | 0,502 | 0,493 | +0,124 | a mais quente: rosto rosa enchendo o quadro |
| T12 (faculdade) | 0,570 | 0,386 | +0,017 | a mais clara |
| T16, T20 (espuma branca) | 0,558 / 0,562 | 0,308 / 0,290 | −0,010 / −0,009 | as menos saturadas |
| T17 (fundo d'água) | 0,213 | 0,615 | −0,125 | a mais escura |
| T26 (água verde) | 0,400 | 0,616 | −0,247 | a mais fria |

**Direção da luz e efeitos, com quadro**

*Sol e contraluz*
- **Contraluz de sol baixo** em toda a sala: os janelões ficam atrás dos personagens (q129, q487, q888) e as sombras dos caixilhos vêm para a câmera, no chão à frente da menina (q627).
- No corredor, contraluz quente no fundo (q0–q46) e janelinha acesa (q105–q128).
- **Rim light amarelo** na jaqueta do garoto (q806–q864).
- **Feixe de sol diagonal** cortando a parede do relógio (q706–q735).

*Brilhos e luzes desenhadas*
- **Sol em disco com halo** (q1359–q1394, q1746–q1828). Brilhos especulares em pinceladas na água (q1380–q1394).
- **Raios de luz subaquáticos** vindos de cima (q1417–q1443, q1646–q1735).
- **Holofote volumétrico** com poeira/partículas e cortina azul-marinho (q1843–q2046).
- **Brilho em estrela de 4 pontas** cruzando as medalhas (q1987–q2000).
- **Luzes vermelha/azul** das viaturas (q1132–q1214).

*Pele*
- **Rubor laranja pontilhado** (halftone) e **gota de suor**: diretor (q440–q464, q1215–q1297) e garoto (q847).

*Profundidade e movimento*
- **Desfoque de profundidade:**
  - fundo desfocado atrás do diretor (q516–q579), da menina (q627) e da multidão da faculdade (q1298–q1345);
  - 1º plano desfocado: folhas (q1124–q1159), nuca (q1346–q1358), plateia (q1843+).
- **Borrão de movimento** só nos chicotes e empurrões rápidos: q120–q128, q680–q682, q706–q709, q1132–q1133, q1736–q1745, q1828–q1842.
- **Queda de saturação** durante o empurrão: 0,46 → 0,15 em q120–q128.

*O que não aparece:* flare de lente, grão de filme animado ou granulado que mude de quadro a quadro. A textura fica parada no desenho (incerto: não medi ruído temporal).

---

## 3 · Ambientes

**3D ou chapado?** O espaço se comporta como 3D. As provas:
- órbitas com paralaxe (resíduo 22–57 com velocidade 1–4 px/q em q55–q99, q580–q591; resíduo médio 26,2 na T04, 23,3 na T15, 27,6 na T21, 48,1 na T29);
- tilt (q738–q741, q1999–q2029);
- grua por cima (q41–q54);
- a câmera atravessa a janela nos dois sentidos (q918–q929, q966–q1010) e passa por cima da cabeça (q100–q119).

A **superfície** de tudo, porém, é desenhada:
- traço preto de ~4 px, hachura nos cabelos/bigode/braços, pontilhado de meio-tom no teto (q402, q1006) e na pele (q1215–q1297);
- tijolo desenhado (q920–q988);
- ondas como padrão de células (q1481, q1751) e espuma como nuvens cumulus com contorno (q1395–q1416, q1489–q1498).

Se é um cenário 3D com textura pintada ou vídeo gerado por modelo a partir de desenhos fica **incerto**. Os morphs (q1110–q1118, q1151–q1161, q1582–q1591) e o personagem redesenhado a cada ângulo de órbita apontam para geração por modelo de vídeo, mas não provam.

**Camadas:** quase sempre há três.
1. 1º plano desfocado ou cortado: mãos, cano, nuca, ombro, folhas, plateia. Aparece em 25 de 58 composições, 48% do tempo.
2. Personagem nítido.
3. Fundo com desfoque leve: janelões, multidão, mar.

**Céu**
- Sala: céu claro atrás de árvores laranja (q129, q888).
- Fachada: morros com névoa (q1149).
- Faculdade: azul chapado sem nuvem (q1298–q1358).
- Praia: gradiente laranja-rosa com cumulus rosados e sol em disco (q1359–q1394, q1457, q1746–q1828).

**Água**
- Superfície em padrão de células azuis com brilhos (q1481, q1751).
- Onda com crista desenhada (q1464–q1488).
- Espuma como nuvem (q1410, q1496).
- Subaquático teal com raios, bolhas e algas (q1433, q1708).
- Parede d'água verde borrada (q1736–q1745).
- Splash em coroa (q1626–q1631).

**Interiores:** teto de placas com grade (q402, q847, q1006), carteiras de madeira, quadro verde, bandeira (q1006), relógio (q727), armários azuis no corredor (q32–q70).

---

## 4 · Personagens

*As fichas de aparência estão na seção 0. Aqui ficam proporção, expressão, pose e animação.*

**Proporções** (grade de 100 px em `K1.jpg`; valores aproximados)

| personagem | quadro | medidas |
|---|---|---|
| Diretor adulto | q890 | ≈ 5 cabeças de altura; ombros ≈ 5 larguras de cabeça |
| Diretor jovem | q1330 | ombros ≈ 3,2 larguras de cabeça |
| Loiro | q1450 | ≈ 5,4 cabeças; ombros ≈ 2 larguras de cabeça |
| Chefe | q1065 | ≈ 2,3 cabeças, agachado |
| Menina | q620 | cabeça grande (o corpo sai do quadro; proporção incerta) |

→ Regra visual: o **herói tem cabeça pequena sobre um torso desproporcional**; os coadjuvantes são mais "normais".

**Expressões** (quadro de prova)
- **Diretor:**
  - sério/calmo (q32, q304);
  - suor + rubor pontilhado com o cano na têmpora (q440–q464);
  - ¾ fechado e piscando (q539–q562);
  - grito para fora com a mão em concha (q913, q930–q988);
  - olhar semicerrado em PPP (q1273);
  - final sério com piscada lenta (q2032–q2040).
- **Diretor jovem:**
  - riso de olhos fechados (q1312);
  - alarme (q1341–q1349);
  - grito correndo com o punho erguido (q1592–q1621);
  - determinado debaixo d'água (q1642).
- **Garoto:**
  - olhos brancos de pupila mínima, dentes tortos (q178);
  - grito com gota de suor (q847);
  - olhos arregalados sem piscar (q1014–q1047);
  - grito de boca aberta no agarrão (q1106–q1121).
- **Menina:** boca em "o" de espanto (q622–q630). Ela não tem fala.
- **Chefe:** bravo, rosto vermelho (q1074).
- **Namorada:** choro com lágrimas escorrendo (q1527–q1554).

**Poses-chave:**
- mãos levantadas (q350–q419);
- mão em "pare" (q888);
- mão em concha na boca (q913);
- sentado com as mãos nos joelhos (q785);
- agachado (chefe, q1074);
- agarrão por trás (q1110–q1118);
- punho para cima correndo (q1621);
- três sentados num tronco (q1806);
- de pé com duas medalhas (q1958).

**Piscadas: só 3 confirmadas, todas do diretor**
- q539–q542 (meio-fechado em q538; ~4 q);
- q560–q562 (~3 q);
- q2035–q2040 (~5–6 q, lenta, a última imagem do vídeo).
- Possível: q440–q442 (incerta).

Ninguém pisca nestes trechos conferidos:
- garoto: q166–q191, q806–q865 e q1017–q1047;
- menina: q617–q640;
- namorada: q1523–q1556;
- diretor: q1215–q1262 (conferido a cada 2 q).

Não verificado: diretor frontal q318–q359 (recorte pequeno) e chefe (q1053–q1085).

**Boca × fala**
- **Diálogo com boca sincronizada:**
  - diretor: boca em "o" em q574–q577 para "go" (q575), Δ 0–2 q;
  - garoto: boca aberta gritando "[fala original]" (q818–q858);
  - diretor gritando para fora: a boca abre e fecha nas sílabas fortes de "[fala original]" (q926–q988).
- **Boca mexendo sobre a NARRAÇÃO** (o personagem "fala" o que o narrador descreve): a namorada em q1524–q1554, durante "[fala original]" (q1522–q1551). Formas de boca:
  1. "o" q1524–q1527;
  2. fechada q1528–q1532;
  3. aberta com dentes q1534–q1539;
  4. fechada q1540–q1542;
  5. "o" q1544–q1546;
  6. aberta q1549–q1554.

  São 6 trocas em ~31 q, ≈ 1 forma a cada 5 q (`B_gf_1523_1556`).
- O grito do garoto no agarrão (q1106–q1121) não tem fala dele; o narrador diz "An officer crawling…".

**Cadência da animação ("em uns" × "em dois")**
- Fração de quadros "em dois" (o desenho repete a cada 2 quadros):

| trecho | tomada | fração |
|---|---|---|
| sala de aula | T02–T11 | ≈ 0,01, ou seja, em uns |
| faculdade/praia | T12 | 0,55 |
| | T13 | 0,24 |
| | T14 | 0,67 |
| | T16 | 0,24 |
| | T20 | 0,56 |
| | T22 | 0,14 |
| | T23 | 0,17 |
| | T24 | 0,55 |

- Trechos contínuos em dois: q1300–q1332 (17 alternâncias), q1482–q1498 (9), q1575–q1591 (9), q1621–q1647 (14).
- Na T19 o resíduo alterna entre ~1–3 e ~25–42 a cada quadro (q1474–q1492): personagem em dois sobre câmera contínua.
- Até a câmera foi animada em dois no começo do pan de q1754 (−100 / −0,5 / −63).
- **Quadros repetidos de fato** (dif < 1): só 13 (q0, 12, 252, 477, 931, 933, 1306, 1531, 1782, 1786, 1822, 2030, 2031). Quase nunca há imagem congelada; mesmo "parado", algo se mexe.

**Ciclos de movimento** (contados nas pranchas `W.jpg` e `L.jpg`; aproximados)

| movimento | quadros | duração | status |
|---|---|---|---|
| Menina andando | q617–q634 | passada completa ≈ 10–12 q | incerto |
| Diretor jovem correndo | q1592–q1617 | passo ≈ 4 q; desenho troca a cada 2 q | incerto |
| Braçada | q1634–q1645 | ≈ 6 q, em dois | — |
| Mergulho do loiro | q1455–q1459 | arco de ~5 q | — |
| Crianças no corredor | q55–q90 | cruzam o quadro em ~6–10 q cada | — |

**IA / derretimentos (morphs)**

| quadros | o que acontece |
|---|---|
| q1110–q1118 | A mão do chefe vai do ombro (q1110) ao rifle (q1112–q1116), e o rifle vira para a vertical em 1 quadro (q1117 → q1118). |
| q1151–q1161 | No abraço das crianças, os corpos se fundem. |
| q1582–q1591 | O nó da corda aparece por metamorfose, em dois. |

- Todos duram ≤ 11 q e caem em momentos de contato/ação, quando o olho está no gesto.
- Fora deles, o desenho se mantém entre as 58 composições: o diretor tem os mesmos óculos âmbar, bigode e gravata com respingos de q32 a q2032.

---

## 5 · Ritmo de edição contra a fala

*Quadro da palavra = início (s) × 23,976, a partir de `transcricao.json`.*

**Densidade**
- 234 palavras em 85,4 s (2,74 p/s) e 58 composições.
- Isso dá 0,68 composição/s, ou ≈ 4,0 palavras por composição.

| bloco | composições | palavras por composição | duração média de cada composição | fala |
|---|---|---|---|---|
| Escola, C01–C33 | 33 | 4,4 | 1,64 s | 2,68 p/s |
| Faculdade/praia, C34–C54 | 21 | 3,3 | 1,08 s | 3,04 p/s |
| Cerimônia, C55–C58 | 4 | 5,0 | 2,13 s | 2,35 p/s |

→ O flashback fala mais rápido E troca de imagem mais rápido. O final desacelera os dois.

**Onde a composição começa em relação à palavra**
- |Δ| mediano de 3 q; 64% dentro de ±3 q e 84% dentro de ±6 q.
- 41% começam antes da palavra.
- Os cortes (`planos.json`) caem a uma mediana de 0,006 s da palavra; 20,7% dos cortes caem em frase.
- A troca de imagem cola no início da palavra. Não espera pausa.

**Eventos de imagem × palavra**

| evento (quadro) | palavra (quadro) | Δ |
|---|---|---|
| C02 começa: grua para cima, q47 | "while" q47 | 0 |
| Parada seca no eixo do rifle, q232 | "The" (boy) q232 | 0 |
| Cano entra no quadro, q420 | "rifle" q422 | −2 |
| Corte para o plano de palco, q465 | "If" q468 | −3 |
| Empurrão para seco no rosto, q516 | "principal" q516 | 0 |
| Boca em "o", q574 | "go" q575 | −1 |
| Ponteiros começam a girar, q720 | "40" q717 | +3 |
| Corte para o garoto gritando, q806 | "I" (want) q818 | −12 |
| Corte para o PP que vai empurrar, q1215 | "safe." q1211 | +4 |
| Corte para o flashback, q1298 | "28" q1301 | −3 |
| Corte para a água vazia, q1417 | "Another" q1417 | 0 |
| Corte na onda, q1489 | "too." q1489 | 0 |
| Corte de ângulo na namorada, q1522 | "begs" q1522 | 0 |
| Corte por correspondência no nó, q1592 | "waist" q1594 | −2 |
| Chicote pela corda, q1736 | "lives." q1738 | −2 |
| 1ª medalha, q1846 | "heroes." q1845 | +1 |
| 2ª medalha, q1898 | "second" q1895 | +3 |
| Detalhe das medalhas, q1970 | "twice." q1970 | 0 |
| Pico do tilt para o rosto, q2012 | "Dan" q2012 | 0 |

- **Imagem que ANTECIPA a fala:**
  - o chefe já está visível na porta em q1006 (C27), e "police" só vem em q1042 (≈ −36 q);
  - o rifle vai à vertical em q1117, e "rips" vem em q1132 (−15 q);
  - o corte para o garoto (q806) vem 12 q antes do grito dele.
- **Imagem que ATRASA:** o nó surge em q1582–q1591 depois de "rope" (q1578, +4 a +13); o splash vem em q1626, depois de "goes" (q1616, +10).

**Duração da composição × conteúdo da fala**
- As cinco composições mais longas seguram uma frase inteira ou uma virada:

| composição | duração | fala |
|---|---|---|
| C50 | 90 q | "drag them back over sharp rocks" |
| C55 | 87 q | "heroes. [fala original]" |
| C15 | 83 q | o pedido do diretor "[fala original]" |
| C33 | 83 q | "[fala original]", a virada |
| C53 | 75 q | "[fala original]" |

- As mais curtas (8–13 q: C44, C52, C36, C42) são de UMA palavra só ("begs", nenhuma, "he", "too.").
- O vídeo termina com 17 q segurando o rosto depois de "Stockwell" (q2021 → q2046 é o fim; o hold limpo é q2030–q2046), com a piscada lenta dentro dele.

---

## 6 · Regras verificáveis (com evidência)

*Cada regra pode ser conferida contra um vídeo novo com o mesmo `quadros.csv`/pranchas.*

1. **A câmera quase nunca está parada.**
   - Parada (< 1 px/q) em ≤ 25% dos quadros: 23,4% aqui. O resto se divide em deriva de 1–4 px/q (~40%) e movimento (~37%) (`medidas.json`).
   - Parada real só em 9 trechos (seção 1, padrão 5).
2. **A composição nova chega por movimento de câmera, não por corte.** 32 das 57 chegadas são câmera contínua (catálogo de transições).
3. **Chicote → parada seca, sem quique.** Acelera em 3–19 q e cai de > 36 para < 4 px/q em 1 quadro, sem inversão de sinal.
   - Casos: q55, q143, q166, q232, q516, q915, q1641.
   - Prova: dx/dy em q50–q62, q226–q240, q510–q524, q908–q922.
4. **Movimento de "respiração" freia em ease-out geométrico de 8–35 q** (fator ≈ 0,6–0,8 por quadro): q170–q188, q201–q217, q765–q800, q875–q895, q1464–q1482, q1754–q1762, q1963–q1997, q2012–q2028.
5. **Corte, quando existe, é escondido.**
   - Das 25 trocas de tomada, 13 são escondidas ou ligadas: borrão de chicote (6), cortina de 1º plano de 4–6 q (4), foco/desfoque (2), correspondência (1).
   - No bloco da escola (54 s) há só 3 cortes secos.
   - Prancha `s_0676_0687`, `s_0702_0713`, `s_1044_1055`, `s_1356_1367`, `s_1488_1499`.
6. **1º plano ocupado em ~metade do tempo** (48,3%; 25 de 58 composições): mãos, cano do rifle, nuca, ombro, folhas, plateia.
7. **A arma é eixo de câmera.** 7 composições têm o rifle no 1º plano ou a câmera no eixo dele (C06, C08, C13, C15, C23, C24, C28); a câmera chega a atravessar o cano (q865–q873).
8. **A troca de imagem cola na palavra.**
   - Início de composição a |Δ| ≤ 3 q da palavra em 64% dos casos e ≤ 6 q em 84%.
   - Os pontos de ênfase caem no quadro exato da palavra: parada seca em "principal" (q516); pico do tilt em "Dan" (q2012); "Another", "too.", "begs" e "twice." com Δ 0.
9. **Ritmo por bloco.**

   | bloco | composição média | troca de imagem |
   |---|---|---|
   | Abertura/sala | 1,64 s | sobretudo câmera viajando |
   | Flashback | 1,08 s | 8 cortes secos em 22,7 s |
   | Final | 2,13 s | 1 plano único de 8,5 s |

10. **Final = empurrão longo + tilt + hold com piscada.**
    - Empurrão: ease-in de 60 q e ease-out de 30 q (q1903–q1997).
    - Tilt de 30 q com pico na palavra do nome (q1999–q2029).
    - Hold de 17 q com a piscada lenta (q2030–q2046).
    - Sem cartela final.
11. **Virada narrativa = empurrão ease-in exponencial que corta no pico.** 83 q, de 1 px/q até 67 px/q, terminando em ECU dos olhos (q1215–q1298), com corte seco direto para a outra época.
12. **Luz de sol baixo em ~2/3 do vídeo** (64,9%: interior em contraluz 48,6% + pôr do sol 16,3%). As sombras dos caixilhos vêm na direção da câmera (q129, q627).
13. **Sombra azul-marinho, nunca preta.**
    - Sombra típica (32,52,87); a sombra subaquática é (12,34,41).
    - Matiz dominante 210, luz p50 0,397, saturação p50 0,475, vinheta nenhuma (1,014).
    - O preto existe só no traço (~#07030A, 4 px, 4,7% dos pixels).
14. **Um acento quente por quadro sobre o azul:** árvores laranja, jaqueta verde-limão, xadrez vermelho, púlpito laranja, legenda amarela (R1–R3).
15. **O herói é sempre o mesmo desenho e tem proporção exagerada.**
    - Torso ≈ 5 larguras de cabeça, ≈ 5 cabeças de altura (q890).
    - Acessórios fixos de q32 a q2032: óculos âmbar, bigode hachurado, gravata com respingos.
    - A versão jovem mantém a cabeça pequena (q1330).
16. **Piscada é rara e só do herói:** 3 em 85 s (q539–q542, q560–q562, q2035–q2040). Coadjuvantes não piscam nos trechos conferidos.
17. **Animação em uns na ação principal, em dois no flashback.** Fração em dois ≈ 0,01 na sala contra 0,14–0,67 nas tomadas da praia; trechos q1300–q1332, q1482–q1498, q1575–q1591, q1621–q1647.
18. **Morph tolerado só no gesto, ≤ 11 q:** q1110–q1118, q1151–q1161, q1582–q1591.
19. **Legenda queimada fixa.**
    - Amarela (222,180,2), contorno preto, y = 0,80, 72 px.
    - 1–2 palavras, 0,5 s por cartela.
    - Entra 36 ms depois da palavra, com o 1º quadro semitransparente.
    - Presente em 94% dos quadros e sem nenhum outro texto na tela (`legenda.json`).
