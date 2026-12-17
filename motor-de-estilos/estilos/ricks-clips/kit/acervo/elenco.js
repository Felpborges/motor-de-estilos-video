// O ELENCO DO ACERVO: todo personagem já desenhado e aprovado num vídeo. O historia.js de um vídeo novo importa daqui
// em vez de redesenhar:   import { PERSONAGENS as P } from './acervo/elenco.js';
//                         export const ELENCO = { heroi: P.heroi, amigo: P.amigo };
// Cada entrada tem a estrutura do ELENCO (references/personagens.md) mais `_sobre` (quem é, de que vídeo veio, a ficha).
// O motor ignora campos que começam com "_". Personagem novo entra aqui pelo `acervo.py registrar` no fim do vídeo.
export const PERSONAGENS = {
  heroi: {
    _sobre: 'O herói da casa e o "você" das histórias: cabelo-capacete castanho, camisa azul. Aprovado na réplica de estudo e no vídeo da torrada. Ficha: fotos/ficha-heroi.jpg',
    roupa: { cor: '#4a6399' }, cabelo: { tipo: 'capacete', cor: '#5e3d29' }, tom: '#f7ddd0', traco: '#4a2c27', feicao: '#5a3c2e', olho: 1, pernas: 215,
  },
  amigo: {
    _sobre: 'O amigo do herói (o "outro" das histórias: quem faz cócegas, quem duvida, quem ajuda): cabelo preto, camiseta mostarda listrada, pele um tom mais morena. Mesma cartilha e mesma altura do herói (pernas 215). Origem: cocegas. Ficha: fotos/ficha-amigo.jpg',
    roupa: { cor: '#d08a3c', detalhe: 'listras', cor2: '#f3e2bf' }, cabelo: { tipo: 'capacete', cor: '#2a1f1b', risca: 40 }, tom: '#efcdb4', traco: '#46291f', feicao: '#4e3326', olho: 1, pernas: 215,
  },
  empreiteiro: {
    _sobre: 'O empreiteiro de época (anônimo, 1861): colete marrom sobre camisa clara, gravata-borboleta vinho, cabelo ruivo (o bigode do motor (barba: bigode) foi testado na ficha e sai pequeno, colado na boca, lendo como lábio: ficou de fora). Serve a qualquer história de obra, invenção ou teimoso do século XIX. Origem: hotel-chicago. Ficha: fotos/ficha-empreiteiro.jpg',
    roupa: { cor: '#8a5a34', detalhe: 'borboleta', cor2: '#6e1f22' }, cabelo: { tipo: 'capacete', cor: '#9a4a24', risca: 30 }, tom: '#f3d8c2', traco: '#4a2a1e', feicao: '#55321f', olho: 1, pernas: 215,
  },
};
