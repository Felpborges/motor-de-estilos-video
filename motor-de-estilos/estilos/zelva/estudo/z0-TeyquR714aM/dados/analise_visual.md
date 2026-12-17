# Análise visual quadro a quadro — z0-TeyquR714aM (short animado, faroeste)

*105,5 s · 24 q/s · 2533 quadros · 1080×1920. Feita em 15/12/2026 lendo as 43 pranchas de `pranchas60/` (todos os quadros, nenhum pulado), cruzando cada uma com `quadros.csv` (velocidade, escala, rotação e resíduo por quadro), e conferindo os pontos duvidosos em tiras extraídas da 1080 (recortes em `scratchpad/visual_z0/`). A decupagem a 4 q/s (`decupagem.md`) foi usada como mapa; onde discordo dela, digo onde e por quê (seção 5.4).*

**Como ler os números.** "v" = velocidade da câmera em px/quadro a 1080 de largura (a mesma das barras das pranchas: v = √(dx²+dy²) + 5,4·|escala%| + 9,4·|rotação°|). "R" = resíduo (movimento local que o modelo global de câmera não explica: paralaxe, órbita, personagem se mexendo). "+" = empurra, "−" = recua. Listas de v entre colchetes são quadro a quadro.

**Limite importante do fluxo óptico (vale para o documento inteiro).** O `quadros.csv` mede bem empurra, recua, pan, tilt e chicote, mas fica **cego em órbita, travelling para dentro da profundidade e céu liso**: nesses trechos ele marca v ≈ 0–2 com R alto. São **393 quadros (15,5 %)** com v < 4 e R ≥ 20, e 237 dos 612 quadros "parados" (39 %) têm R ≥ 20, ou seja, a câmera estava andando. Exemplos conferidos a olho: órbita q46–59 (v 0–1, R 37–73), órbita q309–338 (R até 92 em q311), travelling até a cabana q987–999 (v 0–1, R 20–24), travelling rua abaixo q1588–1596 (R 44–69), recua do galope q0–45 (céu liso, v 0–2 mas o líder encolhe de PM a PC). Nesses casos a descrição vem dos quadros, não do número.

---

## 1. Câmera, quadro a quadro, prancha por prancha

**P01 · q0–59.** Abre já em movimento: recua junto com o galope (o líder encolhe de PM, chapéu no topo em q0, a PC com os cinco cavaleiros atrás em q30); o csv marca só 0–2 px/q porque o fundo é céu salmão liso. Dois trancos verticais curtos q2–4 (9,10,6 −) e q7 (12). q44–59: **órbita para a direita do líder** sem corte: em q47–49 ele cresce e gira, q50–53 vira PP de perfil com a arma, q54–57 a câmera passa por ele (o rosto sai pela esquerda), q57–59 fica a mão com o revólver em 1º plano e a casa ao fundo desfocada. O csv dá v 0–1 com R 37–73: é a assinatura de órbita deste vídeo.

**P02 · q60–119.** q60–66 POV da mão; a câmera parada (v 0) e quem se mexe é o revólver girando para mirar. **Clarão** q67–68 (2 q); quando ele some (q69) a câmera já está ~2× mais perto: salto escondido no flash. Empurra-tilt q76–80 [19,20,20,23,26] (Σy −62, +8 %), segura q81–89, **grua por cima do corpo** q93 (67 px num quadro) e q94–99 o corpo sai pela base enquanto a câmera sobe a escada. q100–119 empurra para o menino: o csv dá 1–3 px/q, mas o menino cresce ~3× (de ~¼ da altura em q100 a PM em q119): fundo escuro de tábuas, o fluxo subestima.

**P03 · q120–179.** A empurra lenta continua (D 1–2 px/q, Σesc +2 %) com um acento q134–135 [14,11]. q137–156 rolagem leve (Σrot +0,6°). q156–170 a câmera desliza para a esquerda (o menino vai para a borda esquerda) e a porta do celeiro à direita revela o campo iluminado; o vizinho entra pela borda direita (chapéu em q165). q171–182 recua + pan [29,20,29,17,5,13,13,11,10,10,9,6] (Σx −67, −10 %), freando em ~9 q.

**P04 · q180–239.** Deriva q183–188. **Empurra com rampa longa e parada seca** q189–208: [4,4,6,8,9,10,11,13,17,15,17,19,33] (12 q de rampa) + [40,47,58,69,68,71,68] (7 q de pico, Σesc +71 %) e em q209 cai para 1: para em um quadro, cravada no ataque de "boy's" (q209). Inserto das mãos q209–224 quase parado. Tilt q225–227 [35,29,18] (freia em 3 q). q229–236 o csv diz "parado" mas R 36–58: a câmera sobe pelo macacão do vizinho (q233–235) até o rosto (q236). **Chicote vertical** q238–239 [148,119] com borrão.

**P05 · q240–299.** Frenagem do chicote: [111,74,65,53,42,26,13] em q240–246, total de ~8 q de ease-out; pousa no rosto do vizinho sem passar do ponto, no ataque de "May" (q245). Depois **empurra linear**: q254–276 v 7–10 constante (~+0,7 %/q por 23 q), cai a 3–4 px/q em q277–299 (deriva de empurra).

**P06 · q300–359.** Deriva de empurra 4–5 px/q até q306; q310 um quadro de 53 px dispara a **órbita** em volta da cabeça do vizinho (q309–316, v 0–2, R 25–92): ele passa de frente a perfil/costas e o campo com o corpo do pai aparece. q312–329 parado (R 27, ele se mexe). **2ª órbita** q330–338 (R 29–69): o vizinho gira de frente, o menino entra pela esquerda (q334), o vizinho sai pela direita (q336–338). q357–359 empurra [13,12,6].

**P07 · q360–419.** Empurra curta q360–364 [9,8,5,8,8], deriva, um ajuste de recua q372–377 [7,8,12,10,10,10] (−7 %). **Empurra linear** q390–408: [13,20,21,20,22,22,21,22,22,22,22,21,22,23,23,23,23,23,27] (entra em 1 q, 18 q a ~22 px/q, Σesc +62 %) e é interrompida pelo corte em q409. Durante ela o cano do revólver em 1º plano cresce e **desfoca** (disco preto de borda macia, q396–408) enquanto o rosto continua nítido. q410–419 recua linear [9,7,7,7,9,9,6,6,8,8] no pai.

**P08 · q420–479.** Recua + tilt para baixo: pico curto q422–423 [20,23], depois 6–11 px/q constantes q430–442 e deriva 2 até q448 (Σy −39, −5 %): o pai vai de PM a PG e a multidão entra por baixo. q449–479 deriva 1–3 px/q.

**P09 · q480–539.** Deriva q480–499. **Montagem redesenhada** q500–505: seis quadros, cada um um desenho novo em escala maior (PC → PM → PP, ~×1,3 por quadro); o csv dá só 2–5 px/q porque não é zoom óptico. q506 PP do pai, q507–508 PPP, q509 olhos do menino (raccord). **Recua que entra no pico e para seco** q511–517: [65,84,87,91,86,89,79] (Σesc −80 %) → q518 = 1. Parado/deriva q518–539.

**P10 · q540–599.** Deriva q540–548. **Órbita** para a direita q549–557 (v 0–2, R 22–48): o menino passa de frente a 3/4. Subida q558–569 [22,5,6,9,11,8,6,7,9,9,10,14] + chicote de 1 q (q570, 88). q571–599 o csv marca parado/deriva com R 20–40, mas o menino cai de PM a PC pequeno e gira para perfil: recua + órbita de volta (~20 q).

**P11 · q600–659.** Plano lateral parado (v 0–2) q600–618. Montagem dia/noite com o mesmo enquadramento, cinco cortes: q619, q627, q638, q646, q654 (8–11 q cada); câmera parada em todas, só um ajuste q656–657 [8,6].

