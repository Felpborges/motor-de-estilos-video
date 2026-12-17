// CENÁRIO DO ACERVO · quarto-escuro — o cômodo-base do estilo: piso de tábuas pintado, três paredes escuras pintadas, lâmpada
// desenhada com cone e penumbra, e um banquinho de madeira. Origem: o modelo do kit. Serve de fundo neutro para closes do herói.
//
// Contrato de todo cenário do acervo (veja ../ACERVO.md):
//   export default function (K, op = {}) → { grupo, p, base }
//   - grupo: THREE.Group SEM traço; quem usa acrescenta os objetos do vídeo e só então chama contornar(grupo, 3) no montar().
//   - p: as peças que as ações mexem (lâmpada, objetos que somem ou andam), já com nome.
//   - base(): repõe o estado de repouso de tudo que alguma ação pode mexer (chamar no começo de toda ação).
//   - op: as variações permitidas (cores, com ou sem móvel); documente cada uma aqui em cima.
// op: { parede: {cima, baixo, friso}, piso: '#3a2418', banco: true }
import { manchar, criarOficina } from '../../lib/oficina.js';

export default function quartoEscuro(K, op = {}) {
  const { THREE, mundo, formas } = K;
  const { toon, chao, painel, PADRAO } = mundo;
  const { rb, cyl } = formas;
  const { semFundo, lampada, penumbra, paredePintada, pousar } = criarOficina(K);
  const par = { cima: '#1b201c', baixo: '#111512', friso: '#3c4038', ...(op.parede || {}) };
  const p = {};
  const grupo = new THREE.Group();
  grupo.add(semFundo(chao(op.piso || '#3a2418', 44, { desenhar: (g, w, h) => { PADRAO.tabuas('#3f271a', 'rgba(14,7,4,.7)')(g, w, h); manchar(g, w, h, { n: 60, forca: 0.07, semente: 11, tam: 0.2, pinceladas: 160 }); }, rep: 16 }), -4));
  for (const [x, z, ry] of [[0, -2.9, 0], [-4.6, 2.2, Math.PI / 2], [4.6, 2.2, -Math.PI / 2]]) {
    const pa = painel(13, 7, paredePintada({ ...par, luz: ry ? 0.02 : 0.05, semente: 3 + x }), { px: ry ? 2048 : 4096 });
    pa.position.set(x, 3.5, z); pa.rotation.y = ry; grupo.add(pa);
  }
  p.lamp = lampada(2.54, 2.8); p.lamp.position.set(-0.1, 0, -0.5); grupo.add(p.lamp);
  { const pn = penumbra(1.3, 4.4, 0.86); pn.position.z = 0.1; grupo.add(pn); }
  if (op.banco !== false) {
    const banco = new THREE.Group(), mad = toon('#6e4a30'), pe = toon('#57371f');
    banco.add(cyl(0.2, 0.185, 0.05, mad, 0, 0.665, 0, 32));
    for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.5, pp = cyl(0.015, 0.02, 0.66, pe, Math.cos(a) * 0.165, 0.32, Math.sin(a) * 0.165, 8); pp.rotation.z = -Math.cos(a) * 0.13; pp.rotation.x = Math.sin(a) * 0.13; banco.add(pp); }
    pousar(banco, 0.95, 0, -0.35); grupo.add(banco); p.banco = banco;
  }
  const base = () => { if (p.banco) p.banco.visible = true; p.lamp.visible = true; };
  return { grupo, p, base };
}
