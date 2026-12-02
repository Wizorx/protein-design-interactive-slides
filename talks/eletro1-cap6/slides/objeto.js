// 6.2 O campo de um objeto magnetizado.
//   correntes-ligadas  (3D) 1 bloco com M uniforme (campo dentro) · 2 os dipolos como espirinhas: correntes
//                      internas se cancelam · 3 sobra K_b = M × n̂ nas faces · 4 M variando: J_b = ∇ × M
//   ligadas-deducao    (3D) 1 um dipolo e seu potencial vetor A (campo 3D) · 2 o bloco magnetizado e seu A ·
//                      3 as correntes ligadas que produzem esse A · 4 a fórmula final
//   ex-6-7             (3D) Problema 6.7: 1 cilindro com M uniforme · 2 K_b = M φ̂ · 3 a amperiana · 4 B = μ0M
//                      dentro, 0 fora
//   extra-l6           (3D) extra da Lista 6: 1 casca carregada girando · 2 K = σωR sin θ φ̂ · 3 a esfera
//                      magnetizada equivalente · 4 B = (2/3)μ0σRω dentro, dipolo fora
{
const DEG = Eletro.DEG;
const arrow = (M, a, b, color, r = 0.04) => new M.Arrow3D({ start: a, end: b, color, shaftRadius: r, tipRadius: r * 2.6, tipLength: 0.2 });
// arrows along φ̂ (sign = +1) or −φ̂ on a circle of radius R at height z, centred on the arrow's midpoint
const ringArrows = (M, R, z, n, color, { sign = 1, len = 0.45, phase = 0, r = 0.03, scale = 1 } = {}) =>
  new M.Group(...Array.from({ length: n }, (_, k) => {
    const f = phase + 2 * Math.PI * k / n, p = [R * Math.cos(f), R * Math.sin(f), z];
    const t = [-Math.sin(f) * sign * len * scale / 2, Math.cos(f) * sign * len * scale / 2, 0];
    return arrow(M, [p[0] - t[0], p[1] - t[1], z], [p[0] + t[0], p[1] + t[1], z], color, r);
  }));
// A square current loop of half-side h in the plane z = cz, centred at (cx, cy): a tube through its corners
// (straight edges: many points along each side), with the current counter-clockwise seen from +z
// (m along +z), shown by an arrow at the middle of each side.
const squareLoop = (M, cx, cy, cz, h, color, { r = 0.025, ar = 0.03, arrows = true } = {}) => {
  const c = [[h, -h], [h, h], [-h, h], [-h, -h]];
  const pts = [];
  c.forEach((a, k) => { const b = c[(k + 1) % 4]; for (let t = 0; t < 1; t += 0.1) pts.push([cx + a[0] + (b[0] - a[0]) * t, cy + a[1] + (b[1] - a[1]) * t, cz]); });
  const g = new M.Group(new M.TubeFromPoints({ points: pts, radius: r, color, closed: true, tubularSegments: 160 }));
  if (arrows) c.forEach((a, k) => {
    const b = c[(k + 1) % 4], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d = [(b[0] - a[0]) * 0.28, (b[1] - a[1]) * 0.28];
    g.add(arrow(M, [cx + m[0] - d[0], cy + m[1] - d[1], cz], [cx + m[0] + d[0], cy + m[1] + d[1], cz], color, ar));
  });
  return g;
};
// a solid cylinder along z (M.Cylinder is built along y)
const cylZ = (M, R, h, color, opacity) => {
  const c = new M.Cylinder({ radius: R, height: h, color, opacity, center: [0, 0, 0], radialSegments: 48 });
  c.rotate(Math.PI / 2, { axis: [1, 0, 0], aboutPoint: [0, 0, 0] });
  return c;
};

// ---------------------------------------------------------------------------------------------------------
// A block 3 × 3 × 1.2 magnetized along z, seen as 3 × 3 little current loops in its middle layer.
const BX = 3, BZ = 1.2;
const inBlk = (x, y, z) => Math.abs(x) <= BX / 2 && Math.abs(y) <= BX / 2 && Math.abs(z) <= BZ / 2;
// K_b = M × n̂ on the four side faces, circulating counter-clockwise seen from +z
const faceArrows = (M, color) => {
  const g = new M.Group(), h = BX / 2 + 0.03;
  for (const z of [-0.3, 0.3]) for (const u of [-0.9, 0, 0.9]) {
    g.add(arrow(M, [h, u - 0.25, z], [h, u + 0.25, z], color));       // x = +h: ẑ × x̂ = ŷ
    g.add(arrow(M, [-h, u + 0.25, z], [-h, u - 0.25, z], color));     // x = −h: −ŷ
    g.add(arrow(M, [u + 0.25, h, z], [u - 0.25, h, z], color));       // y = +h: ẑ × ŷ = −x̂
    g.add(arrow(M, [u - 0.25, -h, z], [u + 0.25, -h, z], color));     // y = −h: +x̂
  }
  return g;
};
const blockM = (M, P, F) => Eletro.field3D(M, P, F, { box: [-1.2, 1.2, -1.2, 1.2, -0.3, 0.3], step: 0.6, len: 0.4,
  color: P.series[3], stop: (x, y, z) => !inBlk(x, y, z) });

Eletro.slide('correntes-ligadas', {
  heading: 'Correntes ligadas',
  three: { phi: 62 * DEG, theta: -50 * DEG, distance: 10 },
  box: [44, 56],
  legend: [{ key: 'M', tex: '\\mathbf M', color: (P) => P.series[3], from: 1, label: 'uniforme' },
           { key: 'loops', tex: 'I', color: (P) => P.accent, from: 2, label: 'espirinhas' },
           { key: 'Kb', tex: '\\mathbf K_b', color: (P) => P.series[4], from: 3 },
           { key: 'Mn', tex: '\\mathbf M', color: (P) => P.series[3], from: 4, label: 'variável' },
           { key: 'Jb', tex: '\\mathbf J_b', color: (P) => P.fg, from: 4 }],
  legendAt: { right: 4.2, top: 16 },
  notes: 'Um material magnetizado é uma coleção de pequenos dipolos, cada um uma espirinha de corrente. Com M '
    + 'uniforme, em cada aresta interna passam duas correntes opostas, das espiras vizinhas, que se cancelam; só '
    + 'sobrevive a corrente na borda: K_b = M × n̂. Se M varia, o cancelamento é incompleto e sobra uma corrente de '
    + 'volume J_b = ∇ × M. Essas correntes ligadas são correntes de verdade: produzem campo como quaisquer outras.',
  html: () => `<div class="el-box el-tiny" style="width:39%">${Eletro.steps([
    [1, `Um bloco com magnetização uniforme $\\mathbf M=M\\hat{\\mathbf z}$: o campo verde existe só dentro do material.`],
    [2, `Cada dipolo é uma espirinha de corrente com $\\mathbf m=\\mathbf M\\,d\\tau$. Numa aresta interna, as correntes de duas
      espiras vizinhas são opostas e <b>se cancelam</b>.`],
    [3, `Sobra só a corrente na borda, uma corrente superficial ligada:
      $$\\mathbf K_b=\\mathbf M\\times\\hat{\\mathbf n}$$ Na face $x=+a$: $\\hat{\\mathbf z}\\times\\hat{\\mathbf x}=\\hat{\\mathbf y}$
      (setas vermelhas, circulando em torno de $\\mathbf M$).`],
    [4, `Se $\\mathbf M$ varia, o cancelamento é incompleto. Com $M_z$ crescendo em $x$, sobra uma corrente de volume:
      $$\\mathbf J_b=\\nabla\\times\\mathbf M=-\\frac{\\partial M_z}{\\partial x}\\,\\hat{\\mathbf y}$$`],
  ])}</div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(62 * DEG, -50 * DEG, 10);
    const loops = new M.Group();
    // square loops filling the layer, so that each inner edge lies next to its neighbour's (opposite currents)
    for (const x of [-1, 0, 1]) for (const y of [-1, 0, 1]) loops.add(squareLoop(M, x, y, 0, 0.44, P.accent));
    return {
      block: new M.Box3D({ width: BX, height: BX, depth: BZ, center: [0, 0, 0], color: P.muted, opacity: 0.2 }),
      M: blockM(M, P, () => [0, 0, 1]),
      loops,
      Kb: faceArrows(M, P.series[4]),
      Mn: blockM(M, P, (x) => [0, 0, 0.5 + 0.3 * x]),
      Jb: Eletro.field3D(M, P, () => [0, -1, 0], { box: [-0.9, 0.9, -0.9, 0.9, 0, 0], step: 0.9, len: 0.5, color: P.fg }),
    };
  },
  steps: [
    (o, { M }) => [Eletro.solidIn(M, o.block, 0.2), new M.FadeIn(o.M)],
    (o, { M }) => [new M.FadeIn(o.loops)],
    (o, { M }) => [new M.FadeOut(o.loops), new M.FadeIn(o.Kb)],
    (o, { M }) => [new M.FadeOut(o.M), new M.FadeIn(o.Mn), new M.FadeIn(o.Jb)],
  ],
});

// ---------------------------------------------------------------------------------------------------------
// Why J_b = ∇ × M, with two neighbouring cubes (side a, along y): each cube's dipole M_z dx dy dz is a square loop
// carrying I = M_z dz round its sides (counter-clockwise from +z). On the shared face the two loops' currents run
// along −x (cube at y) and +x (cube at y + dy); if M_z differs, the difference survives: I_x = ∂M_z/∂y dy dz.
const QA = 0.62, QC = 0.66;                            // loop half-side, cube centre offset along y
Eletro.slide('ligadas-prova', {
  heading: 'Por que a corrente ligada é ∇ × M',
  three: { phi: 58 * DEG, theta: -64 * DEG, distance: 6.8 },
  box: [46, 54],
  notes: 'A prova do livro, refeita com dois cubinhos vizinhos. Cada cubinho magnetizado é um dipolo, e um dipolo é '
    + 'uma espira: m = I · área dá I = M_z dz circulando nas faces laterais do cubinho. Na face comum a dois '
    + 'cubinhos vizinhos as duas correntes correm em sentidos opostos. Se M é uniforme, elas se cancelam; se M_z '
    + 'muda de um cubinho para o outro, sobra a diferença, proporcional à derivada de M_z. Dividindo pela área da '
    + 'face, temos a densidade de corrente. O outro termo do rotacional vem do mesmo argumento com cubinhos '
    + 'empilhados em z e M_y variando.',
  html: () => `<div class="el-box el-tiny" style="width:43%">${Eletro.steps([
    [1, `Divida o material em cubinhos de lados $dx,\\,dy,\\,dz$. Num cubinho com $\\mathbf M=M_z\\hat{\\mathbf z}$, o momento de dipolo é
      $m=M_z\\,dx\\,dy\\,dz$. Um dipolo é uma espira: $m=I$ vezes a área, $m=I\\,dx\\,dy$. Logo a corrente que circula nas faces
      laterais do cubinho é $$I=M_z(y)\\,dz$$`],
    [2, `O vizinho, deslocado de $dy$, tem magnetização $M_z(y+dy)$ (seta maior) e corrente $I\'=M_z(y+dy)\\,dz$ (espira mais grossa).`],
    [3, `Na face comum, as duas correntes correm ao longo de $x$ em sentidos <b>opostos</b> (ambas giram no sentido anti-horário visto de $+z$):
      a do cubinho em $y$ vai para $-x$, a do cubinho em $y+dy$ para $+x$. Sobra
      $$I_x=I\'-I=\\left[M_z(y+dy)-M_z(y)\\right]dz=\\frac{\\partial M_z}{\\partial y}\\,dy\\,dz$$`],
    [4, `Essa corrente atravessa a face comum, de área $dy\\,dz$, então a densidade de corrente é
      $$J_x=\\frac{I_x}{dy\\,dz}=\\frac{\\partial M_z}{\\partial y}$$
      <span class="el-why">Com $M$ uniforme, $I\'=I$ e nada sobra: só a borda conta (slide anterior).</span>`],
    [5, `Cubinhos empilhados em $z$, com $M_y$ variando com $z$, têm espiras no plano $xz$; na face comum, pelo mesmo argumento, sobra
      $I_x=-\\frac{\\partial M_y}{\\partial z}\\,dz\\,dy$ (o sinal vem do sentido de circulação). Somando as duas contribuições:
      $$J_x=\\frac{\\partial M_z}{\\partial y}-\\frac{\\partial M_y}{\\partial z}=(\\nabla\\times\\mathbf M)_x$$
      e o mesmo vale para $y$ e $z$: $\\ \\mathbf J_b=\\nabla\\times\\mathbf M$.`],
  ], { 1: 2, 2: 3, 3: 4 })}</div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(58 * DEG, -64 * DEG, 6.8);
    const green = P.series[3], red = P.series[4];
    const cube = (y) => new M.Box3D({ width: 2 * QA, height: 2 * QA, depth: 1.0, center: [0, y, 0], color: P.muted, opacity: 0.16 });
    return {
      cubeA: cube(-QC), cubeB: cube(QC),
      // M_z grows with y: the arrow of the cube at y + dy is longer
      MA: arrow(M, [0, -QC, -0.32], [0, -QC, 0.32], green, 0.04),
      MB: arrow(M, [0, QC, -0.5], [0, QC, 0.5], green, 0.055),
      loopA: squareLoop(M, 0, -QC, 0, QA, P.accent, { r: 0.02, ar: 0.028 }),
      loopB: squareLoop(M, 0, QC, 0, QA, P.accent, { r: 0.038, ar: 0.045 }),
      labels: [Eletro.tex(M, 'M_z(y)', [-2.3, 2.7], green, 30), Eletro.tex(M, 'M_z(y+dy)', [-2.1, 2.1], green, 30),
               Eletro.tex(M, 'I_x=I\'-I', [-2.2, 1.5], red, 30)],
      // on the shared face: the two opposite currents (lengths ∝ I and I'), then what survives
      IA: arrow(M, [0.32, QC - QA - 0.12, 0.12], [-0.32, QC - QA - 0.12, 0.12], red, 0.035),
      IB: arrow(M, [-0.5, -(QC - QA) + 0.12, 0.12], [0.5, -(QC - QA) + 0.12, 0.12], red, 0.05),
      net: arrow(M, [-0.18, 0, 0.12], [0.18, 0, 0.12], red, 0.06),
    };
  },
  steps: [
    (o, { M, scene }) => { Eletro.hud(scene, o.labels[0]);
      return [Eletro.solidIn(M, o.cubeA, 0.16), new M.FadeIn(o.MA), new M.FadeIn(o.loopA), new M.FadeIn(o.labels[0])]; },
    (o, { M, scene }) => { Eletro.hud(scene, o.labels[1]);
      return [Eletro.solidIn(M, o.cubeB, 0.16), new M.FadeIn(o.MB), new M.FadeIn(o.loopB), new M.FadeIn(o.labels[1])]; },
    (o, { M }) => [new M.FadeIn(o.IA), new M.FadeIn(o.IB)],
    (o, { M, scene }) => { Eletro.hud(scene, o.labels[2]);
      return [new M.FadeOut(o.IA), new M.FadeOut(o.IB), new M.FadeIn(o.net), new M.FadeIn(o.labels[2])]; },
    () => [],
  ],
});

