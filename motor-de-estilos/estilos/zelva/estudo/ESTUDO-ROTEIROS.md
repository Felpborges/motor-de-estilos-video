# Estudo dos roteiros: as 5 referências do canal Zelva

*15/12/2026. Fonte: a faixa de áudio ORIGINAL de cada vídeo (inglês dos EUA, marcada "original (default)" no YouTube; as 20 faixas dubladas automaticamente foram ignoradas).*

**Transcrição:**
- É literal: faster-whisper `medium`, com o tempo de cada palavra.
- Foi conferida de duas formas:
  - contra um segundo modelo (`small`), com concordância de 98,7 a 100 %;
  - contra a legenda queimada pelo próprio criador, em cada ponto de divergência (`dados/conferencia_legendas.jpg`).
- Correções aplicadas:
  - z4: "Then? Land!" virou "Then land.", como está na legenda;
  - z4: o "you" final foi removido, porque é alucinação do modelo.
  - z2: "grandpa's" virou "grandma's": os dois modelos erraram, e a legenda e o "she's" seguinte confirmam.
- Texto completo de cada vídeo, frase a frase com tempo: `roteiros.md`. Métricas: `roteiros.json`.
- **Texto literal pela legenda do criador:** `zN-…/dados/roteiro_literal_legenda.md`, cartela a cartela, lido nos quadros inteiros e conferido em 3 quadros por diferença.
  - Onde legenda e transcrição divergem, **o texto da legenda é o roteiro do criador**.
  - Fora o "grandma's" já corrigido acima, as divergências de palavra são 9 nos 5 vídeos:

    | vídeo | transcrição | legenda |
    |---|---|---|
    | z0 | "outshoot" | "outshoots" |
    | z0 | "[fala original]" | "Kid shoots first." |
    | z0 | "know" | "No." |
    | z1 | "[fala original]" | "[fala original]" |
    | z2 | "Mister," | não existe |
    | z3 | "risked" | "risks" |
    | z3 | "get" | "gets" |
    | z3 | "to" | "too" |
    | z4 | "They're" | "there" |

  - Nenhuma delas muda a planta nem as métricas deste estudo (diferença de 0 a 1 palavra por frase).
  - Os `transcricao.json` ficam como o áudio foi transcrito: o tempo de cada palavra vem deles.

| | vídeo | título | duração | views (15/12) |
|---|---|---|---|---|
| z0 | TeyquR714aM | Why Millions Cheer A Real Killer 🤔 | 105,6 s | 3,36 mi |
| z1 | J7AQB3W_VWY | [fala original] 🤔 | 90,6 s | 2,46 mi |
| z2 | RJj3416ss34 | [fala original] 💰 | 100,2 s | 1,91 mi |
| z3 | 4dQZZ1sYVwY | [fala original] 🎖️ | 85,4 s | 1,23 mi |
| z4 | 4pz5ogZprEo | [fala original] 😮 | 87,1 s | 0,99 mi |

Todos foram publicados entre 17 e 25/11/2026, no mesmo canal (43 mil inscritos). Todos são histórias reais ou lendas de um herói só, contadas em 85 a 106 s.

---

## 1 · Os números do texto (medidos)

| medida | z0 | z1 | z2 | z3 | z4 | faixa |
|---|---|---|---|---|---|---|
| palavras | 288 | 239 | 259 | 234 | 224 | 224–288 |
| palavras/s (vídeo todo) | 2,73 | 2,64 | 2,59 | 2,74 | 2,57 | **2,57–2,74** |
| sílabas/s (vídeo todo) | 3,41 | 3,28 | 3,51 | 3,47 | 3,28 | **3,28–3,51** |
| sílabas/s enquanto fala | 3,91 | 3,79 | 4,11 | 4,00 | 3,88 | **3,8–4,1** |
| fração do tempo com voz | 0,87 | 0,86 | 0,86 | 0,87 | 0,85 | **0,85–0,87** |
| frases | 42 | 27 | 33 | 29 | 29 | 27–42 |
| palavras por frase (mediana / máx.) | 6 / 14 | 9 / 17 | 7 / 16 | 7 / 15 | 8 / 16 | **6–9 / ≤ 17** |
| frases de 1 a 4 palavras | 36 % | 15 % | 15 % | 14 % | 24 % | 14–36 % |
| pausa entre frases (mediana) | 0,34 s | 0,38 s | 0,41 s | 0,36 s | 0,36 s | **0,34–0,41 s** |
| 1ª frase (palavras) | 12 | 11 | 11 | 13 | 10 | **10–13** |
| fala começa em | 0,0 s | 0,0 s | 0,0 s | 0,0 s | 0,0 s | **sempre no quadro 1** |
| sobra depois da última palavra | 0,44 s | 0,47 s | 0,85 s | 0,60 s | 2,88 s (preto) | **0,4–0,9 s** |
| números falados | 20 | 10 | 6+4 dígitos | 8 | 11 | todos têm |
| falas de personagem (frases) | 3 | 7 | 3 | 6 | 2 | 2–7 |
| perguntas do narrador | 1 | 1 | 1 | 0 | 0 | 0–1 |

