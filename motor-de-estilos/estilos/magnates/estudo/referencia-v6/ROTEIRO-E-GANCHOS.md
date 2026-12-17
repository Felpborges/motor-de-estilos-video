# Roteiro e ganchos: engenharia reversa do documentário da Tencent (MagnatesMedia)

*Vídeo v6-51fWzJ-A5w4 · 78:46 · 12 mi de views · análise de 14/12/2026 · uso interno, estudo de estrutura (não republicar)*

> **Regra 0 (vale para tudo abaixo):** daqui a gente copia **estrutura e psicologia**. Frases, exemplos,
> analogias e fatos da Tencent **nunca** entram num roteiro nosso. Os termos de bastidor deste arquivo
> (loop, cliffhanger, escada de antagonistas, régua) servem para construir o roteiro e **não vão para a narração**.

---

## 0 · Em 10 linhas

1. O prólogo (10:21, 13 % do vídeo) é um **trailer narrado**: entrega o QUÊ de quase todos os capítulos (o app, os investimentos, a censura) e segura o COMO e o PORQUÊ.
2. O gancho cabe em **10,8 s e 29 palavras** de narração (7,94 a 18,76 s): o conhecido (3 nomes óbvios), depois um "mas", depois o desconhecido (o nome), e então **2 s de silêncio** com manchetes. É a única pausa longa dentro da fala nos 3 primeiros minutos.
3. O paradoxo central (enorme e ignorada) está dito aos **31 s**, a tese de 4 palavras aos **34 s** e a metáfora-mestra (mascote fofo × polvo) aos **43 s**.
4. O **loop-mestre** abre aos 9:12 (por que o governo machucaria o próprio trunfo?) e só fecha no cap. 8, por volta de 72:12, **~63 min depois**.
5. Todo capítulo **abre com uma âncora** (ano, contraste ou regra × exceção) e **fecha com um cliffhanger de 1 ou 2 frases que dá nome** ao próximo inimigo ou à próxima pergunta. Entre capítulos há uma cartela com trilha de **15 a 20 s**, que é o respiro.
6. **Escada de antagonistas:** um processo judicial, um gigante estrangeiro, um rival local, governos estrangeiros, um novato global e, por fim, **o próprio protetor**. O último inimigo é o aliado.
7. **Dança mas/portanto:** cerca de 155 viradas ("but", "however", "whilst") e 150 conectores de consequência em 79 min, ou seja, uma virada a cada ~40 s e um "então/por isso" a cada ~30 s.
8. A frase é **longa e fluida** (média de 24 palavras, mediana 22). Só 22 frases têm até 6 palavras, e elas aparecem nas viradas. A narração líquida anda a **~200 palavras/min**, a recapitulação final a **231** e o gancho a **161**.
9. O pedido de inscrição (28 s, 83 % do vídeo) entra **logo depois do maior cliffhanger**. O patrocínio (64 s, 93 %) entra **antes do capítulo final**, que reabre com uma recapitulação.
10. Há **bookends**: o vídeo abre e fecha em "uma das empresas mais valiosas do mundo"; o dilema de agradar a China e o mundo aparece no cap. 1 e volta no cap. 9; os "mil dólares no banco" do prólogo voltam como "à beira da falência" no fim.

## Fonte e método

- Texto: legenda manual en-GB, por cartela (`transcricao_legenda_en.txt`, cerca de 14.500 palavras e 597 frases). Para os 3 primeiros minutos usei os tempos palavra a palavra de `transcricao_180s.json`.
- Os trechos sem legenda (mini break, cartelas, inserções de arquivo) conferi nesta análise com transcrição automática do áudio original (faster-whisper small) em 13 janelas. **Atenção:** a legenda posiciona mal o mini break. A cartela de 65:48 fica 44 s na tela, mas a narração do cap. 8 só volta em 66:27,4.
- As contagens são por busca de padrões no texto inteiro e valem como **ordem de grandeza (±10 %)**. "Ppm" quer dizer palavras por minuto.

---

## 1 · Macroestrutura

| Bloco | Tempo | Dur. | % | Função narrativa | Como ABRE (gancho de entrada) | Como FECHA (ponte) |
|---|---|---|---|---|---|---|
| **Prólogo** | 0:00–10:21 | 10:21 | 13,1 | Trailer narrado: escala, lado sombrio, duas lentes, loop-mestre | Arquivo de TV (perguntam à plateia quem conhece a empresa), depois conhecido → "mas" → desconhecido | 3 perguntas (como chegaram / o que planejam / o que isso significa pra nós) + convite ao embarque → sequência de abertura de 28 s |
| **Cap. 1** QQ e o fundador misterioso | 10:21–21:12 | 10:51 | 13,8 | Origem + apresentação do personagem + quase-morte + salvação | O mesmo contraste conhecido × desconhecido, agora com pessoas: três bilionários que você reconheceria na rua, contra um fundador que você nunca viu | Final feliz curto (o casamento) → a felicidade "duraria pouco" → **nomeia o inimigo pelo porte antes do nome** (uma corporação de cem bilhões… a Microsoft) |
| **Cap. 2** Microsoft vs Tencent | 21:12–24:19 | 3:07 | 4,0 | 1ª guerra, Davi × Golias | Ano + entrada do gigante + "aterrorizante" | Vitória → salto de patamar → dinheiro novo → prenúncio genérico ("é aqui que começa a ficar doido") |
| **Cap. 3** Fora de controle | 24:19–33:38 | 9:19 | 11,8 | Expansão sem freio, método (copiar e empurrar tráfego), reputação | Um insight de comportamento (o pessoal conversava enquanto jogava), que vira a lógica da expansão | Fecho-paradoxo: parecia imparável, **mas o app que ia superá-lo também nasceu dentro de casa** |
| **Cap. 4** WeChat | 33:38–44:11 | 10:33 | 13,4 | O produto-símbolo; paga a promessa do prólogo | Mudança de era (do desktop pro celular) + paranoia do fundador | Pergunta ("se é tão útil, por que o mundo não adotou?") + "é aqui que fica sombrio" + anúncio do tema seguinte |
| **Cap. 5** Vigilância, censura e controle | 44:11–53:25 | 9:14 | 11,7 | O lado sombrio; responde a pergunta do cap. 4 e um loop do cap. 3 | "Antes do agora, como tudo começou": flashback para 1979 | "Uma exceção notável" (o app chinês que virou global) → "uma das batalhas mais fascinantes" |
| **Cap. 6** Tencent vs TikTok | 53:25–56:27 | 3:02 | 3,9 | 2ª guerra; **primeira derrota** (a cartilha falha) | Regra do mercado (todo mundo acaba vendendo pros 3 grandes) × a única exceção | "Espera aí": callback ao prólogo + pergunta ("se os apps não pegaram fora, de onde vem tanta influência?") → "a estratégia de dominação mundial" |
| **Cap. 7** Império | 56:27–65:45 | 9:18 | 11,8 | Pico, estratégia, falso final | Reunião secreta com **nome mítico** e consequências "para o mundo" | Falso final → ameaça externa → alívio do fundador → "o pior pesadelo": recapitula os inimigos já vencidos e revela o último (**o próprio governo**) |
| **Mini break** | 65:43–66:11 | 0:28 | 0,6 | Pedido de sino e inscrição + gratidão | "Antes da próxima parte da história…" | "…agora, de volta à história" → cartela de 16 s |
| **Cap. 8** Tencent vs China | 66:11–73:08 | 6:57 | 8,8 | **A queda / clímax**: o protetor vira inimigo | Ano + boato + "e então, um dia, de repente…" | O fundador some dos eventos, o valor cai → pergunta: o que vai acontecer com ele e o império? |
| **Patrocínio** | 73:08–74:12 | 1:04 | 1,4 | Anúncio | "Antes do próximo capítulo, você sabia…?" + dado de dor | URL dita 2× + teste grátis → cartela de 14 s |
| **Cap. 9** O futuro | 74:12–78:46 | 4:34 | 5,8 | Recapitulação, futuro, moral, bookend, próximo vídeo | "Antes do capítulo final, um resumo rápido, porque todos precisamos" | Próximo vídeo com motivo (a equivalente americana) + "um dos meus favoritos" + elogio ao espectador + bordão |