// ---------------------------------------------------------------------------------------------------------
// The vector potential: of one dipole m ẑ, A ∝ m × r̂ / r²; of the block, the sum over a grid of such dipoles.
const Adip = (c) => (x, y, z) => {
  const d = [x - c[0], y - c[1], z - c[2]], r3 = Math.hypot(...d) ** 3 || 1e-9;
  return [-d[1] / r3, d[0] / r3, 0];                    // ẑ × d / r³
};
const cells = [];
for (const x of [-1.2, -0.6, 0, 0.6, 1.2]) for (const y of [-1.2, -0.6, 0, 0.6, 1.2]) for (const z of [-0.4, 0, 0.4]) cells.push([x, y, z]);
const cellA = cells.map(Adip);
const Ablock = (x, y, z) => cellA.reduce((s, f) => { const v = f(x, y, z); return [s[0] + v[0], s[1] + v[1], 0]; }, [0, 0, 0]);
const nearBlk = (x, y, z) => Math.abs(x) < BX / 2 + 0.25 && Math.abs(y) < BX / 2 + 0.25 && Math.abs(z) < BZ / 2 + 0.25;

Eletro.slide('ligadas-deducao', {
  heading: 'Correntes ligadas: a dedução',
  three: { phi: 62 * DEG, theta: -50 * DEG, distance: 11 },
  box: [46, 54],
  legend: [{ key: 'm', tex: '\\mathbf m', color: (P) => P.accent, from: 1, label: 'um dipolo' },
           { key: 'A1', tex: '\\mathbf A', color: (P) => P.series[1], from: 1, label: 'do dipolo' },
           { key: 'M', tex: '\\mathbf M', color: (P) => P.series[3], from: 2 },
           { key: 'A', tex: '\\mathbf A', color: (P) => P.series[1], from: 2, label: 'do bloco' },
           { key: 'Kb', tex: '\\mathbf K_b', color: (P) => P.series[4], from: 3 }],
  legendAt: { right: 4.2, top: 16 },
  notes: 'O potencial vetor de um dipolo é A = μ0/4π m × r̂/r²: circula em torno de m. Para um objeto, somamos os '
    + 'dipolos m = M dτ. Com r̂/r² = ∇\'(1/r) e a regra do produto para o rotacional, a integral se separa em uma de '
    + 'volume e uma de superfície (teorema do rotacional). O resultado é o potencial de uma corrente de volume '
    + 'J_b = ∇ × M e de uma corrente superficial K_b = M × n̂. As setas douradas são o A do bloco, calculado somando '
    + 'os dipolos: circula como o de uma espira, a da corrente K_b.',
  html: () => `<div class="el-box el-tiny" style="width:41%">${Eletro.steps([
    [1, `Um dipolo tem potencial vetor $\\mathbf A=\\dfrac{\\mu_0}{4\\pi}\\dfrac{\\mathbf m\\times\\hat{\\mathbf r}}{r^2}$
      ($r$: distância do dipolo ao ponto). As setas mostram $\\mathbf A$ circulando em torno de $\\mathbf m$.`],
    [2, `Num objeto, $\\mathbf m=\\mathbf M\\,d\\tau'$. Somando, e usando $\\hat{\\mathbf r}/r^2=\\nabla'(1/r)$:
      $$\\mathbf A=\\frac{\\mu_0}{4\\pi}\\int\\mathbf M\\times\\nabla'\\Big(\\frac1r\\Big)d\\tau'$$
      Regra do produto: $\\mathbf M\\times\\nabla'\\frac1r=\\frac1r\\nabla'\\times\\mathbf M-\\nabla'\\times\\frac{\\mathbf M}{r}$.`, 3],
    [3, `O último termo vira integral de superfície, pois $\\int\\nabla\\times\\mathbf v\\,d\\tau=-\\oint\\mathbf v\\times d\\mathbf a$:
      $$\\mathbf A=\\frac{\\mu_0}{4\\pi}\\int\\frac{\\nabla'\\times\\mathbf M}{r}d\\tau'+\\frac{\\mu_0}{4\\pi}\\oint\\frac{\\mathbf M\\times\\hat{\\mathbf n}}{r}da'$$`],
    [4, `É o potencial de correntes de volume e de superfície:
      $$\\mathbf J_b=\\nabla\\times\\mathbf M,\\qquad \\mathbf K_b=\\mathbf M\\times\\hat{\\mathbf n}$$
      No bloco uniforme, $\\mathbf J_b=0$: o $\\mathbf A$ dourado é o da corrente $\\mathbf K_b$ nas faces.`],
  ])}</div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(62 * DEG, -50 * DEG, 11);
    const opt = { box: [-3, 3, -3, 3, -1.8, 1.8], step: 0.9, len: 0.42, color: P.series[1] };
    return {
      m: new M.Group(squareLoop(M, 0, 0, 0, 0.25, P.accent, { r: 0.03, arrows: false }),
        arrow(M, [0, 0, -0.4], [0, 0, 0.5], P.accent, 0.045)),
      A1: Eletro.field3D(M, P, Adip([0, 0, 0]), { ...opt, stop: (x, y, z) => Math.hypot(x, y, z) < 0.5 }),
      block: new M.Box3D({ width: BX, height: BX, depth: BZ, center: [0, 0, 0], color: P.muted, opacity: 0.2 }),
      M: blockM(M, P, () => [0, 0, 1]),
      A: Eletro.field3D(M, P, Ablock, { ...opt, stop: nearBlk }),
      Kb: faceArrows(M, P.series[4]),
    };
  },
  steps: [
    (o, { M }) => [new M.FadeIn(o.m), new M.FadeIn(o.A1)],
    (o, { M }) => [new M.FadeOut(o.m), new M.FadeOut(o.A1), Eletro.solidIn(M, o.block, 0.2), new M.FadeIn(o.M), new M.FadeIn(o.A)],
    (o, { M }) => [new M.FadeIn(o.Kb)],
    () => [],
  ],
});

