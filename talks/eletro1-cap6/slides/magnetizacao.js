// 6.1 Magnetização.
//   torque        (3D) 1 espira quadrada inclinada em B uniforme, com seu momento m · 2 as forças nos lados
//                 (binário) e o torque N = m × B · 3 a espira gira até m ficar paralelo a B (N = 0)
//   para-dia      (3D) 1 bloco com dipolos ao acaso (M = 0) · 2 B liga: os dipolos se alinham · 3 a
//                 magnetização M (campo dentro do bloco)
//   forca-dipolo  (3D) 1 B não uniforme sobre o paramagneto · 2 F = ∇(m · B), puxado para o campo forte ·
//                 3 diamagnetismo: M e F invertidos
//   ex-6-3        (3D) Problema 6.3, montagem: 1 m1 e seu campo B1 em todo o espaço · 2 B1 no eixo · 3 m2 no
//                 eixo e B1 desenhado em m2
//   ex-6-3-forca  (3D) Problema 6.3, a força: 1 F = ∇(m2 · B1) · 2 derivada no eixo · 3 F desenhada em m2 ·
//                 4 o resultado: atrativa, ∝ 1/r⁴
{
const DEG = Eletro.DEG;

// dipole field (units μ0/4π = 1) of a moment m at point c: [3(m·r̂)r̂ − m]/r³
const dipole = (m, c = [0, 0, 0]) => (x, y, z) => {
  const d = [x - c[0], y - c[1], z - c[2]], r = Math.hypot(...d) || 1e-9, md = (m[0] * d[0] + m[1] * d[1] + m[2] * d[2]) / r;
  return [0, 1, 2].map((i) => (3 * md * d[i] / r - m[i]) / r ** 3);
};
const arrow = (M, a, b, color, r = 0.05) => new M.Arrow3D({ start: a, end: b, color, shaftRadius: r, tipRadius: r * 2.6, tipLength: 0.24 });

// ---------------------------------------------------------------------------------------------------------
// A square loop (side 2) tilted by ALPHA about the x axis, in a uniform B = B ẑ. Its normal is
// n = (0, −sin α, cos α); N = m × B points along −x and turning the loop by −α about x aligns m with B.
// The sides parallel to x feel F = I dl × B = ±ŷ (the couple); the other two sides' forces cancel.
const ALPHA = 50 * DEG, CA = Math.cos(ALPHA), SA = Math.sin(ALPHA);
const tilt = ([u, v]) => [u, v * CA, v * SA];

Eletro.slide('torque', {
  heading: 'Um dipolo magnético num campo uniforme',
  three: { phi: 70 * DEG, theta: -30 * DEG, distance: 12 },
  box: [0, 56],
  legend: [{ key: 'B', tex: '\\mathbf B', color: (P) => P.series[1], from: 1, label: 'campo externo' },
           { key: 'loop', tex: '\\mathbf m', color: (P) => P.accent, from: 1, label: 'espira e momento' },
           { key: 'forces', tex: '\\mathbf F', color: (P) => P.series[4], from: 2, label: 'forças nos lados' },
           { key: 'torque', tex: '\\mathbf N', color: (P) => P.series[3], from: 2, label: 'torque' }],
  legendAt: { left: 4.2, top: 16 },
  notes: 'Uma espira de corrente é um dipolo magnético, m = I a. Num campo uniforme a força total é zero, porque a '
    + 'integral de dl numa curva fechada é zero. Mas as forças nos dois lados perpendiculares a B formam um binário: '
    + 'N = a F sen θ = I ab B sen θ = m B sen θ, ou N = m × B. O torque gira m para a direção de B; quando m fica '
    + 'paralelo a B, o torque some. É assim que os spins dos elétrons tendem a se alinhar: paramagnetismo.',
  html: () => `<div class="el-box el-right el-tiny" style="width:41%">${Eletro.steps([
    [1, `<b>Espira = dipolo.</b> Corrente $I$, área vetorial $\\mathbf a$: momento $\\mathbf m=I\\mathbf a$
      (regra da mão direita). Em $\\mathbf B$ uniforme a força total é nula:
      $$\\mathbf F=I\\oint d\\mathbf l\\times\\mathbf B=I\\Big(\\oint d\\mathbf l\\Big)\\times\\mathbf B=0$$`],
    [2, `<b>O binário.</b> Nos dois lados de comprimento $b$ perpendiculares a $\\mathbf B$: forças opostas $F=IbB$, com braço
      $a\\sin\\theta$ ($\\theta$ entre $\\mathbf m$ e $\\mathbf B$); nos outros dois lados elas se cancelam.
      $$N=aF\\sin\\theta=I(ab)B\\sin\\theta=mB\\sin\\theta$$
      $$\\Rightarrow\\quad\\mathbf N=\\mathbf m\\times\\mathbf B$$`],
    [3, `<b>Alinhamento.</b> $\\mathbf N$ gira $\\mathbf m$ em direção a $\\mathbf B$; em $\\theta=0$, $\\mathbf N=0$
      <span class="el-why">(a energia $U=-\\mathbf m\\cdot\\mathbf B$ é mínima)</span>. Os spins dos elétrons fazem o mesmo:
      origem do <b>paramagnetismo</b>.`],
  ])}</div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(70 * DEG, -30 * DEG, 12);
    const red = P.series[4];
    const corners = [[1, -1], [1, 1], [-1, 1], [-1, -1]];
    const pts = [];
    for (let k = 0; k < 4; k++) {                 // walk the square counter-clockwise (seen from +n)
      const [a, b] = [corners[k], corners[(k + 1) % 4]];
      for (let t = 0; t < 1; t += 0.25) pts.push(tilt([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]));
    }
    // short arrows along the current, at the middle of each side
    const cur = corners.map((a, k) => {
      const b = corners[(k + 1) % 4], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d = [(b[0] - a[0]) * 0.2, (b[1] - a[1]) * 0.2];
      return arrow(M, tilt([m[0] - d[0], m[1] - d[1]]), tilt([m[0] + d[0], m[1] + d[1]]), red, 0.035);
    });
    const nrm = [0, -SA, CA];
    return {
      B: Eletro.field3D(M, P, () => [0, 0, 1], { box: [-3, 3, -3, 3, -2.4, 2.4], step: 1, color: P.series[1], len: 0.55,
        stop: (x, y, z) => Math.abs(x) < 1.4 && Math.abs(y) < 1.4 && Math.abs(z) < 1.4 }),
      loop: new M.Group(new M.TubeFromPoints({ points: pts, radius: 0.05, color: red, closed: true }), ...cur,
        arrow(M, [0, 0, 0], nrm.map((c) => 1.8 * c), P.accent, 0.06)),
      // the couple, drawn at the middles of the two sides parallel to x (where it acts): F ∝ ±ŷ
      forces: new M.Group(arrow(M, tilt([0, 1]), [0, CA + 1.1, SA], red, 0.045),
        arrow(M, tilt([0, -1]), [0, -CA - 1.1, -SA], red, 0.045)),
      torque: arrow(M, [0, 0, 0], [-1.9, 0, 0], P.series[3], 0.06),
    };
  },
  steps: [
    (o, { M }) => [new M.FadeIn(o.B), new M.FadeIn(o.loop)],
    (o, { M }) => [new M.FadeIn(o.forces), new M.FadeIn(o.torque)],
    (o, { M }) => [new M.FadeOut(o.forces), new M.FadeOut(o.torque),
      new M.Rotate(o.loop, { angle: -ALPHA, axis: [1, 0, 0], aboutPoint: [0, 0, 0], duration: 2 })],
  ],
});

// ---------------------------------------------------------------------------------------------------------
// A block of material (3 × 3 × 2) with 3 × 3 × 2 atomic dipoles. Uniform B along z; then a non-uniform B: the
// field of a strong dipole far below (z = −5.5), stronger at the bottom of the block.
const BW = 3, BD = 2;
const atoms = [];
for (const x of [-1, 0, 1]) for (const y of [-1, 0, 1]) for (const z of [-0.5, 0.5]) atoms.push([x, y, z]);
const inBlock = (x, y, z) => Math.abs(x) < BW / 2 + 0.2 && Math.abs(y) < BW / 2 + 0.2 && Math.abs(z) < BD / 2 + 0.2;
const inside = (x, y, z) => Math.abs(x) <= BW / 2 && Math.abs(y) <= BW / 2 && Math.abs(z) <= BD / 2;
const Bfar = dipole([0, 0, 1], [0, 0, -5.5]);
const blockScene = ({ M, P, scene }) => {
  scene.setCameraOrientation(68 * DEG, -40 * DEG, 12.5);
  const atom = (p, d) => arrow(M, p.map((c, i) => c - 0.3 * d[i]), p.map((c, i) => c + 0.3 * d[i]), P.accent, 0.04);
  const rnd = atoms.map((p, k) => {          // fixed "random" directions on the unit sphere
    const u = (Math.sin(12.9898 * k + 4.1) * 43758.5453) % 1, v = (Math.sin(78.233 * k + 1.7) * 12345.678) % 1;
    const th = Math.acos(2 * Math.abs(u) - 1), ph = 2 * Math.PI * Math.abs(v);
    return [Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th)];
  });
  const inner = { box: [-1.2, 1.2, -1.2, 1.2, -0.6, 0.6], step: 0.6, len: 0.4, color: P.series[3], stop: (x, y, z) => !inside(x, y, z) };
  const outer = { box: [-3, 3, -3, 3, -2.4, 2.4], step: 1, color: P.series[1], len: 0.5, stop: inBlock };
  return {
    block: new M.Box3D({ width: BW, height: BW, depth: BD, center: [0, 0, 0], color: P.muted, opacity: 0.18 }),
    random: new M.Group(...atoms.map((p, k) => atom(p, rnd[k]))),
    aligned: new M.Group(...atoms.map((p) => atom(p, [0, 0, 1]))),
    B: Eletro.field3D(M, P, () => [0, 0, 1], outer),
    Bn: Eletro.field3D(M, P, Bfar, outer),
    Mp: Eletro.field3D(M, P, () => [0, 0, 1], inner),
    Md: Eletro.field3D(M, P, () => [0, 0, -1], inner),
    // the net force acts on the block as a whole: drawn at its centre
    F: arrow(M, [0, 0, 0], [0, 0, -1.6], P.series[4], 0.07),
    Fd: arrow(M, [0, 0, 0], [0, 0, 1.6], P.series[4], 0.07),
  };
};

Eletro.slide('para-dia', {
  heading: 'Paramagnetismo e a magnetização',
  three: { phi: 68 * DEG, theta: -40 * DEG, distance: 12.5 },
  box: [44, 56],
  legend: [{ key: 'random', tex: '\\mathbf m', color: (P) => P.accent, from: 1, label: 'átomos' },
           { key: 'B', tex: '\\mathbf B', color: (P) => P.series[1], from: 2, label: 'uniforme' },
           { key: 'Mp', tex: '\\mathbf M', color: (P) => P.series[3], from: 3, label: 'magnetização' }],
  legendAt: { right: 4.2, top: 16 },
  notes: 'Cada átomo tem um pequeno momento magnético (spins e órbitas dos elétrons). Sem campo, orientações ao acaso: '
    + 'M = 0. Com B, o torque N = m × B tende a alinhar os spins: paramagnetismo, M paralelo a B. A agitação térmica '
    + 'atrapalha, por isso o alinhamento é parcial. M é o momento de dipolo por unidade de volume: um campo vetorial '
    + 'definido dentro do material.',
  html: () => `<div class="el-box el-tiny" style="width:39%">${Eletro.steps([
    [1, `Cada átomo tem um momento $\\mathbf m$ (spins e órbitas dos elétrons). Sem campo, as orientações são aleatórias e
      $\\sum\\mathbf m=0$.`],
    [2, `Ligando $\\mathbf B$, o torque $\\mathbf N=\\mathbf m\\times\\mathbf B$ tende a alinhar cada spin com o campo
      <span class="el-why">(a agitação térmica atrapalha: o alinhamento é parcial)</span>: <b>paramagnetismo</b>.`],
    [3, `A <b>magnetização</b> é o momento de dipolo por unidade de volume, um campo vetorial dentro do material:
      $$\\mathbf M=\\frac{1}{\\Delta\\tau}\\sum_{\\Delta\\tau}\\mathbf m$$ Num paramagneto, $\\mathbf M\\parallel\\mathbf B$.`],
  ])}</div>`,
  build: blockScene,
  steps: [
    (o, { M }) => [Eletro.solidIn(M, o.block, 0.18), new M.FadeIn(o.random)],
    (o, { M }) => [new M.FadeIn(o.B), new M.FadeOut(o.random), new M.FadeIn(o.aligned)],
    (o, { M }) => [new M.FadeOut(o.aligned), new M.FadeIn(o.Mp)],
  ],
});

Eletro.slide('forca-dipolo', {
  heading: 'Campo não uniforme: força e diamagnetismo',
  three: { phi: 68 * DEG, theta: -40 * DEG, distance: 12.5 },
  box: [44, 56],
  legend: [{ key: 'Bn', tex: '\\mathbf B', color: (P) => P.series[1], from: 1, label: 'não uniforme' },
           { key: 'Mp', tex: '\\mathbf M', color: (P) => P.series[3], from: 1, label: 'paramagneto' },
           { key: 'F', tex: '\\mathbf F', color: (P) => P.series[4], from: 2, label: 'força' },
           { key: 'Md', tex: '\\mathbf M', color: (P) => P.series[3], from: 3, label: 'diamagneto' },
           { key: 'Fd', tex: '\\mathbf F', color: (P) => P.series[4], from: 3, label: 'força' }],
  legendAt: { right: 4.2, top: 16 },
  notes: 'Num campo não uniforme, a energia de um dipolo U = −m·B dá a força F = ∇(m·B). Aqui o campo é mais forte '
    + 'embaixo: com M paralelo a B, o paramagneto é puxado para baixo, para o campo forte. O diamagnetismo vem das '
    + 'órbitas: o campo muda a velocidade dos elétrons e o momento orbital varia contra B, Δm = −(e²r²/4mₑ)B. M fica '
    + 'antiparalelo e o material é repelido. Existe em todos os átomos, mas é fraco: só aparece quando não há '
    + 'paramagnetismo.',
  html: () => `<div class="el-box el-tiny" style="width:39%">${Eletro.steps([
    [1, `O campo agora é mais forte embaixo do bloco. Um dipolo tem energia $U=-\\mathbf m\\cdot\\mathbf B$, logo sente a força
      $$\\mathbf F=-\\nabla U=\\nabla(\\mathbf m\\cdot\\mathbf B)$$`],
    [2, `Com $\\mathbf m\\parallel\\mathbf B$, $\\mathbf m\\cdot\\mathbf B=mB$ cresce para baixo: $\\mathbf F$ aponta para lá.
      O paramagneto é <b>puxado</b> para o campo forte.`],
    [3, `<b>Diamagnetismo:</b> o campo muda a velocidade dos elétrons em órbita e o momento orbital varia contra ele,
      $$\\Delta\\mathbf m=-\\frac{e^2r^2}{4m_e}\\mathbf B$$ Então $\\mathbf M$ é antiparalelo a $\\mathbf B$ e o material é
      <b>repelido</b>. Existe em todos os átomos, mas é fraco.`],
  ])}</div>`,
  build: blockScene,
  steps: [
    (o, { M }) => [Eletro.solidIn(M, o.block, 0.18), new M.FadeIn(o.Bn), new M.FadeIn(o.Mp)],
    (o, { M }) => [new M.FadeIn(o.F)],
    (o, { M }) => [new M.FadeOut(o.Mp), new M.FadeIn(o.Md), new M.FadeOut(o.F), new M.FadeIn(o.Fd)],
  ],
});

// ---------------------------------------------------------------------------------------------------------
// Problem 6.3: m1 at z = Z1 and m2 a distance r = R63 above it, both along +z.
const Z1 = -1.1, R63 = 2.2, Z2 = Z1 + R63;
const B1 = dipole([0, 0, 1], [0, 0, Z1]);
const dipoleScene = ({ M, P, scene }) => {
  scene.setCameraOrientation(76 * DEG, -60 * DEG, 11);
  const ring = (z) => new M.Torus({ radius: 0.3, tubeRadius: 0.035, center: [0, 0, z], color: P.series[4] });
  return {
    m1: new M.Group(ring(Z1), arrow(M, [0, 0, Z1 - 0.45], [0, 0, Z1 + 0.55], P.accent, 0.05)),
    B: Eletro.field3D(M, P, B1, { box: [-2.4, 2.4, -2.4, 2.4, -2.6, 2.6], step: 0.8, color: P.series[1], len: 0.42,
      stop: (x, y, z) => Math.hypot(x, y, z - Z1) < 0.65 || Math.hypot(x, y, z - Z2) < 0.6 }),
    // m2 drawn as its loop and its moment; B1 *at m2* starts at m2's centre (they overlap: same point)
    m2: new M.Group(ring(Z2), arrow(M, [0, 0, Z2 - 0.45], [0, 0, Z2 + 0.55], P.series[4], 0.05)),
    B2: arrow(M, [0, 0, Z2], [0, 0, Z2 + 1.05], P.series[1], 0.035),
    rL: new M.Line3D({ start: [0.55, 0, Z1], end: [0.55, 0, Z2], color: P.muted, lineWidth: 2 }),
  };
};
const legend63 = (extra = [], f2 = 3) => [
  { key: 'm1', tex: '\\mathbf m_1', color: (P) => P.accent, from: 1 },
  { key: 'B', tex: '\\mathbf B_1', color: (P) => P.series[1], from: 1, label: 'campo do dipolo 1' },
  { key: 'm2', tex: '\\mathbf m_2', color: (P) => P.series[4], from: f2 },
  { key: 'B2', tex: '\\mathbf B_1(r)', color: (P) => P.series[1], from: f2, label: 'no dipolo 2' },
  ...extra];

Eletro.slide('ex-6-3', {
  heading: 'Força entre dois dipolos: o campo',
  three: { phi: 76 * DEG, theta: -60 * DEG, distance: 11 },
  box: [44, 56],
  spin: 0.08,
  legend: legend63(),
  legendAt: { right: 4.2, top: 16 },
  notes: 'Problema 6.3. Primeiro o campo de m1: o campo de dipolo, em todo o espaço (as setas mostram a direção; a cor, '
    + 'a intensidade). No eixo, θ = 0, só sobra a componente radial, que é z: B1 = μ0 m1/(2π z³) ẑ. O dipolo m2 fica no '
    + 'eixo, a uma distância r; o campo de m1 nele aponta na mesma direção que m2.',
  html: () => `<div class="el-box el-tiny" style="width:39%">${Eletro.ex('6.3', 6)}
    <p class="el-q">Ache a força de atração entre dois dipolos magnéticos $\\mathbf m_1$ e $\\mathbf m_2$, orientados ao longo
    da reta que os une, a uma distância $r$.</p>${Eletro.steps([
    [1, `Ponha $\\mathbf m_1=m_1\\hat{\\mathbf z}$ na origem. Seu campo de dipolo, a uma distância $d$:
      $$\\mathbf B_1=\\frac{\\mu_0 m_1}{4\\pi d^3}\\big(2\\cos\\theta\\,\\hat{\\mathbf r}+\\sin\\theta\\,\\hat{\\theta}\\big)$$`],
    [2, `No eixo $z$: $\\theta=0$, $\\hat{\\mathbf r}=\\hat{\\mathbf z}$ e $d=z$, logo
      $$\\mathbf B_1(z)=\\frac{\\mu_0 m_1}{4\\pi z^3}\\,2\\,\\hat{\\mathbf z}=\\frac{\\mu_0 m_1}{2\\pi z^3}\\,\\hat{\\mathbf z}$$`],
    [3, `$\\mathbf m_2=m_2\\hat{\\mathbf z}$ está no eixo, em $z=r$. Ali $\\mathbf B_1$ é paralelo a $\\mathbf m_2$ e vale
      $B_1(r)=\\mu_0 m_1/2\\pi r^3$: os dois vetores estão desenhados no mesmo ponto.`],
  ])}</div>`,
  build: dipoleScene,
  steps: [
    (o, { M }) => [new M.FadeIn(o.m1), new M.FadeIn(o.B)],
    () => [],
    (o, { M }) => [new M.FadeIn(o.m2), new M.FadeIn(o.B2), new M.FadeIn(o.rL)],
  ],
});

Eletro.slide('ex-6-3-forca', {
  heading: 'Força entre dois dipolos: a força',
  three: { phi: 76 * DEG, theta: -60 * DEG, distance: 11 },
  box: [44, 56],
  spin: 0.08,
  legend: legend63([{ key: 'F', tex: '\\mathbf F', color: (P) => P.series[3], from: 3, label: 'força no dipolo 2' }], 1),
  legendAt: { right: 4.2, top: 16 },
  notes: 'A força num dipolo é F = ∇(m2·B1). Com m2 = m2 ẑ, m2·B1 = m2 B1z. No eixo, por simetria, as derivadas em x e y '
    + 'de B1z são nulas; sobra a derivada em z. Derivando 1/z³ vem −3/z⁴: a força aponta para −ẑ, para m1. Atrativa, '
    + 'como dois ímãs alinhados norte-sul, e cai com 1/r⁴, uma potência mais rápido que o campo do dipolo. A força e B1 '
    + 'estão desenhados no ponto onde atuam, em m2.',
  html: () => `<div class="el-box el-tiny" style="width:39%">${Eletro.ex('6.3', 6)}${Eletro.steps([
    [1, `A força num dipolo é $\\mathbf F=\\nabla(\\mathbf m_2\\cdot\\mathbf B_1)$. Com $\\mathbf m_2=m_2\\hat{\\mathbf z}$ constante,
      $\\mathbf F=m_2\\nabla B_{1z}$. No eixo, por simetria, $\\partial B_{1z}/\\partial x=\\partial B_{1z}/\\partial y=0$.`],
    [2, `Sobra a derivada em $z$, calculada em $z=r$:
      $$F_z=m_2\\frac{d}{dz}\\Big(\\frac{\\mu_0 m_1}{2\\pi z^3}\\Big)=m_2\\,\\frac{\\mu_0 m_1}{2\\pi}\\Big(-\\frac{3}{r^4}\\Big)$$`],
    [3, `Logo, a força em $\\mathbf m_2$ (desenhada em $\\mathbf m_2$) é
      $$\\mathbf F=-\\frac{3\\mu_0\\,m_1m_2}{2\\pi r^4}\\,\\hat{\\mathbf z}$$`],
    [4, `Aponta para $\\mathbf m_1$: <b>atrativa</b>, de módulo $3\\mu_0m_1m_2/2\\pi r^4$, como dois ímãs alinhados
      norte-sul. Cai com $1/r^4$, uma potência a mais que o campo, por ser sua derivada.`],
  ])}</div>`,
  build: (ctx) => ({ ...dipoleScene(ctx),
    // F at m2, pointing to m1 (it overlaps m2's own arrow: same point of application)
    F: arrow(ctx.M, [0, 0, Z2], [0, 0, Z2 - 1.2], ctx.P.series[3], 0.06) }),
  steps: [
    (o, { M }) => [new M.FadeIn(o.m1), new M.FadeIn(o.B), new M.FadeIn(o.m2), new M.FadeIn(o.B2), new M.FadeIn(o.rL)],
    () => [],
    (o, { M }) => [new M.FadeIn(o.F)],
    () => [],
  ],
});
}
