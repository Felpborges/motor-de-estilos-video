# O portão de qualidade (antes do render final, em todo vídeo)

Origem (dez/2026): o hotel de Chicago saiu com a estrutura e a história boas, mas abaixo do nível aprovado: a moeda
parecia um botão, a cabeça dos garçons atravessava a bandeja, rostos cortados na borda, o "quinhentos homens" mostrava
dois. O dono: "você precisa manter o mesmo nível de qualidade nos outros vídeos". As causas foram do processo, não do
motor:

1. **O tempo virou meta.** Medir os minutos de cada etapa fez o copião encolher para 3 minutos. O tempo se anota para
   saber onde ele vai, **nunca** para apressar a conferência. Qualidade antes de velocidade, sempre.
2. **Quem constrói aprovava o próprio trabalho.** Quem escreveu a cena vê o que quis fazer, não o que está no quadro.
3. **A conferência era em rascunho de 640 px.** Atravessamento, borda cortada e objeto tosco somem nesse tamanho.
4. **Peça nova entrava sem ficha.** A torrada (o objeto-herói aprovado) foi desenhada e conferida em close antes de ir
   para a cena; a moeda e a rosca não.

A régua é o nível aprovado: a réplica (a réplica de estudo, não incluída no pacote) e a torrada (folha de cards do vídeo aprovado). Se
um quadro ficaria feio ao lado deles, ele não passa.

## 1. A ficha do objeto novo (antes de usar a peça numa cena)

Todo objeto ou cenário novo que aparece em close, ou que é o substantivo de uma frase, passa por uma ficha: um
`node render.mjs at` em qualidade final com a peça sozinha, em close e na luz do plano dela. Ela tem de passar em:

- **lê em meio segundo** e no tamanho do celular: a moeda é uma moeda (borda serrilhada, relevo, número), não um botão;
  a rosca tem filete em espiral; a xícara tem asa, pires e café;
- **é desenhada no estilo**: textura pintada (manchas, pinceladas, `manchar`), traço escuro (`contornar`), sombra de
  contato, volume; nada de cor chapada nem de primitiva crua;
- **tem o capricho do objeto-herói** quando é o objeto da frase-chave: é o que o espectador olha, então é a peça mais
  bem desenhada do plano (a torrada é a medida).

## 2. Os cards em qualidade final, um por estação

`node render.mjs cards` em qualidade final, com ao menos um card por estação de câmera e um no quadro de cada palavra
forte, mais o quadro 0 e o último quadro. É aqui que se olha, ampliado (Read nas imagens, recortes com zoom quando
preciso), não na folha de rascunho.

## 3. A lista do portão (cada card é conferido contra todos os itens)

| # | Defeito | Como reconhecer |
|---|---|---|
| Q1 | **Atravessamento** | cabeça, mão, corpo ou objeto passando por dentro de outro (bandeja na cabeça, braço dentro da mesa, pé dentro do piso sem querer) |
| Q2 | **Rosto cortado pela borda** | rosto parcialmente fora do quadro num plano que não está em movimento; personagem de beira cortado ao meio |
| Q3 | **Tronco sem cabeça** | corpo grande no quadro sem o rosto (inclusive no quadro 0) |
| Q4 | **Objeto que não lê ou mal desenhado** | a ficha do objeto (§1) reprovaria: forma ambígua, primitiva crua, cor chapada, sem traço |
| Q5 | **Substantivo fraco** | a palavra-chave da frase não está forte no quadro: "quinhentos homens" com dois homens, "a cidade ri" sem ninguém rindo, "xícara na mão" sem xícara; ganho contado na voz sem o objeto do ganho ("ganhou oitocentos" num aperto de mão sem notas) |
| Q6 | **Plano vazio** | quadro sem evento nem assunto (uma porta, uma parede) por mais de ~1 s |
| Q7 | **Repetição** | dois planos vizinhos com o mesmo enquadramento e a mesma ação |
| Q8 | **Efeito por cima do rosto** | arcos, brilhos, vapor ou seta cobrindo olhos e boca |
| Q9 | **Composição torta** | o assunto fora do terço de leitura, horizonte inclinado sem motivo, o principal na faixa da legenda |
| Q10 | **Ação que não lê** | o verbo da frase ("afundando", "subir", "meia volta") não se vê acontecendo |
| Q11 | **Payoff sem o objeto** | a última imagem não mostra o objeto da última frase |
| Q13 | **Continuidade** | o mesmo personagem muda de roupa, de acessório ou de lugar sem motivo entre planos vizinhos (gravata some, hóspede troca de janela, herói pula da porta para a janela); o objeto-herói muda de forma (o hotel de tijolo vira torre genérica no diagrama) |
| Q14 | **Objeto na boca ou na mão que não encaixa** | apito, xícara, ferramenta colados no queixo ou boiando ao lado da mão: o objeto entra na boca ou é segurado pela parte certa (asa, cabo, barra) |
| Q12 | os defeitos clássicos da tabela da SKILL, parte E | sobrancelha, dentes, mão na frente do cartaz, legenda sobre texto, objeto enterrado ou boiando, câmera atravessando parede |
| Q13 | **A imagem não conta sozinha** | o leitor cego (§5) não reconheceu o objeto principal, não viu uma ação central, leu o sentimento de um trecho (ou do fim) ao contrário, ou não leu a imagem final como desfecho |
| Q14 | **Objeto sem continuidade** | objeto que surge na mão no quadro do uso, some entre dois planos ou muda de lugar sem ninguém mexer |

## 4. O crítico independente

Quem construiu **não** aprova. Depois dos cards, um revisor com contexto novo (um subagente que não viu o código nem
a conversa) recebe só: o roteiro, o `PLANO.md`, esta lista, a folha de cards aprovada da torrada como régua e os cards
novos. Ele devolve, por card, os defeitos com o número da lista, ou "passa". O construtor corrige, renderiza os cards
de novo e o crítico (um novo, sem memória da rodada anterior) confere outra vez. O render final só começa quando uma
rodada inteira volta sem nenhum Q1 a Q11, Q13 ou Q14 nem Q14 e o leitor cego (§5) passa. Sem limite de rodadas por pressa; se uma peça não chega ao nível depois de
3 rodadas, ela é redesenhada do zero, não remendada.

**Críticos se contradizem** (um manda tirar gente de um plano, o seguinte reprova o plano vazio). Quem coordena
decide e congela a decisão numa lista final; o crítico seguinte reprova só por aqueles itens ou por regressão, e o que
for novo entra como leve. Sem isso o portão vira um ciclo sem fim. Em geral, a saída boa atende os dois: o plano não
fica vazio, mas o evento que o enche não quebra a história (gente da cidade, não o hóspede que "não saiu").

Quando o agente principal coordena a produção, ele também olha os cards antes de liberar o render: o crítico não
substitui o olho de quem entrega.

## 5. O leitor cego

O crítico do §4 sabe a história; o leitor cego não. Na mesma rodada, um subagente novo recebe só os quadros do vídeo
inteiro, sem legenda e sem som, numerados numa pasta neutra (`kit/ferramentas/folha_cega.py`), e conta o que entendeu:
a ação, o objeto principal, o sentimento de cada trecho e o fim. Quem construiu confronta a leitura com o roteiro,
frase a frase. Se a imagem não carrega o que a voz conta, é Q13. Passo a passo, o pedido e o formato do relatório:
`references/leitor-cego.md`.