// ---------------------------------------------------------------------------------------------------------
// Problem 6.7: an (infinitely) long cylinder of radius CR, drawn with height CH, M = M ẑ uniform.
const CR = 1.1, CH = 4.4;
const inCyl = (x, y, z) => Math.hypot(x, y) < CR - 0.12 && Math.abs(z) < CH / 2;
// a rectangular Amperian loop in the plane y = 0, from s = 0.5 (inside) to s = 2.4 (outside), z ∈ [−0.8, 0.8]
// (dense points along each side: TubeFromPoints rounds a polygon with few points)
const dense = (c) => c.flatMap((a, k) => { const b = c[(k + 1) % c.length];
  return Array.from({ length: 12 }, (_, i) => a.map((v, j) => v + (b[j] - v) * i / 12)); });
const LOOP = dense([[0.5, 0, -0.8], [2.4, 0, -0.8], [2.4, 0, 0.8], [0.5, 0, 0.8]]);

Eletro.slide('ex-6-7', {
  heading: 'Cilindro com magnetização uniforme',
  three: { phi: 72 * DEG, theta: -60 * DEG, distance: 11 },
  box: [44, 56],
  spin: 0.08,
  legend: [{ key: 'M', tex: '\\mathbf M', color: (P) => P.series[3], from: 1 },
           { key: 'Kb', tex: '\\mathbf K_b', color: (P) => P.series[4], from: 2 },
           { key: 'loop', tex: '\\text{amperiana}', color: (P) => P.accent, from: 3 },
           { key: 'B', tex: '\\mathbf B', color: (P) => P.series[1], from: 4 }],
  legendAt: { right: 4.2, top: 16 },
  notes: 'Problema 6.7. M uniforme: J_b = ∇ × M = 0. Na superfície lateral, n̂ = ŝ e K_b = M ẑ × ŝ = M φ̂: uma corrente '
    + 'que circula em volta do eixo, exatamente como as espiras de um solenoide, com nI trocado por K_b = M. Nas tampas '
    + '(no infinito) não importa. Ampère num retângulo com um lado dentro e outro fora: B l = μ0 K l, logo B = μ0 M '
    + 'dentro, e B = 0 fora, como no solenoide. Note que B = μ0 M: na conta do H, H = 0 em todo lugar.',
  html: () => `<div class="el-box el-tiny" style="width:39%">${Eletro.ex('6.7', 6)}
    <p class="el-q">Um cilindro longo, de raio $R$, tem magnetização uniforme $\\mathbf M=M\\hat{\\mathbf z}$, paralela ao eixo.
    Ache o campo magnético dentro e fora.</p>${Eletro.steps([
    [1, `$\\mathbf M$ é uniforme, então não há corrente de volume: $\\mathbf J_b=\\nabla\\times\\mathbf M=0$.`],
    [2, `Na superfície lateral $\\hat{\\mathbf n}=\\hat{\\mathbf s}$:
      $$\\mathbf K_b=\\mathbf M\\times\\hat{\\mathbf n}=M\\,\\hat{\\mathbf z}\\times\\hat{\\mathbf s}=M\\,\\hat{\\phi}$$
      É a corrente de um <b>solenoide</b>, com $nI\\to K_b=M$.`],
    [3, `Amperiana retangular de altura $l$, um lado dentro e outro fora (onde $B=0$, como no solenoide). Ela envolve $K_b\\,l$:
      $$Bl=\\mu_0K_bl$$`],
    [4, `Portanto $$\\mathbf B=\\mu_0\\mathbf M\\ \\text{(dentro)},\\qquad \\mathbf B=0\\ \\text{(fora)}$$`],
  ])}</div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(72 * DEG, -60 * DEG, 11);
    const red = P.series[4];
    return {
      cyl: cylZ(M, CR, CH, P.muted, 0.2),
      M: Eletro.field3D(M, P, () => [0, 0, 1], { box: [-0.7, 0.7, -0.7, 0.7, -1.75, 1.75], step: 0.7, len: 0.42,
        color: P.series[3], stop: (x, y, z) => !inCyl(x, y, z) }),
      Kb: new M.Group(...[-1.6, -0.55, 0.55, 1.6].map((z) => ringArrows(M, CR + 0.03, z, 8, red, { len: 0.5 }))),
      loop: new M.TubeFromPoints({ points: LOOP, radius: 0.025, color: P.accent, closed: true }),
      // B inside on a grid shifted from M's (both are fields: any point is a point of application); none outside
      B: Eletro.field3D(M, P, () => [0, 0, 1], { box: [-0.35, 0.35, -0.35, 0.35, -1.4, 1.4], step: 0.7, len: 0.6,
        radius: 0.03, color: P.series[1], stop: (x, y, z) => !inCyl(x, y, z) }),
    };
  },
  steps: [
    (o, { M }) => [Eletro.solidIn(M, o.cyl, 0.2), new M.FadeIn(o.M)],
    (o, { M }) => [new M.FadeIn(o.Kb)],
    (o, { M }) => [new M.FadeIn(o.loop)],
    (o, { M }) => [new M.FadeIn(o.B)],
  ],
});

// ---------------------------------------------------------------------------------------------------------
// The list's extra: a shell of radius SR, charge density σ, spinning at ω about z. Units μ0 = 1, M = σωR = 1:
// inside B = (2/3) ẑ; outside the dipole of m = (4/3)π R³ M: B = (R³/3) [3(ẑ·r̂)r̂ − ẑ] / r³.
const SR = 1.3;
const Bshell = (x, y, z) => {
  const r = Math.hypot(x, y, z);
  if (r < SR) return [0, 0, 2 / 3];
  const c = z / r, k = SR ** 3 / 3 / r ** 3;
  return [k * 3 * c * x / r, k * 3 * c * y / r, k * (3 * c * z / r - 1)];
};

Eletro.slide('extra-l6', {
  heading: 'Extra da Lista 6: casca carregada girando',
  three: { phi: 72 * DEG, theta: -55 * DEG, distance: 11 },
  box: [44, 56],
  spin: 0.08,
  legend: [{ key: 'w', tex: '\\omega', color: (P) => P.fg, from: 1 },
           { key: 'K', tex: '\\mathbf K', color: (P) => P.series[4], from: 2 },
           { key: 'M', tex: '\\mathbf M', color: (P) => P.series[3], from: 3, label: 'equivalente' },
           { key: 'B', tex: '\\mathbf B', color: (P) => P.series[1], from: 4 }],
  legendAt: { right: 4.2, top: 16 },
  notes: 'Uma casca esférica de raio R com densidade de carga σ gira com velocidade angular ω. A velocidade de um ponto '
    + 'da casca é ωR sen θ φ̂, logo K = σωR sen θ φ̂. Uma esfera com magnetização uniforme M tem J_b = 0 e '
    + 'K_b = M × r̂ = M sen θ φ̂: a mesma distribuição, com M = σωR. Correntes iguais, campos iguais. Dentro da esfera '
    + 'magnetizada, B = (2/3)μ0 M (exemplo 6.1), logo B = (2/3)μ0σRω, uniforme. Fora, o campo de um dipolo com '
    + 'm = (4/3)πR³M = (4/3)πσωR⁴.',
  html: () => `<div class="el-box el-tiny" style="width:41%">${Eletro.ex('extra', 6)}
    <p class="el-q">Uma casca esférica de raio $R$, com carga superficial $\\sigma$ uniforme, gira com velocidade angular
    $\\omega$. Use a esfera uniformemente magnetizada para achar $\\mathbf B$.</p>${Eletro.steps([
    [1, `Um ponto da casca tem velocidade $\\mathbf v=\\omega\\hat{\\mathbf z}\\times\\mathbf r=\\omega R\\sin\\theta\\,\\hat{\\phi}$.`],
    [2, `A carga em movimento é uma corrente superficial: $\\mathbf K=\\sigma\\mathbf v=\\sigma\\omega R\\sin\\theta\\,\\hat{\\phi}$.`],
    [3, `Esfera com $\\mathbf M=M\\hat{\\mathbf z}$ uniforme: $\\mathbf J_b=0$ e
      $\\mathbf K_b=M\\hat{\\mathbf z}\\times\\hat{\\mathbf r}=M\\sin\\theta\\,\\hat{\\phi}$. É a mesma corrente se $M=\\sigma\\omega R$.`],
    [4, `Mesmas correntes, mesmo campo. Dentro da esfera magnetizada $\\mathbf B=\\frac23\\mu_0\\mathbf M$, logo
      $$\\mathbf B=\\frac23\\,\\mu_0\\sigma R\\omega\\,\\hat{\\mathbf z}$$ Fora: um dipolo com $\\mathbf m=\\frac43\\pi R^3\\mathbf M=\\frac43\\pi\\sigma\\omega R^4\\hat{\\mathbf z}$.`],
  ])}</div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(72 * DEG, -55 * DEG, 11);
    const red = P.series[4];
    // K ∝ sin θ: rings of arrows at several latitudes, longer at the equator
    const K = new M.Group(...[-60, -30, 0, 30, 60].map((lat) => {
      const th = (90 - lat) * DEG;
      return ringArrows(M, (SR + 0.03) * Math.sin(th), (SR + 0.03) * Math.cos(th), lat === 0 ? 10 : 8, red,
        { len: 0.6, scale: Math.sin(th), phase: lat * DEG });
    }));
    return {
      shell: new M.Sphere({ radius: SR, color: P.muted, opacity: 0.22, resolution: 40 }),
      w: arrow(M, [0, 0, SR + 0.1], [0, 0, SR + 1.0], P.fg, 0.04),
      K,
      M: Eletro.field3D(M, P, () => [0, 0, 1], { box: [-0.6, 0.6, -0.6, 0.6, -0.6, 0.6], step: 0.6, len: 0.36,
        color: P.series[3], stop: (x, y, z) => Math.hypot(x, y, z) > SR - 0.2 }),
      // B in all space, on a grid offset from M's
      B: Eletro.field3D(M, P, Bshell, { box: [-2.85, 2.85, -2.85, 2.85, -2.375, 2.375], step: 0.95, len: 0.45, color: P.series[1],
        stop: (x, y, z) => Math.abs(Math.hypot(x, y, z) - SR) < 0.22 || (Math.abs(x) < 0.2 && Math.abs(y) < 0.2 && z > SR) }),
    };
  },
  steps: [
    (o, { M }) => [Eletro.solidIn(M, o.shell, 0.22), new M.FadeIn(o.w)],
    (o, { M }) => [new M.FadeIn(o.K)],
    (o, { M }) => [new M.FadeIn(o.M)],
    (o, { M }) => [new M.FadeIn(o.B)],
  ],
});
}