### O padrão que se repete

1. **Cartela-respiro entre capítulos.** O intervalo entre a última palavra de um capítulo e a primeira do seguinte mede: 28 s depois do prólogo, ~20 s nos capítulos 1 e 2, ~16 s no 3, 15 s no 4, 17 s no 5 e no 6, 16 s depois do mini break e 14 s depois do patrocínio. O mini break e o patrocínio entram **sem cartela antes**, colados no cliffhanger.
2. **Primeira frase = âncora.** Pode ser um ano (caps. 2 e 8), um contraste (1, 6), uma mudança de era (4), um flashback (5), um insight (3) ou um evento com nome (7).
3. **Última frase = cliffhanger que dá nome e não responde.** São 7 tipos, cada um usado 1 ou 2 vezes: prenúncio do tipo "mal sabia ele" (cap. 1), prenúncio genérico "agora fica doido / sombrio" (2, 4), paradoxo (3), exceção (5), "espera aí" + callback (6), falso alívio + inimigo final (7) e pergunta sobre o destino (8).
4. **Ritmo longo-curto-longo.** As duas guerras "X vs Y" curtas (3 min cada) ficam entre capítulos expositivos de 9 a 11 min. A guerra final (cap. 8) é mais longa porque é o clímax.
5. **Arco.** Abre *in medias res* (o império hoje). Volta à origem (cap. 1) e sobe até o pico (caps. 2 a 4 e 7). No meio vem a virada moral (cap. 5) e a primeira derrota (cap. 6). Depois a queda (cap. 8) e o futuro (cap. 9). O prólogo prometeu "bem, mal e reviravoltas" e o corpo entrega nessa ordem.
6. **Escada de antagonistas, com o aliado no topo:** AOL e o processo (cap. 1) → Microsoft (2) → Qihoo, o rival local (3) → governos estrangeiros (prólogo e 7) → TikTok, o novato global (6) → o governo chinês, até então protetor (8). Na revelação do último, o próprio roteiro sobe a escada de novo em voz alta (65:26).
7. **Vitória e preço andam juntos.** Quase todo "deu certo" ganha um "mas/porém" no mesmo bloco: o app cresce, mas não dá dinheiro e o servidor custa caro; a cópia funciona, mas cria a fama de copiadora; a jogada contra o rival dá certo, mas a imprensa chama de "fora de controle"; o império cresce, mas o governo morde.
8. **Bookends:** "mais valiosas do mundo" (0:08 ↔ 78:09); a corda bamba entre China e mundo (11:12 ↔ 77:39); "mil dólares no banco" (8:26) ↔ "à beira da falência" (78:09); duas lentes, sucesso × controvérsia (8:21 ↔ 77:45); o título do cap. 4 repete a promessa do prólogo (1:08).

---

## 2 · O prólogo (0:00–10:21), frase a frase em funções

### 2.1 Os primeiros 20 s: o gancho, com imagem e voz

| t (s) | Imagem (medida) | Voz (palavra a palavra) | Função |
|---|---|---|---|
| 0,00–0,44 | preto + barras de TV com defeito | — | ruído de entrada (o cérebro registra "isto é arquivo, é real") |
| 0,44–5,36 | arquivo de TV: palco, depois plateia | **voz de terceiro**: o apresentador pergunta à plateia quem já ouviu falar da empresa | **prova social da ignorância**: a pergunta é implantada antes de o narrador abrir a boca (L0) |
| 5,36–7,92 | luz queimando + 4 fotos sobre fogo (corte a cada ~0,5 s) + glitch | — (sub-grave + impacto por foto) | **trailer mudo / tom**: perigo e escândalo, sem uma palavra |
| 7,94–11,34 | Google (7,92) → close digitando (9,96) | convite em 2ª pessoa a olhar o ranking das empresas mais valiosas | **o conhecido.** A voz entra 0,02 s depois do corte, e a busca digitada é exatamente o trecho que está sendo dito |
| 11,56–13,36 | resultados (11,64) | "você não vai se surpreender ao encontrar…" | **expectativa** (prepara o óbvio pra depois quebrar) |
| 13,36–15,38 | rede de pontos com logos (13,08) | três big techs óbvias (13,36 / 14,10 / 14,84) | **o óbvio em tríade**; cada logo aparece 0,1 a 0,5 s antes do nome |
| 15,74–18,76 | glitch para o ranking (16,24) → nome grifado (17,72) | "mas" + um nome destoa + **o nome** (18,12) | **virada + revelação.** O glitch vem 0,5 s depois do "mas" e o grifo 0,4 s antes do nome (L1 abre e fecha em 2,4 s) |
| 18,76–20,82 | manchetes (19,32) | **silêncio de 2,06 s** | **respiro de impacto + prova** (a imprensa confirma que é grande) |
| 20,82–25,52 | (montagem) | vale mais que três marcas globais conhecidas | **régua de escala** (número traduzido em marcas) |

Em resumo, nos primeiros 20 s o espectador recebe três perguntas (quem conhece? quem é o nome que destoa? por que eu não conheço?) e só uma resposta, o nome, que já chega com a dúvida seguinte embutida.

### 2.2 Os loops do prólogo: onde abrem e onde fecham

| # | Pergunta implantada (paráfrase) | Abre | Fecha | Distância |
|---|---|---|---|---|
| L0 | Quem conhece essa empresa? | 0:00,4 (arquivo) | 0:18,1 (o nome) e 0:31 ("ninguém sabe o que ela faz") | 18–30 s |
| L1 | Que nome destoa da lista? | 0:15,7 | 0:18,1 | 2,4 s |
| L2 | O que ela faz, afinal? | 0:29,5 | 0:34,4 ("faz tudo"), que **abre L2b** | 5 s |
| L2b | "Tudo" como? | 0:34,4 | 0:43 (metáfora), 2:13 (lista de apps), 6:35 (escala) | 9 s a 6 min |
| L3 | Você usa sem saber | 0:55 | 5:14–5:35 (investimentos em marcas ocidentais) | ~4,5 min |
| L4 | Qual é o app "impossível"? | 1:08–1:13,5 | 1:33,7 (o nome, depois de 20 s de música); detalhado no cap. 4 | 20 s / 33 min |
| L5 | Isso me afeta? | 5:04,7 | 5:14,5 em diante | 10 s |
| L6 | Como uma empresa chinesa dita o que se fala nos EUA? | 7:02 | 7:06–7:49 (o caso do basquete) e callback em 59:16 | 47 s / 52 min |
| L7 | Como saiu de mil dólares no banco para gigante? | 8:26 | cap. 1 (17:45, quase quebrou) e bookend em 78:09 | 9 / 70 min |
| L8 | As 5 controvérsias (**índice disfarçado**) | 8:48–9:08 | plágio (caps. 1, 3, 4), monopólio e jornada de trabalho (3), censura (5), segurança nacional (7, 8) | 4 a 65 min |
| **L9 (mestre)** | Por que o governo machucaria o próprio trunfo? | 9:12–9:33 | cap. 8, 72:12–72:35 ("conseguiu o que queria; precisava domá-la") | **~63 min** |
| L10 | Como chegaram aqui / o que planejam / o que isso significa pra nós | 9:54–10:01 | caps. 1–8 / cap. 9 (75:43) / fim (77:45) | 0 a 68 min |