- **Voz do narrador:** grave, com F0 mediana de 111 a 137 Hz.
- **Falas de personagem:** saem em outra voz. A F0 sobe para 158–349 Hz conforme o personagem: velho, soldados, menino, adolescente, crianças. A confiança do reconhecimento cai justamente na 1ª palavra de cada fala ("May", "Go", "You", "Throw", "Let", "What", "Gold!", "Mister", "If", "I"), sinal de troca de voz. Conclusão provável: **cada personagem tem voz própria**. Não dá para afirmar se é a mesma pessoa imitando ou outra voz sintética.

## 2 · O esqueleto de cada vídeo (função de cada trecho, no tempo)

### z0 · o pistoleiro (105,6 s)
| % | s | função | o que acontece (literal resumido) |
|---|---|---|---|
| 0–6 | 0,0–6,6 | **GANCHO na ação** | "[fala original]" + o filho de 8 anos assiste |
| 6–14 | 6,6–15,0 | incidente | vizinho põe o revólver na mão do menino + **fala** (a maldição) |
| 14–21 | 15,0–21,8 | **pergunta-dobradiça** | "[fala original]" → resposta na frase seguinte |
| 21–26 | 21,8–27,8 | preparação (montagem de anos) | "[fala original]" |
| 26–37 | 27,8–38,7 | prova pública | aos 15 no forte, riem dele (**fala**), ele supera todos, ganha o apelido (o nome só aqui, 34 %) |
| 37–86 | 38,7–91,2 | missão com **CONTADOR** | 6 alvos; "[fala original]" "Three down." "[fala original]" "All six are dead." |
| 73–86 | 77,1–91,2 | clímax | anos depois, no saloon; **fala** do vilão; "Five shots." |
| 88–100 | 93,0–105,6 | **FECHO que paga o título** | anos depois vira mascote; hoje milhões torcem; última frase = a ironia |

### z1 · os cães (90,6 s)
| % | s | função | o que acontece |
|---|---|---|---|
| 0–5 | 0,0–4,2 | **GANCHO no perigo** | arrastado para um fosso de cães famintos |
| 5–15 | 4,2–14,0 | aposta/traição | quem mandou: o sultão que ele serviu 30 anos; rivais mentiram |
| 15–18 | 14,0–15,9 | **fala** | a sentença |
| 18–28 | 15,9–25,5 | **virada do protagonista** | "doesn't beg. [fala original]" → **fala** pedindo 10 dias |
| 28–44 | 25,5–39,5 | ação misteriosa (loop aberto) | leva 100 moedas ao tratador dos cães (**fala**); o público não sabe por quê |
| 44–55 | 39,5–50,2 | processo (montagem diária) | "Every morning…" alimenta, lava, conversa; os cães mudam |
| 55 | 50,2 | marcador de tempo seco | "Day 11." |
| 57–72 | 51,3–65,0 | clímax | jogado no fosso; os cães o lambem |
| 72–90 | 65,0–81,1 | reação + moral | **fala** do sultão; resposta em paralelo "30 years… / 10 days…" |
| 90–100 | 81,1–90,6 | **virada final** | o sultão entrega os mentirosos; "[fala original] [fala original]" |

### z2 · as pás (100,2 s)
| % | s | função | o que acontece |
|---|---|---|---|
| 0–5 | 0,0–4,6 | **GANCHO-PARADOXO** | comprou todas as pás, mas não há o que cavar |
| 5–15 | 4,6–15,3 | escalada do paradoxo + objeto-mistério | loja cheia, ninguém compra, acham que é louco; tira uma garrafinha e sorri |
| 15 | 15,3 | **pergunta ao público** | "[fala original]" (só é paga em 47 %) |
| 17–33 | 17,4–33,5 | pista + ação pública | pagam com algo que "[fala original]"; sai na rua gritando (**fala**) |
| 33–45 | 33,5–44,6 | reação/zombaria (humor) | a cidade ri; o vizinho faz piada (**fala**) |
| 45–50 | 44,6–50,5 | **revelação** | criança pergunta (**fala**); o pó de ouro cai na mão |
| 50–65 | 50,5–64,9 | "[fala original]" mecanismo | 1848, notícia a cavalo; "[fala original] [fala original]" |
| 65–79 | 64,9–78,9 | cascata | a única loja no caminho; "[fala original]" "[fala original]" (volta o vizinho que ria) |
| 79–92 | 78,9–91,7 | payoff numérico | US$ 15 por uma bateia de 20 centavos, "75 times" |
| 92–100 | 91,7–100,2 | **título pago + fecho** | primeiro milionário; última frase = a moral |

