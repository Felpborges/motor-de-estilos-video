// OBJETO DO ACERVO · braco-robo — braço de robô de bancada (industrial, laranja e grafite): base redonda, torre que
// gira, ombro, cotovelo e pulso articulados, e uma ferramenta na ponta (espuminha, pena, pinça ou nada). Origem: cocegas.
//
//   import bracoRobo from './acervo/objetos/braco-robo.js';
//   const r = bracoRobo(K, { ponta: 'espuma' });   // → { g, giro, ombro, cotovelo, pulso, ponta, ferramenta, pose, alcancar, base }
//   r.pose({ giro: 30, ombro: 50, cotovelo: -80, pulso: -60 });            // graus (ver abaixo)
//   r.alcancar([x, y, z], { ang: -90 });                                    // a ponta vai ao ponto do MUNDO (IK de 2 elos)
//
// Articulações: `giro` gira em torno de y (0 = o braço aponta para +x do objeto); no plano do braço, `ombro` é o ângulo
// do braço acima da horizontal, `cotovelo` e `pulso` são relativos ao elo anterior (negativo dobra para baixo).
// `alcancar(alvo, { ang, cotovelo })`: põe a PONTA da ferramenta no ponto do mundo `alvo`, com a ferramenta no ângulo
// `ang` (graus, no plano do braço: −90 = ferramenta apontando para baixo, 0 = para a frente); `cotovelo: 'cima'` (padrão)
// ou 'baixo'. Fora do alcance, estica até onde dá. É função pura: chame a cada quadro (precisa do objeto já na cena).
// `base()` volta à pose de repouso (dobrado, ferramenta para baixo).
// op: { cor = '#e2902f' (corpo), escuro = '#383d45' (juntas e base), ponta = 'espuma' | 'pena' | 'pinca' | null,
//       corPonta = '#f2cf4a' (espuma), braco = 0.55, antebraco = 0.5 (m), escala }
// Medidas: base de 0,34 m de diâmetro; ombro a 0,30 m acima da base; alcance de ~1,1 m; ferramenta de 0,16 m.
// Enquadramentos que funcionaram (cocegas): sobre uma mesa de 0,9 m, base a 0,4 m da mão do herói; detalhe da ponta
// a dist 1,2 a 1,6, fov 30; médio do braço inteiro a dist 3 a 3,5, el 10 a 14.
import pena from './pena.js';

