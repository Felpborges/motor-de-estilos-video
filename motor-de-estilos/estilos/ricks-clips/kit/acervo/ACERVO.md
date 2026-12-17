# Acervo de personagens, cenários e objetos

Tudo o que já foi desenhado e aprovado num vídeo mora aqui, pronto para reusar. O vídeo novo **começa por este
catálogo**: monta a história com o que já existe e só desenha o que falta. No fim, o que ele criou entra no acervo
(`acervo.py registrar`), e o vídeo seguinte já nasce com mais peças. É isso que faz cada produção ficar mais rápida que
a anterior.

O `novo_projeto.py` copia esta pasta para `src/acervo/` do projeto. No projeto, o acervo é uma cópia: dá para ajustar
uma peça para aquele vídeo sem mexer no original. Quando o ajuste for bom para todos, registre com `--atualizar`.

## Como usar num vídeo

```js
import { PERSONAGENS as P } from './acervo/elenco.js';
import quartoEscuro from './acervo/cenarios/quarto-escuro.js';
export const ELENCO = { heroi: P.heroi };
const R = {};
export async function montar(K) {
  const q = quartoEscuro(K, { banco: false });      // o cenário pronto
  R.q = q;                                          // as peças dele (q.p.lamp…) e o base()
  // …acrescenta os objetos deste vídeo em q.grupo…
  K.mundo.contornar(q.grupo, 3);                    // o traço SEMPRE por último, depois dos acréscimos
  return { quarto: q.grupo };
}
// em toda ação: R.q.base(); e depois a ação do plano
```

## Contrato de cada peça

- **Cenário** (`cenarios/<nome>.js`): `export default function (K, op = {}) → { grupo, p, base }`. `grupo` vem **sem
  traço**; `p` são as peças que as ações mexem; `base()` repõe o repouso de tudo que alguma ação pode mexer. As
  variações (`op`) ficam documentadas no topo do arquivo. A origem do sistema de coordenadas é o centro do palco, no chão;
  o herói fica perto de `x 0, z 0` e a câmera olha de `+z`.
- **Objeto** (`objetos/<nome>.js`): `export default function (K, op = {}) → { g, ...peças }`. `g` tem a base em `y 0`
  (já "pousado"), sem traço; quem usa põe dentro de um cenário antes do `contornar`.
- **Personagem** (`elenco.js`): uma entrada em `PERSONAGENS`, com `_sobre` (quem é, de onde veio, a ficha).
- Imports relativos: de `cenarios/` e `objetos/` a biblioteca do motor fica em `../../lib/`.
- Cada arquivo começa com um comentário: o que é, de que vídeo veio, as variações e as medidas úteis (altura da mesa,
  onde o herói cabe, de onde a câmera fica bonita).
- Uma foto por peça em `fotos/<tipo>-<nome>.jpg` (um quadro do vídeo onde ela aparece bem, ou a ficha do personagem).

## Registrar no fim do vídeo

```bash
python3 <skill>/kit/ferramentas/acervo.py registrar ~/shorts/<slug>             # copia o que é novo; nunca sobrescreve
python3 <skill>/kit/ferramentas/acervo.py registrar ~/shorts/<slug> --atualizar # sobrescreve as peças que mudaram
python3 <skill>/kit/ferramentas/acervo.py listar                                # o catálogo, gerado dos comentários
```

Depois de registrar, acrescente a linha da peça no catálogo abaixo.

## Catálogo