**Mecânica:** os micro-loops (L1, L2) fecham em segundos para ensinar ao espectador que o vídeo **paga** o que promete. Com isso ganham crédito os loops longos (L3, L6), e depois o loop-mestre (L9), que segura a última hora.

### 2.3 O prólogo inteiro, por função

| t | Função | O que faz (paráfrase) |
|---|---|---|
| 0:00–0:08 | cold open de terceiro + trailer mudo | ver 2.1 |
| 0:07,9–0:15,4 | contraste: o conhecido | 2ª pessoa, ranking, três nomes óbvios |
| 0:15,7–0:18,8 | virada + revelação | "mas", depois o nome, depois 2 s de silêncio |
| 0:20,8–0:25,5 | régua de escala | vale mais que três marcas famosas |
| 0:25,5–0:31,2 | paradoxo / lacuna de curiosidade | pergunte a qualquer um o que ela faz e a resposta é uma cara de confusão |
| 0:31,5–0:34,4 | tese em 4 palavras | ela faz tudo |
| 0:35,0–0:48,6 | **metáfora-mestra** (aparência × essência) | o mascote simpático contra o animal que de fato a representa, com braços em todos os setores do mundo |
| 0:48,9–0:53,6 | explica o paradoxo | age nas sombras, por isso não é um nome conhecido |
| 0:53,6–0:59,6 | ponte pessoal ("você") | sabendo ou não, você quase certamente usa algo ligado a ela |
| 0:59,8–1:13,5 | contraste geográfico + **promessa impossível** | em casa todo mundo sabe que ela domina a vida; lá ela fez o "impossível" (alusão ao anel que governa todos, de Tolkien) |
| 1:13,5–1:33,7 | **respiro musical de 20 s** | trilha e montagem; o loop fica aberto |
| 1:33,7–1:53,8 | paga o loop + apelidos + números + régua | nome do app, dois apelidos, o país inteiro usando 4 h por dia, mais do que um americano gasta em todas as redes somadas |
| 1:53,8–2:13,4 | **enumeração-avalanche** | 14 marcas ocidentais num fôlego só: é tudo isso num app |
| 2:13,4–2:23,9 | concessão (o lado bom) | conveniência em tríade: paga as contas, fala com os amigos, vive a vida por ali |
| 2:23,9–2:35,9 | virada para o custo | "porém": uma empresa só com todos os seus dados (localização, banco, mensagens) |
| 2:35,9–2:52,7 | escalada 1 | "e piora": a fronteira com o governo é borrada; superlativo de vigilância |
| 2:52,7–3:10,2 | escalada 2 + melhor/pior caso | mensagens escaneadas; no melhor caso não chegam, no pior a pessoa é presa ou some |
| 3:10,2–3:18,2 | microcaso concreto | alguém preso por uma piada entre amigos |
| 3:18,2–3:35,0 | a intenção do vilão | o governo quer que se saiba; admite ler conversas apagadas |
| 3:35,0–3:45,4 | concessão universal + "aqui é pior" | vigilância não é exclusividade (cita um vazamento americano famoso), mas ali foi a outro nível |
| 3:45,4–4:10,8 | autoridade externa + número extremo | ONG de direitos humanos dá nota zero de cem |
| 4:10,8–4:41,1 | mecanismo (o pacto) | toda empresa local tem laços; esta é única: liberdade para monopolizar em troca de virar arma; milhares de membros do partido lá dentro |
| 4:41,1–5:04,7 | dois exemplos | códigos de cor na pandemia; jogos alinhados ao partido, com reconhecimento facial e limite diário |
| 5:04,7–5:14,5 | **re-gancho pessoal** + respiro | avisa que o assunto chega até quem está assistindo |
| 5:14,5–5:34,7 | paga L3 | a "farra de compras" no exterior: marcas ocidentais conhecidas e centenas de empresas |
| 5:34,7–6:07,2 | escala por régua (games) | maior empresa de games; só essa divisão é maior que duas gigantes japonesas; percentuais em estúdios famosos |
| 6:07,2–6:34,9 | escala por régua (outros setores) + respiro | pagamentos quase do tamanho de um gigante americano; mais transações por dia que as duas bandeiras de cartão somadas; música, e-sports, Hollywood |
| 6:34,9–6:38,9 | fecho de bloco | é difícil dimensionar o tamanho disso |
| 6:38,9–7:06,5 | o Ocidente acorda + **pergunta** | um estúdio parcialmente dela pune um jogador pró-democracia; como isso é possível? |
| 7:06,5–7:45,2 | **micro-história completa** + respiro de 12 s | o caso da liga de basquete: tuíte, retaliação, retratação |
| 7:45,2–7:54,0 | resposta seca | não é "se vai acontecer", já está acontecendo |
| 7:54,0–8:16,0 | **prova externa em arquivo** | governos chamam o app de ameaça; trecho real de telejornal sobre o banimento |
| 8:16,0–8:21,4 | enquadramento duplo | o mais fascinante é que dá pra ler a história de dois jeitos |
| 8:21,4–8:48,8 | lente do herói | uma das maiores histórias de sucesso; já teve só mil dólares no banco; amigos que viraram gigante; lições; talvez injustiçada |
| 8:48,8–9:12,1 | lente do vilão = **índice disfarçado** | 5 controvérsias em fila, cada uma vira um capítulo |
| 9:12,1–9:32,9 | **reviravolta-mestra** | "quero deixar claro": não é marionete; hoje o próprio governo a fere e apagou centenas de bilhões; abre L9 em forma de pergunta |
| 9:32,9–9:40,0 | promessa de reviravoltas | tem bem, tem mal e várias reviravoltas |
| 9:40,0–9:44,5 | credencial + selo de gosto | já contei muitas histórias de negócio e esta é das mais fascinantes |
| 9:44,5–10:01,4 | promessa + roteiro em 3 perguntas | jornada pela história para achar a verdade; tão influente e tão pouco discutida; passado / futuro / você |
| 10:01,4–10:08 | bordão de embarque | convite para se segurar, com promessa de viagem agitada |
| 10:08–10:36 | sequência de abertura (28 s) | título e trilha; o cap. 1 começa em 10:36 |

### 2.4 A arquitetura do prólogo em 8 movimentos (para reusar)

1. **Gancho (0:00–0:35):** conhecido → mas → desconhecido → régua → paradoxo → tese curta.
2. **Imagem (0:35–1:00):** metáfora-mestra → por que é invisível → "você".
3. **Promessa impossível (1:00–2:13):** contraste → impossível → 20 s de música → paga com nome, números e avalanche.
4. **Virada sombria em escada (2:13–5:04):** concessão → porém → piora → não só isso → caso → autoridade → mecanismo → exemplos.
5. **"Te afeta" + escala global (5:04–6:39):** re-gancho → marcas que o espectador usa → réguas.
6. **O mundo acorda (6:39–8:16):** pergunta → micro-história → resposta seca → arquivo.
7. **Duas lentes (8:16–9:40):** herói × vilão (índice) → reviravolta-mestra em pergunta → "bem, mal e reviravoltas".
8. **Embarque (9:40–10:36):** credencial → 3 perguntas → bordão → abertura.