### z3 · o diretor (85,4 s)
| % | s | função | o que acontece |
|---|---|---|---|
| 0–5 | 0,0–4,6 | **GANCHO-PARADOXO** | anda na direção do atirador enquanto todos fogem |
| 5–15 | 4,6–12,6 | aposta | 16 anos, rifle, 15 crianças, já atirou em duas |
| 15–20 | 12,6–17,4 | identidade | é o diretor; "[fala original]" |
| 20–31 | 17,4–26,9 | tensão máxima | rifle na cabeça; **fala** (troca de refém); **fala** do atirador |
| 31–48 | 26,9–41,3 | cerco | "[fala original]…"; **falas** das exigências |
| 48–60 | 41,3–51,2 | resolução | a polícia entra; "All 15 kids are safe." |
| 60–88 | 51,2–75,1 | **virada: flashback** | "[fala original]" 28 anos antes, o resgate no mar; o custo (o outro estudante morre) |
| 88–97 | 75,1–82,9 | **título pago** | a medalha, a segunda; "[fala original]" |
| 97–100 | 82,9–85,4 | nome no fim | "[fala original]" |

### z4 · os órfãos (87,1 s)
| % | s | função | o que acontece |
|---|---|---|---|
| 0–5 | 0,0–4,1 | **GANCHO-CHOQUE** | corta o braço de uma criança chorando com uma lâmina |
| 5–9 | 4,1–8,1 | aposta | se não fizer bolha em 10 dias, milhões podem morrer |
| 9–27 | 8,1–23,7 | cenário + data + contexto | alto-mar; mais 21 meninos; "It's 1803."; a cura morre na viagem |
| 27–39 | 23,7–34,0 | a ideia (mecanismo) | passar a cura de braço em braço; imagem-síntese "[fala original]" |
| 43–56 | 37,2–48,5 | números + personagem secundária + **falas** | 22 meninos, 70 dias; a mulher do orfanato, o filho dela na corrente; crianças (**fala**) |
| 56–69 | 48,5–60,3 | risco + provação (montagem) | "[fala original]"; "Storms hit." |
| 69–78 | 60,5–67,9 | clímax-verificação | "Then land."; a última bandagem; a bolha está lá |
| 78–89 | 67,9–77,2 | expansão | faz de novo, até a Ásia |
| 89–97 | 77,2–84,3 | **fecho que paga o título** | a cura atravessou o mundo nos braços de órfãos |

## 3 · O que se repete: as regras do roteiro

**R1 · A 1ª frase é a imagem mais forte da história, NO MEIO dela.**
- Fica no presente, tem 10 a 13 palavras e dura 4,0 a 4,6 s.
- É uma ação violenta ou perigosa em curso (z0, z1, z4) ou um paradoxo visível (z2, z3).
- Nunca é contexto, data ou apresentação.
- Começa com "He" (4/5) ou com o agressor (z0).
- A fala começa no quadro 1 nos 5 vídeos: não há respiro, logo nem título falado.

**R2 · A 2ª frase diz o que está em jogo, quase sempre com número**: o filho de 8 anos, 30 anos de serviço, 15 crianças, "millions could die". Ela chega até ~9 % do vídeo.

**R3 · O protagonista não tem nome, tem papel.**
- Ele é "[fala original]", "[fala original]", "he", "the principal", "a doctor".
- O nome real aparece tarde (z0 em 34 %, como apelido), dentro de uma fala (z2 "Sam!"), só na última frase (z3), ou nunca (z1, z4).

**R4 · Narrado no presente o tempo todo.** A última frase pode passar para o passado ("[fala original]…", "[fala original]…", "[fala original]…"), e essa troca de tempo marca o fecho.

**R5 · O protagonista faz um movimento inesperado entre 15 e 30 %.** Ele não implora, pede uma coisa só (z1), oferece-se como refém (z3), compra todas as pás (z2). É o motor da curiosidade.

**R6 · Um loop aberto é pago perto da metade, entre 45 e 55 %.**
- z2: a pergunta da garrafa sai em 15 % e é paga em 47 %.
- z1: por que alimentar os cães: aberto em 28 %, pago em 57–72 %.

**R7 · O processo é uma montagem com marcador de tempo:** "[fala original]", "Every morning", "Day 11.", "[fala original]", "Within days", "28 years earlier", "It's 1803". Todo vídeo tem 2 a 8 marcadores, e é com eles que o tempo da história anda.

**R8 · Na ação, as frases ficam curtas, em escada.**
- A montagem usa 2 a 5 palavras por frase, em série: "[fala original] Both drop.", "[fala original] [fala original]", "Storms hit."
- O contexto usa frases longas, de 12 a 17 palavras. A mediana do vídeo fica em 6 a 9 palavras.

