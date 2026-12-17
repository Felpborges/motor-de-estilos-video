# Análise visual quadro a quadro — z4-4pz5ogZprEo (Zelva, short animado: a cura que atravessa o oceano nos braços de órfãos)

*87,1 s · 24 q/s · 2091 quadros (q0–q2090) · fonte 2160×3840, medidas a 1080 de largura. Lidas as 35 pranchas de 60 quadros (`pranchas60/`), `quadros.csv`, `planos.json/md`, `transcricao.json`, `imagem.json`, `legenda.json`; quadros pontuais extraídos de `4pz5ogZprEo_1080.mp4` e recortados (pasta `visual_z4` no scratchpad).*

**Aviso de medição (importante).** As barras das pranchas e o `planos.json` vêm de um rastreador global que **perde o alvo** quando a imagem está escura, chapada, desfocada ou quando a escala muda muito de um quadro para o outro (resíduo > ~30): nesses trechos ele marca 0–2 px/q mesmo com a câmera voando (ex.: q248–286, q391–409, q888–912, q983–996, q1443–1481, q1870–1881). Nesses trechos refiz a medida com ORB + RANSAC (transformação de similaridade, 540×960, legenda mascarada), sinalizada como **ORB**: “%/q” = variação de escala por quadro (+ empurra, − recua) e “v” = deslocamento médio dos pontos em px a 1080. Onde as duas fontes concordam, cito as barras.

**Como ler a decupagem.** Uma linha = uma composição (um enquadramento que se sustenta), não uma tomada: a tomada T05 (8,2–15,0 s) sozinha tem 7. A numeração de tomadas é a de `planos.json` (33). “De–até” inclui o movimento de chegada. Tamanhos: PGG = paisagem/navio minúsculo · PG = personagem pequeno no cenário · PC = corpo inteiro · PM = cintura/joelho para cima (inclui grupos) · PP = ombros para cima · PPP/detalhe = rosto muito fechado, braço, bolha · inserto = objeto fora do corpo do personagem (frasco). Quando o tamanho muda dentro da composição aparece `início → fim`, e a contagem usa o que ocupa mais tempo. “1º plano nítido/desfocado” = algo entre a câmera e o assunto.

## 0 · Decupagem