Cada movimento antecipa um capítulo: o 3 vira o cap. 4, o 4 vira o cap. 5, o 5 vira o cap. 7, o 6 volta no cap. 7 e o 7 vira o cap. 8. O prólogo conta o QUÊ e guarda o COMO e o PORQUÊ.

---

## 3 · Catálogo de recursos de frase

Contagens no vídeo inteiro (79 min). Os exemplos são paráfrases.

| # | Recurso | Contagem aprox. | Frequência | Exemplo (paráfrase) | Função / onde se concentra |
|---|---|---|---|---|---|
| 1 | **Virada** ("but", "however", "yet", "whilst/whereas") | ~155 (só "but" ~115) | ~2/min (um "mas" a cada ~40 s) | vale mais que gigantes famosos, e mesmo assim ninguém sabe o que faz | motor do vídeo; nunca passam 60 s sem uma |
| 2 | **Consequência** ("so", "thus", "hence", "as a result") | ~150 | ~1,9/min | por isso o governo deixou crescer | completa a dança mas/portanto: nada é "e então… e então" |
| 3 | **Pergunta retórica** | ~14 do narrador (18 interrogações no total) | 0,2/min, mas em cachos | por que o governo sabotaria o próprio trunfo? | 5 no prólogo (4 delas nos últimos 55 s), 1 a 3 nos fechos dos caps. 4, 6 e 8, 2 no cap. 9; raramente no meio de um capítulo (2 casos) |
| 4 | **Números e estatísticas** | ~140 menções (algarismos, %, milhões/bilhões, anos, números por extenso) | ~1,8/min | 4 horas por dia; nota zero de cem | mais densos na origem e na expansão (cap. 1: 2,8/min; caps. 3, 4 e 7: ~2/min); **rarefeitos no lado sombrio e no final** (caps. 5 e 9: 0,9/min), onde entram depoimentos e reflexão. O prólogo (1,4/min) mede escala **mais com marcas do que com números**: são ~45 menções a ~35 marcas ocidentais diferentes |
| 5 | **Régua conhecida** (número traduzido em marca famosa) | ~12 | 1 a cada ~6 min | a divisão de games sozinha é maior que duas gigantes japonesas | todo número grande vem com uma comparação que o público já entende |
| 6 | **Analogia / imagem** | ~30 expressões figuradas; **1 metáfora-mestra** | 1 a cada ~2,5 min | por dentro, a empresa é um útero onde os irmãos se devoram (equipes internas competindo) | uma imagem forte por capítulo (corda bamba, útero de tubarão, fazedor de reis, porteiro que cobra pedágio, dominó) |
| 7 | **Prenúncio** | ~12 | 1 a cada ~6,5 min | mal sabia ele que a empresa ia entrar em guerra | quase sempre no fim do capítulo ou logo depois de um final feliz |
| 8 | **Callback** | ~8 explícitos + 4 bookends | 1 a cada ~10 min | lembra que no começo eu disse que ela tinha influência no mundo todo? | reativa loops antigos na 2ª metade (caps. 5 a 9) |
| 9 | **Lista de três** | ~25–30 | 1 a cada ~3 min | paga as contas, fala com os amigos, vive a vida por ele | cadência; nos nomes do gancho, sempre em 3 |
| 10 | **Lista numerada** | 4 estruturas | — | os 3 problemas; o plano em 3 passos; as 4 razões | organiza a explicação; o "pior de todos" fica por último |
| 11 | **Enumeração-avalanche** (muitas marcas num fôlego) | ~5 | — | 14 apps em 13 s; o dia inteiro "pelo app", 11 vezes | sensação de escala; é onde a fala acelera |
| 12 | **Superlativo** | ~75 | ~1/min | uma das ferramentas de vigilância mais poderosas já criadas | concentrado na escala: prólogo (14) e "Império" (18) |
| 13 | **2ª pessoa ("você")** | ~160 | 2/min, em cachos | imagina que você vai jantar com um amigo… | prólogo (32), cap. 4 (51, com a simulação), patrocínio (14), cap. 9 (11); **quase ausente nos caps. de ação 2, 7 e 8 (1 ou 2 cada)** |
| 14 | **"Nós" e "eu" do narrador** | ~40 "nós" + ~24 "eu" | ~0,8/min | honestamente, já contei muitas histórias, mas esta… | credencial, opinião ("eu não acho que foi plano maléfico"), autopromoção |
| 15 | **Salto de tempo** | ~28 datas + ~30 compressores ("um dia", "logo", "anos depois", "eventualmente") | ~0,7/min | dois meses depois eram 500 usuários; antes que se percebesse… | comprime anos em uma frase; cada capítulo abre ou pivota com ano |
| 16 | **Fórmula de apresentação do personagem** | 1 completa (fundador) + 3 mínis (rival, fundador do TikTok, executivos) | — | ver abaixo | humaniza o protagonista sem biografia chata |
| 17 | **Enquadramento de conflito** | 3 capítulos "X vs Y" + ~26 palavras de guerra (guerra, batalha, inimigo, rival, arma) | — | sua empresa estava prestes a entrar em guerra | transforma negócio em luta; escada de antagonistas |
| 18 | **Humor / ironia** | ~10–12 | 1 a cada ~7 min | o fundador fingindo ser moça no chat pra ninguém sair da sala vazia | vem **logo depois de trechos pesados**; inclui humor metalinguístico ("acho que falei o nome do app vezes demais") |
| 19 | **"Para ser justo" / equilíbrio** | ~14 | 1 a cada ~5,5 min | para ser justo, os outros também copiavam ela | credibilidade; impede o tom de ataque; cumpre a promessa das "duas lentes" |
| 20 | **Citação direta + voz de arquivo** | ~20 citações + 4 inserções de arquivo com outras vozes | 1 a cada ~3 min | um ex-funcionário de um parceiro conta como mudavam o contrato na última hora | prova de terceiro; arquivos em 8:02, 27:30, 45:52 (montagem de depoimentos) e 48:11 |
| 21 | **Escalada** ("e piora", "não só isso", "o pior de tudo", "pra piorar") | ~12 | 1 a cada ~6,5 min | e então ficou muito pior | sobe a tensão dentro de um bloco |
| 22 | **Explicador** ("ou seja", "basicamente", "como você talvez saiba") | ~45 | ~0,6/min | basicamente: tentaram competir em tudo em vez de usar a própria força | mantém o leigo junto, sem jargão |
| 23 | **Pivô "Now,"** | ~16 | 1 a cada ~5 min | agora, pra ser justo… | muda de assunto sem cortar a fala |
| 24 | **Falso final / falso alívio** | 2 (cap. 7) | — | você acharia que ali acabava a história | prepara a queda; o maior impacto do vídeo vem depois de um alívio |
| 25 | **Contrafactual** ("se não tivesse…") | 2–3 | — | sem aquele investimento, ela provavelmente nem existiria | dá peso ao momento; quase-morte |
| 26 | **"Espera aí"** (quebra de padrão + callback) | 1 | — | segura um segundo: lembra do que eu disse no começo? | reacende a atenção nos 70 % do vídeo |
| 27 | **Simulação em 2ª pessoa** | 1 grande (cap. 4, ~35 s) | — | imagina um dia inteiro resolvendo tudo pelo mesmo app | faz o espectador **viver** a escala |
| 28 | **Nome mítico para evento ou cultura** | 3–4 | — | a reunião que ficou conhecida como a conferência dos deuses | transforma um fato corporativo em lenda |
| 29 | **Autopromoção cruzada** | 2 | — | se você viu meu vídeo sobre o TikTok… | biblioteca do canal (cap. 6 e tela final) |

