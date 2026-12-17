# Prompt: engenharia reversa de estilo de vídeo

> Cole no Claude Code e troque os links. Funciona com 3 a 5 vídeos do mesmo canal ou do mesmo estilo.

---

Estes vídeos têm o mesmo estilo:

[LINK 1]
[LINK 2]
[LINK 3]
[LINK 4 — opcional]
[LINK 5 — opcional]

**Objetivo:** aprender o estilo de edição em comum, não copiar os vídeos. O que se repete em todos é estilo; o que muda é conteúdo e deve ser ignorado. Quero um motor que eu aplique em qualquer tema.

**Método:** baixe os vídeos, transcreva o áudio e extraia TODOS os frames na taxa original, sem amostragem. Depois faça duas passadas, sem pular nenhum frame:
- **Medição:** um script compara cada frame com o anterior (mudança, direção do movimento, cor, brilho) para achar cortes, zooms, tremidas e entradas de texto.
- **Olho:** folhas de contato com os frames em ordem, do primeiro ao último. Nos movimentos, frame a frame: como começa, acelera, freia e assenta.

Os detalhes do estilo moram na passagem de um frame para o outro. Meça em vez de descrever: segundos, contagens, proporções, cores em hexadecimal.

**Analise:**
1. **Edição:** duração dos planos, cortes e transições, o que entra na tela (texto, grafismo, b-roll) e com que frequência.
2. **Personagens:** movimento, expressões, gestos, como e quando falam.
3. **Câmera:** enquadramento, ângulo, zoom, pan, tremida e velocidade.
4. **Ritmo:** cortes por minuto, onde acelera e respira, sincronia com fala e música.
5. **Cor e luz:** paleta, contraste, direção da luz, textura.
6. **Som:** música, efeitos e quando entram.
7. **Tipografia:** fonte, tamanho, posição, cor, como as palavras aparecem.
8. **Estrutura:** como os 3 primeiros segundos prendem, como avança e como termina.

Classifique cada achado como **regra fixa** (em todos os vídeos), **variação permitida** (com a faixa) ou **detalhe de um vídeo só** (descarte).

**Entregue tudo num único documento, `Raio X.md`:**
1. Ficha do estilo: regras fixas e faixas, em números.
2. As 5 regras sem as quais o estilo deixa de ser reconhecível.
3. Receita passo a passo para um vídeo novo nesse estilo, sobre um tema que eu escolher.
4. Cobertura: frames de cada vídeo e confirmação de que todos passaram pelas duas passadas.

O que não der para medir, marque como estimativa. Não invente.