| Tipo | Nome | O que é | Origem | Foto |
|---|---|---|---|---|
| personagem | `heroi` | o herói da casa, o "você" das histórias | réplica e torrada | `fotos/ficha-heroi.jpg` |
| cenário | `quarto-escuro` | cômodo-base: tábuas, paredes escuras, lâmpada, banquinho | modelo do kit | — |
| personagem | `amigo` | o amigo do herói: cabelo preto, camiseta mostarda listrada, mesma altura | cocegas | `fotos/ficha-amigo.jpg` |
| cenário | `caverna-de-gelo` | caverna-palco com uma lâmpada: paredes de gelo pintadas, estalagmites, barraca laranja, mesinha, catre | caverna | `fotos/cenario-caverna-de-gelo.jpg` |
| cenário | `escritorio` | escritório de cientista/equipe: quadro-negro, escrivaninha, cabide com jaleco, janela de dia (op) | torrada (extraído em caverna) | `fotos/cenario-escritorio.jpg` |
| cenário | `laboratorio` | laboratório: linóleo xadrez, azulejo, bancada de vidraria e osciloscópio, mesa de experimento, tubo fluorescente | cocegas | `fotos/cenario-laboratorio.jpg` |
| cenário | `cozinha` | cozinha escura: piso xadrez, janela com lua, potes, mesa e cadeira (op: Murphy, café, mesa de 3 m) | torrada (extraída em mapa-lingua) | `fotos/cenario-cozinha.jpg` |
| cenário | `sala-de-aula` | sala de aula escura: quadro-negro (desenho por op), carteira, cadeira, lápis de cor, caderno, mesa do professor com globo | mapa-lingua | `fotos/cenario-sala-de-aula.jpg` |
| objeto | `folhinha` | calendário de folhas destacáveis com dia e mês legíveis (op da data) | caverna | `fotos/objeto-folhinha.jpg` |
| objeto | `relogio-de-parede` | relógio redondo de parede com ponteiros de hora, minuto e segundo | caverna | `fotos/objeto-relogio-de-parede.jpg` |
| objeto | `telefone-de-fio` | telefone de mesa antigo com disco e fio em espiral | caverna | `fotos/objeto-telefone-de-fio.jpg` |
| objeto | `braco-robo` | braço de robô de bancada com juntas e IK (`alcancar`); ponta espuma, pena ou pinça | cocegas | `fotos/objeto-braco-robo.jpg` |
| objeto | `pena` | pena de escrever plana, com barbas pintadas e ponta tingida | cocegas | `fotos/objeto-pena.jpg` |
| objeto | `mostrador` | mostrador de ponteiro com marcas e unidade configuráveis, faixa vermelha e `marcar(k)` | cocegas | `fotos/objeto-mostrador.jpg` |
| objeto | `mesa` | mesa de madeira pintada (op altura/largura/profundidade/cor) | torrada (extraída em mapa-lingua) | `fotos/objeto-mesa.jpg` |
| objeto | `lingua-mapa` | a língua como mapa de 4 regiões, camadas controláveis; exporta `desenharLingua` 2D | mapa-lingua | `fotos/objeto-lingua-mapa.jpg` |
| objeto | `caderno` | caderno escolar aberto com estados trocáveis na folha direita | mapa-lingua | `fotos/objeto-caderno.jpg` |
| objeto | `cotonete` | cotonete (op: comprimento, molhado de açúcar com cristais) | mapa-lingua | `fotos/objeto-cotonete.jpg` |
| personagem | `empreiteiro` | líder anônimo de 1861: colete, gravata-borboleta | hotel-chicago | `fotos/ficha-empreiteiro.jpg` |
| cenário | `rua-de-epoca` | rua do século XIX: lama ou calçada nova (altura regulável), fachadas, hotel de tijolo com porta que abre, estaca de nível, esgoto | hotel-chicago | `fotos/cenario-rua-de-epoca.jpg` |
| cenário | `salao-de-hotel` | salão de café: assoalho, papel de parede, janela com vista que desliza, mesas, feixe de sol | hotel-chicago | `fotos/cenario-salao-de-hotel.jpg` |
| cenário | `porao` | porão de terra com vigas, lampiões e fileiras de macacos em calços (`sobe(h)`, `gira(graus)`) | hotel-chicago | `fotos/cenario-porao.jpg` |
| objeto | `macaco-de-rosca` | macaco de ferro com barra e calço (`subir()`, `girar()`) | hotel-chicago | `fotos/objeto-macaco-de-rosca.jpg` |
| objeto | `xicara` | xícara com pires, café e vapor (`fumegar()`, `tremer()`) | hotel-chicago | `fotos/objeto-xicara.jpg` |
| objeto | `apito` | apito de latão com corrente | hotel-chicago | `fotos/objeto-apito.jpg` |
| objeto | `carroca` | carroça de 4 rodas com sacos (`atolar(k)`) | hotel-chicago | `fotos/objeto-carroca.jpg` |
| objeto | `moeda` | 1 cent de cobre de 1861: borda serrilhada, louros, "1 CENT"; proporção real 10:1, deitada ou em pé | hotel-chicago | `fotos/objeto-moeda.jpg` |