**Fórmula de apresentação do personagem (cap. 1, 10:36–12:37), em 7 passos:**
1. Contraste com famosos que você reconheceria × ele, que você nunca viu (a mesma fórmula do gancho, agora com pessoas).
2. Nome + curiosidade do nome (o apelido vem de uma piada com a tradução).
3. Por que é misterioso, com duas causas: estratégica (a corda bamba política) e de personalidade (introvertido, oposto do arqui-rival).
4. Infância apagada + um único sinal precoce de talento (invadiu os computadores da faculdade).
5. Prova de talento com número (vendeu um software aos 22 por três vezes o salário anual).
6. O momento-gatilho (a internet nascendo).
7. **"Porém"**: a primeira verdade desconfortável, numerada ("a primeira…", o que promete outras), + prenúncio ("como vamos ver").

Os antagonistas entram com uma **mini-fórmula**: porte primeiro, nome no fim ("uma corporação de cem bilhões chamada…").

---

## 4 · Ritmo

| Bloco | Dur. | Palavras | ppm bruto | ppm narrado* | Frase média (palavras) |
|---|---|---|---|---|---|
| Prólogo | 10:21 | 1.670 | 161 | ~180 | 23,9 |
| Cap. 1 | 10:51 | 2.034 | 187 | ~195 | 23,4 |
| Cap. 2 | 3:07 | 591 | 190 | ~211 | 23,6 |
| Cap. 3 | 9:19 | 1.707 | 183 | ~206 | 25,1 |
| Cap. 4 | 10:33 | 2.022 | 192 | ~212 | 23,2 |
| Cap. 5 | 9:14 | 1.600 | 173 | ~201 | **27,6** (a frase mais longa: explicação pesada) |
| Cap. 6 | 3:02 | 566 | 187 | ~194 | 23,6 |
| Cap. 7 | 9:18 | 1.842 | 198 | ~210 | 24,9 |
| Mini break | 0:28 | ~107 (sem legenda; contado no áudio) | — | **~229** | — |
| Cap. 8 | 6:57 | 1.288 | 185 | ~199 | 23,4 |
| Patrocínio | 1:04 | 203 | 190 | ~191 | 20,3 (o mais curto) |
| Cap. 9 | 4:34 | 955 | 209 | ~227 (recapitulação: **231**) | 23,9 |
| **Total** | 78:46 | ~14.600 | **184** | **~200** | **24,3** (mediana 22) |

*O ppm narrado desconta cartelas, inserções de arquivo e respiros musicais (tempo de cartela limitado a 6,5 s).

**Os 3 primeiros minutos, medidos palavra a palavra:** gancho 7,9–18,8 s a **161 ppm** → paradoxo 20,8–34,5 s a 172 → metáfora e app impossível 35–73,6 s a 165 → nome do app e avalanche 93–145 s a 165 → virada sombria 144–180 s a **190**. A fala **começa devagar e acelera quando o conteúdo vira explicação e escalada.** Nos 3 minutos só há 4 pausas acima de 0,5 s: 2,06 s depois do nome, 0,6 s depois da tese, 20,2 s de música depois do app impossível e 0,54 s antes da palavra "vigilância".

**Tamanho de frase:** média 24 palavras, mediana 22, p10 = 10, p90 = 42. **Só 22 frases (de 597) têm até 6 palavras**, cerca de uma a cada 3,6 min, e elas aparecem nas viradas: a aposta que deu certo, o "e então ficou muito pior", o "ufa" depois da recapitulação, as perguntas do fim do prólogo. O impacto vem da **estrutura** (mas/portanto) e da frase curta rara, não de staccato. Isso bate com a voz fluida do autor (skill `criador-de-roteiros`, estilo §10).

**Onde acelera:**
- enumerações e avalanches (os 14 apps em ~13 s);
- escaladas ("e piora / não só isso");
- a simulação em 2ª pessoa do cap. 4;
- a recapitulação do cap. 9 (231 ppm);
- o mini break (229 ppm: o pedido é rápido, respeita o tempo de quem assiste).

**Onde respira:**
1. Cartelas de 15 a 28 s entre capítulos (10 vezes).
2. Respiro musical depois da promessa impossível (20 s, em 1:13).
3. Respiros de 7 a 20 s depois do fecho de cada bloco de 1,5 a 3 min. Exemplos: depois do "te afeta" (5:04), depois de Hollywood (6:24), depois da história do basquete (7:32, 12,7 s), depois da "fama de copiadora assassina" (29:24, 14 s), depois da "máquina de dinheiro" (43:03, 20 s).
4. Inserções de arquivo com outras vozes: 8:02 (telejornal, 14 s), 27:30 (reportagem sobre a jornada 9-9-6, ~40 s, **no meio de uma frase** do narrador), 45:52 (montagem de depoimentos, ~50 s) e 48:11 (reportagem sobre crédito social, ~45 s).

---

## 5 · Mini break e patrocínio

### Mini break: 65:43,5–66:11,5 (28 s de fala) + cartela até 66:27,4

- **Posição: 83 % do vídeo, colado no maior cliffhanger** ("o único inimigo que poderia destruí-los"), sem cartela entre os dois. O loop do "inimigo final" fica **aberto durante o pedido**. Quem quer a resposta assiste o pedido inteiro.
- **Funções, em ordem:**
  1. ponte de entrada que confirma que a história continua ("antes da próxima parte da história…");
  2. **pedido específico** (ativar o sino, não só "se inscreva") com **motivo/benefício** (projetos maiores vindo, pra você não perder);
  3. gratidão + **custo de produção** ("esses vídeos levam muito tempo"), que gera reciprocidade;
  4. ponte de saída ("agora, de volta à história").
- **Registro:** muda de narrador para pessoa ("e aí, pessoal"). Fala rápida (229 ppm). Nenhum argumento de venda.

### Patrocínio: 73:08,1–74:12 (64 s) + cartela de 14 s → cap. 9 em 74:26,7

- **Posição: 93 %, entre o cliffhanger do cap. 8** (o que vai acontecer com o fundador e o império?) **e o capítulo final.** Entra 3 s depois da pergunta, sem cartela antes.
- **Entrada:** "antes do próximo capítulo" + pergunta do tipo "você sabia" com um **dado de dor** (a causa nº 1 de um problema do público).
- **Corpo:** qualifica o público ("se você vende qualquer coisa online…") → problema (o padrão de mercado que aperta o pequeno) → "é aí que [patrocinador] entra" → prova numérica (desconto de até X %) → lista de integrações (4 plataformas) → benefício (um painel, tempo, cliente mais feliz) → **URL dita 2 vezes** + teste grátis.
- **Saída:** nenhuma frase-ponte. Corta para a cartela do cap. 9, que **reabre com uma recapitulação de 67 s**. A recapitulação faz a reancoragem depois do anúncio e também serve quem pulou o anúncio.
- **Observação:** o anúncio usa as mesmas ferramentas da história (pergunta com dado, virada "é aí que…", lista), por isso não soa como corpo estranho.