**R9 · Números concretos em todo vídeo**, de 6 a 20 falados: idades, anos, dias, dinheiro, multiplicador ("75 times"). Um número sempre ancora o fecho ("[fala original]").

**R10 · Há 2 a 7 frases de personagem.**
- São curtas (2 a 16 palavras), exclamativas ou perguntas, cada personagem com voz própria.
- Elas aparecem no incidente (10–18 %), na tensão (20–45 %) e no clímax ou reação (72–90 %).
- Nunca há diálogo longo: no máximo 2 réplicas seguidas.

**R11 · O narrador faz 0 ou 1 pergunta, e ela é dobradiça.** Ele pergunta e responde na frase seguinte ("[fala original]", "[fala original]"), ou deixa a resposta para a metade ("[fala original]"). Nunca pergunta ao público "você sabia…?".

**R12 · O título é uma promessa que só se paga no fim.**
- 4/5 pagam o título nos últimos 3 a 12 % do vídeo: o mascote (z0), o 1º milionário (z2), a segunda medalha (z3), "[fala original]" (z4).
- A exceção é z1: o título paradoxo ("[fala original]") se explica na metade, e o fim guarda outra virada (o perdão).

**R13 · O fecho é uma virada ou um reenquadramento em 1 ou 2 frases.**
- Pode ser ironia (z0), moral em paralelo ou perdão (z1), aforismo (z2), nome e raridade (z3), ou imagem-síntese (z4).
- Logo depois vêm 0,4 a 0,9 s de imagem, e acabou.

**R14 · Nada de canal:** nenhum "inscreva-se", nenhuma apresentação, nenhum "nesse vídeo", nenhuma despedida. Também nenhuma moral explicada além de 1 frase.

**R15 · A curva do vídeo é sempre a mesma:**
1. gancho (0–5 %);
2. aposta e contexto (5–20 %);
3. virada do protagonista ou paradoxo (15–30 %);
4. processo com tempo andando (30–70 %), com o loop pago perto de 50 %;
5. clímax com fala (55–85 %);
6. salto de tempo, revelação ou epílogo (60–95 %);
7. frase final que paga o título (90–100 %).

**R16 · Ritmo da voz:**
- 2,6 a 2,7 palavras/s no vídeo todo; 3,8 a 4,1 sílabas/s enquanto fala.
- A voz ocupa 85 a 87 % do tempo.
- A pausa entre frases é curta: mediana de 0,34 a 0,41 s, p90 de 0,44 a 0,77 s. Não há pausa dramática longa.

## 4 · Como isso passa para o português do Brasil

O que NÃO se transfere é a contagem de palavras: o português usa mais sílabas por palavra. Transfere-se o TEMPO.

| alvo | valor (das 5) | por quê |
|---|---|---|
| duração | 85–106 s | faixa das 5 |
| frases | 27–42 | uma composição nova a cada ~1,3 s segue a frase, não a palavra |
| tempo por frase (mediana) | ≈ 2,0–2,6 s | idem |
| voz ocupando o vídeo | 85–87 % | medido |
| pausa entre frases | 0,34–0,41 s (mediana) | medido; o corte cai no início da palavra seguinte |
| 1ª frase | ≤ 4,6 s falada | medido |
| sobra no fim | 0,4–0,9 s | medido |
| sílabas/s PT-BR enquanto fala | **a calibrar na 1ª narração** | o PT-BR natural costuma ser mais rápido em sílabas que o inglês. O teste de aceite mede as pausas e a fração com voz, não as palavras |

- **Regra de escrita em PT-BR:** escreva a frase e cronometre. Se a 1ª frase passar de 4,6 s, corte palavras, não pausas.
- **Contadores e marcadores de tempo** viram expressões curtas e faladas: "Dois já foram. Faltam quatro." / "Dia 11." / "Quarenta minutos." / "Vinte e oito anos antes."
- **Números:** por extenso na fala. Na legenda, de 1 a 10 por extenso e de 11 em diante em algarismo, assim como anos e valores. É o que a legenda do criador faz: "ten days", "1848", "$15"; a transcrição automática é que escreve "10".

## 5 · O que é escolha de cada história (variável, não regra)

- **Tema:** vingança (z0), lealdade e perdão (z1), negócio (z2), coragem (z3), ciência e sacrifício (z4). O formato aguenta qualquer tema com um herói, uma aposta e um fim que vira.
- **Humor:** só z2 tem uma piada (o vizinho). O tom-base é sério.
- **Contador explícito:** só z0 conta alvos. Os outros contam tempo (z1 "Day 11.") ou gente (z2 "[fala original]").
- **Flashback:** só z3 volta no tempo, e faz isso na virada dos 60 %.
- **Número de falas de personagem:** de 2 a 7.