**P12 · q660–719.** Corte para o poente em q662. **Órbita/empurra** q662–679 (v 0–9, R 10–20): o adolescente vai de PC 3/4 a PM frontal. Recua q680–690 [8,11,5,5]. q690–711 ele caminha para a câmera e a câmera recua no mesmo passo (tamanho constante, v 7–13) com **rolagem alternada** (Σrot −1,8° em q692–698, +1,7° em q700–705), como balanço de câmera na mão. q712–719 a moldura escura do portão do forte entra pelo topo e pela direita: a câmera atravessa o portão de costas.

**P13 · q720–779.** **Recua através do portão** q723–741: [8,15,13,13,13,13,12,15,16,14,14,18,12,16,12,10,11,9,4] (entra em 1–2 q, platô ~15 q, freia em ~5 q, Σesc −35 %); soldados entram pelos lados em 1º plano. Deriva q742–749. Empurra que sobe devagar q750–766 [5,5,5,6,7,8,7,…,13] e **vira chicote** q767–770 [36,69,95,112] (acelera em 4 q) com borrão forte q771–775 (R 42–57): chicote lateral + zoom que pousa no PP do soldado em ~q776.

**P14 · q780–839.** Deriva de empurra 3–8 px/q no soldado (q780–800). Montagem q801–804. **Chicote lateral** q805–808 [124,111,88,60] (começa no pico e freia em 4 q), q809–810 [34,14], e parado q811–839 (v 1–3). **Rack de foco** sem mover a câmera: nitidez do centro (`nit_centro`) cai de ~770 (q809–812) para 88 (q816) em 4 q (o foco vai para as estacas em 1º plano) e chega a 7–60 em q829–840.

**P15 · q840–899.** **Empurra ease-out** q843–848 [82,80,51,23,8,4] (pico no 1º quadro, frenagem ~5 q) e o foco volta ao adolescente junto (`nit_centro` 79 → 1059 em q841–845 = rack de volta). Deriva de empurra q849–865 (+5 %). Corte q866 (coronel); parado com R alto q866–893 (ele estende a mão, câmera contorna). Pan q894–899 [11,12,10,9,9,9] linear.

**P16 · q900–959.** O pan **acelera** q900–907 [7,5,5,6,8,10,13,28] (ease-in 7 q) e vira órbita q908–917 (v 0–1, R 32–47): o coronel sai pela direita, o adolescente gira para a frente. **Empurra ease-out clássica** q918–939: [95,71,57,39,35,29,23,18,15,13,12,10,9,9,8,7,7,7,6,5,4,4] (pico no 1º q, 21 q de frenagem exponencial, Σesc +72 %). Parado q940–956. Começa a recuar q957–959 [6,11,20].

**P17 · q960–1019.** **Recua acelerando** [32,61,100,147] (q960–963, ease-in de 7 q contando q957) e, durante ela, o fundo do forte escurece e vira floresta noturna (q961–966) com o personagem como âncora. q970–982 órbita para trás do cavaleiro (v 0–2, R 20–22). Pan q983–986 [31,32,37,45] (Σx −73). **Travelling para a frente** até a cabana q987–999 (csv 0–1, R 20–24: cego): a cabana vai de pequena a janela enchendo o quadro em ~13 q, pinheiros passando. q1000–1019 empurra lenta [7,6,6,6,5,4,4,5,3,…] (+14 %).

**P18 · q1020–1079.** Empurra 4–5 px/q até q1025. q1026–1028 a janela encolhe com borrão (recua-chicote de 3 q; csv P com R 51/22) e o corte real para o zenital é **q1029**. Zenital q1029–1057 parado (v 0–1, R ≈ 1: plano chapado). **Chicote vertical** q1058–1066 [23,53,102] + R 47–31: a câmera "levanta" do zenital para o frontal com borrão (~9 q). Empurra lenta 3–5 px/q a partir de q1072.

**P19 · q1080–1139.** Empurra constante 3–5 px/q q1080–1104. **Rampa e parada seca** q1105–1116: [4,5,5,5,5,6,8,14,27,35,39] → 2 (ease-in ~10 q). Pequenos acentos q1117 (35), q1120 (19). Deriva q1121–1139 com micro-recuas de 4–5 px/q.

**P20 · q1140–1199.** **Recua ease-out** q1143–1154: [82,80,72,65,57,45,33,25,17,13,10,4] (pico no 1º q, ~12 q de frenagem), pousando em "slow." (q1154). Parado q1155–1169 (a mão do herói entra e mira). **Empurra através da fumaça acelerando** q1173–1176 [45,69,83,115]. Chicote vertical de 1 q em q1186 (141) acompanhando o chapéu que voa. Recua acelerando q1193–1199 [9,4,12,13,17,26,40].

**P21 · q1200–1259.** Um único movimento de ~58 q: grua/recua rápida q1200–1211 [68,74,…,106,90,91,96,97,77], depois **recua+tilt linear** q1212–1236 (5–8 px/q constantes, ~25 q), **rampa** q1237–1248 [7,8,9,9,10,12,12,12,13,14,16,35] (~12 q), pico q1249–1252 (R 39–49) e **frenagem** q1252–1257 [71,62,51,42,34,22] (6 q) até parar em q1258 no POV.

**P22 · q1260–1319.** **Tranco de recuo do tiro** q1262–1265 [18,19,11,10] (4 q), única "câmera que reage ao disparo". Corte q1272 ("drops"): câmera **parada** q1273–1295 (v 0–1), deriva de empurra q1296–1317 (+5 %). Corte q1318.

**P23 · q1320–1379.** Desliza para a esquerda com rolagem q1320–1332 [8,6,6,6,6,7,7,6,8,4,5,7,6] (Σx −42, Σrot +1,6°), linear. q1340–1375 a velocidade alterna 4–9 / 1–2 a cada quadro: a aproximação MP → PP é feita **em degraus de 2 q** (q1366 = q1367, q1368 = q1369…, cada degrau ~5–8 % de escala). Montagem q1376: PPP também em pares (q1376–77, q1378–79).

**P24 · q1380–1439.** Corte q1382 (3º assassino) e recua em degraus de 2 q; montagem q1387; recua + pan q1388–1398 (v 0–2 mas R 33–43); pan curto q1399–1401 [42,23,5]. **Parado** q1402–1430 (v ≈ 1, R ≈ 1). **Pan acompanhando o tiro** q1431–1436 [11,34,56,66,60,56] (Σx −221).

**P25 · q1440–1499.** q1440–1462 a câmera desce e **gira** acompanhando a queda (v 0–2, R 29–63: cego). Raccord gráfico em q1463. **Recua com rotação** q1468–1487: [166,149,148,133,105,97,(0),164,70,62,55,56,48,39,35,30,24,19,14,9] (pico no início, frenagem ~13 q, Σesc −95 % e −54 %). O caixão gira de vertical para horizontal: **≈90° de rotação visual** (q1463 → q1475) que o csv não mede (Σrot −0,4°). Deriva q1488–1499.

**P26 · q1500–1559.** Deriva q1500–1509. **Grua descendo em arco** q1510–1520 [7,22,47,70] + R 50–63: do plongée alto ao contra-plongée junto ao caixão em ~6 q contínuos (conferido na 1080: não há corte em q1518). Deriva q1520–1545. **Grua/tilt com rampa** q1546–1559 [7,7,8,9,11,13,17,18,22,17,29,28,27,31] (ease-in 14 q).

**P27 · q1560–1619.** A grua termina q1560–1562 [32,32,36]; **órbita/pan** acompanhando o adolescente que vira e anda (q1563–1589, v 0–3, R 23–51). **Travelling para a frente** rua abaixo q1588–1596 (v 0–2, R 44–69; só q1595 = 77). Empurra lenta q1596–1614 (+7 %). **Recua acelerando** q1615–1618 [28,67,99,114] (ease-in 4 q) com borrão.