### Tela final: 78:15–78:46

Próximo vídeo **com motivo lógico** ("já que vimos a da China, é justo ver a dos EUA") + "um dos meus favoritos" + elogio ao espectador por ter ido até o fim + bordão de despedida.

---

## 6 · Molde reutilizável (PT-BR, qualquer empresa ou tema)

**Antes de escrever:** levantar a história com fonte (no documentário número é fato, nada ilustrativo). Depois definir:
- **protagonista** (empresa);
- **personagem** (fundador ou figura central);
- **escada de 4 a 6 antagonistas**, com o último sendo um aliado ou protetor;
- **reviravolta-mestra**, que tem que ser verdadeira;
- **metáfora-mestra própria**;
- **3 réguas brasileiras** (marcas que o público BR conhece).

Ritmo de referência para PT-BR: medir a taxa natural do narrador. Para orçar, use **~165 ppm no gancho e ~180 ppm na explicação**. Em português o mesmo conteúdo fica 10 a 15 % mais longo: se passar do tempo, corte palavras em vez de acelerar.

### 6a · Versão 10–15 min (alvo de 12:30, ~2.000 palavras)

| Beat | Tempo-alvo | Dur. | Palavras | O que precisa conter |
|---|---|---|---|---|
| A0 Cold open | 0:00–0:08 | 8 s | 0 do narrador | voz de terceiro (arquivo, entrevista de rua, áudio real) que mostra que **ninguém conhece** o protagonista + 4 imagens-trailer sobre trilha grave |
| A1 Gancho | 0:08–0:21 | 13 s | ~30 | o conhecido (lista de 3 nomes óbvios, em 2ª pessoa) → "mas" → nome → **2 s de silêncio** com manchetes |
| A2 Paradoxo + tese + metáfora | 0:21–0:50 | 29 s | ~80 | régua (vale ou é maior que 3 marcas conhecidas no BR) → paradoxo (gigante × ignorado) → tese em ≤5 palavras → metáfora-mestra aparência × essência |
| A3 Você + impossível | 0:50–1:15 | 25 s | ~60 + 6–8 s de respiro | "você usa / é afetado sem saber" → contraste (lugar ou época em que todo mundo sabe) → promessa "impossível" **sem dizer o nome** → respiro musical → paga com nome + 2 números + 1 régua |
| A4 Lado B + duas lentes + loop-mestre + embarque | 1:15–1:50 | 35 s | ~95 | concessão → "porém" → 2 degraus de escalada → duas lentes (sucesso × 3 controvérsias = índice) → **reviravolta-mestra em forma de pergunta** → credencial de 1 frase → 3 perguntas (passado / futuro / você) → bordão de embarque próprio |
| Cartela | 1:50–1:57 | 6–8 s | 0 | título do capítulo + trilha |
| C1 Origem + personagem | 1:57–4:00 | ~2:00 | ~330 | fórmula de 7 passos (seção 3) → primeira verdade desconfortável → 3 problemas numerados, o pior por último → quase-morte com contrafactual → salvação → final feliz curto → **prenúncio que nomeia o próximo inimigo pelo porte** |
| C2 1ª guerra "X vs Y" | 4:00–5:20 | ~1:20 | ~220 | Golias (porte + medo) → a única vantagem de Davi + 1 exemplo → 2 erros do gigante, o maior por último → vitória → salto de patamar → prenúncio ("agora fica doido") |
| C3 Produto-símbolo | 5:20–7:20 | ~2:00 | ~330 | paga a promessa impossível: mudança de era → nascimento → régua de velocidade (tempo até X usuários contra um famoso) → **simulação em 2ª pessoa** (um dia usando) → 1 humor → fecho com pergunta "se é tão bom, por que…?" + "aqui fica sombrio" |
| C4 Lado sombrio + pico + falso final | 7:20–9:15 | ~1:55 | ~315 | flashback que responde a pergunta → 1 depoimento ou arquivo → "para ser justo" → auge com régua → **falso final** → alívio → nomeia o inimigo final (o aliado) |
| Mini break | 9:15–9:28 | 10–15 s | ~40 | "antes da próxima parte…" + pedido específico com motivo + obrigado curto + "de volta à história" |
| C5 A queda | 9:28–10:45 | ~1:15 | ~210 | ano + boato + "um dia, de repente" → dominó (o caso de um terceiro respinga no protagonista) → números da perda → **fecha o loop-mestre** → "para ser justo" → pergunta sobre o destino do personagem |
| (Patrocínio) | 10:45–11:20 | 30–40 s | ~100 | "antes do capítulo final" + pergunta com dor → corpo → saída por cartela |
| C6 Final | 11:20–12:30 | ~1:10 | ~190 | recapitulação de 15–20 s (rápida) → "e agora?" → 1 rachadura + 1 contrapeso → pergunta sobre a próxima onda → moral equilibrada → **bookend com a 1ª frase ou imagem** → próximo vídeo com motivo → obrigado + bordão |

### 6b · Versão 60–80 min (alvo de 75 min, ~12.500–13.500 palavras em PT)

| Bloco | Alvo | % | O que precisa conter |
|---|---|---|---|
| Prólogo | 9–10 min + 25–30 s de abertura | 13 | os 8 movimentos da seção 2.4: gancho em 35 s; metáfora-mestra; impossível + respiro de 15–20 s; lado B em escada de 5 degraus; "te afeta" + escala global com 5 ou mais réguas; o mundo acorda (pergunta → micro-história → resposta → arquivo); duas lentes + índice de 5 controvérsias + loop-mestre; credencial + 3 perguntas + embarque |
| Cap. 1 Origem + personagem | 10–11 min | 14 | fórmula de 7 passos; detalhe pitoresco do começo precário; 1 ou 2 anedotas humanas com humor; 3 problemas numerados; quase-morte + contrafactual; salvação com citação do salvador; crescimento ano a ano com números; monetização que falha 2 ou 3 vezes antes de acertar; final feliz curto → prenúncio que nomeia o próximo inimigo |
| Cap. 2 1ª guerra "X vs Y" | 3 min | 4 | Golias + medo; a vantagem única + exemplo; 2 ou 3 erros do gigante; vitória → virada de patamar; dinheiro novo → "começa a ficar doido" |
| Cap. 3 Expansão / método / reputação | 9 min | 12 | insight de comportamento → expansão; aula de contexto ("como você talvez saiba"); a vantagem injusta explicada; citação de parceiro; inovação de modelo de negócio; cultura (com arquivo); citação-manifesto do fundador; "para ser justo"; guerra menor com jogada ousada; manchete que dá nome ao capítulo; "só mais tarde ficaria claro por quê" (loop de 10 min ou mais); pivô de estratégia; fecho-paradoxo (a ameaça nasce dentro) |
| Cap. 4 Produto-símbolo | 10–11 min | 13 | mudança de era + paranoia; 1 imagem interna forte; quase-aquisição contrafactual; recurso nascido por acaso; régua de velocidade; "o recurso mais crucial de todos" anunciado antes de ser mostrado; simulação em 2ª pessoa; humor metalinguístico; modelo de negócio explicado; fecho: pergunta + "fica sombrio" + anúncio do tema |
| Cap. 5 Lado sombrio | 9 min | 12 | flashback da origem do pacto (fecha o loop do cap. 3); montagem de depoimentos; 2 ou 3 mecanismos; 1 caso individual com nome; ironia; "para ser justo, não foi plano maléfico"; citação ambígua do personagem; "o que nos traz de volta à pergunta" + 4 razões numeradas; fecho: a exceção → "a batalha mais fascinante" |
| Cap. 6 2ª guerra "X vs Y" | 3 min | 4 | regra × exceção; contraste com como os outros gigantes reagiram; a cartilha de sempre (callback); **"dessa vez não funcionou"**; briga pessoal entre líderes; fecho "espera aí" + callback ao prólogo + pergunta |
| Cap. 7 Império | 9 min | 12 | evento com nome mítico; a vantagem em 2 palavras; plano em 3 passos; 2 sinergias; expansão global + reação contrária + callback a um caso do prólogo; "para ser justo… ou pelo menos ainda não"; humor; o setor-joia com régua; uma traição a parceiro, com citação; auge numérico; **falso final** → ameaça externa → alívio → "o pior pesadelo": recapitula os inimigos → o último inimigo é o aliado |
| Mini break | 25–30 s | ~83 | colado no cliffhanger do cap. 7 |
| Cap. 8 A queda | 7 min | 9 | ano + boato + "de repente"; consequências com números; um absurdo concreto (ironia); "e então ficou muito pior" isolada; dominó (o rival cai primeiro, "mal sabia ele"); a varredura; 3 razões; "conseguiu o que queria" (**fecha o loop-mestre**); "para ser justo"; o personagem some; pergunta sobre o destino |
| Patrocínio | 60 s | ~93 | colado no cliffhanger do cap. 8 |
| Cap. 9 Futuro | 4–5 min | 6 | "antes do final, uma recapitulação" (60–70 s, a fala mais rápida do vídeo) + respiro de humor; "e agora?"; rachaduras + contrapeso; um sinal do futuro; "consegue pegar a próxima onda?" + "mas…"; callback ao dilema do cap. 1; moral equilibrada; frase-moral; bookend com a 1ª frase; próximo vídeo com motivo; obrigado + bordão |

