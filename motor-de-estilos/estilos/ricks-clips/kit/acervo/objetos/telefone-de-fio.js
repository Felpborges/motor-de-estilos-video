// OBJETO DO ACERVO · telefone-de-fio — telefone de mesa antigo (anos 50/60): base em cunha com disco de discar, o fone
// deitado no gancho e o fio em espiral do fone até a base. Origem: caverna (o telefone que "só liga pra cima").
//
// Contrato: export default function (K, op = {}) → { g, ...peças }; g com a base em y 0, sem traço; a frente (o disco)
// olha para +z.
// op: { cor: '#2b2b30' (preto baquelite; '#b8322a' vermelho, '#e9e2cf' creme), disco: '#e9e2cf', escala: 1 }
// Peças:
//   fone — o grupo do fone (centro no meio do cabo). Repouso: no gancho. Para atender, mova o fone para a mão do
//          personagem (noMundo / maoMundo) e chame espiral(ponta) para o fio acompanhar.
//   gancho() — devolve o fone ao gancho (chame no estado-base de toda ação).
//   espiral([x, y, z]) — refaz o fio em espiral da base até um ponto LOCAL do g (onde a ponta do fone está). Função pura
//          do ponto: pode chamar a cada quadro.
//   tocar(F, f0, dur) — o pulo do telefone tocando (base salta e treme em degraus de 2 quadros); devolve 0..1 de "toque".
//   saida — ponto local [x, y, z] atrás da base de onde sai o fio da parede (para um tubo() até a tomada).
// Medidas (escala 1): base 0,22 × 0,10 × 0,20 m; fone de 0,23 m; topo do fone no gancho em y ≈ 0,15. Num detalhe:
// alvo no centro da base +0,07 em y, dist 0,9 a 1,2, el 10 a 18, fov 30.
export default function telefone(K, op = {}) {
  const { THREE, mundo, formas } = K;
  const { toon } = mundo;
  const { rb, cyl, tubo, sh } = formas;
  const s = op.escala ?? 1;
  const corpo = toon(op.cor || '#2b2b30'), claro = toon(op.disco || '#e9e2cf'), metalMat = toon('#c9c4b8');
  const g = new THREE.Group(), base = new THREE.Group(); g.add(base);
  // a base em cunha: bloco de baixo + bloco inclinado com o disco na frente
  base.add(rb(0.22, 0.05, 0.2, corpo, 0, 0.025, 0, 0.012));
  const cunha = rb(0.19, 0.06, 0.15, corpo, 0, 0.065, -0.012, 0.02); cunha.rotation.x = -0.32; base.add(cunha);
  const disco = new THREE.Group();
  disco.add(cyl(0.058, 0.058, 0.01, claro, 0, 0, 0, 32));
  for (let i = 0; i < 10; i++) { const a = -0.9 + i * 0.47, f = cyl(0.009, 0.009, 0.012, corpo, Math.cos(a) * 0.04, 0.004, Math.sin(a) * 0.04, 12); disco.add(f); }
  disco.add(cyl(0.018, 0.018, 0.012, corpo, 0, 0.003, 0, 16));
  disco.rotation.x = Math.PI / 2 - 0.32 - 0.2; disco.position.set(0, 0.085, 0.052); base.add(disco);
  // o gancho: dois garfos no alto da base
  for (const sx of [-1, 1]) base.add(rb(0.02, 0.04, 0.03, corpo, sx * 0.085, 0.115, -0.04, 0.006));
  // o fone: cabo + bocal + escuta
  const fone = new THREE.Group();
  const cabo = rb(0.15, 0.03, 0.035, corpo, 0, 0, 0, 0.012); fone.add(cabo);
  for (const sx of [-1, 1]) { const c = cyl(0.03, 0.026, 0.035, corpo, sx * 0.09, -0.02, 0, 20); fone.add(c); fone.add(cyl(0.022, 0.022, 0.004, toon('#18181b'), sx * 0.09, -0.039, 0, 16)); }
  g.add(fone);
  const REPOUSO = { p: [0, 0.155, -0.04], r: [Math.PI, 0, 0] };
  const gancho = () => { fone.position.set(...REPOUSO.p); fone.rotation.set(...REPOUSO.r); fone.visible = true; };
  gancho();
  // o fio em espiral (refeito por ponto; geometria trocada só quando o ponto muda)
  const matFio = toon(op.cor || '#2b2b30');
  const fio = sh(new THREE.Mesh(new THREE.BufferGeometry(), matFio)); fio.userData.semTraco = true; g.add(fio);
  let chave = '';
  const espiral = ponta => {
    const k = ponta.map(v => v.toFixed(3)).join(','); if (k === chave) return; chave = k;
    const a = new THREE.Vector3(-0.1, 0.03, 0.02), b = new THREE.Vector3(...ponta), pts = [];
    const n = 90, d = b.clone().sub(a), L = d.length(), u = d.clone().normalize(), v = new THREE.Vector3(0, 1, 0).cross(u).normalize(); if (v.lengthSq() < 0.1) v.set(1, 0, 0);
    const w = u.clone().cross(v).normalize();
    for (let i = 0; i <= n; i++) { const t = i / n, ang = t * Math.PI * 2 * Math.max(6, L * 70), r = 0.008 * Math.sin(Math.PI * Math.min(1, t * 6, (1 - t) * 6) / 2 + 0.0001);
      const sag = Math.sin(Math.PI * t) * Math.min(0.12, L * 0.35);
      pts.push(a.clone().addScaledVector(d, t).addScaledVector(v, Math.cos(ang) * r).addScaledVector(w, Math.sin(ang) * r).add(new THREE.Vector3(0, -sag, 0))); }
    fio.geometry.dispose(); fio.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 240, 0.0028, 5, false);
  };
  espiral([-0.115, 0.135, -0.04]);
  const tocar = (F, f0, dur = 24) => {
    const k = (F - f0) / dur; if (k < 0 || k > 1) { base.position.set(0, 0, 0); base.rotation.set(0, 0, 0); return 0; }
    const deg = Math.floor(F / 2) % 2 ? 1 : -1, amp = Math.sin(Math.PI * k);
    base.position.set(0, 0.012 * amp * (deg > 0 ? 1 : 0.3), 0); base.rotation.set(0, 0, 0.06 * amp * deg);
    return amp;
  };
  g.scale.setScalar(s);
  return { g, base, fone, gancho, espiral, tocar, saida: [-0.1, 0.02, -0.1], REPOUSO };
}