**P28 · q1620–1679.** Chicote lateral de 2 q (q1622–1623) até o inserto da mão; parado q1624–1646. Corte q1648; **empurra em sino curto** q1648–1657 [57,83,110,(1),131,138,118,84,52,17] (acelera 3 q, pico 2 q, freia 5 q), pousando em "outside." (q1656). Deriva de empurra q1658–1676 (+5 %). Recua q1677–1678 [24,105].

**P29 · q1680–1739.** **Recua passando pelo ombro** q1680–1683 [~,101,58,26] (contínua, conferida na 1080). Deriva q1684–1711. **Chicote-órbita** q1713–1721 (v 25 e depois 0–1 com R 42–49): fundo riscado na horizontal, personagem nítido. **Órbita rápida** q1729–1737 (R 20–33): o adolescente passa de 3/4 a frente e o fundo desliza (prédios de tijolo → céu e casas baixas).

**P30 · q1740–1799.** Deriva de empurra q1740–1774 (+4 %). Corte q1775. Tranco vertical q1776–1777 [71,85], **recua** q1780–1782 [76,92,93] que continua visualmente até q1790 (v 0, R 43–47), depois órbita enquanto o líder vira o cavalo (q1790–1799, R 20).

**P31 · q1800–1859.** Órbita para trás do líder q1800–1819 (v 0–1, R 19–24). Câmera parada enquanto ele se afasta (q1820–1832). q1833–1835 a câmera **avança e ultrapassa** o cavaleiro (silhueta enorme borrada no centro em q1833, na borda esquerda em q1834) e segue para o horizonte vazio (v 0: cego). **Fusão** q1838–1840. Empurra (q1844 = 52) e deriva; q1848–1859 a câmera anda no mesmo passo do adulto (enquadramento fixo).

**P32 · q1860–1919.** Empurra linear nas costas do adulto [18,17,14] e [12,18,19,19,19] (q1860–1871). Deriva enquanto a porta abre (q1872–1903). **Empurra em sino** passando pelo ombro q1904–1914: [30,37,41,47,60,53,52,41,43,30,12] (rampa 3 q, platô ~6 q, frenagem ~3 q; +60 %).

**P33 · q1920–1979.** Deriva q1920–1935. **Recua em sino simétrico** q1936–1949: [11,15,19,24,31,33,33,34,32,28,23,19,17,9] (rampa 5 q, platô 4 q, frenagem 5 q; −48 %, Σrot −1,7°). Parado/deriva q1950–1978.

**P34 · q1980–2039.** **Empurra que só acelera** q1980–1987 [14,19,26,35,43,52,61,69] e para seco em q1988 (1), um quadro depois de "You" (q1986). Segundo golpe curto q1992–1994 [43,23,10] (ease-out 3 q). Deriva q1995–2031. **Recua-chicote** q2033–2035 [100,108,103], começando no ataque de "Five" (q2033), contínua até o POV (q2041).

**P35 · q2040–2099.** POV q2041–2090: a câmera desce devagar (Σy −84 em 50 q, 2–4 px/q) enquanto o tiroteio acontece. Pan q2091–2092 [11,22] e **órbita** q2093–2099 (R 27–50) para o perfil do adulto (o evento "corte" de q2096 é falso: é a órbita).

**P36 · q2100–2159.** Órbita contínua das costas ao 3/4-frente q2100–2126 (v 0–3, R 9–17). **Empurra que entra a 21 e assenta numa linear**: [21,17,12,10,10,10,9,7,8,7,6,6,6,7,7,7,7,8,7,7,…,9,10,8,9] (q2127–2159, Σy +140, +23 %).

**P37 · q2160–2219.** A empurra linear continua 7–13 px/q até PP (q2160–2183). Corte q2184: **pan lateral quase constante** 16–22 px/q (q2184–2200), acento q2201 (35), 11–16 px/q (q2202–2209), [32,32,31,27] (q2210–2213) e freia para 5–7 (q2214–2219). Σx +422 no trecho.

**P38 · q2220–2279.** Deriva q2220–2238. **Empurra longa e assimétrica** q2239–2277: rampa [4,5,6,6,7,9,11,13,16,19,19,17,20,28,40,39,54,61] (~18 q), **platô** 65–83 px/q por 13 q (q2259–2271), frenagem [39,28,24,21,17,13] (~6 q); Σesc +75 %. Termina dentro da cortina de tecido (q2276–2279).

**P39 · q2280–2339.** Tecido passa (q2280–2281, 56/46). Mascote: recua com a câmera **quicando na vertical** junto com os pulos dele (Σy −119 q2289–2291, −38 q2292–2295, +147 q2296–2298, −121 q2301–2303…: meio ciclo a cada ~5–6 q). **Chicote-pan** q2330–2339 [72,87,…,59] do mascote para a arquibancada (o "corte" q2335 é falso).

**P40 · q2340–2399.** Torcida: empurra com tremor em 2s q2341–2356 [4,40,38,21,18,22,10,23,14,28,5,32,5,34,5,37] (a pose da câmera muda a cada 2 q). Recua + pan irregular q2357–2383 (Σrot −8,7° em q2336–2384, a maior rolagem medida). **O chicote mais rápido do vídeo** q2386–2395: [184,169,122,89,160,191,106,71,60,50] e para em q2396 (3) no mascote, no ataque de "Oklahoma" (q2389) a "State" (q2402).

**P41 · q2400–2459.** **Arco lateral em sino limpo** q2403–2429: [12,13,16,18,19,19,21,23,23,23,24,24,24,24,25,26,25,23,20,19,17,12,12,7,8,7,6] (rampa ~8 q, platô ~10 q, frenagem ~9 q; Σx +340, rolagem +3,6°), pousando em "Almost" (q2429). Empurra linear 4 px/q q2430–2459.

**P42 · q2460–2519.** **Grua/tilt para cima acelerando** q2460–2485 [6,6,7,7,7,8,9,8,9,9,10,11,18,17,18,17,20,22,23,23,23,22,21,20,18,18] (Σy +237): sobe até o holofote. Recua linear ~7 px/q q2497–2513 (Σy −76).

**P43 · q2520–2532.** Deriva final ~3 px/q até o último quadro. Não há quadro segurado nem fade: o vídeo acaba com a câmera ainda andando.

### 1.1 Padrões de curva

**Medida automática** (`scratchpad/visual_z0/curvas.py`, 38 movimentos com pico ≥ 15 px/q e ≥ 5 q, sem atravessar evento): aceleração (de 25 % do pico até o pico) **mediana 3,5 q** (p25 1, p75 10); frenagem (do pico até 25 %) **mediana 3 q** (p25 0, p75 7); platô acima de 80 % do pico mediana 2,5 q; duração mediana 13,5 q. Dos 23 com pico > 40 px/q (chicotes): duração mediana 11 q, aceleração 2 q, frenagem 3 q. A mediana esconde que as curvas são de cinco famílias distintas:

1. **"Entra no pico e freia" (ease-out exponencial).** Começa já rápida (logo depois de um corte, de um chicote ou de um evento) e decai: q238–246 (148 → 13 em 8 q), q843–848 (82 → 4 em 5 q), q918–939 (95 → 4 em 21 q), q1143–1154 (82 → 4 em 12 q), q1468–1487 (166 → 9 em ~19 q), q1252–1257 (71 → 22 em 6 q), q2389–2395 (191 → 50 em 6 q). **Frenagem típica: 5 a 12 q** (21 q na mais longa).
2. **"Rampa e parada seca."** Acelera em 7–12 q e para em 1 q: q189–208 (rampa 12 q, pico 7 q, 68 → 1), q511–517 (65–91 por 7 q → 1), q1105–1116 (rampa ~10 q → 2), q1980–1988 (rampa 8 q → 1). **Aceleração típica: 8 a 12 q.** Essas paradas caem no ataque de uma palavra (q209 "boy's", q1988 um quadro depois de "You").
3. **Sino (ease-in-out).** q1936–1949 (5/4/5 q), q2403–2429 (8/10/9 q), q1904–1914 (3/6/3), q1648–1657 (3/2/5), q1237–1257 (12/4/6), e o sino assimétrico q2239–2277 (rampa 18 q, platô 13 q, frenagem 6 q). Quando é assimétrico, a rampa é mais longa que a frenagem.
4. **Linear (velocidade constante).** q254–276 (7–10 px/q por 23 q), q390–408 (20–23 px/q por 18 q), q1212–1236 (5–8 por 25 q), q2135–2183 (6–13 por ~48 q), q2184–2200 (pan 16–22), q2430–2459 (4 px/q), q2497–2513 (~7). É o "motor" das deriva-empurras e costuma suceder um ease-out (q2127–2135 21 → 6 e depois constante).
5. **Chicote.** Fica 2 a 6 q acima de 60 px/q: q238–239, q768–770, q805–808, q1059–1060, q1186 (1 q), q2386–2391. Acelera em 1–4 q (q767–770: 36, 69, 95, 112) e freia em 4–8 q. Em todos os chicotes conferidos o **personagem fica nítido e só o fundo borra** (q1714–1721, q1729–1737, q2330–2339). Pico de 191 px/q (q2391).

