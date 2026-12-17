# O leitor cego (parte E, junto do crítico independente)

Origem (dez/2026): ideia trazida da skill `animacao-cel-3d` (repositório estilo-zelva), adaptada ao nosso formato. Lá
o leitor cego é quem decide se a cena se entende sem som. Aqui o vídeo é narrado e legendado, então a pergunta muda: **a
imagem sozinha carrega a ação, o objeto e o sentimento que a voz conta?** Quem fez o vídeo não consegue responder,
porque já sabe o que cada quadro "quer dizer". O crítico independente (`portao-de-qualidade.md` §4) também não: ele
recebe o roteiro e o `PLANO.md`, e lê os cards procurando o que foi planejado. O leitor cego não recebe nada disso.

O que ele pega e os outros deixam passar: a expressão que lê o contrário (o susto que parece riso), o objeto-herói que
ninguém reconhece (a moeda que parece botão), a ação que não acontece na tela (o "afundando" que só se ouve), o objeto
que some ou aparece do nada entre dois quadros, e a imagem final que não fecha nada.

## 1. Quando

Na mesma rodada do crítico independente, depois dos cards e da folha em qualidade final, antes do render final. Os dois
rodam em paralelo e não leem o relatório um do outro. O render final só começa quando os dois passam.

## 2. Preparar as folhas (quem construiu)

```bash
python3 <skill>/kit/ferramentas/fila.py -- node render.mjs folha --cada=0.33 --q=final --p="semlegenda=1"
python3 <skill>/kit/ferramentas/folha_cega.py .
```

- **Sem legenda e sem som**, um quadro a cada 1/3 de segundo, em qualidade final (o rascunho de 640 px esconde rosto e
  mão; foi uma das causas do hotel de Chicago).
- O `folha_cega.py` copia os quadros para `~/shorts/_cega/<código>/` (fora do projeto, sem o nome do vídeo), numera
  `001`, `002`… e monta folhas de 24 quadros a 540 px de altura, com só o número em cada um.
- A tabela número → tempo → quadro fica em `revisao/cega-<n>/mapa.json`, dentro do projeto, onde o leitor não olha.
- O texto pintado dentro do mundo (placa, cartaz, quadro-negro) fica na imagem: ele faz parte do que o espectador vê.

## 3. Chamar o leitor

Um subagente novo (Agent, tipo `general-purpose`), sem nada da conversa. O pedido leva **só** o caminho da pasta cega e
as regras da §4 coladas inteiras; nunca o roteiro, o título, o tema, o `PLANO.md` nem o que se queria mostrar. Pergunta
extra, só neutra: "o que a pessoa da esquerda faz com as mãos do 30 ao 38?" serve; "ela parece aliviada no 40?" não
serve (já conta a resposta).

Pedido-base:

> Você vai fazer uma leitura cega de um vídeo curto animado. Você nunca viu esta história e não deve procurar
> contexto. Olhe só as imagens da pasta `<pasta cega>`: as folhas `folha-*.jpg` (quadros numerados, um a cada 1/3 de
> segundo, sem som e sem legenda) e, para ampliar, os quadros soltos em `quadros/`. Siga as regras e o formato abaixo
> e grave o relatório em `<pasta cega>/leitura.md`.
> <cole aqui a §4 inteira>

Rodada nova, leitor novo e pasta nova: quem já leu uma versão sabe a história e não serve mais de cego.

## 4. Se você é o leitor

**Regras**
- Abra só as imagens da pasta recebida. Não liste outras pastas, não procure roteiro, código, JSON ou log, não tire
  conclusão do nome dos arquivos. Ferramenta, só para recortar e ampliar essas imagens (Python com Pillow, por exemplo).