export default function bracoRobo(K, op = {}) {
  const { THREE, mundo, formas } = K;
  const { toon } = mundo;
  const { cyl, rb, sph, canvasTex } = formas;
  const corpo = toon(op.cor || '#e2902f'), junta = toon(op.escuro || '#383d45'), metal = toon('#9aa3ad');
  const L1 = op.braco || 0.55, L2 = op.antebraco || 0.5, LT = 0.16, YG = 0.14, YO = 0.16;
  const g = new THREE.Group();
  // base: disco grafite com parafusos e o colar laranja
  g.add(cyl(0.17, 0.18, 0.05, junta, 0, 0.025, 0, 40));
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; g.add(cyl(0.012, 0.012, 0.012, metal, Math.cos(a) * 0.14, 0.055, Math.sin(a) * 0.14, 10)); }
  g.add(cyl(0.11, 0.13, 0.09, corpo, 0, 0.095, 0, 36));
  // giro (torre)
  const giro = new THREE.Group(); giro.position.y = YG; g.add(giro);
  giro.add(rb(0.2, 0.14, 0.2, corpo, 0, 0.05, 0, 0.04));
  const eixoO = cyl(0.075, 0.075, 0.26, junta, 0, YO, 0, 28); eixoO.rotation.x = Math.PI / 2; giro.add(eixoO);
  for (const s of [-1, 1]) { const tampa = cyl(0.045, 0.045, 0.012, metal, 0, YO, s * 0.136, 20); tampa.rotation.x = Math.PI / 2; giro.add(tampa); }
  // ombro → braço
  const ombro = new THREE.Group(); ombro.position.y = YO; giro.add(ombro);
  ombro.add(rb(L1, 0.1, 0.13, corpo, L1 / 2, 0, 0, 0.045));
  ombro.add(rb(L1 * 0.6, 0.02, 0.135, junta, L1 / 2, 0, 0, 0.008));
  // cabo que acompanha o braço
  const cotovelo = new THREE.Group(); cotovelo.position.x = L1; ombro.add(cotovelo);
  { const e = cyl(0.062, 0.062, 0.18, junta, 0, 0, 0, 26); e.rotation.x = Math.PI / 2; cotovelo.add(e); }
  cotovelo.add(rb(L2, 0.08, 0.1, corpo, L2 / 2, 0, 0, 0.035));
  cotovelo.add(rb(L2 * 0.55, 0.016, 0.104, junta, L2 / 2, 0, 0, 0.006));
  const pulso = new THREE.Group(); pulso.position.x = L2; cotovelo.add(pulso);
  { const e = cyl(0.045, 0.045, 0.12, junta, 0, 0, 0, 22); e.rotation.x = Math.PI / 2; pulso.add(e); }
  pulso.add(cyl(0.03, 0.035, 0.06, metal, 0.04, 0, 0, 16).rotateZ(Math.PI / 2));
  const ferramenta = new THREE.Group(); ferramenta.position.x = 0.07; pulso.add(ferramenta);
  const ponta = new THREE.Object3D(); ponta.position.x = LT - 0.07 + 0.07; pulso.add(ponta);   // a ponta, no fim da ferramenta
  ponta.position.x = LT;
  const tipo = op.ponta === undefined ? 'espuma' : op.ponta;
  if (tipo === 'espuma') {
    // haste curta + bolota de espuma amarela porosa
    ferramenta.add(cyl(0.012, 0.012, 0.05, metal, 0.025, 0, 0, 10).rotateZ(Math.PI / 2));
    const tex = canvasTex(256, 128, (c, w, h) => {
      c.fillStyle = op.corPonta || '#f2cf4a'; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 260; i++) { const x = ((i * 97) % w), y = ((i * 57 + (i % 7) * 13) % h), r = 1.5 + (i % 5); c.fillStyle = i % 3 ? 'rgba(150,100,10,.32)' : 'rgba(255,250,200,.5)'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
    });
    const esp = sph(0.05, toon(0xffffff, { mapa: tex }), LT - 0.07 - 0.04, 0, 0, 28); esp.scale.set(1.15, 0.9, 0.9); ferramenta.add(esp);
  } else if (tipo === 'pena') {
    const p = pena(K, { comp: 0.26, larg: 0.07 }); p.g.rotation.z = -Math.PI / 2; ferramenta.add(p.g);
    ponta.position.x = 0.07 + 0.26;
  } else if (tipo === 'pinca') {
    for (const s of [-1, 1]) { const d = rb(0.09, 0.016, 0.03, metal, 0.05, s * 0.025, 0, 0.006); d.rotation.z = -s * 0.2; ferramenta.add(d); }
  }
  if (op.escala) g.scale.setScalar(op.escala);

  const R = Math.PI / 180;
  function pose({ giro: a0 = 0, ombro: a1 = 60, cotovelo: a2 = -110, pulso: a3 = -40 } = {}) {
    giro.rotation.y = a0 * R; ombro.rotation.z = a1 * R; cotovelo.rotation.z = a2 * R; pulso.rotation.z = a3 * R;
  }
  const _v = new THREE.Vector3();
  function alcancar(alvo, { ang = -90, cotovelo: cot = 'cima' } = {}) {
    g.updateWorldMatrix(true, false);
    _v.set(alvo[0], alvo[1], alvo[2]); g.worldToLocal(_v);
    const yaw = Math.atan2(-_v.z, _v.x), r = Math.hypot(_v.x, _v.z), h = _v.y - YG - YO;
    const a = ang * R, wx = r - LT * Math.cos(a), wy = h - LT * Math.sin(a);
    const d = Math.min(Math.hypot(wx, wy), L1 + L2 - 1e-4);
    const c2 = Math.max(-1, Math.min(1, (d * d - L1 * L1 - L2 * L2) / (2 * L1 * L2)));
    const s = cot === 'cima' ? -1 : 1, q2 = s * Math.acos(c2);
    const q1 = Math.atan2(wy, wx) - Math.atan2(L2 * Math.sin(q2), L1 + L2 * Math.cos(q2));
    giro.rotation.y = yaw; ombro.rotation.z = q1; cotovelo.rotation.z = q2; pulso.rotation.z = a - q1 - q2;
  }
  const base = () => pose();
  base();
  return { g, giro, ombro, cotovelo, pulso, ponta, ferramenta, pose, alcancar, base };
}