| # | tomada | de–até | fala que cai nela | tamanho | ângulo | o que se vê | luz | como a câmera CHEGA (quadros) |
|---|---|---|---|---|---|---|---|---|
| 1 | T01 | 0,00–1,25 s (q0–29, 30 q) | [fala original] | PP (dois rostos empilhados) | normal, frontal | Mulher de lenço branco (olhos para baixo, aflita) segura a criança de 3 anos que chora de boca aberta, lágrimas; mão rosada do médico segura o braço da criança na base do quadro. Fundo ocre com riscos escuros curvos (incerto: xale/palha). **1º plano nítido.** Assunto centralizado. | Interior quente indefinido; luz quente difusa, sem fonte visível; sombra marrom-avermelhada (sombra medida 156,81,65). | Abertura (1º quadro). Já empurrando devagar (+1 %/q, 3–5 px/q, ORB). **0 q.** |
| 2 | T01 | 1,25–3,96 s (q30–94, 65 q) | [fala original] | PPP/detalhe (braço + lâmina) | plongée | Passa pelo rosto da criança e pelo médico de cabelo grisalho penteado para trás (q38–50; ainda sem os cachos da peruca dos planos seguintes); pousa no braço segurado pela mão do médico; lâmina corta; estrela de brilho na ponta da lâmina (q64–74); lâmina sai pelo alto à direita (q80–95). Assunto fora do centro. | Mesma luz quente; brilho especular em estrela (4 pontas) na lâmina. | Chicote diagonal para baixo/esquerda: acelera q30→q39 (15→103 px/q, 9 q), sustenta ~100 px/q 3 q, freia q42→q48 (86→5 px/q, 6 q). **18 q.** |
| 3 | T01 | 3,96–5,75 s (q95–137, 43 q) | [fala original] | PPP/detalhe (a bolha) | plongée | O corte fica vermelho e nasce uma bolha translúcida que cresce quadro a quadro (q96→q136). Assunto centralizado. | Quente; bolha com realce branco especular. | Sem corte: a mesma empurra lenta continua (+1 a +2 %/q, 5–10 px/q). **0 q.** |
| 4 | T02–T03 | 5,75–6,62 s (q138–158, 21 q) | 10 days, | PM (mão em 1º plano + rosto) | contra-plongée | Mão do médico em 1º plano à esquerda (fica nítida em q145); rosto do médico ao fundo, desfocado até ~q148; velas e céu salmão. **1º plano nítido.** Assunto fora do centro. | Pôr do sol em contraluz: céu salmão, filete de luz laranja no contorno (rim light); velas em sombra azul (sombra 47,61,103). | Puxão com borrão (q137–138) + 2 q de imagem totalmente desfocada (q139–140) + foco que passa da mão ao rosto em ~8 q (q141–150), com recua que freia de −5,5 para −0,7 %/q (q146–155, ORB). **13 q.** |
| 5 | T03 | 6,62–8,04 s (q159–192, 34 q) | millions could die. | PP | contra-plongée | Médico de peruca grisalha, casaco azul, jabô branco; gota de suor; sobrancelhas sobem em preocupação a partir de ~q172; boca fechada (narração). Assunto centralizado. | Contraluz de pôr do sol; contorno laranja na peruca; velas azul-acinzentadas desfocadas. | Pan curto (q153–159, pico 37 px/q), depois deriva ≤2 px/q. **6 q.** |
| 6 | T04–T05 | 8,04–8,50 s (q193–203, 11 q) | They're in | PM → PG (o quadro abre) | plongée leve | O médico no convés vira-se; duas crianças entram à esquerda (uma de casaco verde); sol encostado no horizonte; sombras longas vindo para a câmera. Assunto centralizado. | Pôr do sol de frente para a câmera (disco visível), mar brilhando; sombras azuis longas. | Recua explosiva sem corte: −20 → −34 %/q (pico q197, 4 q de ataque); o detector marcou "montagem" em q193/q197. **4 q.** |
| 7 | T05 | 8,50–10,25 s (q204–245, 42 q) | [fala original] | PGG | plongée leve (câmera alta) | Galeão de 3 mastros, casco vermelho-escuro, velas brancas, bandeirolas; sol no horizonte atrás; reflexo escuro do navio na água. Assunto centralizado. | Pôr do sol atrás do navio (contraluz), caminho de brilho no mar; sombra/reflexo azul-marinho. | Continuação da recua: grua para trás atravessando o cordame (cabos e velas passam na frente q199–206), −25 → −2 %/q com freada exponencial de ~25 q (q201–226). **22 q.** |
| 8 | T05 | 10,25–10,96 s (q246–262, 17 q) | Below deck, | PG | plongée forte | Costado e convés; escotilha aberta com meninos sentados lá embaixo; faixa de sol entrando pela escotilha. Assunto centralizado. | Sol rasante quente no convés (rosa-laranja); bordas da escotilha em sombra azul-escura. | Chicote de empurra (q245–251: +15 → +30 %/q, 114–130 px/q nas barras) e descida contínua (+26 → +9 %/q). As barras marcam ~1 px/q aqui: rastreador perdeu (resíduo 44–60). **6 q.** |
| 9 | T05 | 10,96–12,38 s (q263–296, 34 q) | deck, 21 more | PM | normal | Menino de cachos loiros sentado no porão, mãos entre os joelhos, olhar triste; vizinho de cabelo preto à direita. Assunto centralizado. | Porão escuro azul-marinho; pele rosa-lilás; sem fonte visível. | Descida pela escotilha sem corte (+8 %/q constante q263–272, reacelera a +12 %/q q277, freia q280–286 até 0). **24 q.** |
| 10 | T05 | 12,38–13,04 s (q297–312, 16 q) | more orphan boys | PM | normal, 3/4 | Menino de cabelo preto liso (3/4) e a fileira de meninos atrás. Assunto fora do centro. | Porão azul; lanterna aparece ao fundo. | Pan lateral: acelera q288→q296 (6→58 px/q, 8 q), freia q302→q312. **9 q.** |
| 11 | T05 | 13,04–14,21 s (q313–340, 28 q) | [fala original] | PG (fileira) | normal, lateral (câmera baixa) | Fileira de meninos sentados em diagonal até o fundo; lanterna acesa pendurada; feixe diagonal de luz entrando pela direita e iluminando os pés. Assunto fora do centro. | Lanterna quente ao fundo (halo) + feixe de luz quente da escotilha; resto azul-marinho. | Recua curta que freia q313→q317 (18→4 px/q), depois deriva 2 px/q. **5 q.** |
| 12 | T05 | 14,21–15,04 s (q341–360, 20 q) | It's 1803. | PP (perfil) | normal, perfil | Menino de cachos de perfil olhando para cima; meninos e lanterna em bokeh atrás. Assunto fora do centro. | Lanterna como bola de luz desfocada; pele lilás; fundo azul. | Empurra/pan que acelera ~18 q (q326→q345, 0→34 px/q) e freia ~8 q (q346→q354). **26 q.** |
| 13 | T06 | 15,04–16,67 s (q361–399, 39 q) | 1803. Smallpox | PP → PM | plongée forte (de cima) | Velho doente deitado na esteira de palha: pele marrom-avermelhada com pintas vermelhas, careca, bigode azul-acinzentado, suor; boca abre e fecha (gemido). Assunto centralizado. | Noite azul; topo da cabeça com luz quente laranja (fonte fora de quadro, incerto); sombra azul-marinho. | Corte seco (q361), 8 q depois do início de "1803." **0 q.** |
| 14 | T06 | 16,67–19,46 s (q400–466, 67 q) | [fala original] There's a cure | PG | plongée | Pátio da missão: doentes em esteiras em fileiras, freira de hábito preto ajoelhada com uma criança, casas caiadas com portas acesas, sombras de palmeira na parede, torre de igreja, palmeiras. **1º plano nítido.** Assunto centralizado. | Noite azul; lamparinas/portas laranja projetando sombras de palmeira; sombras azul-marinho (sombra 32,44,67). | Recua + grua para cima sem corte: −0,7 → −9,7 %/q em 20 q (q384–403), tilt com pico ~103 px/q (q409), freia 41→4 px/q em ~15 q (q410–427). **44 q.** |
| 15 | T07–T09 | 19,46–20,25 s (q467–485, 19 q) | cure in Spain, | PGG (voo) | POV de voo, rente à água | Voo rasante sobre o mar com riscos de velocidade na água, em direção a ilhas verdes; nuvens cúmulos. Assunto centralizado. | Dia claro; céu azul, nuvens brancas; perspectiva aérea (ilhas mais claras ao longe). | Chicote lateral com borrão (q467–471, 22→77+ px/q), clarão de sol (q471) e corte em q472. **5 q.** |
| 16 | T10 | 20,25–20,92 s (q486–501, 16 q) | [fala original] | PM | normal, frontal | Médico sorrindo segura o frasco de líquido dourado (a cura) diante do peito; velas e ilha atrás. Assunto centralizado. | Dia; luz frontal suave; velas bege. | Corte seco (q486, 1 q depois de "Spain,"); empurra 5–16 px/q. **0 q.** |
| 17 | T10 | 20,92–23,46 s (q502–562, 61 q) | [fala original] | Inserto (frasco no baú) | plongée leve | Desce pelo braço até a mão que pousa o frasco num baú forrado de pano vermelho; a mão sai pela direita (q523–546). **1º plano nítido.** Assunto centralizado. | Dia quente; madeira marrom; pano vermelho; sombra marrom-escura. | Pan/tilt pelo braço com dois chicotes (84 px/q em q502; 156 px/q em q512) e freada q515→q518 (55→7 px/q); depois empurra constante 6–9 px/q. **17 q.** |
| 18 | T11 | 23,46–23,71 s (q563–568, 6 q) | So | Inserto | plongée leve | Mesmo enquadramento à noite: o frasco brilha laranja por dentro (líquido mais baixo). Assunto centralizado. | Noite azul; o frasco é a fonte de luz (halo laranja). | Corte seco com troca dia→noite no mesmo quadro (luz 0,33→0,17 em 1 q); a empurra 6–8 px/q atravessa o corte. **0 q.** |
| 19 | T12 | 23,71–24,00 s (q569–575, 7 q) | So a | Inserto | plongée leve | Dia: o líquido virou borra escura no fundo. Assunto centralizado. | Dia quente. | Corte seco noite→dia (mesmo quadro). **0 q.** |
| 20 | T13 | 24,00–24,25 s (q576–581, 6 q) | a doctor | Inserto | plongée leve | Noite: brilho laranja de novo. Assunto centralizado. | Noite azul, halo laranja. | Corte seco dia→noite. **0 q.** |
| 21 | T14 | 24,25–24,96 s (q582–598, 17 q) | doctor has a | Inserto | plongée leve | Dia: frasco vazio com borra preta. Assunto centralizado. | Dia quente. | Corte seco noite→dia. **0 q.** |
| 22 | T15 | 24,96–26,79 s (q599–642, 44 q) | a crazy idea. [fala original] | Inserto → PP | normal, frontal simétrico | O frasco vazio reaparece diante do colete do médico e sai por baixo; tilt até o rosto; médico pensativo, pisca (q620–621) e desvia o olhar para o lado (q622–642). Assunto centralizado. | Dia neutro, luz chapada sem sombra no rosto; fundo de velas desfocado. | Corte por objeto (o frasco fica no mesmo ponto da tela q598→q599) + tilt para cima quase constante (~110–190 px/q, q600–610) com parada seca em 2 q (q611 24, q612 5 px/q). **13 q.** |
| 23 | T16 | 26,79–27,83 s (q643–667, 25 q) | cure alive inside | PPP (rosto) | contra-plongée leve | Médico com sorriso enorme (boca em D, língua vermelha), olhos arregalados, indicador erguido em 1º plano ("ideia!"). **1º plano nítido.** Assunto centralizado. | Dia neutro, rosa chapado. | Corte seco (q643, 3 q antes de "alive"); tilt curto q646 (59 px/q). **0 q.** |
| 24 | T17 | 27,83–29,21 s (q668–700, 33 q) | [fala original] Scratch | Sobre o ombro → PM | sobre o ombro | Nuca/peruca do médico com laço preto em 1º plano; a câmera contorna e mostra o menino de cachos escuros e lenço vermelho entre outros meninos; mão do médico com a lanceta em 1º plano. **1º plano nítido.** Assunto fora do centro. | Dia, céu azul com nuvens, sol quente; sombras lilás. | Corte seco (q668, no meio de "inside") + órbita lenta (q669–699, 4–14 px/q). **0 q.** |
| 25 | T17 | 29,21–30,88 s (q701–740, 40 q) | [fala original] | PM/PP (perfil) | normal, perfil | Menino de olhos espremidos e boca apertada, braço estendido; a mão do médico raspa a lâmina no braço. **1º plano nítido.** Assunto fora do centro. | Dia, contraluz leve na pele. | Chicote (q701–702: 76, 41 px/q) + empurra curta (q713: 46 px/q). **3 q.** |
| 26 | T18–T19 | 30,88–31,46 s (q741–754, 14 q) | [fala original], | PM (mesmo quadro) | normal, perfil | Mesmo quadro vira noite; a lâmina some; nasce a bolha no braço. **1º plano nítido.** Assunto fora do centro. | Noite azul-lilás (calor −0,14). | Fusão dia→noite de 5 q (q741–745; luz 0,59→0,27). **5 q.** |
| 27 | T20 | 31,46–32,79 s (q755–786, 32 q) | [fala original] | PM (mesmo quadro) | normal, perfil | Volta o dia, bolha grande; a lâmina volta e raspa a bolha (q772–777). **1º plano nítido.** Assunto fora do centro. | Dia quente. | Fusão noite→dia de 2 q (q755–756). **2 q.** |
| 28 | T20 | 32,79–34,46 s (q787–826, 40 q) | [fala original] [fala original] | PM | normal, perfil | Próximo menino (cabelo preto liso, sobrancelhas grossas) faz careta com o braço estendido; lâmina; abre os olhos e olha preocupado (q821). **1º plano nítido.** Assunto fora do centro. | Dia; amurada e céu desfocados. | Chicote lateral (q787 129 px/q, borrão) e freada q795→q799 (101→32 px/q, 5 q). **12 q.** |
| 29 | T21 | 34,46–35,50 s (q827–851, 25 q) | [fala original] | PP | normal, frontal | Menino de cachos loiros, braçadeira branca no braço; horizonte do pôr do sol desfocado. Assunto centralizado. | Contraluz de pôr do sol: personagem em sombra lilás; céu salmão. | Corte seco (q827). **0 q.** |
| 30 | T21 | 35,50–37,00 s (q852–887, 36 q) | [fala original] | PC (fileira) | normal, frontal | Fileira de meninos de pé no convés, braços enfaixados; raios de sol atrás; cordame. Assunto centralizado. | Contraluz com raios (god rays) saindo do sol no horizonte; sombras lilás/azuis. | Recua contínua (q844–865: −3 → −8 %/q, pico 67 px/q nas barras) com freada q864→q869. **22 q.** |
| 31 | T22 | 37,00–40,96 s (q888–982, 95 q) | 22 boys, a 70 -day trip. [fala original] | PGG | normal (rente ao mar) | O navio ao pôr do sol, sol à direita, caminho de brilho no mar; textos "22 ORPHAN BOYS" (q913–976) e "70-DAY TRIP" (q943–976). Assunto centralizado. | Pôr do sol em contraluz; mar azul com brilho; navio meio em silhueta. | Recua explosiva atravessando a vela (vela desfocada em 1º plano q890–893): −44, −31 … −1 %/q, freada exponencial de ~22 q (q890–912). Imagem quase congelada q913–972 (dif < 1). **24 q.** |
| 32 | T22–T23 | 40,96–45,58 s (q983–1093, 111 q) | [fala original] [fala original] | PC → PM | normal, frontal | A mulher do orfanato de pé atrás do filho, mãos nos ombros dele, dois meninos ao lado; olhos baixos e sorriso leve; o filho leva a mão ao braço (q1070–1079). Assunto centralizado. | Pôr do sol em contraluz com raios; rostos com luz frontal suave; contorno quente. | Voo para dentro do navio: empurra +12 → +80 %/q (q984–993, borrão das velas) e freia em 3 q (62, 52, 19 %/q → 0,6 em q997). **14 q.** |
| 33 | T23 | 45,58–46,54 s (q1094–1116, 23 q) | [fala original] | PM → PP | contra-plongée leve | A mulher por cima da cabeça do filho (cabelo dele em 1º plano, desfocado), dedo indicador erguido, "[fala original]" com a boca mexendo. **1º plano desfocado.** Assunto centralizado. | Pôr do sol atrás; rosto com luz suave; sombras vermelho-escuras. | Empurra curta (q1094: 37 px/q) enquanto o filho vira a cabeça (q1090–1094). **5 q.** |
| 34 | T23 | 46,54–48,17 s (q1117–1155, 39 q) | it! [fala original] | Sobre o ombro → PM | sobre o ombro | Lenço da mulher em 1º plano à esquerda; o filho ao fundo grita "[fala original]" alternando boca aberta e dentes cerrados. **1º plano nítido.** Assunto fora do centro. | Pôr do sol; mar azul atrás. | Órbita para a esquerda (q1116–1126: −4 → −12 %/q) + foco que passa do 1º plano ao filho (q1120–1127). **10 q.** |
| 35 | T23 | 48,17–48,50 s (q1156–1163, 8 q) | itches! | PP | normal | Filho com sorriso amarelo (dente de cima solto), olhos arregalados. Assunto centralizado. | Pôr do sol. | Chicote de empurra (q1155–1160: 69→123 px/q). **5 q.** |
| 36 | T23 | 48,50–51,04 s (q1164–1224, 61 q) | [fala original] | PPP/detalhe (braço) | normal | Braço com faixa branca; a mão coça e sai, revelando a mancha vermelha. Assunto fora do centro. | Pôr do sol; mar azul e amurada desfocados. | Continuação em tilt para baixo (q1161–1166: 120→55 px/q), freia em 3 q. **6 q.** |
| 37 | T24 | 51,04–52,12 s (q1225–1250, 26 q) | Storms hit. | PP | normal | Menino pequeno de cabelo preto chorando (boca trapezoidal), lágrimas; meninos atrás. Assunto centralizado. | Noite no porão: luz quente da lanterna passando em faixa diagonal (q1225–1235); fundo escuro. | Corte seco (q1225, 6 q antes de "Storms"). **0 q.** |
| 38 | T24 | 52,12–54,17 s (q1251–1299, 49 q) | [fala original] | PG | plongée leve | A mulher sentada no chão abraça vários meninos; lanterna pendurada acima; círculo de luz no assoalho. Assunto centralizado. | Lanterna com halo (bloom) e círculo de luz no chão; resto azul-marinho. | Recua em chicote (q1250–1260: −5 → −16 %/q, até 113 px/q), freia em ~6 q. **10 q.** |
| 39 | T24 | 54,17–57,21 s (q1300–1372, 73 q) | don't have. [fala original] The | PM | normal | Mulher com os meninos no colo; um menino chora de boca aberta; lanterna balança no alto. Assunto centralizado. | Lanterna balançando (a luz anda no quadro q1300–1310); sombras azul-marinho. | Empurra lenta que acelera no fim (2→21 px/q, q1300–1372). **0 q.** |
| 40 | T24 | 57,21–58,96 s (q1373–1414, 42 q) | [fala original] | PG (banco) | normal, frontal | Banco com a fila de meninos sentados sob um círculo de luz; meninos somem/trocam por fusão dentro do plano (q1405–1409). Assunto centralizado. | Círculo de luz quente no chão; azul-marinho. | Chicote lateral (q1373–1383: 45→161 px/q, ORB) e freada ~13 q (q1384–1396). **10 q.** |
| 41 | T24 | 58,96–60,38 s (q1415–1448, 34 q) | [fala original] Then | PC | normal (incerto) | O último menino (alto, magro, cabeça chata) de pé sozinho no feixe de luz. Assunto centralizado. | Feixe de luz quente vindo de cima à esquerda; parede azul. | Dois chicotes laterais seguidos (q1399–1413 até 96 px/q; q1421–1428 até 118 px/q, ORB). **10 q.** |
| 42 (só transição, fora das contagens) | T24 | 60,38–60,71 s (q1449–1456, 8 q) | Then | — (transição) | — | Tilt para cima até o retângulo da escotilha, que estoura em branco. Assunto centralizado. | Branco quente estourado. | Tilt que acelera q1442→q1448 (14→175 px/q). **8 q.** |
| 43 | T25 | 60,71–61,96 s (q1457–1486, 30 q) | Then land. | PG → PP | contra-plongée forte | Cesto da gávea diante de um enorme disco de sol com halo; o marinheiro (barba grisalha, gorro azul, camisa listrada) grita "Land!" com a mão em concha. Assunto centralizado. | Contraluz de sol (disco claro com anéis de halo); marinheiro em laranja quente; sombra azul (sombra 43,48,59). | Clarão branco (q1453–1456) e empurra que acelera 15 q (+4 → +35 %/q, q1457–1472) e freia 9 q (q1473–1481). Barras ≈0: rastreador perdeu. **4 q.** |
| 44 | T26 | 61,96–63,96 s (q1487–1534, 48 q) | [fala original] | Sobre o ombro → PG | sobre o ombro | O marinheiro gira e aponta; por cima do ombro dele, a baía com ilha e cidade, sol atrás da ilha, mar brilhando. **1º plano nítido.** Assunto fora do centro. | Contraluz do sol baixo atrás da ilha; brilho no mar; sombra azul (sombra 41,75,114). | Órbita/recua com borrão nas mãos (q1486–1490: −10 → −36 %/q). **5 q.** |
| 45 | T27–T28 | 63,96–65,83 s (q1535–1579, 45 q) | last bandage. [fala original] | PC → PM | normal, perfil | A vela passa na frente como cortina; a câmera desce ao convés: o médico curvado desenrola a faixa do braço do menino; o pano sai (q1570–1579). Assunto fora do centro. | Sol baixo quente; ilha atrás; sombras azuis. | Cortina de vela em 1º plano (q1535–1539) + descida + empurra de velocidade CONSTANTE 35–44 px/q (q1548–1569) e freada de 10 q (q1570–1579). **13 q.** |
| 46 | T28 | 65,83–67,46 s (q1580–1618, 39 q) | there. [fala original] | PPP/detalhe (braço) | normal | Braço com a bolha; rosto do menino cortado no topo; o punho do médico entra (q1617–1619). Assunto fora do centro. | Sol quente; mar e cais desfocados. | Fim da empurra (freada 40→8 px/q em q1570–1579), depois deriva 2–5 px/q. **10 q.** |
| 47 | T28–T29 | 67,46–69,08 s (q1619–1657, 39 q) | alive. [fala original] | PM → PG | contra-plongée leve | Médico rindo com os punhos erguidos; marinheiros comemoram atrás; o menino sorri e vira para a câmera (q1639–1640); braço do menino desfocado em 1º plano (q1620–1625). **1º plano desfocado.** Assunto centralizado. | Velas iluminadas por trás; luz quente. | Punho entra e recua em chicote (q1626–1631: 93→11 px/q, 6 q). **6 q.** |
| 48 | T30 | 69,08–69,88 s (q1658–1676, 19 q) | in every city | PP | normal, frontal | Médico em frente a prédios de tijolo vermelho, sorriso satisfeito; fecha os olhos (q1671–1675). Assunto centralizado. | Fim de tarde: céu azul-lilás com faixa rosa; luz suave; sombra azul. | Corte seco (q1658, 2 q depois de "in"). **0 q.** |
| 49 | T30 | 69,88–71,25 s (q1677–1709, 33 q) | [fala original] | PM (perfil) | normal, perfil | Médico vira a cabeça (q1675–1679) e entrega a lanceta a um homem de colete verde e chapéu; aperto de mão. Assunto fora do centro. | Fim de tarde; praça clara. | Acompanhamento lateral de 25–40 px/q com recua leve (ORB; as barras marcam 0–1). **0 q.** |
| 50 | T30 | 71,25–72,79 s (q1710–1746, 37 q) | [fala original] | PG (fila) | normal | Fila longa de pessoas de branco com mantas coloridas atravessa a praça; igreja de cúpula; médico de costas em 1º plano à esquerda. **1º plano nítido.** Assunto fora do centro. | Luz quente de lado; sombras azuis longas no chão. | Recua que freia em 12 q (q1709–1721: 71→4 px/q). **12 q.** |
| 51 | T30 | 72,79–73,42 s (q1747–1761, 15 q) | [fala original] | PM (perfis em fila) | normal | Travelling ao longo da fila: rostos de perfil passam borrados; torre branca ao fundo. Assunto fora do centro. | Dia, céu azul claro. | Empurra que acelera (q1746–1749: +4 → +30 %/q). **4 q.** |
| 52 | T31 | 73,42–74,88 s (q1762–1796, 35 q) | [fala original] | PM (grupo) | normal, frontal | Meninos mexicanos comemorando com os braços enfaixados erguidos; o médico rindo ao centro atrás; navio. Assunto centralizado. | Dia; nuvens; luz quente. | Zoom com desfoque radial (q1757–1761: +10 → +27 %/q, q1761 todo borrado) e freada de 4 q (+47 → +2 %/q). **5 q.** |
| 53 | T31–T32 | 74,88–76,71 s (q1797–1840, 44 q) | [fala original] | PG | plongée alta | O navio lotado de crianças visto do alto, médico no centro; montanha/ilha atrás. Assunto centralizado. | Sol quente lateral sobre a madeira; sombras azuis. | Recua contínua (q1794–1817, pico 81 px/q) que vira deriva. **23 q.** |
| 54 | T32 | 76,71–77,88 s (q1841–1868, 28 q) | Asia. For years, | PGG | plongée | O navio pequeno no oceano; raios de sol saindo do canto superior direito; mar com brilho. Assunto fora do centro. | Sol alto à direita com raios e brilho; mar azul. | Recua explosiva (q1841–1855, pico 186 px/q em q1846). **14 q.** |
| 55 | T32–T33 | 77,88–78,42 s (q1869–1881, 13 q) | years, the | PGG (voo) | POV de voo | Voo rasante sobre o mar, com borrão, até a praia de uma ilha com aldeia. Assunto centralizado. | Dia → crepúsculo rosa. | Empurra que acelera 11 q (+8 → +64 %/q, q1866–1877) com borrão de movimento. **11 q.** |
| 56 | T33 | 78,42–82,58 s (q1882–1981, 100 q) | [fala original] [fala original] | PG | normal | Praça de areia com pedras; meninos de branco caminham e passam o braço a outros meninos; crianças de azul chegam; multidão de aldeões ao fundo; montanhas e palmeiras. Assunto centralizado. | Crepúsculo: céu rosa atrás das montanhas, luz quente e chapada; sombras curtas marrom-rosadas. | Pouso do voo com freada de 2–3 q (q1881–1883), depois pan lento 2–15 px/q. **3 q.** |
| 57 | T33 | 82,58–83,46 s (q1982–2002, 21 q) | [fala original] | PC | normal | Menino ajoelhado com uma criança pequena (franja em tigela), multidão de crianças atrás. Assunto centralizado. | Crepúsculo. | Pan/recua curto (q1982–1985, 13–19 px/q) e empurra lenta (+9 → +16 %/q, ORB). **4 q.** |
| 58 | T33 | 83,46–84,08 s (q2003–2017, 15 q) | little orphans. | PP | normal | Criança pequena sorrindo com o braço enfaixado erguido; meninos de lenço vermelho atrás. Assunto centralizado. | Crepúsculo, luz chapada. | Chicote de empurra (q2003–2005: 70–114 px/q) que pára seco em q2006–2007. **4 q.** |
| 59 | T33 | 84,08–87,12 s (q2018–2090, 73 q) | orphans. | PP → PGG | normal | A câmera abre sobre uma multidão de crianças de várias etnias com os braços erguidos; médico ao fundo; palmeiras e montanha. Assunto centralizado. | Crepúsculo rosa; luz chapada. | Recua que acelera devagar (q2018–2033: −1 → −4 %/q), sustenta ~−3,5 %/q (q2034–2056) e freia ~23 q (q2057–2080) até parar (q2080–2090). **16 q.** |

