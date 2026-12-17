// A HISTÓRIA do vídeo: elenco, cenários e a ação de cada plano. É o único arquivo de código que você reescreve por vídeo
// (o tempo e a câmera moram em planos.json). Este modelo é uma mini-história de demonstração ("o herói tem uma ideia",
// 2 planos, 5 s) para conferir que o projeto renderiza; troque tudo pela sua história.
//
// O contrato, em uma frase: cada função aqui é PURA do tempo. PLANOS[id](q, m, Fi) recebe o quadro dentro do plano e
// posiciona tudo do zero; nada de variável que acumula entre quadros, nada de Math.random (use rnd(semente)).
// Manual completo: references/motor.md · personagens: references/personagens.md · cenários: references/mundo-e-luz.md
import { naTela } from './lib/camera.js';
import { cl, mix, ss, rnd, manchar, lapis, papel, criarOficina } from './lib/oficina.js';

// ------------------------------------------------------------------------------------------ elenco
// O herói da casa (o rosto e o corpo aprovados na réplica). Personagens novos: mesma estrutura, outro cabelo/roupa/tom.
export const ELENCO = {
  heroi: { roupa: { cor: '#4a6399' }, cabelo: { tipo: 'capacete', cor: '#5e3d29' }, tom: '#f7ddd0', traco: '#4a2c27', feicao: '#5a3c2e', olho: 1, pernas: 215 },
};

const R = {};                                                // o que montar() cria e as ações usam (só leitura nas ações)

// ------------------------------------------------------------------------------------------ cenários
export async function montar(K) {
  const { THREE, mundo, formas } = K;
  const { toon, contornar, chao, painel, PADRAO, brilho } = mundo;
  const { rb, cyl } = formas;
  const { semFundo, lampada, penumbra, paredePintada, pousar } = criarOficina(K);

  // o quarto: piso de tábuas "pintado", três paredes pintadas, lâmpada desenhada com cone de luz, penumbra no chão
  const quarto = new THREE.Group();
  quarto.add(semFundo(chao('#3a2418', 44, { desenhar: (g, w, h) => { PADRAO.tabuas('#3f271a', 'rgba(14,7,4,.7)')(g, w, h); manchar(g, w, h, { n: 60, forca: 0.07, semente: 11, tam: 0.2, pinceladas: 160 }); }, rep: 16 }), -4));
  for (const [x, z, ry] of [[0, -2.9, 0], [-4.6, 2.2, Math.PI / 2], [4.6, 2.2, -Math.PI / 2]]) {
    const p = painel(13, 7, paredePintada({ cima: '#1b201c', baixo: '#111512', friso: '#3c4038', luz: ry ? 0.02 : 0.05, semente: 3 + x }), { px: ry ? 2048 : 4096 });
    p.position.set(x, 3.5, z); p.rotation.y = ry; quarto.add(p);
  }
  R.lamp = lampada(2.54, 2.8); R.lamp.position.set(-0.1, 0, -0.5); quarto.add(R.lamp);
  { const pn = penumbra(1.3, 4.4, 0.86); pn.position.z = 0.1; quarto.add(pn); }
  // um banquinho de madeira ao lado (objeto de cena: dá escala e profundidade)
  const banco = new THREE.Group(), mad = toon('#6e4a30'), pe = toon('#57371f');
  banco.add(cyl(0.2, 0.185, 0.05, mad, 0, 0.665, 0, 32));
  for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.5, p = cyl(0.015, 0.02, 0.66, pe, Math.cos(a) * 0.165, 0.32, Math.sin(a) * 0.165, 8); p.rotation.z = -Math.cos(a) * 0.13; p.rotation.x = Math.sin(a) * 0.13; banco.add(p); }
  pousar(banco, 0.95, 0, -0.35); quarto.add(banco);      // pousar: base no chão (painel e caixas têm o centro no meio da altura)
  R.livro = rb(0.3, 0.05, 0.22, toon('#3e5a78'), 0, 0.715, 0, 0.012); R.livro.rotation.y = 0.4; banco.add(R.livro);      // o que fica EM CIMA de um móvel é filho dele: esconder o móvel esconde junto
  // o brilho da ideia (fica escondido até o plano pedir)
  R.ideia = brilho(); R.ideia.visible = false; quarto.add(R.ideia);
  contornar(quarto, 3);                                     // o traço escuro das bordas: depois de montar o cenário inteiro

  return { quarto };
}

// ------------------------------------------------------------------------------------------ a ação de cada plano
// q = quadro dentro do plano (pode ser fracionário nos subquadros) · m = contexto (m.ator, m.imagem…) · Fi = quadro inteiro.
// Estado discreto (expressão, piscada, objeto aparece) sempre por Fi: assim não muda no meio de um quadro.
export const PLANOS = {
  // p01 · close: ele pensa, pisca, e na palavra "ideia" (quadro 62 do plano) a cara acende e o corpo dá um salto curto
  p01(q, m, Fi) {
    const acende = 62;
    const expr = Fi < acende ? 'serio' : Fi < acende + 3 ? 'susto' : 'euforia';
    const salto = Fi >= acende && Fi < acende + 3 ? [0.6, 1, 0.5][Fi - acende] : 0;   // estica por 3 quadros e volta
    m.ator('heroi', { x: 0, y: 0, z: 0, expr, olhar: Fi < acende ? [-0.15, -0.2] : [0, 0], estica: 14 * salto, pisca: Fi === 24 || Fi === 25 });
    R.ideia.visible = Fi >= acende;
    if (R.ideia.visible) { R.ideia.position.set(0.3, 2.42, 0.2); m.mundo.pulsarBrilho(R.ideia, q, acende, 14, 0.32); }
  },
  // p02 · aberto: ele aponta para cima, convencido; a câmera abre devagar (planos.json)
  p02(q, m, Fi) {
    m.ator('heroi', { x: 0, y: 0, z: 0, expr: 'esperto', bracoD: 'aponta_alto', olhar: [0.1, -0.2] });
    R.ideia.position.set(0.62, 2.5, 0.2); m.mundo.pulsarBrilho(R.ideia, q, 12, 14, 0.4);      // pulsarBrilho liga e desliga sozinho
  },
};

// SEGUE (opcional): a câmera acompanha quem anda. SEGUE[id](q) → [dx, dy, dz, fatorDist?]
export const SEGUE = {};
// AJUSTE: só para réplica de estudo medida contra uma referência (camera-medida.json). Em vídeo novo, deixe vazio.
export const AJUSTE = {};
// sobre(ctx, f, m) (opcional): desenho 2D por cima do quadro, antes da legenda (cartela de título, seta, número).
// export function sobre(ctx, f, m) {}
