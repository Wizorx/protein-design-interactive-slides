// 6.3 O campo auxiliar H.
//   campo-h    (3D) esfera uniformemente magnetizada: 1 M e a corrente total J_f + J_b · 2 B em todo o espaço ·
//              3 H = B/μ0 − M em todo o espaço (dentro, oposto a M) · 4 ∇·H ≠ 0: H não é "B com outro nome"
//   ex-6-12    (3D) Problema 6.12 (a): 1 cilindro com M = ks ẑ · 2 J_b = −k φ̂ · 3 K_b = kR φ̂ (soma nula)
//   ex-6-12-b  (3D) Problema 6.12: 1 a amperiana e a corrente envolvida · 2 B = μ0ks ẑ dentro · 3 (b) Ampère
//              para H: H = 0 · 4 B = μ0M, o mesmo resultado
{
const DEG = Eletro.DEG;
const arrow = (M, a, b, color, r = 0.04) => new M.Arrow3D({ start: a, end: b, color, shaftRadius: r, tipRadius: r * 2.6, tipLength: 0.2 });
const ringArrows = (M, R, z, n, color, { sign = 1, len = 0.45, r = 0.03 } = {}) =>
  new M.Group(...Array.from({ length: n }, (_, k) => {
    const f = 2 * Math.PI * k / n, p = [R * Math.cos(f), R * Math.sin(f)], t = [-Math.sin(f) * sign * len / 2, Math.cos(f) * sign * len / 2];
    return arrow(M, [p[0] - t[0], p[1] - t[1], z], [p[0] + t[0], p[1] + t[1], z], color, r);
  }));
const cylZ = (M, R, h, color, opacity) => {
  const c = new M.Cylinder({ radius: R, height: h, color, opacity, center: [0, 0, 0], radialSegments: 48 });
  c.rotate(Math.PI / 2, { axis: [1, 0, 0], aboutPoint: [0, 0, 0] });
  return c;
};
const dense = (c) => c.flatMap((a, k) => { const b = c[(k + 1) % c.length];
  return Array.from({ length: 12 }, (_, i) => a.map((v, j) => v + (b[j] - v) * i / 12)); });

// ---------------------------------------------------------------------------------------------------------
// A sphere of radius SR, M = ẑ uniform (units μ0 = 1): B = (2/3)M inside, the dipole (R³/3)[3(ẑ·r̂)r̂ − ẑ]/r³
// outside; H = B − M: −M/3 inside, = B outside.
const SR = 1.3;
const Bsph = (x, y, z) => {
  const r = Math.hypot(x, y, z);
  if (r < SR) return [0, 0, 2 / 3];
  const c = z / r, k = SR ** 3 / 3 / r ** 3;
  return [k * 3 * c * x / r, k * 3 * c * y / r, k * (3 * c * z / r - 1)];
};
const Hsph = (x, y, z) => (Math.hypot(x, y, z) < SR ? [0, 0, -1 / 3] : Bsph(x, y, z));
const offShell = (x, y, z) => Math.abs(Math.hypot(x, y, z) - SR) < 0.2;

Eletro.slide('campo-h', {
  heading: 'O campo auxiliar H',
  three: { phi: 74 * DEG, theta: -55 * DEG, distance: 11.5 },
  box: [46, 54],
  spin: 0.08,
  legend: [{ key: 'M', tex: '\\mathbf M', color: (P) => P.series[3], from: 1 },
           { key: 'B', tex: '\\mathbf B', color: (P) => P.series[1], from: 2 },
           { key: 'H', tex: '\\mathbf H', color: (P) => P.accent, from: 3 }],
  legendAt: { right: 4.2, top: 16 },
  notes: 'Num material, a corrente total é a livre (a que controlamos) mais a ligada. A lei de Ampère com as duas: '
    + 'passando o rotacional de M para o lado esquerdo, aparece H = B/μ0 − M, cujo rotacional é só a corrente livre. '
    + 'A forma integral: a circulação de H é a corrente livre envolvida. Na esfera magnetizada (sem corrente livre): '
    + 'B é uniforme dentro, (2/3)μ0M, e de dipolo fora; H = B/μ0 − M vale −M/3 dentro: oposto a M! E não é zero, '
    + 'apesar de não haver corrente livre, porque ∇·H = −∇·M ≠ 0 na superfície. Só use Ampère para H com simetria.',
  html: () => `<div class="el-box el-tiny" style="width:42%">${Eletro.steps([
    [1, `Num material a corrente é livre mais ligada, $\\mathbf J=\\mathbf J_f+\\mathbf J_b$, com $\\mathbf J_b=\\nabla\\times\\mathbf M$. Ampère:
      $$\\frac1{\\mu_0}\\nabla\\times\\mathbf B=\\mathbf J_f+\\nabla\\times\\mathbf M$$`, 3],
    [2, `Juntando os rotacionais: $\\nabla\\times\\Big(\\dfrac{\\mathbf B}{\\mu_0}-\\mathbf M\\Big)=\\mathbf J_f$. Definimos
      $$\\mathbf H\\equiv\\frac{1}{\\mu_0}\\mathbf B-\\mathbf M$$`],
    [3, `Então $\\nabla\\times\\mathbf H=\\mathbf J_f$ e, por Stokes, $$\\oint\\mathbf H\\cdot d\\mathbf l=I_{f,\\text{enc}}$$
      Na esfera, $\\mathbf B=\\frac23\\mu_0\\mathbf M$ dentro, logo $\\mathbf H=\\frac23\\mathbf M-\\mathbf M=-\\frac13\\mathbf M$: oposto a $\\mathbf M$.`],
    [4, `Sem corrente livre e mesmo assim $\\mathbf H\\neq0$: o rotacional não basta, pois $\\nabla\\cdot\\mathbf H=-\\nabla\\cdot\\mathbf M\\neq0$
      na superfície. Ampère para $\\mathbf H$ só resolve problemas com simetria.`],
  ])}</div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(74 * DEG, -55 * DEG, 11.5);
    const opt = { box: [-2.85, 2.85, -2.85, 2.85, -2.375, 2.375], step: 0.95, len: 0.45, stop: offShell };
    return {
      sph: new M.Sphere({ radius: SR, color: P.muted, opacity: 0.2, resolution: 40 }),
      M: Eletro.field3D(M, P, () => [0, 0, 1], { box: [-0.6, 0.6, -0.6, 0.6, -0.6, 0.6], step: 0.6, len: 0.36,
        color: P.series[3], stop: (x, y, z) => Math.hypot(x, y, z) > SR - 0.2 }),
      B: Eletro.field3D(M, P, Bsph, { ...opt, color: P.series[1] }),
      H: Eletro.field3D(M, P, Hsph, { ...opt, color: P.accent }),
    };
  },
  steps: [
    (o, { M }) => [Eletro.solidIn(M, o.sph, 0.2), new M.FadeIn(o.M)],
    (o, { M }) => [new M.FadeIn(o.B)],
    (o, { M }) => [new M.FadeOut(o.B), new M.FadeIn(o.H)],
    () => [],
  ],
});

// ---------------------------------------------------------------------------------------------------------
// Problem 6.12: a long cylinder of radius CR (drawn with height CH), M = k s ẑ, no free current.
const CR = 1.2, CH = 4.4;
const inCyl = (x, y, z) => Math.hypot(x, y) < CR - 0.1 && Math.abs(z) < CH / 2;
const cylScene = ({ M, P, scene }) => {
  scene.setCameraOrientation(72 * DEG, -60 * DEG, 11);
  const red = P.series[4];
  const Mfun = (x, y) => [0, 0, Math.hypot(x, y)];
  return {
    cyl: cylZ(M, CR, CH, P.muted, 0.2),
    M: Eletro.field3D(M, P, Mfun, { box: [-0.8, 0.8, -0.8, 0.8, -1.6, 1.6], step: 0.8, len: 0.42, color: P.series[3],
      stop: (x, y, z) => !inCyl(x, y, z) }),
    // J_b = −k φ̂, on a grid offset from M's
    Jb: Eletro.field3D(M, P, (x, y) => { const s = Math.hypot(x, y) || 1; return [y / s, -x / s, 0]; },
      { box: [-0.4, 0.4, -0.4, 0.4, -1.2, 1.2], step: 0.8, len: 0.42, color: P.fg, stop: (x, y, z) => !inCyl(x, y, z) }),
    Kb: new M.Group(...[-1.6, -0.55, 0.55, 1.6].map((z) => ringArrows(M, CR + 0.03, z, 8, red, { len: 0.5 }))),
    loop: new M.TubeFromPoints({ points: dense([[0.6, 0, -0.8], [2.5, 0, -0.8], [2.5, 0, 0.8], [0.6, 0, 0.8]]), radius: 0.025,
      color: P.accent, closed: true }),
    B: Eletro.field3D(M, P, Mfun, { box: [-0.8, 0.8, -0.8, 0.8, -1.2, 1.2], step: 0.8, len: 0.55, radius: 0.03,
      color: P.series[1], stop: (x, y, z) => !inCyl(x, y, z) }),
  };
};
const legend612 = (f) => [
  { key: 'M', tex: '\\mathbf M', color: (P) => P.series[3], from: 1 },
  { key: 'Jb', tex: '\\mathbf J_b', color: (P) => P.fg, from: f[0] },
  { key: 'Kb', tex: '\\mathbf K_b', color: (P) => P.series[4], from: f[1] },
  ...(f[2] ? [{ key: 'loop', tex: '\\text{amperiana}', color: (P) => P.accent, from: f[2] },
    { key: 'B', tex: '\\mathbf B', color: (P) => P.series[1], from: f[3] }] : [])];
const statement = `${Eletro.ex('6.12', 6)}<p class="el-q">Um cilindro infinito de raio $R$ tem magnetização "congelada"
  $\\mathbf M=ks\\,\\hat{\\mathbf z}$ ($k$ constante, $s$ = distância ao eixo); não há corrente livre. Ache $\\mathbf B$ dentro e fora
  (a) pelas correntes ligadas; (b) pela lei de Ampère para $\\mathbf H$.</p>`;

Eletro.slide('ex-6-12', {
  heading: 'Magnetização congelada: correntes ligadas',
  three: { phi: 72 * DEG, theta: -60 * DEG, distance: 11 },
  box: [44, 56],
  spin: 0.08,
  legend: legend612([2, 3]),
  legendAt: { right: 4.2, top: 16 },
  notes: 'Problema 6.12, item (a), primeira parte. M aponta ao longo do eixo e cresce com s (cor mais forte perto da '
    + 'borda). Em cilíndricas, o rotacional de M_z(s) ẑ é −dM_z/ds φ̂: J_b = −k φ̂, uniforme, circulando no sentido '
    + 'oposto. Na superfície, K_b = M × ŝ = kR φ̂. Por unidade de comprimento, a corrente ligada total é kR − kR = 0, '
    + 'como deve ser.',
  html: () => `<div class="el-box el-tiny" style="width:39%">${statement}${Eletro.steps([
    [1, `$\\mathbf M$ cresce com $s$: a cor das setas verdes é mais forte perto da borda.`],
    [2, `Em cilíndricas, para $\\mathbf M=M_z(s)\\hat{\\mathbf z}$: $\\nabla\\times\\mathbf M=-\\dfrac{dM_z}{ds}\\hat{\\phi}$, então
      $$\\mathbf J_b=-k\\,\\hat{\\phi}$$`],
    [3, `Na superfície, $\\hat{\\mathbf n}=\\hat{\\mathbf s}$: $\\mathbf K_b=kR\\,\\hat{\\mathbf z}\\times\\hat{\\mathbf s}=kR\\,\\hat{\\phi}$.
      Por unidade de comprimento: $kR+\\int_0^R(-k)\\,ds=0$. Corrente ligada total nula.`],
  ])}</div>`,
  build: cylScene,
  steps: [
    (o, { M }) => [Eletro.solidIn(M, o.cyl, 0.2), new M.FadeIn(o.M)],
    (o, { M }) => [new M.FadeIn(o.Jb)],
    (o, { M }) => [new M.FadeIn(o.Kb)],
  ],
});

Eletro.slide('ex-6-12-b', {
  heading: 'Magnetização congelada: B e H',
  three: { phi: 72 * DEG, theta: -60 * DEG, distance: 11 },
  box: [44, 56],
  spin: 0.08,
  legend: legend612([1, 1, 1, 2]),
  legendAt: { right: 4.2, top: 16 },
  notes: 'Continuação do 6.12. (a) As correntes ligadas formam solenoides encaixados: fora, B = 0. Amperiana '
    + 'retangular com um lado à distância s do eixo e outro fora: envolve K_b l e a parte de J_b entre s e R, '
    + 'kRl − k(R − s)l = ksl. Logo B = μ0 k s ẑ dentro. (b) Sem corrente livre, a circulação de H é nula no mesmo '
    + 'retângulo; fora H = 0 (B = 0 e M = 0), logo H = 0 dentro também. Então B = μ0 M = μ0 k s ẑ: o mesmo resultado, '
    + 'muito mais rápido. Aqui Ampère para H funciona porque há simetria (∇·M = 0).',
  html: () => `<div class="el-box el-tiny" style="width:41%">${Eletro.ex('6.12', 6)}${Eletro.steps([
    [1, `(a) As correntes ligadas são solenoides encaixados: fora, $B=0$. A amperiana de altura $l$ vai de $s$ até fora e envolve
      $$I_{\\text{enc}}=K_bl+\\int_s^R(-k)\\,l\\,ds'=kRl-k(R-s)l=ksl$$`],
    [2, `$Bl=\\mu_0ksl$, logo $$\\mathbf B=\\mu_0ks\\,\\hat{\\mathbf z}\\ \\ (s<R),\\qquad \\mathbf B=0\\ \\ (s>R)$$`],
    [3, `(b) Não há corrente livre: no mesmo retângulo $\\oint\\mathbf H\\cdot d\\mathbf l=I_{f,\\text{enc}}=0$. Fora,
      $\\mathbf H=0$ ($\\mathbf B=0$ e $\\mathbf M=0$), logo $\\mathbf H=0$ também dentro.`],
    [4, `$\\mathbf B=\\mu_0(\\mathbf H+\\mathbf M)=\\mu_0\\mathbf M=\\mu_0ks\\,\\hat{\\mathbf z}$: o mesmo resultado, em uma linha.`],
  ])}</div>`,
  build: cylScene,
  steps: [
    (o, { M }) => [Eletro.solidIn(M, o.cyl, 0.2), new M.FadeIn(o.M), new M.FadeIn(o.Jb), new M.FadeIn(o.Kb), new M.FadeIn(o.loop)],
    (o, { M }) => [new M.FadeIn(o.B)],
    () => [],
    () => [],
  ],
});
}