**Como a câmera pousa.** (a) **Nunca passa do ponto e volta**: das 6 "reversões" que o detector achou, nenhuma é overshoot (são o tranco de recuo do tiro q1262–1265, o quique da dança q2289–2322, o tremor da torcida q2341–2356 ou cortes). (b) Depois de pousar, ela **continua derivando** 1–4 px/q quase sempre: só ~375 quadros (~15 %) têm v < 1 e R < 20 (parada de verdade), e os "segura" duram 5 q na mediana (`planos.json`). As paradas longas e limpas são raras e todas têm motivo: zenital q1029–1057, mesa de pôquer q1402–1430, adolescente a cavalo q1273–1295, inserto da mão q1624–1646, estacas q811–839. (c) O pouso cai no ataque de palavra em boa parte dos movimentos grandes: q209 "boy's" (0 q), q246 "May" (+1), q1154 "slow." (0), q1656–1657 "outside." (+1), q1988 "You" (+2), q2429 "Almost" (0); e começa no ataque em q2033 "Five" (0).

**Rolagem.** Pouca e suave: ±1,6–1,8° em balanços (q692–705, q1320–1332, q1936–1949), +3,6° no arco do mascote (q2403–2429), −8,7° na torcida (q2336–2384). A exceção é a rotação de ~90° do caixão (q1463–1475), que o csv não registra.

**Foco.** Profundidade de campo rasa de câmera real: o 1º plano desfoca quando chega perto (cano em q396–408, cabeça do cavalo em q1148–1149, ombro em q1902–1905) e há **dois racks** medidos: para as estacas em q812–816 (`nit_centro` 770 → 88 em 4 q) e de volta para o adolescente em q841–845 (79 → 1059).

---

## 2. Luz, sombra e efeitos

### 2.1 Por cena

| cena (quadros) | de onde vem a luz | cor da luz / da sombra | o que se vê |
|---|---|---|---|
| Fazenda ao poente (q0–408) | sol baixo **atrás** dos personagens (disco visível q60–66; contraluz) | céu salmão; pele rosa L(220,130,158) com sombra no mesmo matiz S(123,75,89); sombra de cenário azul-marinho L(90,102,131)/S(31,36,56) (`imagem.json` T01) | casa e varanda em sombra azul (q69–99, q100–170); porta do celeiro com luz laranja estourada ao fundo (q160–233); campo com a sombra azul longa e diagonal da casa e horizonte amarelo (q312–329) |
| Discurso na cidade (q409–509) | sol alto pela frente/esquerda | céu azul-claro; fachadas brancas com sombra azul; pele rosa-quente | névoa/poeira rosada entre a multidão e as fachadas (q429–499) = perspectiva aérea |
| Campo de treino (q510–661) | poente atrás à direita (disco branco com halo q518–549, q574–576) e depois dia/noite alternados | dia: céu azul, cúmulos brancos, campo verde; noite: azul-marinho S(0,11,25) com clarões amarelos (T07/T09) | **mudança de luz dentro da tomada** q600–618: luz estável (0,42) e calor caindo de 0,057 para 0,018 (o chão passa de laranja a azul) |
| Forte (q662–1000) | poente atrás do portão (sol branco com halo forte q667–720) | chão rosado, paliçada azul, sombras lilás-azuladas | névoa dourada no campo atrás do portão; luz dia no coronel (frontal suave) |
| Floresta e cabana (q961–1271) | luar sem fonte + **janela e porta acesas** | noite azul S(6,13,29) (T17); interior laranja L(244,148,92); neve rosada pela luz da porta | feixe trapezoidal quente no chão do zenital (q1029–1057); **contorno de luz** laranja na silhueta do assassino gordo (q1080–1139) |
| Trilha ao poente (q1318–1379) | sol vermelho chapado no horizonte, atrás do cavaleiro | céu lilás, nuvens rosa em faixas; rosto em sombra azulada | **rim light** rosado-branco fino em cavaleiro e cavalo (q1320–1375) |
| Saloon do pôquer (q1382–1462) | **luminária pendente** | cone amarelo-quente; paredes azuis; chão vermelho; sombra quase preta S(27,10,12) | **cone de luz volumétrico semitransparente** que lava o velho sentado sob ele (q1392–1436) |
| Enterro (q1463–1567) | sol baixo pelo alto-esquerdo | grama verde-oliva, sombras longas diagonais azul-esverdeadas | sombras das pessoas compridas no gramado (q1475–1509) |
| Rua do "SALCON" (q1568–1774) | sol lateral, dia | fachada azul; poeira rosada S claro | **névoa de poeira rosada** no chão cobrindo as pernas (q1596–1614, q1620–1646) |
| Deserto (q1775–1837) | sol no horizonte em contraluz | céu laranja-amarelo; silhueta preta | **bloom** branco-amarelo do sol (q1820–1837), poeira marrom nos cascos |
| Saloon final (q1838–2183) | candelabro dourado + janelas noturnas | âmbar dentro, azul fora; sombras marrom-avermelhadas S(40,21,23) | poça de luz circular no chão sob a mesa (q1905–2035); névoa azulada no fundo (q1880–1899); **a luz vira de âmbar para azul conforme a órbita** (q2091–2099) |
| Praça (q2184–2281) | dia difuso | céu azul-claro, poeira clara | chapéus jogados no ar (q2194–2201) |
| Estádio (q2282–2532) | **holofotes** atrás e acima (contraluz branca) | céu azul-escuro, gramado verde iluminado | **feixes de luz volumétricos** diagonais (q2403–2459), **flare** em estrela do holofote crescendo no fim (q2510–2532) |