### Contagens da decupagem

58 composições válidas (2083 q) + 1 linha só de transição (#42, 8 q). Percentuais sobre os 2091 quadros.

**Por tamanho**

| tamanho | composições | quadros | % do tempo |
|---|---|---|---|
| PM | 16 | 525 | 25,1 % |
| PG | 11 | 516 | 24,7 % |
| PP | 12 | 313 | 15,0 % |
| PPP/detalhe | 5 | 233 | 11,1 % |
| PC | 4 | 202 | 9,7 % |
| PGG | 5 | 197 | 9,4 % |
| inserto | 5 | 97 | 4,6 % |

Planos abertos (PGG+PG) ≈ 34 %; fechados (PP+PPP+inserto) ≈ 31 %; o meio (PM+PC) ≈ 35 %. Não há tamanho dominante: o vídeo alterna.

**Por ângulo**

| ângulo | composições | % do tempo |
|---|---|---|
| normal (inclui perfil e 3/4) | 32 | 60,1 % |
| plongée (leve a forte; nenhum zenital puro) | 15 | 24,0 % |
| contra-plongée | 6 | 8,2 % |
| sobre o ombro | 3 (#24, #34, #44) | 5,7 % |
| POV de voo (câmera rente à água) | 2 (#15, #55) | 1,5 % |

- **1º plano ocupado:** 15/58 (26 %) — 13 nítidos (#1, 4, 14, 17, 23, 24, 25, 26, 27, 28, 34, 44, 50) e 2 desfocados (#33 cabeça do filho, #47 braço do menino). O objeto de 1º plano é quase sempre **mão** (do médico, com ou sem lâmina) ou **ombro/cabeça** de outro personagem.
- **Centralizadas:** 39/58 (67 %). As fora do centro são perfis com braço estendido (#25–28), sobre o ombro (#24, 34, 44) e filas em diagonal (#11, 50, 51).
- **POV de arma/mão/objeto:** 0. A lâmina aparece em 1º plano (#2, #24–28), mas nunca como olhar do personagem. Os únicos “POV” são 2 voos rentes à água e 3 sobre o ombro.
- **Tempo médio entre composições:** 35,9 q = **1,50 s** (mediana 33,5 q = 1,40 s; mínimo 6 q nos cortes dia/noite #18 e #20; máximo 111 q em #32). Para comparar, as 33 tomadas têm mediana de 1,84 s, e 62 % do tempo está em tomadas de mais de 4 s: o “ritmo” vem das composições encadeadas dentro da tomada, não dos cortes.

**Catálogo de transições (como cada composição chega)**

| tipo | vezes | quadros típicos (mediana, faixa) | onde |
|---|---|---|---|
| recua/grua contínua (revela o cenário) | 12 | 15 (4–44) | #6, 7, 11, 14, 30, 31, 38, 47, 50, 53, 54, 59 |
| chicote (pan/tilt/empurra > 40 px/q) | 11 | 9 (3–18) | #2, 10, 15, 17, 25, 28, 35, 36, 40, 41, 58 |
| corte seco | 7 | 0 | #13, 16, 23, 24, 29, 37, 48 |
| empurra contínua sem corte (o tamanho muda) | 6 | 4,5 (0–26) | #3, 12, 33, 39, 46, 51 |
| voo através do cenário (fly-through 3D) | 5 | 11 (3–24) | #8, 9, 32, 55, 56 |
| corte seco com troca dia/noite (mesmo quadro) | 4 | 0 | #18–21 |
| pan/acompanhamento lento | 3 | 4 (0–6) | #5, 49, 57 |
| fusão dia↔noite (mesmo quadro) | 2 | 5 e 2 | #26, 27 |
| órbita | 2 | 5 e 10 | #34, 44 |
| clarão branco (luz estourada) | 2 | 8 e 4 | #42, 43 |
| desfoque total + foco puxado (rack) | 1 | 13 | #4 |
| corte por objeto (match cut) + tilt | 1 | 0 + 12 | #22 |
| cortina (vela passa em 1º plano) | 1 | 13 | #45 |
| zoom com desfoque radial | 1 | 5 | #52 |

Chegadas por corte (seco, dia/noite, por objeto): 12/58 = 21 %. Por movimento de câmera ou efeito: 46/58 = **79 %**.

**Texto na imagem**
- Legenda queimada em 89 % dos quadros: 141 cartelas, 0–3 palavras (mediana 7 caracteres, máx. 21), amarelo-ouro (219,171,0) com contorno preto, sem serifa arredondada e pesada, centro em y ≈ 0,80 da altura, altura ≈ 74 px. Cada cartela dura ≈ 0,29 s, entra ≈ 0,08 s depois da palavra e o 1º quadro de cada cartela sai a meia opacidade (ex.: q12 “a crying”, q93 “[fala original]”, q115 “blister in ten”, q295 “orphan boys”).
- Texto de tela, uma única vez, em #31: “22 ORPHAN BOYS” (q913–976; caixa alta pequena e espaçada, y ≈ 14–16 %) e “70-DAY TRIP” (q943–976; maior, y ≈ 21–24 %), azul-marinho, sem serifa condensada. Entram e saem secos, em 1 q (q912→913, q942→943, q976→977), sobre a imagem praticamente congelada do navio.

**Luz por hora do dia**

| hora / regime | composições | % do tempo |
|---|---|---|
| pôr do sol em contraluz (céu salmão, sol no horizonte) | 18 | 34,6 % |
| dia claro | 15 | 21,7 % |
| noite no porão (lanterna, feixe da escotilha) | 9 | 15,4 % |
| crepúsculo rosa (praça final) | 4 | 10,0 % |
| interior quente indefinido (abertura) | 3 | 6,6 % |
| noite azul exterior (missão) | 2 | 5,1 % |
| fim de tarde azul-lilás (cidade) | 4 | 5,0 % |
| noite em inserto (time-lapse do frasco e do braço) | 3 | 1,2 % |

Luz quente e baixa (pôr do sol + crepúsculo + fim de tarde) ≈ 50 % do tempo; noite ≈ 22 %.

**Fichas de personagens** (detalhe na seção 4)
1. **Médico** — velho de peruca grisalha com cachos laterais e laço preto na nuca (q668), casaco azul-royal com botões dourados, colete amarelo, jabô branco. Rosto em “polegar” sem pescoço, olhos redondos de íris laranja, nariz comprido pontilhado de laranja. Aparece em #2, 4–6, 16–17, 22–25, 45, 47–49, 52–53, 59.
2. **Mulher do orfanato** — lenço branco, cabelo preto com reflexos azuis em trança longa, vestido verde-escuro, xale mostarda, sardas, pinta no queixo. #32–34, 38–39; a mulher da abertura (#1) tem o mesmo desenho (incerto se é a mesma personagem).
3. **Filho dela** — cachos escuros revoltos, sardas, lenço vermelho no pescoço, camisa creme, short marrom. #24–25, 32–36.
4. **Meninos órfãos** (~20 variações): loiro de cachos, cabelo preto liso, ruivo espetado, loiro em tigela, cabelo verde-acinzentado raspado, o alto de cabeça chata. Camisa creme com hachura, short marrom/mostarda, descalços, braçadeira branca depois da vacina (#29–31).
5. **Criança de 3 anos chorando** (#1), **velho doente** (#13), **freira** (#14), **marinheiro da gávea** (#43–44), **homens mexicanos** (#49–51), **meninos mexicanos** (#52–53), **criança pequena de franja em tigela** (#57–58).

**Fichas de cenários**
A interior ocre da abertura (#1–3) · B convés ao pôr do sol (#4–6, 29–36, 44–47) · C navio visto de fora, no mar (#7, 31, 53–54) · D porão azul com lanterna e feixe de luz (#9–12, 37–42) · E pátio da missão à noite (#13–14) · F oceano aberto com ilhas (#15, 55) · G convés de dia com baú (#16–22) · H convés de dia com céu azul (#23–28) · I gávea diante do disco do sol (#43) · J cidade mexicana de tijolo e cúpula (#48–51) · K praça de areia com montanhas e palmeiras (#56–59).

---

## 1 · Câmera, quadro a quadro, prancha por prancha

Valores em px/q a 1080 (barras) salvo quando indicado **ORB**.

**P01 (q0–59).** q0–29: empurra lenta e constante, barras 4–10 px/q (ORB +1 %/q, v 3–5). A câmera já entra andando no 1º quadro. q30–47: **chicote diagonal** para baixo/esquerda até o braço: barras 20, 41, 56, 74, 85, 94, 102, 111, 112, 116 (q30–39) = aceleração quase linear de 10 q (+10 px/q a cada quadro); pico 116 em q39; freada q40–47: 113, 110, 100, 94, 75, 60, 39, 24 (8 q). Planos: fase q1–80 “tilt”, Σx −712, Σy −1033, Σescala +92 %, pico em 0,49 da fase (curva de sino simétrica). q48–59: volta a 7–11 px/q de empurra.

**P02 (q60–119).** q60–79: empurra constante 7–10 px/q; brilho em estrela na ponta da lâmina q64–74 (máximo q66–68). q80–119: desacelera para 0–6 px/q (deriva, planos q80–113 “deriva empurra”, pico 3–7). Quadros repetidos q89, q92 (e q95, q98, q101 pelo ORB): a imagem segura 1 q a cada 3. A lâmina sai pelo alto em ~16 q (q80–95); a bolha nasce em q93.

**P03 (q120–179).** q120–136: segura 1 px/q, só a bolha cresce. q137: salto com borrão (o braço escorrega ~90 px); q138: borrão forte; q139–140: imagem **totalmente desfocada** (manchas azul-escura e creme); q141 (corte marcado): começa o foco puxado — a mão do médico entra em foco em q144–146, o rosto só em q148–150. As barras marcam 0–1 (rastreador cego); o ORB mede **recua com freada** −5,5 → −0,7 %/q (q146–155). q153–157: barras 37, 30, 0, 36, 4 = pan curto de 4 q (Σx −77, Σy +50). q158–179: deriva 1–2 px/q.

**P04 (q180–239).** q180–192: deriva 1–2. q193–203: o detector marcou “montagem” em q193 e q197, mas é **uma recua contínua**: ORB −20, −26, −27, −31, −34 %/q (q193–197) e −29, −28, −25 %/q (q198–200) — 4 q de ataque, pico em q197. q205–219: barras 110, 98, 85, 79, 73, 71, 65, 54, 53, 49, 45, 42, 40, 37, 31 = **ataque instantâneo** (q204 = 5 → q205 = 110) e freada longa quase linear (≈ −5 px/q por quadro); ORB −18 → −4 %/q até q226 (planos q204–221: Σescala −151 %). q220–239: deriva 1–3.

**P05 (q240–299).** q240–245: 1–2. q246–247: **chicote de empurra de 2 q** (114, 130 px/q, barras vermelhas). q248–284: barras 0–2, mas o ORB mede um voo contínuo: +26, +29, +30, +30, +26, +29 %/q (q248–253) e freada até +9 %/q (q262), depois **+8 %/q constante** (q263–272), reacelera a +12 %/q (q277) e freia em 6 q (q280–286: +10 → 0). É a descida pela escotilha: a borda do convés passa por cima da câmera (q262–272). q288–296: 6, 6, 8, 11, 20, 25, 32, 44, 58 = aceleração de 9 q (pan para a direita, Σx −180). As barras caem para 1 em q297–299, mas o ORB mostra o pico real em q299–301 (v 107–130).

**P06 (q300–359).** q300–312: barras 1–2; ORB mostra a freada do pan (v 92 → 11 em ~11 q). q313–317: 18, 13, 10, 4, 4 (recua freando, 5 q). q318–327: 2. q328–340: 6, 8, 9, 11, 16, 19, 22, 23, 27, 33, 34, 37, 44 = **aceleração de 13 q** quase linear (+3 px/q por quadro), pan/empurra em direção ao perfil do menino (Σx +174, Σescala +15 %, rot −3,3°). q341–359: barras 1–3; ORB mostra o fim real (v 32–34 até q345 e freada até q354, ~8 q). Fundo em bokeh.

**P07 (q360–419).** q361: **corte seco** (borda vermelha). q362–384: recua lenta 2–6 px/q. q385–390: 16, 10, 13, 13, 21, 20. q391–409: barras 0–2; ORB −2,4 → −9,7 %/q (**recua que acelera 20 q**, q384–403) + **tilt/grua para cima** com v 34–103 (q404–409). q410–419: 40, 41, 37, 36, 31, 28, 25, 23, 21, 17 = freada quase linear (≈ −2,5 px/q por quadro).

**P08 (q420–479).** q420–427: 14, 11, 13, 11, 7, 7, 6, 4 (fim da freada; do pico em q409 até ~4 px/q são ~18 q). q428–466: deriva recua 2–4 px/q (Σescala −12 %). q467: 22; q468: 77 (montagem marcada) = **chicote lateral** com borrão; q469–471: borrão total com clarão de sol (q471); q472: corte para o mar. q472–485: voo; o rastreador marca 0, o ORB não acha pontos em q473–476 (água) e mede +0,5 → +2 %/q (v 5–25) em q477–485.

**P09 (q480–539).** q480–485: o voo acelera na direção da ilha (a ilha cresce ~3× em 6 q; q485 borrado). q486: **corte seco**. q487–498: empurra irregular 5–16 px/q. q499–501: 2, 21, 1. q502: **84 px/q** (chicote de 1 q). q503–511: barras 1–4, mas a imagem desce pelo braço (planos: tilt+paralaxe, resíduo 90,6). q512: **156 px/q** (maior barra do vídeo, 1 q). q513–514: 3, 4. q515–518: 55, 30, 12, 7 = freada de 4 q. q519–539: **empurra constante 6–8 px/q**.

**P10 (q540–599).** q540–562: empurra constante 6–9 px/q. Cortes secos em q563, q569, q576 e q582 (troca noite/dia no mesmo quadro): a empurra de 4–8 px/q **atravessa os quatro cortes sem mudar** (barras 8, 6, 6, 5… em todos os segmentos). q599: corte por objeto (o frasco fica no mesmo lugar da tela, só o fundo muda).

**P11 (q600–659).** q600: 38. q601–607: barras 0–1, mas o ORB mede **tilt para cima de 78–185 px/q** (o frasco sai por baixo, o rosto desce do alto). q608–609: 113, 118. q610: 2; q611: 24; q612: 5 = **parada seca em 2 q**. q613–642: segura 0–3 (PP simétrico); piscada q620–621. q643: **corte seco**. q646–647: 59, 23 (tilt curto). q648–659: 1–2.

**P12 (q660–719).** q660–665: 2–7; q666–667: 31, 12. q668: **corte seco** para a nuca do médico. q669–679: 0–7 (a peruca sai pela direita: órbita lenta). q680–699: **pan lento e constante 6–16 px/q** (média ~8–10). q700: 1. q701–702: **76, 41** (chicote de 2 q). q703–712: 0–1 (resíduo 50–62: o menino se mexe). q713: 46 (tranco de 1 q). q714–719: 2–3.

**P13 (q720–779).** Deriva-empurra constante de 2–4 px/q o tempo todo, inclusive durante a fusão dia→noite (q741–745) e noite→dia (q755–756). Nenhum movimento de câmera marca a passagem de tempo: só a luz muda.

**P14 (q780–839).** q780–786: 0–1 (a câmera sobe e desliza para a direita; resíduo 32,5). q787: **129 px/q** (chicote de 1 q, borrão). q788–794: 0–1 (rastreador perdido; visualmente o primeiro menino sai pela esquerda e o segundo entra). q795–799: 101, 86, 74, 56, 32 = **freada de 5 q** (≈ −17 px/q por quadro). q800–826: deriva 1–4. q827: **corte seco**. q828–839: recua 6–10.

**P15 (q840–899).** q840–847: 26, 11, 10, 0, 18, 27, 41, 52 (recua que acelera). q848–851: 0–1 (perdido). q852–864: 67, 63, 63, 1, 57, 51, 50, 41, 38, 33, 31, 26, 44 (recua com freada lenta; ORB −8 → −3 %/q). q865–869: 15, 0, 10, 7, 5. q870–886: deriva 3–6. q887: **60 px/q**. q888–899: barras 0–1; ORB **−44, −31, −35, −32, −27, −25, −22, −17, −16, −14, −11 %/q** = recua explosiva atravessando a vela (q890–893, vela desfocada em 1º plano).

**P16 (q900–959).** Barras 0–2. ORB: a recua continua freando de −10 para −0,5 %/q até q912 (freada exponencial total de ~22 q, q890–912). q913–972: **imagem quase congelada** (dif < 1 em 50 de 60 quadros) — é sobre ela que entram as cartelas de texto.

**P17 (q960–1019).** q960–982: congelado/segura 0–1. q983–996: barras 0, mas o ORB mede **voo para dentro do navio**: +12, +15, +19, +25, +25, +33, +45, +72, +80 %/q (q985–993) e freada em 3 q: +62, +52, +19 → +0,6 (q994–997). Borrão das velas em q990–993. q997–1019: deriva-empurra 1–3 px/q.

**P18 (q1020–1079).** Deriva-empurra 1–3 px/q; um tranco de 1 q em q1056 (19 px/q, Σy −15). Quadros repetidos q1030, q1077, q1079.

**P19 (q1080–1139).** q1080: 11. q1081–1093: **empurra constante 3–7 px/q**. q1094: **37 px/q** (tranco de 1 q). q1095–1112: 0–3. q1113: 6. q1114–1139: barras 0–2, mas o ORB mede **órbita para a esquerda** −4 → −12 %/q, v 15–35 (q1116–1126), durante a qual o foco passa do lenço para o filho (q1120–1127).

**P20 (q1140–1199).** q1140–1154: 1–2. q1155: 69; q1157–1166: 91, 99, 106, 123, 120, 127, 123, 110, 88, 55 = **chicote de 12 q**: ataque de 3 q, platô ~120 px/q por 5 q, freada de 3 q; empurra no rosto e tilt para baixo até o braço (planos: Σx −294, Σy −697, Σescala +58,5 %). q1167–1199: 2–4 px/q.

**P21 (q1200–1259).** q1200–1223: 2–4 (q1200: 8). q1224: 11. q1225: **corte seco**. q1226–1232: 40, 44, 43, 37, 36, 23, 17 = ataque instantâneo e freada de 7 q (tilt, Σy −195). q1233–1236: 7, 8, 3, 3. q1237–1249: 5, 9, 13, 18, 23, 25, 24, 26, 30, 27, 29, 10, 22 = aceleração de ~6 q até um platô de 25–30. q1250: 6. q1251–1256: **92, 113, 110, 85, 77, 79** (chicote de recua de 6 q). q1257–1259: barras 1–2; ORB mostra a recua continuando (−12 → −9 %/q).

**P22 (q1260–1319).** q1261: 49 (tranco). q1262–1279: recua lenta 1–11. q1280–1298: 1–3. q1299: 20. q1300–1319: 1–2.

**P23 (q1320–1379).** q1320–1329: 2. q1330–1359: **empurra constante 3–6 px/q**. q1360–1372: 4, 4, 6, 7, 8, 10, 13, 15, 16, 18, 20, 21, 18 = **aceleração de 12 q** (+1,5 px/q por quadro). q1373–1374: 49, 90. q1375–1379: barras 1–2, mas o ORB mede pan de 94–133 px/q (rastreador perdido no escuro).

**P24 (q1380–1439).** ORB: o pan atinge 161 px/q (q1383) e freia até 16 em q1396 (~13 q). Barras q1393–1399: 37, 30, 21, 17, 17, 23, 34 (vale e reaceleração); q1400–1401: 46, 55; ORB q1402–1413: 55 → 96 px/q (platô ~90 por 5 q). q1415–1419: 83, 80, 64, 45, 23 = freada de 5 q. q1420–1424: 16, 39, 60, 78, 97 = **aceleração de 5 q** (+20 px/q por quadro). ORB q1425–1430: 100–118 e assenta em ~q1431. Os meninos do banco trocam/somem por fusão em q1405–1409, durante o pan.

**P25 (q1440–1499).** q1440–1442: 2, 2, 1. q1443–1448: barras 0–1; ORB **tilt para cima acelerando 48 → 175 px/q em 6 q**. q1449–1456: a escotilha estoura em branco (clarão). q1457–1478: barras 0; ORB **empurra que acelera 15 q** (+4, +5, +6, +6, +7, +9, +11, +13, +13, +15, +18, +22, +22, +30, +31, +35 %/q) e **freia 9 q** (+33, +29, +24, +17, +10, +6, +3, +1,5, +0,7). q1479–1485: 23, 11, 5, 3, 19, 28, 4. q1486: montagem marcada; ORB órbita/recua −10, −19, −36 %/q (q1486–1488) com borrão nas mãos. q1489–1499: 0–4.

**P26 (q1500–1559).** q1500–1503: 1. q1504–1506: 15, 14, 13. q1509–1511: 23, 17, 9. q1513–1531: 1–3. q1532–1534: 5, 2, 12. q1535–1539: barras 0 (a vela passa na frente; ORB −97, −34 = salto, rastreador inútil). q1540–1543: 16, 14, 12, 12 (descida até o convés). q1544–1547: 1–2. q1548–1559: 35, 36, 36, 36, 36, 38, 41, 40, 41, 41, 42, 43 = **empurra de velocidade quase constante** (sem ease-in).

**P27 (q1560–1619).** q1560–1569: 43, 43, 44, 44, 44, 42, 43, 42, 43, 40 (platô constante de ~43 px/q por 10 q; fase q1547–1598: Σescala +135,8 %). q1570–1579: 40, 37, 35, 32, 30, 25, 22, 17, 14, 8 = **freada linear de 10 q** (≈ −3,5 px/q por quadro). q1580–1616: deriva-empurra 2–5. q1617: 29 (o punho do médico entra). q1619: corte marcado (na imagem é um tranco de 2 q do braço para o rosto; incerto se há corte).

**P28 (q1620–1679).** q1620–1625: 1–2 (barras). q1626–1630: **93, 88, 74, 68, 58** (recua em chicote, freando). q1631–1640: 11, 5, 10, 3, 9, 6, 5, 4, 3, 3. q1641–1657: 1–5. q1658: **corte seco**. q1659–1679: deriva 1–6.

**P29 (q1680–1739).** q1680–1705: barras 0–1, mas o ORB mede **acompanhamento lateral de 21–77 px/q** com recua leve (−1 a −6 %/q): a câmera anda junto com o médico que entrega a lanceta. q1706–1709: 2, 4, 2, 1. q1710–1721: 71, 58, 0, 49, 42, 37, 2, 17, 15, 10, 6, 4 = recua que freia em ~12 q. q1722–1739: deriva 1–9.

**P30 (q1740–1799).** q1740–1745: 3–8. q1746: 12. q1747–1760: barras 1–6; ORB **empurra/travelling +4 → +30 %/q** (q1746–1749), pausa, e reacelera +10 → +27 %/q (q1757–1760) com borrão. q1761: zoom com desfoque radial (corte marcado). q1762–1765: ORB +47, +36, +11, +2 %/q = **freada de 4 q**; barra q1764: 80. q1766–1793: 1–5. q1794–1797: 22, 50, 60, 72 (recua que acelera em 4 q).

**P31 (q1800–1859).** q1800–1809: 80, 81, 72, 34, 62, 28, 65, 28, 21, 21 (recua alta e irregular). q1810–1839: 3–17, quase constante em 5–6 px/q (recua lenta em plongée). q1840–1842: 15, 51, 102. q1843–1845: 5, 3, 8 (perdido). q1846–1852: **186, 144, 157, 148, 141, 127, 107** (o maior platô de velocidade do vídeo, 7 q). q1853: 1; q1854–1855: 90, 60. q1856–1859: 4.

**P32 (q1860–1919).** q1860–1868: 1–4. q1866–1880: barras 0–1; ORB **+8, +19, +19, +15, +17, +8, +19, +25, +40, +63, +50, +64, +32, +50, +45 %/q** = voo rasante acelerando 11 q até a praia. q1881: pouso (v 105) e q1882–1883: freada em 2 q. q1884–1919: deriva 2–7 (q1889–1890: 6, 10).

**P33 (q1920–1979).** Pan lento “aos trancos”: base 2–4 px/q com picos de 1–4 q (q1923–1926: 14, 12, 14, 15; q1947–1948: 11, 10; q1951: 14; q1955: 13; q1966: 14; q1970: 17). Parte desses picos é personagem andando perto da câmera (resíduo 12–19).

**P34 (q1980–2039).** q1982–1985: 19, 16, 13, 10 (freada 4 q). q1986–1998: 0–4 (ORB: empurra lenta +9 → +10 %/q). q1999: 78. q2000–2002: 1–2 (perdido; ORB 34–72). q2003–2006: **70, 114, 91, 33** (chicote de empurra). q2007–2017: 2–9, com ORB −1 %/q = leve volta para trás depois do chicote. q2018–2039: 9, 10, 10, 9, 10, 11, 12, 12, 14, 16, 17, 19, 20, 22, 24, 27, 25, 27, 29, 27, 27, 34 = **recua que acelera devagar por 22 q** (+1 px/q por quadro).

**P35 (q2040–2090).** q2040–2049: platô 30–34. q2050–2058: 29, 25, 22, 20, 21, 23, 26, 10, 20. q2059: 5. q2060–2077: 15, 13, 16, 17, 17, 14, 12, 11, 11, 9, 9, 8, 8, 7, 6, 6, 5, 3 = **freada de 18 q**. q2078–2090: 1 → 0: a **única parada total** do vídeo fora da cartela de texto.

### Padrões de curva

- **Aceleração típica: ~10 q** (mediana; faixa 5–15). Ex.: q30–39 (10 q), q288–296 (9 q), q328–340 (13 q), q1360–1372 (12 q), q983–993 (10 q), q1457–1472 (15 q), q1420–1424 (5 q), q1866–1877 (11 q). A curva é quase linear (velocidade sobe um valor fixo por quadro). As recuas finais aceleram mais devagar (q2018–2039: 22 q).
- **Ataque instantâneo nos chicotes.** Metade dos chicotes começa já em velocidade máxima, sem rampa: q204→205 (5 → 110), q245→246 (1 → 114), q511→512 (2 → 156), q786→787 (1 → 129), q1250→1251 (6 → 92), q1625→1626 (2 → 93), q1709→1710 (1 → 71). Toda a suavidade fica na cauda.
- **Frenagem típica: 5–10 q** (mediana ~8): q40–47 (8 q), q795–799 (5 q), q1415–1419 (5 q), q420–427 (8 q), q1226–1232 (7 q), q1473–1481 (9 q), q1570–1579 (10 q), q1710–1721 (12 q). As **recuas de revelação** freiam em cauda longa exponencial de **18–30 q**: q205–226, q890–912, q2060–2077.
- **Chicote (> 40 px/q):** duração mediana ~5 q acima de 40 px/q (1 q em q512 e q787; 2 q em q246–247 e q701–702; 6 q em q1251–1256; 7 q em q1846–1852; 12 q em q1155–1166). Pico mediano 43,7 px/q, em 0,545 da fase (`planos.json`). Os maiores: 186 (q1846), 156 (q512), 130 (q247), 129 (q787), 127 (q1162).
- **Velocidade constante existe:** q519–562 (6–8 px/q), q680–699 (~8–10), q1330–1359 (4–5), q1548–1569 (35–44, sem rampa), q2040–2049 (30–34).
- **Como pousa:** quase sempre **freia e continua derivando** 1–5 px/q no mesmo sentido (fases de `planos.json`: deriva 36,4 % do tempo, segura 18,4 %, move 38,7 %; por limiar de pixel: < 1 px/q 23,7 %, 1–4 px/q 39,9 %, > 4 px/q 36,4 %). **Parada seca** (≤ 3 q) só em 5 pontos: q611–612, q994–997, q1762–1765, q1881–1883, q2006–2007. **Passar do ponto e voltar** só uma vez, leve: depois do chicote de empurra q2003–2006, a câmera volta −1 %/q por 10 q (q2007–2017). **Parada total** só em q913–972 (cartela de texto, imagem congelada) e q2078–2090 (fim).

---

## 2 · Luz, sombra e efeitos

**Por cena**
- **Abertura (q0–137, cenário A):** luz quente difusa sem fonte visível; fundo ocre-mostarda desfocado; pele rosa-salmão; sombra marrom-avermelhada (sombra 156,81,65 e 142,100,53). Filete de luz laranja no alto do cabelo da criança (q20). Efeito: **estrela de 4 pontas** na ponta da lâmina, com halo, cresce q64→q67 e some até q74 (o “tim” do corte). A bolha tem realce especular branco e borda translúcida (q96–136).
- **Convés ao pôr do sol (q138–262; q827–1224; q1457–1657):** contraluz. Sol como disco claro no horizonte (q196–245, q900–982) ou atrás do personagem (q852–887, q1457–1486); céu salmão-rosa → creme; personagens com **contorno quente** (rim light laranja na peruca do médico, q141–192; na mulher, q997–1093) e a face de sombra **lilás/arroxeada** (meninos q827–851: pele inteira lilás). Sombras longas vindo para a câmera (q196–203). **Raios de sol (god rays)** em leque saindo do sol atrás dos meninos (q852–890) e da mulher (q997–1060). Mar com **caminho de brilho** cintilante (q196–245, q888–982, q1490–1530).
- **Porão (q263–360; q1225–1456):** azul-marinho dominante (paleta #111A2F/#0A0E15); a única luz quente é a **lanterna pendurada com halo/bloom** (q300–360, q1251–1380, q1300 em close) e o **feixe diagonal** que desce da escotilha (q310–340: feixe quente pela direita iluminando os pés; q1415–1456: feixe sobre o menino alto). Círculo de luz quente no assoalho sob a lanterna (q1251–1299) e sob o banco (q1373–1414). Uma **faixa de luz passa em diagonal** pelo menino que chora (q1225–1235) — luz que se move dentro do plano (provável balanço da lanterna; incerto). A posição da lanterna no teto muda em q1290–1310 (balanço provável, incerto). Pele dos meninos rosa-lilás sob luz azul.
- **Missão à noite (q361–466):** noite azul (sombra 32,44,67); portas e lamparinas laranja projetam **sombras de palmeira nas paredes caiadas** (q400–466); topo da cabeça do velho com luz quente laranja do lado direito (q365); gotas de suor com brilho.
- **Oceano/ilhas (q472–485, q1866–1881):** dia claro, céu azul, cúmulos brancos com sombra rosada, perspectiva aérea (ilhas distantes mais claras e azuladas). **Riscos de velocidade** na água (q472–485, q1869–1876) e **borrão de movimento** forte (q469–471, q1876–1881).
- **Convés de dia (q486–826):** luz frontal suave, quase chapada no rosto do médico (q610–642: sem sombra no rosto); céu azul com nuvens (q668–826); sombras lilás. O frasco à noite é **fonte de luz**: brilho laranja dentro do vidro com halo no pano (q563–568, q576–581).
- **Time-lapse no braço (q741–756):** a luz cai de 0,59 para 0,27 e o calor de +0,28 para −0,14 em 5 q (fusão); noite azul-lilás; volta ao dia em 2 q.
- **Gávea (q1457–1486):** céu creme-amarelado com um **enorme disco de sol com anéis de halo** atrás do cesto; marinheiro laranja-quente; sombra azul (43,48,59).
- **Baía (q1487–1657):** sol baixo atrás da ilha (contraluz), brilho no mar, velas translúcidas iluminadas por trás (q1626–1657).
- **Cidade (q1658–1761):** fim de tarde, céu azul-lilás com faixa rosa no horizonte; tijolo terracota; sombras azuis longas no chão da praça (q1710–1746).
- **Navio dos meninos mexicanos (q1762–1868):** sol quente lateral na madeira, sombras azuis profundas no casco (q1797–1840); depois **raios de sol do canto superior direito** com brilho no mar (q1846–1868).
- **Praça final (q1882–2090):** crepúsculo, céu rosa atrás das montanhas, luz chapada e quente nos personagens, sombras curtas marrom-rosadas.

**Constantes de luz**
- Sombra **nunca é preta neutra**: sempre azul, azul-marinho, lilás ou marrom-avermelhado (imagem.json: sombras como 47,61,103 · 32,44,67 · 41,75,114 · 156,81,65).
- Contraste moderado e constante (contraste p10–p90 = 0,143–0,250); luz mediana 0,514; sem vinheta forte (cantos/centro médio 0,94).
- Grão leve, que não se repete entre quadros (dp espacial 0,02–0,22; correlação entre quadros ~0).

**Catálogo de efeitos visuais**
| efeito | onde |
|---|---|
| estrela de brilho (4 pontas) na lâmina | q64–74 |
| realce especular em bolha/vidro | q96–136, q563–598, q756–777 |
| desfoque total de transição + foco puxado (rack) | q138–150 |
| foco puxado do 1º plano para o fundo | q1120–1127 |
| profundidade de campo rasa / bokeh | q341–360 (lanterna), q600–667, q1500–1616, toda PP |
| borrão de movimento | q30–47, q469–471, q485, q787, q990–993, q1487–1490, q1532–1534, q1747–1761, q1876–1881 |
| desfoque radial (zoom) | q1761–1762 |
| riscos de velocidade na água | q472–485, q1869–1876 |
| halo/bloom de lanterna | q300–360, q1251–1380 |
| feixe de luz volumétrico | q310–340, q1415–1456 |
| raios de sol (god rays) | q852–890, q997–1060, q1846–1868 |
| disco de sol com anéis de halo | q1457–1486 (e q196–245, q900–982 menores) |
| clarão branco (luz estourada) | q1453–1456 |
| caminho de brilho no mar | q196–245, q888–982, q1490–1530, q1846–1868 |
| objeto como fonte de luz (frasco) | q563–568, q576–581 |
| sombras projetadas de palmeira | q400–466 |
| fusão de luz dia↔noite | q741–745, q755–756 |
| lágrimas translúcidas | q0–47, q1225–1260 |
| ponto luminoso solto no porão (poeira/vaga-lume?) | q262–270 (incerto) |

Não vi neblina, fumaça, chuva, neve, faíscas nem partículas de poeira volumétrica claras.

---

## 3 · Ambientes: construção, textura e profundidade

- **São cenários 3D de verdade nos planos abertos.** Nos voos e recuas, objetos em profundidades diferentes andam a velocidades diferentes e se ocultam: cabos e velas passam na frente das outras velas na recua q199–221; a borda do convés passa por cima da câmera ao descer pela escotilha (q262–272); o mastro e a amurada correm contra o céu na recua q852–890; o navio inteiro gira em perspectiva coerente de cima até longe (q1797–1855); a fila de pessoas some em ponto de fuga (q1710–1746). `planos.json` marca “+paralaxe” com resíduo alto nessas fases (ex.: q253–256 resíduo 59,8; q298–301 63,9; q505–511 90,6; q786–789 59,8; q1376–1392 39,7; q1703–1709 46,0; q1882–1889 18,7; q1946–1953 18,3). Parte do resíduo vem também de personagens se mexendo.
- **Camadas:** em geral 3–4. Ex.: porão q313–340 = meninos próximos / fileira até o fundo / lanterna / parede; convés q852–887 = meninos / amurada e cordame / mar / céu com sol; praça q1882–1981 = chão de pedras / meninos / multidão de aldeões / casas de palha / palmeiras e montanhas / céu. Nos PP e PM o fundo vira uma camada única desfocada (fração nítida da imagem só 1–17 %).
- **Textura das superfícies:** linhas de pincel/nanquim desenhadas por cima da cor chapada — veio de madeira no convés e no porão (q256–262, q1380–1414), hachuras nas velas (q246–255), linhas de dobra nas roupas, pontilhado no chão de areia (q1882+). Pele e tecidos com **pontilhado/granulado** (bochechas, nariz, pernas peludas dos meninos, q875). Nada de textura fotográfica.
- **Céu:** degradê liso (salmão → creme no pôr do sol; azul → lilás → rosa na cidade e na praça), nuvens cúmulos estilizadas de base plana com sombreado rosado (q472–485, q1490–1530, q1762–1796); o sol é um disco chapado com halo em anéis (q1457–1486).
- **Mar:** azul-marinho com pinceladas brancas curtas em forma de onda e cintilação animada; reflexo escuro do navio (q204–245).
- **1º plano:** mãos, ombros, cabeças, a vela (q890–893, q1535–1539), doentes deitados (q400–466); quase sempre ligado ao personagem, quase nunca objeto de cenário.
- **Escala:** consistente dentro de cada cenário (o navio mantém proporção entre q204–245, q888–982 e q1797–1868; meninos ≈ metade da altura do médico, q197 × q875). A multidão final cresce em número entre q2059 e q2060 (ver seção 4).

---

## 4 · Personagens 2D: desenho, expressões, poses, animação

**Desenho comum a todos.** Contorno escuro (marrom-quase-preto, mediana #221812, 4–7 px a 1080; até 10 px no close q643–667), traço de espessura levemente variável, como pincel. Cor chapada + **1 tom de sombra** colorido + pontilhado/granulado nas bochechas, nariz e braços. Bochechas sempre com mancha de blush pontilhada. Olhos: círculo ou amêndoa branca com pupila preta pequena (às vezes íris colorida). Narizes como linha única (adultos) ou bolinha laranja (crianças). Sem gradiente de volume na pele.

**Fichas**
- **Médico** — proporção cabeça/corpo ≈ 1:5,5 (q197, estimativa). Cabeça alta em forma de polegar que vira pescoço e papada (q170, q620); peruca cinza de cachos ondulados em linhas pretas, cachos laterais, rabicho com laço preto (q668). Olhos: círculos brancos, íris laranja, pupila preta, bolsas e pés-de-galinha em traços (q170); sobrancelhas curtas; testa com 3 rugas. Nariz comprido de ponta bulbosa, pontilhado laranja-avermelhado. Boca: risco curto; no riso, “D” enorme preto com língua vermelha (q643–667). Barba por fazer em pontinhos. Roupa: casaco azul-royal (#374D9B) de botões dourados, colete amarelo-claro com botões, jabô e punhos de renda brancos. Pele rosa (#FE939B).
- **Mulher** — ≈ 1:6–7 (q1000; pés fora de quadro, incerto). Rosto oval, olhos amendoados com pupila preta e cílios em traço, sobrancelhas hachuradas, nariz em linha única desde a sobrancelha, lábios pequenos vermelhos, sardas, **pinta no queixo**. Cabelo preto com reflexos azuis hachurados, franja repartida, trança longa. Lenço branco pontilhado, vestido verde-escuro, xale mostarda.
- **Filho** — cachos escuros em rabiscos, sardas, orelhas grandes, olhos redondos, lenço vermelho em nó, camisa creme, short marrom.
- **Meninos** — ≈ 1:3,6 (q875). Cabeça redonda grande, orelhas de abano, olhos redondos brancos com íris azul-acinzentada em anel, nariz-bolinha laranja, blush pontilhado, pernas com traços de pelos. Cabelos como marca de identidade (cachos loiros mostarda, preto liso, ruivo espetado, loiro em tigela, raspado verde-acinzentado, cabeça chata do menino alto q1425–1448).
- **Criança de 3 anos** — cabelo preto em franja, choro com boca trapezoidal preta e língua vermelha, olhos espremidos em traços, lágrimas translúcidas com brilho (q0–47).
- **Velho doente** — pele marrom-avermelhada com pintas vermelhas, careca, rugas profundas, pálpebras caídas, bigode azul-acinzentado enorme, gotas de suor (q361–399).
- **Marinheiro** — enorme, pele laranja, barba grisalha em hachura, sobrancelhas grossas, brinco dourado, gorro azul, camisa de listras azul/rosa, antebraço peludo com corda tatuada (q1466–1500).
- **Criança final** — pele morena, franja em tigela preta com brilhos, olhos grandes, sorriso com dentinhos, roupa branca (q2003–2017).

**Expressões que aparecem**
choro escancarado (q0–47, q1225–1250, q1300–1372) · aflição com sobrancelhas inclinadas (mãe q0–29; médico q172–192) · tristeza vazia (meninos q263–296, q827–851) · gemido de doente (q361–399) · sorriso contido (médico q486–501, q1658–1676) · desconfiança/ideia, olhar de lado (q622–642) · **riso enorme com dedo erguido** (q643–667) · dor de olhos espremidos e boca apertada (q701–740, q787–820) · preocupação (q821) · serenidade de olhos baixos (mulher q1000–1060) · **bronca** (sobrancelhas franzidas, dedo em riste, q1100–1116) · protesto/grito e dentes cerrados (filho q1128–1156) · sorriso amarelo com dente solto (q1156–1161) · grito de vigia (q1466–1486) · comemoração com punhos erguidos (q1619–1657, q1762–1796) · satisfação de olhos fechados (q1671–1675) · alegria (q2003–2017).

**Poses-chave:** criança no colo (q0–29); mão segurando o braço com a lâmina (q30–95); médico segurando o frasco no peito (q486–501); dedo indicador erguido — ideia (q643–667) e bronca (q1086–1125); braço estendido para a vacina (q701–826); mulher com as mãos nos ombros do filho (q997–1093); mulher sentada abraçando vários meninos (q1251–1372); mão em concha na boca (q1466–1486); braço apontando o horizonte (q1492–1534); punhos para o alto (q1619–1657, q1762–1796, q2060–2090).

**Como a animação é feita (contagens)**
- **Virar a cabeça:** 4–5 q. Filho de frente para de costas em q1090–1094 (5 q); médico de frente para 3/4 em q1675–1679 (5 q, de **olhos fechados durante a virada**, q1671–1675); menino vira para a câmera em q1639–1640 (2 q).
- **Erguer o dedo (mulher):** a mão sobe do ombro do filho em ~4 q (q1083–1086) e fica erguida ~40 q (q1086–1125). Sem antecipação visível.
- **Punho do médico entrando:** 3 q (q1617–1619).
- **Lâmina saindo do braço:** ~16 q (q80–95). **Mão que pousa o frasco e sai:** ~28 q (q518–546).
- **Marinheiro gira e aponta:** 6 q (q1486–1492), com borrão de movimento nas mãos (q1487–1489).
- **Bolha crescendo:** ~43 q (q93–136); no time-lapse do braço, de ponto a bolha grande em ~16 q (q741–757).
- **Caminhada:** ≈ 4 q por passo (≈ 8 q por ciclo), contado pelas aberturas de perna em q1882, q1886, q1890, q1894, q1898 (aproximado: personagem pequeno no quadro).
- **Antecipação / exagero / passar do ponto e assentar:** antecipação só no rosto: o médico **aperta os olhos em q641–642** antes do corte para o riso (q643). Fora disso, as ações começam e param sem antecipação nem assentamento. O exagero está nas formas (boca em D, choro trapezoidal), não no tempo.
- **Boca nas falas:** só os personagens com fala direta mexem a boca; a narração não sincroniza com ninguém (médico de boca fechada em q159–192 e q610–642).
  - Mulher, “[fala original]” (palavras q1098–1120): 4 formas — “o” pequeno (q1095–1100, 6 q), fechada (q1101), dentes (q1102–1103), aberta oval (q1104–1106), fechada (q1107–1108), aberta (q1109–1111), dentes (q1112–1114), fechada (q1115+). Trocas a cada 2–3 q.
  - Filho, “[fala original]” (q1129–1157): 2 formas alternadas — aberta com língua / dentes cerrados: aberta q1129–1131 → dentes q1132–1133 → aberta q1134–1136 → dentes q1137–1142 → aberta q1143–1151 → dentes q1152–1156. Uma abertura por palavra/sílaba forte.
  - Marinheiro, “Land!” (q1466–1480): boca retangular aberta com dentes falhados **segurada 16 q** (q1471–1486), sem fechar.
  - Criança da abertura: a boca do choro muda de tamanho a cada 2–4 q (grande ↔ média) e nunca fecha (q0–29). Velho doente: abre em q362–368 (6 q), fecha em q369–383, reabre em q384–388.
- **Piscadas:** 1 piscada clara — médico, q620 (meio fechado) → q621 (fechado) → q622 (aberto **já olhando para o lado**): 2 q, a piscada serve para trocar a direção do olhar. 1 fechamento longo de olhos (expressão, não piscada): médico q1671–1675, combinado com a virada de cabeça. Não vi piscadas nos outros PP (mãe q0–29, médico q159–192, meninos q263–296 e q827–851, criança q2003–2017). Total: 1 piscada + 1 fechamento.
- **Movimento secundário:** lágrimas escorrendo (q0–47, q1225–1260); cintilação do mar (todos os planos com água); luz da lanterna passando/balançando (q1225–1235, q1290–1310, incerto); pano da faixa saindo do braço (q1570–1579). Cabelo, roupa e vento quase não se mexem: a trança e o lenço da mulher ficam rígidos (q997–1125).
- **Personagem parado enquanto a câmera anda:** sim, é a regra. O médico fica quase estático no PP enquanto a câmera deriva (q159–192, q610–642); a fileira de meninos fica parada durante a recua (q852–887); o navio fica congelado (q913–972); no pátio da missão, só a freira se mexe (q400–466); a mulher e os meninos se mexem pouco durante a empurra (q1300–1372).

**Deformações típicas de vídeo gerado por IA (observadas)**
- A **pinta da mulher migra**: lado esquerdo do queixo em q1000–1012, mais à esquerda em q1024, centro do queixo em q1036–1048. Linhas do rosto e do nariz também mudam entre q1000 e q1048.
- Os **meninos do banco trocam de identidade por fusão** durante o pan (q1405–1409): figuras semitransparentes, cabelos que mudam de preto para loiro/ruivo.
- As **mãos do marinheiro se fundem**: duas palmas abertas borradas (q1487–1489) viram punho (q1490–1491) e depois dedo apontando (q1492).
- **Salto de continuidade**: entre q2059 e q2060 todos erguem os braços ao mesmo tempo e a multidão fica mais densa, sem animação intermediária (provável emenda de dois clipes).
- **Quadros repetidos** espalhados (91 com dif < 1; isolados em q89, q92, q101, q156, q780, q843, q866, q889, q983, q1007, q1030, q1077, q1100, q1147, q1170, q1194, q1217) — de q1007 a q1217 caem a cada ~23 q, típico de conversão de cadência.
- A mulher da abertura (q10) não mostra a pinta que a de q1104 tem (incerto se é a mesma personagem ou um desvio de desenho).

---

## 5 · Ritmo de edição

**Duração de cada composição (quadros):** #1 30 · #2 65 · #3 43 · #4 21 · #5 34 · #6 11 · #7 42 · #8 17 · #9 34 · #10 16 · #11 28 · #12 20 · #13 39 · #14 67 · #15 19 · #16 16 · #17 61 · #18 6 · #19 7 · #20 6 · #21 17 · #22 44 · #23 25 · #24 33 · #25 40 · #26 14 · #27 32 · #28 40 · #29 25 · #30 36 · #31 95 · #32 111 · #33 23 · #34 39 · #35 8 · #36 61 · #37 26 · #38 49 · #39 73 · #40 42 · #41 34 · (#42 8, transição) · #43 30 · #44 48 · #45 45 · #46 39 · #47 39 · #48 19 · #49 33 · #50 37 · #51 15 · #52 35 · #53 44 · #54 28 · #55 13 · #56 100 · #57 21 · #58 15 · #59 73. Média 1,50 s; 75 % entre 16 e 45 q.

**Imagem × fala** (quadro da palavra = início × 24):
- O início de 33 das 59 composições cai a **≤ 2 q** do início de uma palavra; 55/59 a ≤ 8 q. `planos.json`: corte − início de palavra, mediana −0,0085 s; só 25 % dos cortes caem em pausa de frase — a imagem muda **dentro** da frase, na palavra.
- A imagem ilustra literalmente a palavra, na hora ou um pouco antes: “crying” (q22) → choro já em q0 · “arm” (q52) → pousa no braço em q48 · “tiny blade” (q68) → estrela na lâmina q64–74 · “blister” (q117) → bolha nasce em q93 (~24 q antes) · “open ocean” (q219) → PGG do navio em q204 · “Below deck” (q252) → escotilha em q246 · “orphan” (q297) → pan para o próximo menino em q297 · “Smallpox” (q388) → velho doente em q361 · “Spain” (q476) → voo sobre o mar em q472 · “crazy” (q599) → corte por objeto em q599 · “alive” (q646) → riso em q643 · “wait” (q740) → noite começa em q741 · “next boy” (q791) → chicote em q787 · “22” (q893) → cartela “22 ORPHAN BOYS” só em q913 (+20 q) · “70” (q931) → “70-DAY TRIP” em q943 (+12 q) · “Storms” (q1231) → corte para o choro em q1225 (−6 q) · “Land!” (q1466) → gávea sai do branco em q1457 (−9 q) · “every city” (q1664) → cidade em q1658 · “Mexican orphans” (q1786) → grupo em q1762 · “Asia” (q1835) → recua explosiva em q1841 · “little orphans” (q2000) → PP da criança em q2003.
- Cortes secos: #13 (+8 q, no meio de “1803”), #16 (−5 q, antes de “but”), #23 (+3), #24 (−8, no meio de “inside”), #29 (+2), #37 (−6, antes de “Storms”), #48 (+2, depois de “in”).

**Montagens rápidas**
- q563–598: 4 cortes seco dia/noite em 36 q (6, 7, 6, 17 q), mesmo enquadramento, empurra contínua — passagem de tempo sobre “trip. [fala original]”.
- q741–756: fusão para a noite (5 q) e volta (2 q) — passagem de tempo sobre “[fala original]”.
- q1373–1448: dois chicotes laterais + fusão de meninos sumindo — “[fala original]”.
- q1747–1765: travelling pela fila + zoom radial + freada de 4 q.
- q1841–1883: recua explosiva + voo + pouso, 3 composições em 42 q.

**Como cada transição é feita (receitas medidas)**
- *Corte seco:* troca total em 1 q (dif 30–83; hist 0,69–0,88), sem fusão.
- *Troca dia/noite no mesmo quadro:* luz 0,33 ↔ 0,17 em 1 q (q562→563, q568→569, q575→576, q581→582); o movimento de câmera continua igual.
- *Fusão dia↔noite:* 5 q para escurecer (q741–745) e 2 q para clarear (q755–756), com o personagem e a câmera contínuos.
- *Desfoque:* puxão com borrão (1 q) → 2 q de imagem totalmente fora de foco → foco que passa do 1º plano ao assunto em ~8 q (q137–150).
- *Match cut por objeto:* o frasco no mesmo ponto da tela atravessa o corte (q598→599) e um tilt constante leva ao rosto (q600–610), parada em 2 q.
- *Chicote com borrão + corte:* q467–471 (pan com borrão e clarão) → corte em q472.
- *Voo através do cenário:* empurra de +8 a +80 %/q (q246–286, q983–997, q1866–1883), pousando em 3–6 q.
- *Clarão branco:* tilt acelerando para a fonte de luz (q1443–1448), branco por ~4 q (q1453–1456), sai do branco já empurrando.
- *Cortina:* a vela atravessa o quadro em 5 q (q1535–1539) e a câmera desce ao convés.
- *Zoom radial:* empurra +10 → +27 %/q (q1757–1760), 1 q de desfoque radial total (q1761), freada de 4 q na cena nova.

---

## 6 · O que se repete (regras deste vídeo)

1. **A câmera quase não pára.** As fases “segura” somam só 18 % do tempo, com mediana de 5,5 q cada; deriva 36 % e movimento 39 % (`planos.json`). Parada total longa só na cartela (q913–972) e no fim (q2078–2090). Mesmo os 24 % de quadros < 1 px/q das barras incluem trechos em que o rastreador perdeu um voo (q248–286, q983–996).
2. **Uma tomada = várias composições ligadas por câmera.** T05 vai do PP do médico ao PP do menino no porão sem corte, passando por 7 composições (q193–360); T23 tem 5 (q983–1224); T33 tem 4 (q1882–2090). Média de 1,5 s por composição contra 2,6 s por tomada.
3. **Movimento antes de corte.** 46 de 58 composições (79 %) chegam por movimento ou efeito; só 7 cortes secos “de verdade”, mais 4 de troca dia/noite e 1 match cut.
4. **Chicote = ataque em 0–2 q + cauda de 5–10 q.** Ex.: q204→205 (5 → 110 px/q) e freada até q219; q1251–1256; q1415–1419; q795–799.
5. **Rampas lineares de ~10 q.** A velocidade sobe um valor fixo por quadro até o pico (q30–39, q328–340, q1360–1372, q1420–1424) e desce do mesmo jeito (q410–419, q1570–1579).
6. **Revelação = recua longa com freada exponencial de 18–30 q** terminando em PG/PGG (q193–226, q890–912, q2060–2077).
7. **Pousa e continua derivando** no mesmo sentido; parada seca só como acento (q611–612, q994–997, q1762–1765).
8. **Mudanças grandes de escala são voos 3D pelo cenário**, não zoom: pela escotilha (q246–286), para dentro do navio (q983–997), do mar à praia (q1866–1883), com +8 a +80 % de escala por quadro.
9. **Passagem de tempo = mesmo quadro, luz trocada.** Cortes dia/noite a cada 6–7 q (q563–598) ou fusões de 5 q/2 q (q741–756), com a empurra continuando.
10. **Imagem na palavra.** A composição muda a ≤ 2 q do início de uma palavra em 33/59 casos e mostra literalmente o que é dito (lâmina em “blade”, mar em “Spain”, braço em “arm”).
11. **Contraluz quente e sombra colorida.** Pôr do sol/crepúsculo em ~50 % do tempo; sombra sempre azul, lilás ou vinho, nunca preta; contorno quente nos personagens (q141–192, q827–851, q997–1093).
12. **Toda fonte de luz tem halo:** lanterna (q300–360, q1251–1380), sol (q1457–1486), frasco (q563–581), lâmina (q64–74).
13. **Profundidade de campo rasa em todo PP/PM** (fração nítida 1–17 %); foco puxado em 2 transições (q141–150, q1120–1127).
14. **1º plano costura a cena:** mão, ombro, cabeça ou vela no 1º plano em 15/58 composições, e é por elas que a câmera orbita ou corta (q668, q1117, q1487, q1535).
15. **Personagem quase parado, câmera andando.** Ações curtas (virar a cabeça 4–5 q, gesto 3–6 q), sem antecipação nem assentamento; a vida vem da câmera.
16. **Boca só em fala direta, com 2–4 formas trocadas a cada 2–3 q** (q1095–1115, q1129–1156); grito = forma única segurada (q1471–1486); narração = boca fechada.
17. **Desenho:** contorno marrom-escuro de 4–7 px a 1080, cor chapada + 1 sombra colorida + pontilhado no blush e no nariz; olhos brancos redondos de pupila pequena; crianças ≈ 1:3,6 cabeça/corpo, adultos ≈ 1:5,5 (q197, q875).
18. **Legenda:** 0–3 palavras em amarelo-ouro com contorno preto, centro em y ≈ 0,80, ≈ 0,29 s por cartela, 1 q de entrada a meia opacidade; texto de tela só uma vez, como cartela de dados sobre imagem parada (q913–976).