- Se o pedido trouxer alguma intenção ("ele deveria parecer com medo"), não use, e diga no relatório que veio contexto.
- Descreva o que se vê. Quando for interpretação, escreva "parece" ou "lê como". Personagens pela aparência ("o de
  camisa azul", "a de cabelo ruivo"), nunca por nome inventado. Esquerda e direita são sempre da tela.

**Como ler**
1. **Como um espectador distraído no celular:** olhe cada folha inteira, sem ampliar, e escreva 3 linhas de primeira
   impressão (o que acontece, com quem, como termina). É o que o público pega.
2. **Ampliando:** rostos (sobrancelhas, olhos, boca, dentes), mãos e o que elas seguram, o objeto que mais aparece.
   Compare quadros vizinhos: o que mudou, o que sumiu, o que surgiu.
3. **Sentimento por trecho:** como cada personagem está, e como passa de um estado ao outro.
4. **O objeto principal:** qual é, o que você acha que ele é, se dá para reconhecer em meio segundo, o que acontece
   com ele do começo ao fim.
5. **Estranhos:** tudo que pareceu errado, mesmo pequeno: algo atravessando outra coisa, rosto cortado na borda,
   corpo sem cabeça, objeto boiando ou enterrado, coisa que some ou aparece, mão que não segura, expressão que não
   combina com a situação, quadro em que nada acontece, texto ilegível ou espelhado.

**Formato do `leitura.md`**
```markdown
# Leitura cega
Base: <n> folhas, <n> quadros. Ampliei: <quais quadros>. Esquerda e direita são da tela.
<Se veio contexto: "O pedido trazia contexto (<qual>); não usei.">
## 0. Primeira impressão (antes de ampliar, 3 linhas)
## 1. O que acontece, em ordem ("Do 1 ao 9 ...")
## 2. O objeto principal: o que parece ser, quando aparece, o que acontece com ele
## 3. O que cada um sente, por trechos ("Do 12 ao 20: <sentimento>" + sobrancelhas, olhos, boca, corpo)
## 4. O fim (últimos quadros): o que a imagem final mostra, e uma palavra para o sentimento dela
## 5. Duas leituras da história
**A. <leitura>.** Apoio: <quadros e sinais>.
**B. <leitura>.** Apoio: <quadros e sinais>.
**Pesa mais a <A|B>**, porque <...>.
## 6. O que não entendi
## 7. Estranhos ("1. **Quadro <n>**: <o que se vê, de quando a quando>")
```
Na resposta final, só: a palavra do fim, a leitura que pesa mais (uma linha) e os três estranhos mais fortes, com o
número do quadro.

## 5. Depois (quem construiu)

1. Traduza os números pelo `revisao/cega-<n>/mapa.json` (número → tempo → plano do `planos.json`) e guarde a leitura em
   `revisao/cega-<n>/leitura.md`.
2. Ponha a leitura ao lado do roteiro, frase a frase, numa tabela em `revisao/cega-<n>/confronto.md`:

   | Frase do roteiro | Quadros dela | O que o leitor viu ali | Bate? |
   |---|---|---|---|

   O leitor não ouve a voz, então não se espera que ele adivinhe nomes, datas ou a explicação. Espera-se que ele veja
   **a ação** (o verbo), **o objeto** (o substantivo forte) e **o sentimento** de cada trecho.
3. **Reprova (vira Q13 no portão, gravidade alta)** quando:
   - o objeto principal não foi reconhecido, ou foi lido como outra coisa;
   - uma ação central da história não aparece na leitura (ela só existe na voz);
   - o sentimento de um trecho, ou a palavra do fim, é o oposto do planejado;
   - a imagem final não lê como um desfecho (o payoff precisa ser uma imagem física, A4).
4. **Cada estranho** é conferido no quadro grande (`node render.mjs at <tempo> --manter`): ou é defeito (corrige e entra
   como Q1 a Q12 ou Q14), ou é falso alarme (anota no `confronto.md` por quê).
5. **Cada "não entendi"** que se repete em dois vídeos vira uma linha nova na lista do portão (Q15 em diante), com o
   caso em que nasceu. É assim que a lista cresce com o que o público realmente não pega.
6. Corrigiu, renderiza de novo, gera uma pasta cega nova e chama um leitor novo. Passa quando uma rodada volta sem
   nenhum motivo de reprovação do item 3.

## 6. A leitura cega do gancho (cedo, antes da folha inteira)

O gancho é o trecho mais caro de errar: quem não entende em 2 a 3 s sai. Por isso ele ganha uma leitura cega própria,
assim que os planos do começo estiverem montados, sem esperar o vídeo inteiro.

```bash
python3 <skill>/kit/ferramentas/fila.py -- node render.mjs folha --cada=0.25 --q=final --p="semlegenda=1"
python3 <skill>/kit/ferramentas/folha_cega.py . --ate 3 --por-folha 12 --colunas 6      # só de 0 a 3 s
```

Mesmo pedido da §3, com a §4 colada, e uma pergunta neutra a mais: "Em uma frase, qual é o problema ou a coisa
estranha que estes quadros mostram?". Passa quando a frase do leitor contém o objeto do gancho e o perigo (ou o
absurdo) do gancho, com outras palavras. Não passa quando ele descreve só o lugar ("um navio no mar"), só a pessoa
("um homem pintando"), ou diz que não entendeu. Aí muda o quadro 0 e o que acontece até 3 s (objeto maior, ação mais
clara, ameaça no quadro), nunca a voz.

Este leitor também é descartável: a leitura cega do vídeo inteiro (§2 a §5) vai para um leitor novo.
