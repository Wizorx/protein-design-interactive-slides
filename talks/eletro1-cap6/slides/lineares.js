// 6.4 Meios lineares e não lineares.
//   lineares   (3D) solenoide com núcleo linear: 1 H = nI (só corrente livre) · 2 M = χ_m H · 3 B = μ0(1+χ_m)H = μH ·
//              4 as correntes ligadas K_b, que reforçam as espiras
//   histerese  (2D) ferromagnetismo: 1 eixos e domínios · 2 curva inicial até a saturação · 3 H = 0: remanência ·
//              4 campo coercivo e saturação oposta · 5 volta: o laço de histerese
//   ex-6-17    (3D) Problema 6.17: 1 o fio e a amperiana para H · 2 H dentro · 3 H fora · 4 B = μH
//   ex-6-17-b  (3D) Problema 6.17: 1 M = χ_m H · 2 J_b = χ_m J_f · 3 K_b na superfície · 4 corrente ligada total nula
{
const DEG = Eletro.DEG;
const arrow = (M, a, b, color, r = 0.04) => new M.Arrow3D({ start: a, end: b, color, shaftRadius: r, tipRadius: r * 2.6, tipLength: 0.2 });
const cylZ = (M, R, h, color, opacity) => {
  const c = new M.Cylinder({ radius: R, height: h, color, opacity, center: [0, 0, 0], radialSegments: 48 });
  c.rotate(Math.PI / 2, { axis: [1, 0, 0], aboutPoint: [0, 0, 0] });
  return c;
};

// ---------------------------------------------------------------------------------------------------------
// A solenoid (radius SR, from z = −SH/2 to SH/2) around a core of linear material (radius CR). Inside, H = nI ẑ,
// M = χ H, B = μ0(1 + χ)H, all uniform and parallel: each drawn on its own sublattice of points.
const SR = 1.35, SH = 4.2, CR = 1.1, TURNS = 11;
const inCore = (x, y, z) => Math.hypot(x, y) < CR - 0.15;
const core = (M, P, z0, color, len = 0.38) => Eletro.field3D(M, P, () => [0, 0, 1],
  { box: [-0.5, 0.5, -0.5, 0.5, z0, z0 + 2.4], step: 0.5, len, color, stop: (x, y, z) => !inCore(x, y, z) || (x === 0 && y === 0) });

Eletro.slide('lineares', {
  heading: 'Meios lineares',
  three: { phi: 72 * DEG, theta: -58 * DEG, distance: 11 },
  box: [44, 56],
  spin: 0.08,
  legend: [{ key: 'coil', tex: 'I', color: (P) => P.series[4], from: 1, label: 'corrente livre' },
           { key: 'H', tex: '\\mathbf H', color: (P) => P.accent, from: 1 },
           { key: 'M', tex: '\\mathbf M', color: (P) => P.series[3], from: 2 },
           { key: 'B', tex: '\\mathbf B', color: (P) => P.series[1], from: 3 },
           { key: 'Kb', tex: '\\mathbf K_b', color: (P) => P.fg, from: 4 }],
  legendAt: { right: 4.2, top: 16 },
  notes: 'Num solenoide, H vem só da corrente livre: Ampère para H dá H = nI, com ou sem núcleo. Na maioria dos '
    + 'materiais (não ferromagnéticos), M é proporcional a H: M = χ_m H, com χ_m adimensional, positiva para '
    + 'paramagnetos (~10⁻⁵ a 10⁻³) e negativa para diamagnetos (~ −10⁻⁵). Então B = μ0(H + M) = μ0(1 + χ_m)H = μH. '
    + 'As correntes ligadas na superfície do núcleo, K_b = M × n̂ = χ_m nI φ̂, somam-se às espiras: é por isso que B '
    + 'aumenta pelo fator 1 + χ_m. No volume, J_b = χ_m J_f, que é zero dentro do núcleo.',
  html: () => `<div class="el-box el-tiny" style="width:41%">${Eletro.steps([
    [1, `Solenoide com $n$ espiras por comprimento e corrente livre $I$. Ampère para $\\mathbf H$ num retângulo de altura $l$:
      $Hl=nIl$, logo $\\mathbf H=nI\\,\\hat{\\mathbf z}$ dentro, com ou sem núcleo.`],
    [2, `Num meio <b>linear</b>, a magnetização é proporcional a $\\mathbf H$: $$\\mathbf M=\\chi_m\\mathbf H$$
      $\\chi_m$ (suscetibilidade) é adimensional: $\\sim10^{-5}$ a $10^{-3}$ nos paramagnetos, negativa ($\\sim-10^{-5}$) nos diamagnetos.`],
    [3, `Então $$\\mathbf B=\\mu_0(\\mathbf H+\\mathbf M)=\\mu_0(1+\\chi_m)\\mathbf H\\equiv\\mu\\mathbf H$$
      com a permeabilidade $\\mu=\\mu_0(1+\\chi_m)$. Aqui $B=\\mu nI$.`],
    [4, `De onde vem o fator $1+\\chi_m$: a corrente ligada $\\mathbf K_b=\\mathbf M\\times\\hat{\\mathbf s}=\\chi_m nI\\,\\hat{\\phi}$
      soma-se às espiras. No volume, $\\mathbf J_b=\\nabla\\times\\mathbf M=\\chi_m\\nabla\\times\\mathbf H=\\chi_m\\mathbf J_f$.`],
  ])}</div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(72 * DEG, -58 * DEG, 11);
    const N = 440, helix = Array.from({ length: N + 1 }, (_, k) => {
      const t = k / N, f = 2 * Math.PI * TURNS * t;
      return [SR * Math.cos(f), SR * Math.sin(f), -SH / 2 + SH * t];
    });
    // the current direction: counter-clockwise from +z, so H points up
    const dirs = [0, 1, 2, 3].map((k) => {
      const f = Math.PI / 2 * k + 0.3, p = [SR * Math.cos(f), SR * Math.sin(f)], t = [-Math.sin(f) * 0.3, Math.cos(f) * 0.3];
      return arrow(M, [p[0] - t[0], p[1] - t[1], SH / 2 + 0.25], [p[0] + t[0], p[1] + t[1], SH / 2 + 0.25], P.series[4], 0.035);
    });
    const Kb = new M.Group();
    for (const z of [-1.4, 0, 1.4]) for (let k = 0; k < 8; k++) {
      const f = 2 * Math.PI * k / 8 + 0.2, p = [(CR + 0.03) * Math.cos(f), (CR + 0.03) * Math.sin(f)], t = [-Math.sin(f) * 0.22, Math.cos(f) * 0.22];
      Kb.add(arrow(M, [p[0] - t[0], p[1] - t[1], z], [p[0] + t[0], p[1] + t[1], z], P.fg, 0.03));
    }
    return {
      coil: new M.Group(new M.TubeFromPoints({ points: helix, radius: 0.03, color: P.series[4] }), ...dirs),
      core: cylZ(M, CR, SH - 0.2, P.muted, 0.22),
      H: core(M, P, -1.8, P.accent),
      M: core(M, P, -1.4, P.series[3]),
      B: core(M, P, -1.0, P.series[1], 0.46),
      Kb,
    };
  },
  steps: [
    (o, { M }) => [new M.FadeIn(o.coil), new M.FadeIn(o.H)],
    (o, { M }) => [Eletro.solidIn(M, o.core, 0.22), new M.FadeIn(o.M)],
    (o, { M }) => [new M.FadeIn(o.B)],
    (o, { M }) => [new M.FadeIn(o.Kb)],
  ],
});

// ---------------------------------------------------------------------------------------------------------
// The hysteresis loop of a ferromagnet, M/Ms against H (arbitrary units): branches tanh((H ± HC)/A), the
// initial curve tanh(H/0.9).
const HC = 0.8, A = 0.6, HMAX = 3;
const down = (h) => Math.tanh((h + HC) / A), up = (h) => Math.tanh((h - HC) / A), virgin = (h) => Math.tanh(h / 0.9);

Eletro.slide('histerese', {
  heading: 'Ferromagnetismo e histerese',
  notes: 'Nos ferromagnetos (ferro, níquel, cobalto) os dipolos vizinhos se alinham espontaneamente, em domínios. Sem '
    + 'campo, os domínios apontam ao acaso. Ao aplicar H (corrente numa bobina em volta), os domínios alinhados '
    + 'crescem: a curva inicial, até a saturação. Desligando a corrente, M não volta a zero: magnetização remanente, '
    + 'um ímã permanente. É preciso um H oposto (campo coercivo) para zerar M. A relação entre M e H não é linear nem '
    + 'unívoca: depende da história. A área do laço é a energia dissipada por ciclo. Acima da temperatura de Curie '
    + '(770 °C para o ferro) o alinhamento espontâneo some e o material vira paramagneto.',
  html: () => `<div class="el-box el-tiny" style="width:40%">${Eletro.steps([
    [1, `<b>Ferromagnetos</b> (ferro, níquel, cobalto): dipolos vizinhos se alinham espontaneamente em <b>domínios</b>.
      Sem campo, os domínios apontam ao acaso e $\\mathbf M=0$. Aqui $\\mathbf M$ <b>não</b> é $\\chi_m\\mathbf H$.`],
    [2, `Aumentando $H$ (corrente numa bobina), os domínios alinhados com o campo crescem: a curva inicial sobe até a
      <b>saturação</b> $M_s$, todos alinhados.`],
    [3, `Desligando ($H=0$), os domínios não voltam: sobra a magnetização <b>remanente</b> $M_r$. É um ímã permanente.`],
    [4, `Para zerar $M$ é preciso um campo oposto, o <b>campo coercivo</b> $-H_c$; mais negativo, satura em $-M_s$.`],
    [5, `Voltando a $H>0$, o caminho é outro: o <b>laço de histerese</b>. $M$ depende da história; a área do laço é a energia
      dissipada por ciclo. Acima da temperatura de Curie, o material vira paramagneto.`],
  ])}</div>`,
  build: ({ M, P }) => {
    const axes = new M.Axes({ xRange: [-3, 3, 1], yRange: [-1.25, 1.25, 0.5], xLength: 7.2, yLength: 5.4, color: P.muted }).moveTo([3.7, -0.75, 0]);
    const path = (f, a, b, color, w = 4.5) => new M.ParametricFunction({ func: (t) => [a + (b - a) * t, f(a + (b - a) * t)],
      tRange: [0, 1], numSamples: 120, axes, color, strokeWidth: w });
    const gold = P.series[1], blue = P.accent;
    return {
      axes,
      xl: Eletro.tex(M, 'H', axes.c2p(2.85, -0.18), P.muted, 32, { bg: false }),
      yl: Eletro.tex(M, 'M', axes.c2p(0.25, 1.2), P.muted, 32, { bg: false }),
      dot: new M.Dot({ point: axes.c2p(0, 0), radius: 0.09, color: P.series[4] }),
      v: path(virgin, 0, HMAX, P.muted, 3.5),
      ms: Eletro.tex(M, 'M_s', axes.c2p(2.6, 1.15), P.muted, 30, { bg: false }),
      d1: path(down, HMAX, 0, gold),
      mr: new M.Dot({ point: axes.c2p(0, down(0)), radius: 0.07, color: gold }),
      mrL: Eletro.tex(M, 'M_r', axes.c2p(-0.45, down(0) + 0.08), gold, 30),
      d2: path(down, 0, -HMAX, gold),
      hc: new M.Dot({ point: axes.c2p(-HC, 0), radius: 0.07, color: gold }),
      hcL: Eletro.tex(M, '-H_c', axes.c2p(-1.25, 0.16), gold, 30),
      u: path(up, -HMAX, HMAX, blue),
    };
  },
  steps: [
    (o, { M }) => [new M.Create(o.axes), new M.FadeIn(o.xl), new M.FadeIn(o.yl), new M.FadeIn(o.dot)],
    (o, { M }) => [new M.Create(o.v, { duration: 1.6 }), new M.MoveAlongPath(o.dot, { path: o.v, duration: 1.6 }), new M.FadeIn(o.ms)],
    (o, { M }) => [new M.Create(o.d1, { duration: 1.4 }), new M.MoveAlongPath(o.dot, { path: o.d1, duration: 1.4 }),
      new M.FadeIn(o.mr), new M.FadeIn(o.mrL)],
    (o, { M }) => [new M.Create(o.d2, { duration: 1.4 }), new M.MoveAlongPath(o.dot, { path: o.d2, duration: 1.4 }),
      new M.FadeIn(o.hc), new M.FadeIn(o.hcL)],
    (o, { M }) => [new M.Create(o.u, { duration: 2.2 }), new M.MoveAlongPath(o.dot, { path: o.u, duration: 2.2 })],
  ],
});

// ---------------------------------------------------------------------------------------------------------
// Problem 6.17: a wire of radius WA of linear material (drawn with χ_m = 1 so B inside is visibly 2μ0H), uniform
// free current I along z. H = I s/(2π a²) φ̂ inside, I/(2π s) φ̂ outside.
const WA = 1.05, WH = 4.4, CHI = 1;
const phi = (x, y, m) => { const s = Math.hypot(x, y) || 1; return [-y / s * m, x / s * m, 0]; };
const Hw = (x, y) => { const s = Math.hypot(x, y); return phi(x, y, s < WA ? s / WA ** 2 : 1 / s); };
const Bw = (x, y) => { const s = Math.hypot(x, y); return phi(x, y, s < WA ? (1 + CHI) * s / WA ** 2 : 1 / s); };
const insideW = (x, y, z) => Math.hypot(x, y) < WA - 0.15 && Math.hypot(x, y) > 0.1;
const outsideW = (x, y, z) => Math.hypot(x, y) > WA + 0.15;
const wireScene = ({ M, P, scene }) => {
  scene.setCameraOrientation(70 * DEG, -60 * DEG, 11.5);
  const ref = 1 / WA;                       // colour scale: |H| at the surface
  const fin = (F, z0, color, extra = {}) => Eletro.field3D(M, P, F, { box: [-0.5, 0.5, -0.5, 0.5, z0, z0 + 3], step: 0.5, len: 0.36,
    color, ref, stop: (x, y, z) => !insideW(x, y, z), ...extra });
  const fout = (F, z0, color) => Eletro.field3D(M, P, F, { box: [-2.85, 2.85, -2.85, 2.85, z0, z0 + 2.85], step: 0.95, len: 0.42,
    color, ref, stop: (x, y, z) => !outsideW(x, y, z) });
  const Kb = new M.Group();
  for (let k = 0; k < 10; k++) {
    const f = 2 * Math.PI * k / 10, p = [(WA + 0.03) * Math.cos(f), (WA + 0.03) * Math.sin(f)];
    for (const z of [-1.2, 0.9]) Kb.add(arrow(M, [p[0], p[1], z + 0.3], [p[0], p[1], z - 0.3], P.series[4], 0.03));
  }
  return {
    wire: cylZ(M, WA, WH, P.muted, 0.22),
    I: arrow(M, [0, 0, -1.6], [0, 0, 1.8], P.fg, 0.05),
    Hin: fin(Hw, -1.5, P.accent), Hout: fout(Hw, -1.9, P.accent),
    Bin: fin(Bw, -1.25, P.series[1]), Bout: fout(Bw, -1.425, P.series[1]),
    Min: fin(Hw, -1.25, P.series[3]),
    Jb: Eletro.field3D(M, P, () => [0, 0, 1], { box: [-0.5, 0.5, -0.5, 0.5, -1.5, 1.5], step: 0.5, len: 0.4, radius: 0.028, color: P.series[1],
      stop: (x, y, z) => !insideW(x, y, z) }),
    Kb,
  };
};

Eletro.slide('ex-6-17', {
  heading: 'Fio de material linear: H e B',
  three: { phi: 70 * DEG, theta: -60 * DEG, distance: 11.5 },
  box: [44, 56],
  spin: 0.08,
  legend: [{ key: 'I', tex: 'I', color: (P) => P.fg, from: 1, label: 'corrente livre' },
           { key: 'Hin', tex: '\\mathbf H', color: (P) => P.accent, from: 2, label: 'dentro' },
           { key: 'Hout', tex: '\\mathbf H', color: (P) => P.accent, from: 3, label: 'fora' },
           { key: 'Bin', tex: '\\mathbf B', color: (P) => P.series[1], from: 4, label: 'dentro' },
           { key: 'Bout', tex: '\\mathbf B', color: (P) => P.series[1], from: 4, label: 'fora' }],
  legendAt: { right: 4.2, top: 16 },
  notes: 'Problema 6.17. A corrente livre I é uniforme no fio de raio a, feito de um material linear de suscetibilidade '
    + 'χ_m. Por simetria, H é azimutal e só depende de s, e a lei de Ampère para H usa só a corrente livre: dentro, a '
    + 'amperiana envolve I s²/a²; fora, toda a corrente. Dentro, B = μH com μ = μ0(1 + χ_m); fora, o material não '
    + 'está lá: B = μ0 H. Na figura, χ_m = 1 para que o salto de B na superfície seja visível (na prática χ_m é '
    + 'minúsculo).',
  html: () => `<div class="el-box el-tiny" style="width:41%">${Eletro.ex('6.17', 6)}
    <p class="el-q">Uma corrente $I$ percorre um fio longo de raio $a$, feito de material linear de suscetibilidade $\\chi_m$,
    distribuída uniformemente. Ache o campo magnético a uma distância $s$ do eixo e todas as correntes ligadas.</p>${Eletro.steps([
    [1, `Simetria: $\\mathbf H=H(s)\\,\\hat{\\phi}$. Ampère para $\\mathbf H$ só vê corrente livre: $H\\,2\\pi s=I_{f,\\text{enc}}$.`, 3],
    [2, `Dentro, a amperiana envolve a fração $s^2/a^2$ de $I$: $$H\\,2\\pi s=I\\frac{s^2}{a^2}\\;\\Rightarrow\\;\\mathbf H=\\frac{Is}{2\\pi a^2}\\,\\hat{\\phi}$$`],
    [3, `Fora, envolve toda a corrente: $$\\mathbf H=\\frac{I}{2\\pi s}\\,\\hat{\\phi}\\qquad (s>a)$$`],
    [4, `Dentro, $\\mathbf B=\\mu\\mathbf H$; fora, $\\mathbf B=\\mu_0\\mathbf H$:
      $$\\mathbf B=\\frac{\\mu_0(1+\\chi_m)Is}{2\\pi a^2}\\hat{\\phi}\\ \\ (s<a)$$ $$\\mathbf B=\\frac{\\mu_0I}{2\\pi s}\\hat{\\phi}\\ \\ (s>a)$$`],
  ])}</div>`,
  build: wireScene,
  steps: [
    (o, { M }) => [Eletro.solidIn(M, o.wire, 0.22), new M.FadeIn(o.I)],
    (o, { M }) => [new M.FadeIn(o.Hin)],
    (o, { M }) => [new M.FadeIn(o.Hout)],
    (o, { M }) => [new M.FadeIn(o.Bin), new M.FadeIn(o.Bout)],
  ],
});

Eletro.slide('ex-6-17-b', {
  heading: 'Fio de material linear: correntes ligadas',
  three: { phi: 70 * DEG, theta: -60 * DEG, distance: 11.5 },
  box: [44, 56],
  spin: 0.08,
  legend: [{ key: 'I', tex: 'I', color: (P) => P.fg, from: 1, label: 'corrente livre' },
           { key: 'Min', tex: '\\mathbf M', color: (P) => P.series[3], from: 1 },
           { key: 'Jb', tex: '\\mathbf J_b', color: (P) => P.series[1], from: 2 },
           { key: 'Kb', tex: '\\mathbf K_b', color: (P) => P.series[4], from: 3 }],
  legendAt: { right: 4.2, top: 16 },
  notes: 'Continuação do 6.17. M = χ_m H só dentro do fio. A corrente ligada de volume: ∇ × M = χ_m ∇ × H = χ_m J_f, '
    + 'paralela à corrente livre (o mesmo vem do rotacional em cilíndricas). Na superfície, K_b = M × ŝ: φ̂ × ŝ = −ẑ, '
    + 'contrária. Somando, χ_m I − χ_m I = 0: a corrente ligada total é zero, como deve ser (as correntes ligadas '
    + 'só redistribuem a corrente). Por isso, fora do fio, B é o mesmo que sem material.',
  html: () => `<div class="el-box el-tiny" style="width:41%">${Eletro.ex('6.17', 6)}${Eletro.steps([
    [1, `Dentro do fio: $$\\mathbf M=\\chi_m\\mathbf H=\\frac{\\chi_m Is}{2\\pi a^2}\\,\\hat{\\phi}$$ Fora não há material: $\\mathbf M=0$.`],
    [2, `Volume: $\\mathbf J_b=\\nabla\\times\\mathbf M=\\dfrac1s\\dfrac{d}{ds}\\Big(s\\,\\dfrac{\\chi_mIs}{2\\pi a^2}\\Big)\\hat{\\mathbf z}$, ou seja
      $$\\mathbf J_b=\\frac{\\chi_mI}{\\pi a^2}\\,\\hat{\\mathbf z}=\\chi_m\\mathbf J_f$$`],
    [3, `Superfície ($\\hat{\\mathbf n}=\\hat{\\mathbf s}$, $\\hat{\\phi}\\times\\hat{\\mathbf s}=-\\hat{\\mathbf z}$):
      $$\\mathbf K_b=\\mathbf M(a)\\times\\hat{\\mathbf s}=-\\frac{\\chi_mI}{2\\pi a}\\,\\hat{\\mathbf z}$$`],
    [4, `Total: $J_b\\,\\pi a^2+K_b\\,2\\pi a=\\chi_mI-\\chi_mI=0$. A corrente ligada líquida é nula: por isso, fora do fio,
      $\\mathbf B$ é o mesmo que sem o material.`],
  ])}</div>`,
  build: wireScene,
  steps: [
    (o, { M }) => [Eletro.solidIn(M, o.wire, 0.22), new M.FadeIn(o.I), new M.FadeIn(o.Min)],
    (o, { M }) => [new M.FadeIn(o.Jb)],
    (o, { M }) => [new M.FadeIn(o.Kb)],
    () => [],
  ],
});
}