Cartelas de **15 a 20 s** entre todos os capítulos. Mini break e patrocínio entram **sem cartela antes**.

### 6c · Molde dos primeiros 15–20 s, beat a beat (voz ligada à imagem)

| t (s) | Beat visual | O que a voz faz | Molde PT-BR (preencher) | Regra de sincronia |
|---|---|---|---|---|
| 0,00–0,44 | preto + barras de TV | — | — | chiado de TV |
| 0,44–5,36 | arquivo de TV (palco, depois plateia) | **voz de terceiro**, não do narrador | áudio real em que alguém pergunta se as pessoas conhecem [X], ou mostra que não conhecem | legenda do arquivo; selos do logo podem pipocar sobre as mãos |
| 5,36–7,92 | luz queimando + 4 fotos sobre fogo (0,5 s cada) + glitch | — | — (as 4 fotos = os 4 pilares da história: lugar, produto, bastidor, conflito) | um impacto grave por foto |
| 7,94–11,34 | página do Google → close digitando (9,96) | entra **no corte**, em 2ª pessoa, com o enquadramento do conhecido | "Se você [pesquisar / abrir] [a lista ou ranking que todo mundo conhece]…" | o texto digitado = as palavras faladas; a digitação começa ~0,2 s depois da 1ª palavra do trecho |
| 11,56–13,36 | resultados (11,64) | expectativa do óbvio | "…aparecem os nomes de sempre:" | rolagem em 3 degraus |
| 13,36–15,38 | rede de pontos com logos (13,08) | 3 nomes conhecidos | "[A], [B] e [C]." | **logo 0,1–0,5 s antes do nome** |
| 15,74–18,76 | glitch → ranking (16,24) → nome grifado (17,72) | "mas" + um nome destoa + o nome | "Só que no meio deles tem um nome que quase ninguém sabe o que faz: [X]." (variante: "Mas tem um nome nessa lista que não se encaixa: [X].") | glitch ~0,5 s depois do "mas"; **grifo ~0,4 s antes do nome** |
| 18,76–20,82 | manchetes (19,32), uma a cada ~0,3 s | **silêncio de 2 s** | — | o nome em vermelho nas manchetes |
| 20,82–25,5 | (continua) | régua de escala | "[X] vale/é maior que [D], [E] e [F]…" (D, E, F = marcas que o público BR conhece) | logo de cada régua antes do nome |
| 25,5–34,4 | (continua) | paradoxo + tese | "…e mesmo assim, se você perguntar a qualquer um o que [X] faz, [reação]. A verdade é que [tese em ≤5 palavras]." | 0,5 s de pausa antes da tese |

**Limites:** até o nome, **no máximo ~30 palavras em PT e 11 s de narração**. Se a frase em português ficar maior, corte o "você não vai se surpreender" e vá direto aos nomes. Nunca tire o "mas" nem o silêncio.

### 6d · Checklist de 10 itens para conferir um roteiro novo

1. **Gancho:** até ~30 palavras e ~11 s de narração terminando no nome do protagonista, seguidas de 2 s de silêncio com prova visual. A estrutura é conhecido → "mas" → desconhecido.
2. **Paradoxo, tese e metáfora antes de 1:00:** o paradoxo (gigante × ignorado) está dito antes de 0:35, a tese tem ≤5 palavras, e existe **uma** metáfora-mestra de aparência × essência que volta no fim.
3. **O prólogo implanta 5 loops:** pessoal ("você usa ou é afetado"), impossível (com respiro musical), índice de controvérsias, loop-mestre (reviravolta em pergunta) e as 3 perguntas passado / futuro / você. Fecha com um bordão de embarque próprio.
4. **Capítulos:** cada um abre com âncora (ano, contraste, regra × exceção) e fecha com um cliffhanger de 1 ou 2 frases que **dá nome** ao que vem sem responder. Nenhum capítulo termina "fechado". Há cartela-respiro entre eles.
5. **Escada de antagonistas:** cada conflito é maior que o anterior e **o último é o aliado ou protetor**. Os capítulos de batalha têm cerca de 1/3 do tamanho dos expositivos.
6. **Réguas:** todo número grande vem traduzido numa comparação que o público BR conhece. São ~2 números/min nos capítulos de origem e expansão e menos no lado sombrio, onde entram depoimentos. No prólogo, a escala vem mais de marcas conhecidas do que de números.
7. **Dança mas/portanto:** um "mas/porém" a cada ~40 s e um "então/por isso" a cada ~30 s. Nenhum "e aí… e aí…". Frases fluidas (média de 20 a 25 palavras); frase curta de impacto só nas viradas (no máximo uma a cada 3 min).
8. **Equilíbrio e prova por capítulo:** pelo menos um "para ser justo", um respiro de humor ou anedota humana, e uma citação ou arquivo de terceiro. **Nada fabricado**: todo número e caso tem fonte, e nenhum [CONFERIR] fica aberto.
9. **Posições:**
   - CTA de inscrição colado no maior cliffhanger (80 a 85 %);
   - patrocínio antes do capítulo final (90 a 93 %), com recapitulação na volta;
   - o final fecha o loop-mestre, faz bookend com a 1ª frase ou imagem e aponta o próximo vídeo com motivo.
10. **Passada anti-cópia (regra 0):**
    - nenhuma frase, exemplo, analogia ou nome de evento da referência (nada de polvo, pinguim, "um app para governar todos", útero de tubarão, conferência dos deuses, "aperte o cinto");
    - nenhum termo de bastidor na narração;
    - a metáfora, as réguas e o bordão são nossos.

