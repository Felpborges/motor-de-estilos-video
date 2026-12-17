# O crítico: como julgar um vídeo feito com a skill

O crítico é um agente separado, com **contexto novo**, que não viu a construção. Ele mede o vídeo contra a gramática e devolve um parecer. Foram três rodadas na calibração , e cada uma achou defeitos que quem construiu não via: fogo de computação gráfica, notas de desenho, tarja em pílula, filtro de TV errado por 12 dB.

## Quando chamar

- **Antes do render final de um vídeo novo**, sobre o rascunho (`video --w=960`) e alguns quadros em 1080p.
- **Depois de criar um tipo de plano novo:** julgue o tipo sozinho, contra os exemplos do catálogo.
- **Não chame** para ajuste pequeno (um texto, um tempo). `checar.py` e uma folha de contato bastam.

## O briefing (copie e preencha)

> Você é o crítico de estilo de um motor que edita documentários de negócios no estilo MagnatesMedia.
>
> **Critério do dono:** aprender a **edição**, não copiar o vídeo. Ordem e conteúdo diferentes da referência não contam. Para cada plano e transição, pergunte:
> 1. Ele está no repertório (`references/CATALOGO-DE-PLANOS.md`)?
> 2. Está executado como o editor executa? Olhe gradação, textura, movimento, tipografia, duração, sincronia e som.
>
> Imagem mole ou ampliada demais é defeito.
>
> **Material:**
> - o vídeo `<caminho>.mp4`;
> - o roteiro `roteiro.json`;
> - a gramática `references/GRAMATICA.md`, que traz os números medidos;
> - o catálogo e, se houver, quadros da referência para o mesmo tipo de plano.
>
> **Meça, não opine.** Leia os quadros inteiros (numpy ou opencv) e dê números:
> - cor (mediana e hex);
> - luma (p1, p50, p99);
> - saturação;
> - período e amplitude das linhas de varredura;
> - nitidez como largura de borda de 10 a 90 %, que não é afetada pelas linhas;
> - zoom e deslocamento por quadro (fluxo óptico ou ECC);
> - duração de cada fase de transição em quadros;
> - no som: LUFS por trecho, centroide, bandas e correlação L/R.
>
> **Devolva `PARECER.md` com:**
> 1. Veredito (APROVADO / REPROVADO) e nota de semelhança de estilo de 0 a 10.
> 2. Tabela por beat: IGUAL / PRÓXIMO / DIFERENTE, com o porquê medido.
> 3. Defeitos em ordem de gravidade. Cada um com a prova (número e arquivo de recorte 1:1) e a receita de conserto (parâmetro e valor).
> 4. **O que já bate e não deve mudar.**
> 5. Som, separado.
>
> Salve os recortes e scripts em `critica/rN/aux/`. Não edite o projeto.

## Como usar o parecer

- **Conserte na ordem de gravidade.** Rode de novo só os quadros afetados (`node render.mjs at …`), e não o vídeo inteiro.
- **"O que já bate" é intocável.** Se um conserto mexer num deles, ele virou regressão (a r3 marcou a cama das fotos assim).
- **Receita do crítico que piorar a medida não entra.** Mas conte isso na rodada seguinte: na r3 o crítico admitiu que errou a receita de scanlines da r2.
- **Quando parar:** a nota para de subir, ou o dono aprova. O número de rodadas é teto de custo, não critério de aprovação.