**Regras de luz que se repetem.** A luz quente fica na fonte (sol, porta, luminária, candelabro) e quase sempre **atrás** do assunto; o ambiente em sombra é frio (azul, lilás, azul-esverdeado); a sombra própria da pele fica no mesmo matiz rosa, escurecida (razão ~0,5–0,7 de dia: T01, T25, T26, T38). O traço também se tinge com a cena: perto do preto, mas puxa para azul-escuro nas cenas azuis (T31 #021A31, T15 #091D21) e para marrom nas quentes (T14 #4D2515).

### 2.2 Todos os efeitos visuais, com os quadros

- **Clarões de tiro**: estrela de raios amarelo-branca grande (q67–68, cobre ~60 % do quadro, com resto de chama laranja em q69–70); estrelinhas no cano (q600, q609, q619–620, q630, q638–639, q648–649, q1261, q1684–1687, q2048–2049, q2056–2058); listra horizontal amarela atravessando a mesa (q1434–1435); clarões laranja pequenos nos pistoleiros (q2049–2051, q2058–2059); brilhos em estrela ritmados nos canos do mascote (q2299, q2311, q2323, a cada 12 q).
- **Riscos de bala**: linhas brancas finas do cano até a estaca (q821, q831, q836).
- **Partículas**: garrafas estourando em estilhaços brancos cintilantes (q601–603, q610–617, q620–623, q631–637); lascas de madeira das estacas voando (q822–829, q831–836); lascas escuras no topo (q1266–1271); gotas de suor saltando da cabeça (q1127–1139).
- **Fumaça**, três tipos: (1) **fita desenhada com contorno** que sobe do cano em espiral e se enrola em laço (q846–865); (2) **nuvens fofas sem contorno** que explodem do cano e cobrem o quadro (q1170–1176 "cortina", q1262–1265, q1688–1714, q2050–2090 enchendo a sala); (3) **fios finos em caracol** (q1281–1300 do cano, q1910–1980 no fundo do saloon). Fumaça-neblina espessa atravessando a órbita (q2100–2130).
- **Poeira**: camada de poeira azulada na base do galope (q30–45); nuvens marrons nos cascos (q1820–1833); poça de poeira iluminada laranja aos pés (q630–653); névoa rosada no chão da rua (q1596–1646).
- **Brilho (bloom/halo)**: sol branco com halo (q518–549, q574–576, q662–720); sol no horizonte (q1820–1837); porta acesa estourando (q1067–1095); candelabro (q1880–2099); holofotes (q2282–2532) e flare final (q2510–2532).
- **Luz volumétrica**: cone da luminária (q1392–1436); feixes dos holofotes (q2403–2459).
- **Contorno de luz (rim)**: q1080–1139, q1320–1375, q1860–1871.
- **Desfoque de profundidade**: fundo desfocado em quase todo PM/PP (ex.: q209–234, q518–539, q912–960, q1624–1646); 1º plano desfocado (q240–253 manga, q480–499 punhos, q776–800 chapéu, q866–893 aba do chapéu, q1148–1171 orelhas do cavalo); racks q812–816 e q841–845.
- **Desfoque de movimento**: só nos chicotes e no que passa rápido (q238–244, q499 punho, q771–775, q805–808, q1026–1028, q1062–1066, q1622–1623, q1714–1721, q1729–1735, q2330–2339, q2386–2395). O `ESTUDO.md` mede: a nitidez do quadro cai só ~4 % no chicote mais rápido; o borrão forte é de objeto ou do fundo, não do personagem que a câmera segue.
- **Sangue** que aparece e cresce com escorridos (q2108–2159).
- **Mudança de luz dentro da tomada**: q600–618 (esfria); q961–966 (dia vira noite durante a recua); q1838–1841 (fusão: crepúsculo quente → noite azul); q2091–2099 (âmbar → azul com a órbita).
- Não há grão, vinheta, raios de sol desenhados nem textura de papel de pós-produção (medido no `ESTUDO.md`; nas pranchas também não aparecem).

---

## 3. Ambientes: construção, textura e profundidade

**É 3D de verdade?** Sim, em quase todos: quando a câmera orbita ou atravessa o espaço, as camadas se deslocam em velocidades diferentes e a perspectiva muda (resíduo alto com v baixo). Os únicos planos que se comportam como chapados são os de câmera parada: zenital (q1029–1057, R ≈ 1), mesa de pôquer (q1402–1430, R ≈ 1), inserto da mão (q1624–1646) e a montagem dia/noite (q619–661). A escala dos objetos se mantém porque a perspectiva é de câmera física: o cano em 1º plano cresce mais rápido que o rosto atrás dele (q390–408), o portão passa pela câmera (q712–741) e a cabana se aproxima com os pinheiros passando na frente (q987–999).

| cenário (quadros) | prova de profundidade (quadros, resíduo) | camadas | superfícies e céu | 1º plano |
|---|---|---|---|---|
| Fazenda (q0–408) | órbitas q46–59 (R 37–73), q309–316 (até 92), q330–338 (29–69); grua sobre o corpo q93–99 | 4: 1º plano (mão/arma, manga) · personagem · casa/varanda · céu e campo | tábuas desenhadas a traço; céu salmão liso com mancha leve de pincel (recorte 1:1 do ESTUDO); chão com marcas de traço | mão com revólver (q57–66), manga do menino (q240–253) |
| Cidade do discurso (q409–509) | recua com a multidão entrando por baixo (q420–449, R 10–20) | 4: multidão · pai na carroça · fachadas · igreja/céu, com névoa entre elas | céu em degradê liso; telhados com hachura fina (recorte q470) | cabeças e punhos desfocados |
| Campo de treino (q510–661) | recua+órbita q571–590 (R 20–40) | 4–5: menino · cerca/mourão · casas e árvore · pradaria · montanhas azuis | capim em tufos de pinceladas azul-esverdeadas sobre chão chapado (recorte q600); cúmulos desenhados de dia | cano do revólver |
| Forte (q662–1000) | travessia do portão q712–741; chicote q768–775 (R 42–57) | 4: portão/estacas · fileira de soldados · adolescente · paisagem pelo portão | paliçada de pontas triangulares em tábuas azuis; chão rosado liso | estacas nítidas (q811–839), chapéu desfocado (q776–800) |
| Floresta e cabana (q961–1271) | órbita q970–982 (R 20–22), travelling q987–999 (R 20–24), levantada do zenital q1058–1066 (R 31–47) | 4: orelhas do cavalo · cavaleiro · cabana · pinheiros (os distantes mais claros) | neve rosada com flecos de tinta e trilha de pedrinhas pontilhadas (recorte q1040); telhado com neve azul | orelhas/cabeça do cavalo escuras (q1148–1171, q1252–1271), barriga do morto (q1192–1250) |
| Saloon do pôquer (q1382–1462) | pan e descida girando q1431–1462 (R 19–63) | 3: mesa e jogadores · cone de luz · paredes com quadros | parede azul lisa; feltro verde com pseudo-letras | — |
| Enterro (q1463–1567) | recua girando q1468–1487 (R 27–66); arco q1510–1520 (R 50–63) | 3: caixão e cova · pessoas · gramado e cerca | grama chapada com sombras compridas | rosto do morto nítido na base (q1518–1559) |
| Rua "SALCON" (q1568–1774) | travelling q1588–1596 (R 44–69); chicote-órbita q1714–1737 | 4: mão/ombro do herói · irmãos · fachada · morros | telhado com tábuas a traço e pontinhos brancos de poeira (recorte q1600) | mão no coldre (q1623–1646), costas e braço do herói (q1683–1716) |
| Deserto (q1775–1837) | órbita q1800–1819 (R 19–24); ultrapassagem q1833–1835 | 3: cavaleiro · cactos e chão · mesas de pedra e sol | chão laranja liso com tufos; céu em degradê | — |
| Saloon final (q1838–2183) | órbitas q2091–2126 (R 9–50); empurra pelo ombro q1904–1914 (R 17) | 4: porta/ombro · chefão e mesa · pistoleiros · bar e janelas, com névoa | prateleiras de garrafas desfocadas (recorte q1955) | porta vaivém (q1890–1899), braço com revólver (POV q2041–2090) |
| Praça (q2184–2281) | pan com o homem de cartola entrando em 1º plano (R 12) | 3: homem de cartola · adulto · multidão e fachadas | fachadas marrons chapadas; multidão de rostos repetidos | terno xadrez que vira cortina (q2276–2281) |
| Estádio (q2282–2532) | chicotes e arco com rolagem (R 19–73) | 3–4: mascote · gramado · arquibancada · holofotes/céu | arquibancada como textura de pontinhos desfocada (recorte q2420); gramado com linhas | braço desfocado (q2388) |

**Texturas.** Cores chapadas com marcas desenhadas por cima (hachura de tábua, flecos, pontilhado de pedra, pinceladas de capim); fundos desfocados ficam com mancha de pincel macia. Céus: degradê liso (dia, noite) ou faixas de nuvem desenhadas (poente q1318–1379, cúmulos q619–661). Não há ruído de grão.

**Discordância com a decupagem (seção 9):** ela diz "cores chapadas com textura de grão". Pelos recortes 1:1 e pela medida do `ESTUDO.md` (grão 0,04), o que existe é textura desenhada (traço e mancha), não grão.

---

## 4. Personagens 2D: desenho, expressões, poses, animação

### 4.1 Traço comum

Contorno de pincel com afinamento nas pontas (cheio no meio, ponta fina: recorte 1:1 da 4K); cor do traço perto do preto, puxando marrom ou azul conforme a cena. **A largura acompanha o tamanho do objeto na tela**: 2,0–2,2 px a 1080 nos planos abertos (T07, T08, T10, T11, T13, T18, T23, T24) e 5–6,4 px nos fechados (T04 6,4 em q508, T22 6,39 em q1384, T14 6,0 em q837) (`imagem.json`). Pele rosa-salmão em todos os humanos, com sombra no mesmo matiz. Rugas, barba por fazer e pelos em **hachura de linhas paralelas** (vizinho, pai, líder). Bochechas em **círculo vermelho chapado** nos personagens cômicos (menino, coronel, 3º assassino, mascote). Olhos de dois sistemas: (a) íris azul + pupila-ponto + esclera branca (menino, adolescente, adulto, mascote); (b) esclera branca enorme com pupila-ponto, sem íris (vizinho, soldados, 3º assassino, líder assustado).

### 4.2 Fichas

| personagem | cabeça/corpo | olhos · nariz · boca | cabelo · pele · linhas | roupa e cores | quadros |
|---|---|---|---|---|---|
| Líder do bando | ≈1:7, comprido e duro | olhos estreitos de borda vermelha; nariz longo e pontudo; bigode fino | 3 cortes vermelhos diagonais sobre o olho; barba por fazer em hachura | chapéu preto de aba reta, casaco preto longo, camisa branca | q0–59, q1775–1837 |
| Pai | ≈1:6 | olhos pequenos; boca de grito aberta | barba grisalha em fios; braços peludos em hachura | camisa branca, suspensórios laranja, calça cinza; chapéu de palha amarelo no flashback | q69–99, q409–509 |
| Menino (8 anos) | ≈1:4 (cabeça grande) | olhos azuis enormes, pupila-ponto; nariz-botão; boca trapezoidal com dentes faltando | cabelo amarelo-mostarda em mechas espetadas soltas; sardas laranja; lágrimas azuis com contorno | camisa creme de manga dobrada, calça laranja remendada, descalço | q100–661 |
| Vizinho velho | ≈1:6, curvado | esclera branca esbugalhada, um olho maior; nariz grande; um dente | dezenas de rugas paralelas; sobrancelhas brancas espetadas; pele rosa-avermelhada | chapéu de palha marrom, macacão rosa-lilás, camisa azul-acinzentada | q165–338 |
| Adolescente "Pistol Pete" | ≈1:6,5 | olhos azuis de pálpebra pesada; nariz de um traço com **cunha de sombra preta**; lábios finos laranja | sardas; sombra preta gráfica sob o queixo | chapéu caramelo amassado e hachurado, camisa jeans com bolsos, cinto e coldre | q631–1774 |
| Soldados | ≈1:5 | rostos redondos, orelhas de abano, bocas enormes | — | jaqueta azul-marinho, calça azul-clara com faixa amarela | q720–865 |
| Coronel | ≈1:5, barrigudo | olhos pequenos; bigodão branco com costeletas; boca "o" | círculos vermelhos nas bochechas | uniforme azul, dragonas, faixa amarela | q866–911 |
| Assassino gordo | ≈1:5, largo | olhos pequenos | barba preta cheia | chapéu-coco, camisa xadrez vermelha, colete preto | q1000–1191 |
| Assassino magro | ≈1:7 | rosto magro pouco visível | cabelo comprido | sobretudo cinza remendado, lenço amarelo | q1192–1271 |
| 3º assassino | ≈1:4, obeso | pálpebras baixas; bigode preto encaracolado; dentes de ouro | círculos vermelhos | colete vermelho, camisa branca, gravata fina | q1382–1567 |
| Irmãos ruivos | ≈1:6, idênticos | nariz bulboso | barba e cabelo laranja | camisa xadrez verde, suspensórios, chapéu marrom | q1590–1716 |
| Chefão do saloon | ≈1:4, obeso | olhos em fenda o tempo todo; bigode grisalho | cicatriz diagonal sobre o olho | paletó rosa de veludo, colete dourado, gravata de laço | q1880–2035 |
| Adulto (o kid) | ≈1:7, traço mais "realista" | olhos fundos sombreados, azuis; bigode fino | cabelo longo ondulado | sobretudo cinza (q1848–2105) → **marrom-caramelo** (q2106 em diante); chapéu caramelo só na praça | q1838–2281 |
| Homem de cartola | ≈1:5, gordo | nariz bulboso | rosto rosa redondo | cartola preta, terno xadrez azul e branco | q2203–2281 |
| Mascote | ≈1:2,5 (cabeça gigante) | olhos azuis redondos; nariz triangular; sorriso de dentes | sardas; círculos vermelhos | chapéu laranja enorme, colete vermelho com estrela, lenço amarelo, fivela "C", luvas brancas, botas laranja | q2282–2532 |

### 4.3 Expressões (com quadros)

Medo/choro (menino q100–362); susto de mãos abertas (pai q69–71); dor de mãos no peito (pai q72–81); raiva contida (menino q364–408, q510–549); careta de esforço com um olho apertado (menino q555–569); maldição esbugalhada (vizinho q240–299); semicerrar (vizinho q302–308); gargalhada (soldados q737–800, chefão q1905–1935); sorriso torto (soldado q784–788); queixo caído (soldados q855–865); olhar duro inexpressivo (adolescente q912–960, q1731–1774; adulto q2127–2183); sorriso de canto (adolescente q1296–1317); pânico suado (assassino gordo q1126–1139); olhos arregalados de susto (líder q1779–1782); morte de olhos esbugalhados (3º assassino q1450–1467); felicidade de olhos fechados em arco (mascote q2452–2476); piscadela (mascote q2477–2532).

### 4.4 Poses-chave

Revólver apontado para a câmera em escorço, com a boca do cano virando círculo (q347–408, q518–549, q1272–1280, q2429–2459). Punho erguido (pai q409–499). Braços para cima com revólveres (mascote q2289–2400). Corpo caindo em X (2º assassino q1266–1271). Pernas para o alto com a cadeira (3º assassino q1445–1449). Mão pairando sobre o coldre (q1623–1646). Silhueta de costas indo embora (q1820–1832, q1848–1873).

### 4.5 Como a animação é feita

**Cadência.** Quase tudo **em 1s** (pose nova a cada quadro). Há trechos **em 2s**, detectados pela diferença entre quadros alternando grande/pequena (ex.: q1336–1376: 4,7 / 2,1 / 5,6 / 2,3 / … / 25,7 / 0,95): q867–880 (coronel), q1273–1296 (adolescente a cavalo com a câmera parada), q1345–1384 (aproximação em degraus e socos), q1412–1419. São **86 q (3,4 %)**. O `ESTUDO.md` diz "todo quadro é novo": vale para ~96 % do vídeo.

**Duração das ações (contadas).**
- Sacar e erguer o revólver (líder): ~8 q (mão sai da rédea q7–8, revólver no peito q9–12, ao lado do rosto q13–16).
- Girar o revólver na mão (adolescente): ~1 volta a cada 2–3 q (q662–669) e coldrear em 3 q (q669–672). Coldrear de novo: ~9 q (q1740–1749).
- Saque dos irmãos: ~5 q (q1667–1672).
- Virar a cabeça: vizinho ~6 q (q306–312); menino ~15 q (q145–160); menino de 3/4 para a frente ~10 q (q339–349).
- Apontar o cano para a câmera: ~6 q (q381–386).
- Queda do pai: de pé a deitado em **3–4 q** (q82–85), braços sobem no rebote (q86–88) e assentam até q93: **antecipação** (mãos no peito q72–81) → queda rápida → **passagem do ponto e assentamento** (~7 q).
- Queda do 3º assassino com a cadeira: ~10 q (q1440–1449). 2º assassino voando em X: ~6 q (q1266–1271). Chapéu-coco subindo e flutuando no topo: ~16 q (q1176–1192), um "tempo de suspensão" exagerado.
- Rifle: sobe na vertical (q1116–1124) e **bate para baixo em 1–2 q** (q1124 → q1126): antecipação e estalo.
- Queixo caindo (soldados): ~3 q (q853 → q856). Mão empurrando a porta e a porta abrindo: ~5 q (q1874–1879).
- Facada: faca no alto q1520–1525, desce em ~3 q (q1526–1528), segura q1529–1538, sobe de novo q1539–1545.

**Expressões trocam por estalo, sem intermediários.** Menino: medo → raiva de **um quadro para o outro** (q363 → q364), com as lágrimas sumindo na troca (só um fio fica na bochecha direita; recorte da 1080). Mascote: olhos abertos → fechados em arco em 1 q (q2451 → q2452) e fechados → piscadela em 1 q (q2476 → q2477). Líder: estreitos → arregalados em ~4 q (q1775–1779), o único caso com passagem gradual.

**Boca.** Só os 3 personagens que falam mexem a boca, e por **formas de sílaba (visemas)**, não só abre/fecha. Vizinho (May@q245, an@247, old@253, man's@259, curse@270, rest@276, on@285, you@290, if@300, you@308): abre em q242 (3 q antes de "May"), "o" pequeno em q249–253 ("old"), aberta com dente em q256–259 ("man's"), dentes cerrados em q260–263 ("-s"), aberta em q276 ("rest"), "o" em q288–295 ("you"), dentes em q297–299 ("if"), "o" em q306–308 ("you"). São 3–4 formas trocando a cada 2–4 q, com 0–3 q de antecipação. Soldado (Go@777, home@782, kid@799): "O" com língua em q776–783, lábios fechados em q784–788 (o "m" de "home"), sorriso de dentes em q789–800. Chefão (You@1986 … kid@2028): "o" com dentes, entreaberta, sorriso de dentes cerrados (q1988–2031). Nos personagens que não falam, a boca fica numa forma de expressão e treme (menino q120–160).

**Piscadas.** Nenhuma piscada natural (fecha-abre em 2–4 q) em 105 s, nem nos PP longos: adolescente q912–960 (2 s), q1731–1774; adulto q2127–2183; menino q100–170. O que existe de olho fechando: o vizinho semicerra e quase fecha enquanto vira a cabeça (q302–308); os soldados apertam os olhos rindo (q789–800); o chefão fala de olhos em fenda (q1988–2031); o mascote fecha os dois olhos (q2452–2476) e pisca um, **segurando a piscadela até o último quadro** (q2477–2532; a decupagem diz q2478–2496).

**Ciclos.**
- Galope do líder (q0–45): uma passada de pata dianteira a cada ~4–5 q (ciclo ~9 q); contagem incerta nas miniaturas.
- Corrida do assassino gordo (q1072–1095): joelho sobe a cada ~3 q (q1076, q1079, q1082, q1085), ciclo ~6 q; passos curtos e rápidos, mas ele avança devagar (cresce ~2× em ~20 q).
- Caminhada do adolescente (q690–711): pernas pouco visíveis; o passo aparece como rolagem alternada da câmera (~8 q por lado). Caminhada do adulto (q1848–1873): passo incerto (pernas fora do quadro).
- Cavalo a passo (q1320–1349, q970–982): pernas alternando; período incerto.
- Dança do mascote (q2289–2333): pulo a cada ~10–12 q (a câmera quica junto a cada ~5–6 q) e um disparo por ciclo (q2299, q2311, q2323).

**Movimento secundário.** Casaco e crinas tremulando no galope (q0–45, q1800–1833); poeira nos cascos; porta vaivém balançando (q1877–1899); chapéu voando (q1176–1192) e chapéus jogados pela multidão (q2194–2201); fumaça subindo em espiral (q846–865); sangue se espalhando (q2108–2159); suor (q1127–1139); garrafas e estacas estourando. Cabelo ao vento: não se vê.

**Personagem parado enquanto a câmera anda.** É o padrão nos PP: o rosto quase imóvel (só boca e olhos), enquanto a câmera empurra (menino q100–160; adolescente q918–960; adulto q2127–2183). Imóvel de fato quase nunca: o `ESTUDO.md` mede que só 3 % dos quadros de câmera parada são estáticos.

**Deformações e derivas típicas de vídeo gerado.**
- Troca de expressão em 1 q, com as lágrimas sumindo (q363 → q364).
- O sobretudo do adulto muda de cor: cinza-escuro/azulado (q1848–1919, q2100–2105) → marrom-caramelo (q2106 em diante). Pode ser luz, mas a mudança acontece dentro de uma órbita contínua e se mantém de dia (q2184–2281): leio como deriva de figurino (incerto).
- O pai do flashback é redesenhado com outro nível de detalhe a cada quadro da montagem (q500–505 e o PP q506).
- A fala diz "two gunmen" e a imagem mostra ~6 (3 de cada lado, q1950–1979).
- Pseudo-texto: "SALCON" no lugar de SALOON (q1590–1716), letras sem sentido no feltro (q1988–2031), letras falsas nas camisas da torcida (q2340–2383).
- O braço do coronel estica até o rosto do adolescente (q891–907).
- Rostos repetidos na multidão (q2184–2219) e a mesma mulher de tranças no enterro (q1572–1580) e na torcida (q2340–2349).
- Perspectiva que "dobra" na grua em arco (q1515–1520) e o fundo que desliza e se troca durante a órbita (q1729–1737).
- O menino vira adolescente dentro da tomada (q630 → q631), com a troca escondida pelo clarão e por uma nuvem de poeira. Aqui é intencional.

---

## 5. Ritmo de edição

### 5.1 Duração das composições

Pelas 83 linhas da decupagem: **mediana 27 q (1,12 s)**, média 30,5 q, p25 14,5 q, p75 42,5 q, mínimo 2 q (clarão q67–68), máximo 88 q (adulto sangrando q2096–2183). Distribuição: 13 composições de ≤ 8 q (montagens, socos, clarão, cortina), 23 de 9–24 q, 31 de 25–48 q e 16 de > 48 q. As longas (> 48 q) são quase todas uma só ideia com a câmera andando: PP do vizinho (71 q), discurso (71 q), adulto sangrando (88 q), mascote (72 e 77 q).

### 5.2 Onde a imagem muda em relação à fala (quadro da palavra = início × 24)

Cortes de verdade (conferidos nas pranchas e em `pranchas/cortes_1.jpg` e `cortes_2.jpg`; `cortes_3.jpg` não foi aberto):

| corte | o que entra | palavra mais próxima | diferença |
|---|---|---|---|
| q409 | cano → pai (flashback) | "furious." @q401 | +8 q (fim da frase) |
| q500, q506, q510 | montagem redesenhada → PP → olhos do menino | "slavery." @q499 | +1 / +7 / +11 q |
| q619, q627, q638, q646, q654 | dia/noite com o mesmo quadro | every@619, day@634, for@641, years@654 | 0 / −7 / −3 / +5 / 0 q: um corte por palavra |
| q662 | poente | "At" @q668 | −6 q |
| q801, q805 | montagem no forte | "kid!" @q799 | +2 / +6 q |
| q866 | coronel | "The" @q869 | −3 q |
| q1029 | zenital | "The" @q1027 / "kid" @q1032 | +2 q |
| q1272 | adolescente a cavalo | "drops" @q1270 | +2 q |
| q1318 | trilha ao poente | "four" @q1324 | −6 q (depois de "down,") |
| q1376, q1382, q1387 | soco PPP → 3º assassino → PM | to@1377, find@1383, the@1388 | −1 / −1 / −1 q |
| q1463 | raccord gráfico rosto → caixão | "cheating" @q1464 | −1 q |
| q1648 | fachada | "them" @q1651 | −3 q |
| q1775 | líder | "left." @q1773 | +2 q |
| q1838 | fusão de 3 q | "west." @q1833 / "Years" @q1849 | 11 q antes de "Years later" |
| q2184 | praça | "All" @q2189 | −5 q |
| q2278 → q2282 | cortina de tecido → mascote | old@2279, gunfighter@2284 | −1 / −2 q |

Leitura: o corte cai **no ataque da palavra, com 1–3 q de antecedência** quando apresenta personagem ou marca ação ("find", "cheating", "The colonel", "drops", "old gunfighter"); cai **3–6 q antes** quando abre frase nova depois de pausa ("At 15", "[fala original]", "All six"). A montagem de passagem do tempo põe **um corte por palavra** ([fala original]). Os movimentos grandes de câmera também pousam ou começam no ataque de palavra (seção 1.1).

### 5.3 Montagens rápidas e como cada transição é feita

- **Montagem redesenhada** (q500–509): 6 quadros de zoom feitos de desenhos novos, 2 de PP/PPP e o raccord de olhos.
- **Dia/noite** (q619–661): 5 cortes de 8–11 q, mesmo enquadramento, troca de personagem escondida pelo clarão (q630 → q631).
- **Escada de zoom em 2s** (q1350–1381): degraus de 2 q, depois PPP em pares (q1376–79).
- **Clarão** (q67–68) escondendo um salto de câmera; **cortina de fumaça** (q1170–1176); **cortina de objeto** (terno xadrez, q2276–2281) escondendo a troca de cena.
- **Recua com troca de fundo** (q957–966): o personagem é âncora e o mundo vira noite em volta durante a recua.
- **Raccord gráfico** com rotação (q1462 → q1463 e recua girando até q1487).
- **Fusão** única de 3 q (q1838–1840), no primeiro "Years later".
- **Chicotes e órbitas que fazem papel de corte**: q1026–1028 (+ corte em q1029), q1058–1066, q1515–1520, q1622–1623, q1680–1685, q1713–1721, q1729–1737, q2033–2041, q2091–2099, q2330–2339, q2386–2395.

### 5.4 Onde discordo da decupagem

- **#63 (q1682, "corte seco em 'draw'")**: é uma recua contínua passando pelo ombro do herói (q1680–1685, tira da 1080).
- **#64 (q1717, "corte seco 'Both drop'")**: é um chicote-órbita contínuo (q1713–1721), com fundo riscado e personagem nítido.
- **#65 (q1730–1733, "troca de fundo incerta")**: é uma órbita rápida contínua (q1729–1737), não corte mascarado nem fusão.
- **#74 (q2036, "corte seco em 'Five'")**: é uma recua contínua do PP do chefão até o POV (q2033–2041).
- **#75 (q2096, "[fala original]")**: é uma órbita contínua (q2091–2099), em que a luz vira de âmbar para azul.
- **#81 (q2335, "corte em 'Today'")**: é um chicote-pan contínuo; o chapéu do mascote ainda está na borda em q2335.
- **#56 (q1518, "incerto se é corte")**: não é corte; é uma grua em arco de ~6 q (q1515–1520).
- **#39 (q1027, "[fala original]")**: q1026–1028 é uma recua-chicote com borrão; o corte para o zenital é em q1029.
- **#7 (empurra até q117)**: a empurra continua visível até ~q135 (o menino ainda cresce); o csv a subestima.
- **Padrão 7, piscadas**: a piscadela do mascote vai até o fim (q2477–2532), não até q2496, e antes dela há 25 q de olhos fechados em arco (q2452–2476).
- **Padrão 9, "textura de grão"**: não há grão; a textura é desenhada.
- **Contagem "36 composições chegam por evento de edição"**: pelo menos 9 dos eventos de `planos.json` são movimentos contínuos. Os cortes reais são ~20 eventos (lista em 5.2), não 41.

---

## 6. O que se repete: regras deste vídeo

1. **A câmera nunca fica parada sem motivo.** Depois de cada movimento ela continua derivando 1–4 px/q; parada limpa só em ~15 % dos quadros, e sempre com uma ação no quadro (zenital q1029–1057, pôquer q1402–1430, inserto q1624–1646).
2. **Empurra lenta é linear, não suavizada.** A velocidade fica constante por 18 a 50 q (q254–276 a 7–10 px/q; q390–408 a ~22; q2135–2183 a 6–13).
3. **Movimento que nasce de um corte ou de um chicote entra no pico e freia em ease-out de 5 a 21 q.** Pousa sem passar do ponto (q238–246, q918–939, q1143–1154, q1468–1487).
4. **Movimento que leva a uma revelação acelera em 7 a 12 q e para seco em 1 q, no ataque da palavra** (q189–209 "boy's", q1980–1988 "You", q1105–1116).
5. **Chicote: 2 a 6 q acima de 60 px/q, pico até 191 px/q.** O personagem fica nítido e só o fundo borra (q1714–1721, q2386–2395).
6. **Órbitas trocam o enquadramento sem cortar.** Uma composição nova a cada ~1,1 s também dentro da tomada (q46–59, q309–338, q2091–2126); mais da metade das trocas de quadro não tem corte.
7. **Corte seco só com motivo e no ataque da palavra, 1–3 q antes** ([fala original]). Nas pausas, o corte vem 3–6 q antes da frase.
8. **Passagem de tempo = um corte por palavra no mesmo enquadramento**, alternando dia e noite, com 8–11 q cada (q619–661); troca de idade escondida sob um clarão (q630 → q631).
9. **Esconder o salto.** Clarão (q67–68), fumaça (q1170–1176), tecido (q2276–2281) ou recua com troca de fundo (q957–966) cobrem a troca de câmera, de cena ou de hora.
10. **Profundidade de câmera real.** 1º plano desfoca quando chega perto (q396–408), fundo desfocado em todo PM/PP e rack de foco em 4 q (q812–816, q841–845).
11. **Ação de corpo tem antecipação, queda rápida e rebote; expressão de rosto troca por estalo em 1 q.** Pai: q72–81 → queda em q82–85 → rebote em q86–93. Rifle: sobe e bate em 1–2 q (q1124 → q1126). Rostos: q363 → q364, q2451 → q2452, q2476 → q2477.
12. **Só quem fala mexe a boca, e por visemas** ("o", aberta com dente, dentes cerrados, lábios fechados no "m"), trocando a cada 2–4 q e abrindo 0–3 q antes do som (q242–308, q776–800).
13. **Sem piscada natural.** O olhar duro fica aberto por 1–2 s nos PP (q912–960, q1731–1774, q2127–2183).
14. **Animado em 1s, com trechos em 2s** quando a câmera está parada ou na escada de zoom (q1273–1296, q1345–1384; 3,4 % do total).
15. **A luz quente fica atrás do assunto e a sombra é fria.** Contraluz de sol, porta ou holofote na fazenda (q60–233), no forte (q667–720), na cabana (q1067–1139), na trilha (q1318–1379), no deserto (q1820–1837) e no estádio (q2282–2532); sombra de cenário azul/lilás; sombra de pele no mesmo matiz rosa.
16. **Efeitos de luz desenhados, nunca de pós.** Bloom no sol e nos holofotes, cone e feixes volumétricos (q1392–1436, q2403–2459), rim light (q1080–1139, q1320–1375); sem grão nem vinheta.
17. **A largura do traço acompanha o tamanho na tela**: ~2 px a 1080 no aberto, 5–6,4 px no fechado. O traço se tinge com a luz da cena.
18. **Tiros sempre com efeito físico em 1–4 q.** Estrelinha no cano, fumaça fofa ou em fita, estilhaços ou lascas, às vezes risco da bala (q821, q831, q836) ou tranco de câmera (q1262–1265).
19. **O vídeo acaba em movimento.** O último plano deriva até o último quadro, com o flare crescendo e sem fade (q2497–2532).