---

## 7 · Esqueleto de exemplo: ASML (versão longa, só tópicos)

*Fatos sem marca: a ASML é holandesa, tem sede em Veldhoven, nasceu em 1984 como joint venture de Philips e ASM International e é a única fabricante de máquinas EUV do mundo. A EUV usa luz de 13,5 nm gerada por plasma de estanho atingido por laser, com ótica da Zeiss. Os grandes clientes de EUV são TSMC, Samsung e Intel. A ASML comprou a Cymer. Nikon e Canon são as concorrentes em litografia não-EUV. A Holanda restringe a venda de EUV à China. Todo o resto está marcado.*

1. **A0 Cold open:** entrevista de rua ou arquivo em que ninguém sabe o que é "ASML". 4 fotos sobre fogo: a sede em Veldhoven, um wafer, uma sala limpa, as bandeiras EUA × China.
2. **A1 Gancho:** busca "quem manda nos chips do planeta" → Nvidia, Intel, Samsung (logos antes dos nomes) → "mas por trás de todos eles aparece um nome que quase ninguém conhece: ASML" → 2 s de manchetes.
3. **A2 Régua + paradoxo:** vale mais que [marcas que o público BR conhece, p. ex. Petrobras/Itaú: CONFERIR valor de mercado na data] e mesmo assim ninguém sabe o que faz. Tese: **ela não faz chips; faz a máquina que faz os chips.**
4. **A2 Metáfora-mestra (nossa):** litografia quer dizer, literalmente, "escrever na pedra"; por fora é uma fabricante de equipamentos numa cidade pequena da Holanda, por dentro é **a única gráfica do planeta capaz de imprimir os chips mais avançados**.
5. **A3 Você:** o chip do seu celular topo de linha e os chips das IAs que você usa saem de fábricas que dependem dessas máquinas [CONFERIR quais nós e produtos usam EUV].
6. **A3 Promessa impossível:** apresentada como uma das máquinas mais complexas já vendidas [CONFERIR a formulação e a fonte] → respiro musical → paga com: monopólio de 100 % do EUV; preço por máquina [CONFERIR ~US$ 150–200 mi; High-NA ~US$ 350–400 mi], com régua (mais cara que um avião comercial [CONFERIR]); embarque em dezenas de contêineres ou aviões cargueiros [CONFERIR].
7. **A4 Mecanismo em linguagem simples:** gotas de estanho atingidas por laser [CONFERIR ~50 mil por segundo e o duplo pulso] viram um plasma mais quente que a superfície do Sol [CONFERIR] e emitem a luz de 13,5 nm; espelhos da Zeiss ultralisos [CONFERIR a comparação de escala usada pela própria Zeiss]; laser da Trumpf [CONFERIR].
8. **A4 Lado B / stakes:** a máquina virou peça de geopolítica; a Holanda, sob pressão dos EUA, barrou a EUV para a China [CONFERIR: licença não renovada em 2019; regras para DUV em 2023–2024].
9. **A4 Duas lentes + loop-mestre:** lente herói (engenharia improvável vinda de um spin-off; começo num barracão ao lado da Philips [CONFERIR]) × lente controvérsia (monopólio, dependência de um fornecedor só, guerra fria dos chips). **Loop-mestre:** o maior freio da ASML hoje não é um concorrente, é quem ajudou o EUV a nascer. Por que o aliado limitaria o próprio trunfo? [CONFERIR origem americana da pesquisa EUV e alcance das regras de exportação] → 3 perguntas → bordão próprio.
10. **Cap. 1 Origem + personagem:** 1984, Philips + ASM International, começo precário [CONFERIR detalhes]. Personagem: Martin van den Brink [CONFERIR trajetória e cargos], pela fórmula de 7 passos. Primeira verdade desconfortável: quase ninguém apostava nela [CONFERIR se a Philips quis sair]. Quase-morte + salvação [CONFERIR IPO em 1995]. Fecho: a felicidade dura pouco, porque do outro lado do mundo dois gigantes dominavam o mercado.
11. **Cap. 2 ASML vs Nikon e Canon (Davi × Golias):** as japonesas mandavam na litografia [CONFERIR participação nos anos 80–90]. Vantagem de Davi: modularidade e fornecedores parceiros + máquina de dois estágios (TWINSCAN) [CONFERIR ano]. Virada na liderança [CONFERIR início dos anos 2000]. Fecho: "agora começa a parte doida", a aposta de 20 anos.
12. **Cap. 3 ASML vs a Física (a aposta EUV):** consórcio americano no fim dos anos 90 e as condições de entrada da ASML [CONFERIR]; décadas de P&D e prazos estourados [CONFERIR]; 2012: Intel, TSMC e Samsung investem na ASML para bancar o EUV [CONFERIR valores e %]; compra da Cymer [CONFERIR 2012/2013]. Fecho-paradoxo: a máquina estava quase pronta e metade da indústria ainda duvidava dela [CONFERIR].
13. **Cap. 4 O produto-símbolo:** a EUV por dentro, em 2ª pessoa ("imagina que você é uma gota de estanho entrando na máquina…"); produção em volume a partir de ~2019 [CONFERIR]; régua de complexidade (número de peças e de fornecedores) [CONFERIR]. Fecho: "se ela é a única, por que não pode vender pra quem quiser?" + "é aqui que vira geopolítica".
14. **Cap. 5 O lado sombrio:** chip vira segurança nacional; cronologia das restrições [CONFERIR 2019–2025]; peso da China na receita [CONFERIR %]; "para ser justo", os argumentos dos dois lados; um caso concreto com nome e fonte [CONFERIR].
15. **Cap. 6 ASML vs China (a cópia):** os esforços chineses de litografia própria [CONFERIR estado atual]; a cartilha de copiar não funcionou "dessa vez", ou pelo menos ainda não [CONFERIR]. Fecho: "espera aí", callback ao "única gráfica do planeta" + pergunta.
16. **Cap. 7 Império:** a High-NA EUV [CONFERIR preço e 1º cliente, Intel, 2023–2024]; o boom da IA empurra o valor de mercado [CONFERIR pico]; sinergias com os clientes; humor; **falso final** ("parecia que nada mais a pararia") → ameaça → alívio → o último inimigo é o aliado (as regras dos próprios EUA e da Holanda).
17. **Mini break** colado nesse cliffhanger.
18. **Cap. 8 A queda / o freio:** ano + boato + "de repente" [CONFERIR o evento de virada: anúncio de restrição, guidance ou queda de ações em 2024–2025]; consequências em números [CONFERIR]; fecha o loop-mestre (o aliado quer controle sobre a tecnologia que ajudou a criar); "para ser justo"; pergunta sobre o destino.
19. **Patrocínio** antes do final.
20. **Cap. 9 Futuro:** recapitulação rápida de 60 s → "e agora?" → a próxima onda [CONFERIR roteiro pós-High-NA] → moral equilibrada → bookend (volta à busca do Google do início, agora com a ASML no topo) → próximo vídeo com motivo (p. ex. "já que vimos quem imprime, vamos ver quem desenha", TSMC ou Nvidia) → obrigado + bordão.

**Escada de antagonistas da ASML:** a dúvida interna (Philips) → Nikon e Canon → a física (o EUV "impossível") → a China → o aliado (as regras dos EUA e da Holanda). O formato é o mesmo da referência e o conteúdo é 100 % outro.
