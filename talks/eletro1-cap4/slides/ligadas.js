// 4.2 O campo de um objeto polarizado. All 3D: real see-through solids, fields as arrows in all of space.
//   cargas-ligadas     1 cada dτ' é um dipolo: V como integral · 2 a regra do produto · 3 divergência: σ_b e ρ_b
//                      (aparecem nas faces)
//   ligadas-volume     1 P uniforme: sobra só ±P nas faces · 2 P crescendo para cima: ρ_b < 0 no volume ·
//                      3 a carga ligada total é zero (a câmera gira)
//   esfera-polarizada  Exemplo 4.2: 1 esfera e P (ρ_b = 0) · 2 σ_b = P cos θ · 3 E uniforme dentro · 4 dipolo fora
//   ex-4-10            Problema 4.10 (I), P = k r: 1 a esfera e P · 2 σ_b = kR · 3 ρ_b = −3k e a checagem
//   ex-4-10b           Problema 4.10 (II): 1 gaussiana dentro · 2 E = −P/ε₀ · 3 gaussiana fora: E = 0
{
const DEG = Eletro.DEG, S = Eletro.steps;
const early = (scene, ...ms) => { Eletro.hud(scene, ...ms); scene.remove(...ms); };   // register later HUD labels at step 1 (a label first fixed in a later step renders faded under its backdrop)

// points on a sphere of radius r (golden-angle spiral) and points spread through a ball / a box
const spiral = (r, n) => Array.from({ length: n }, (_, k) => {
  const z = 1 - 2 * (k + 0.5) / n, ph = k * 2.39996, s = Math.sqrt(1 - z * z);
  return [r * s * Math.cos(ph), r * s * Math.sin(ph), r * z];
});
const frac = (x) => x - Math.floor(x);
const inBall = (r0, r1, n) => Array.from({ length: n }, (_, k) => {
  const u = frac(0.5 + k * 0.618034), v = frac(0.3 + k * 0.754878), w = frac(0.1 + k * 0.569840);
  const r = Math.cbrt(r0 ** 3 + u * (r1 ** 3 - r0 ** 3)), z = 1 - 2 * v, s = Math.sqrt(1 - z * z), ph = 2 * Math.PI * w;
  return [r * s * Math.cos(ph), r * s * Math.sin(ph), r * z];
});
const balls = (M, pts, color, radius) => new M.Group(...pts.map((c) => new M.Sphere({ radius, center: c, color, resolution: 10 })));

// ---------------------------------------------------------------------------------------------------------
// A slab |x| < W, |y| < H, |z| < T, polarized along z.
const W = 1.8, H = 1.5, T = 0.8;
const CAMS = [66, -58, 10];
const sheet = (M, z, color, radius) => {
  const pts = [];
  for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) pts.push([-W + (i + 0.5) * 2 * W / 6, -H + (j + 0.5) * 2 * H / 5, z]);
  return balls(M, pts, color, radius);
};
const slabBase = (M, P, scene) => {
  scene.setCameraOrientation(CAMS[0] * DEG, CAMS[1] * DEG, CAMS[2]);
  return {
    slab: new M.Box3D({ width: 2 * W, height: 2 * H, depth: 2 * T, color: P.series[0], opacity: 0.25 }),
    Pu: Eletro.field3D(M, P, () => [0, 0, 1], { box: [-1.5, 1.5, -1.0, 1.0, -0.5, 0.5], step: 0.5, len: 0.35, ref: 1,
      color: Eletro.green(P) }),
    top: sheet(M, T + 0.06, Eletro.pos(P), 0.06),
    bot: sheet(M, -T - 0.06, Eletro.neg(P), 0.06),
    PL: Eletro.tex(M, '\\mathbf P', [-3.4, 2.7], Eletro.green(P), 38),
  };
};

Eletro.slide('cargas-ligadas', {
  heading: 'Cargas ligadas: o potencial de um objeto polarizado',
  three: { phi: CAMS[0] * DEG, theta: CAMS[1] * DEG, distance: CAMS[2] },
  box: [44, 56],
  notes: 'Um material polarizado é um monte de dipolos minúsculos: o pedaço dτ\' tem momento P dτ\'. O potencial é a '
    + 'soma dos potenciais de dipolo. Com ∇\'(1/R) = R̂/R² e a regra do produto, o integrando vira uma divergência '
    + 'menos (∇\'·P)/R; o teorema da divergência transforma a primeira parte numa integral de superfície. O resultado '
    + 'é o potencial de uma carga superficial σ_b = P·n̂ mais uma volumétrica ρ_b = −∇·P: as cargas ligadas.',
  html: () => `<div class="el-box el-tiny" style="width:42%">${S([
    [1, 'Cada pedacinho $d\\tau\'$ do material é um dipolo $\\mathbf p=\\mathbf P\\,d\\tau\'$. Somando os potenciais de dipolo, '
      + 'com $\\mathbf R=\\mathbf r-\\mathbf r\'$: $$V(\\mathbf r)=\\frac{1}{4\\pi\\epsilon_0}\\int_V\\frac{\\mathbf P(\\mathbf r\')\\cdot\\hat{\\mathbf R}}{R^2}\\,d\\tau\'$$'],
    [2, 'Como $\\nabla\'\\frac1R=\\frac{\\hat{\\mathbf R}}{R^2}$ e, pela regra do produto, '
      + '$\\mathbf P\\cdot\\nabla\'\\frac1R=\\nabla\'\\cdot\\frac{\\mathbf P}{R}-\\frac{\\nabla\'\\cdot\\mathbf P}{R}$: '
      + '$$V=\\frac{1}{4\\pi\\epsilon_0}\\left[\\int_V\\nabla\'\\cdot\\frac{\\mathbf P}{R}\\,d\\tau\'-\\int_V\\frac{\\nabla\'\\cdot\\mathbf P}{R}\\,d\\tau\'\\right]$$'],
    [3, 'Teorema da divergência no 1º termo: '
      + '$$V=\\frac{1}{4\\pi\\epsilon_0}\\oint_S\\frac{\\sigma_b\\,da\'}{R}+\\frac{1}{4\\pi\\epsilon_0}\\int_V\\frac{\\rho_b\\,d\\tau\'}{R}$$'
      + '$$\\sigma_b\\equiv\\mathbf P\\cdot\\hat{\\mathbf n},\\qquad\\rho_b\\equiv-\\nabla\\cdot\\mathbf P$$'
      + '<span class="el-why">O objeto polarizado equivale a essas cargas ligadas (reais, mas presas aos átomos).</span>'],
  ])}</div>`,
  build: ({ M, P, scene }) => {
    const o = slabBase(M, P, scene);
    const src = [0.9, 0.5, 0.25], fp = [-2.6, 0.6, 2.2];
    return Object.assign(o, {
      cell: new M.Box3D({ width: 0.4, height: 0.4, depth: 0.4, center: src, color: P.accent, opacity: 0.85 }),
      point: new M.Sphere({ radius: 0.09, center: fp, color: P.fg }),
      sep: new M.Line3D({ start: src, end: fp, color: P.fg, lineWidth: 2 }),
      cellL: Eletro.tex(M, "d\\tau'", [1.6, -0.2], P.accent, 30),
      RL: Eletro.tex(M, '\\mathbf R', [-0.9, 1.6], P.fg, 30),
      rL: Eletro.tex(M, '\\mathbf r', [-2.3, 2.7], P.fg, 30),
    });
  },
  steps: [
    (o, { M, scene }) => { Eletro.hud(scene, o.PL, o.cellL, o.RL, o.rL);
      return [Eletro.solidIn(M, o.slab, 0.25), new M.FadeIn(o.Pu), new M.FadeIn(o.PL), Eletro.solidIn(M, o.cell, 0.85),
        new M.FadeIn(o.point), new M.FadeIn(o.sep), new M.FadeIn(o.cellL), new M.FadeIn(o.RL), new M.FadeIn(o.rL)]; },
    (o, { M }) => [new M.Indicate(o.cell)],
    (o, { M }) => [new M.FadeIn(o.top), new M.FadeIn(o.bot)],
  ],
});

// P growing upwards: P(z) = P0 + G (z + T); ρ_b = −G inside.
const P0 = 0.4, G = 0.45;
Eletro.slide('ligadas-volume', {
  heading: 'Cargas ligadas: superfície e volume',
  three: { phi: CAMS[0] * DEG, theta: CAMS[1] * DEG, distance: CAMS[2] },
  box: [44, 56],
  notes: 'Com P uniforme, a ponta + de um dipolo cai em cima da ponta − do vizinho e tudo se cancela no interior; '
    + 'sobram cargas nas faces, σ_b = P·n̂: +P em cima, −P embaixo, zero nas laterais (P paralelo a elas). Se P '
    + 'cresce para cima, o cancelamento falha: ρ_b = −dP/dz < 0 no volume, e a face de cima tem mais carga que a de '
    + 'baixo. Pelo teorema da divergência a carga ligada total é sempre zero.',
  html: () => `<div class="el-box el-tiny" style="width:42%">${S([
    [1, '<b>P uniforme.</b> A ponta $+$ de cada dipolo encosta na ponta $-$ do vizinho: no interior tudo se cancela, '
      + '$\\rho_b=-\\nabla\\cdot\\mathbf P=0$. Sobra $\\sigma_b=\\mathbf P\\cdot\\hat{\\mathbf n}$: $+P$ em cima ($\\hat{\\mathbf n}=\\hat{\\mathbf z}$), '
      + '$-P$ embaixo e $0$ nas laterais ($\\mathbf P\\cdot\\hat{\\mathbf n}=0$).'],
    [2, '<b>P crescendo para cima</b>, $\\mathbf P=P(z)\\,\\hat{\\mathbf z}$ entre $z=0$ e $z=h$: os dipolos de cima são mais fortes e o '
      + 'cancelamento falha. $$\\rho_b=-\\frac{dP}{dz}<0,\\qquad\\sigma_b(h)=P(h),\\quad\\sigma_b(0)=-P(0)$$'
      + '<span class="el-why">A face de cima tem mais carga que a de baixo.</span>'],
    [3, 'A carga ligada total é sempre nula: $$\\int_V\\rho_b\\,d\\tau+\\oint_S\\sigma_b\\,da=-\\int_V\\nabla\\cdot\\mathbf P\\,d\\tau+\\oint_S\\mathbf P\\cdot d\\mathbf a=0$$'
      + 'No exemplo (área $A$): $-[P(h)-P(0)]A+P(h)A-P(0)A=0$.'],
  ])}</div>`,
  build: ({ M, P, scene }) => {
    const o = slabBase(M, P, scene);
    const Pz = (z) => P0 + G * (z + T);
    const rho = Array.from({ length: 22 }, (_, k) => [-W + 0.3 + frac(0.37 + k * 0.618034) * (2 * W - 0.6),
      -H + 0.3 + frac(0.11 + k * 0.754878) * (2 * H - 0.6), -T + 0.15 + frac(0.71 + k * 0.569840) * (2 * T - 0.3)]);
    return Object.assign(o, {
      Pg: Eletro.field3D(M, P, (x, y, z) => [0, 0, Pz(z)], { box: [-1.5, 1.5, -1.0, 1.0, -0.5, 0.5], step: 0.5, len: 0.35,
        ref: Pz(T), color: Eletro.green(P) }),
      top2: sheet(M, T + 0.06, Eletro.pos(P), 0.085),
      bot2: sheet(M, -T - 0.06, Eletro.neg(P), 0.04),
      rho: balls(M, rho, Eletro.neg(P), 0.045),
      rhoL: Eletro.tex(M, '\\rho_b<0', [3.2, -0.2], Eletro.neg(P), 32),
      sL: Eletro.tex(M, '\\sigma_b', [3.2, 1.6], Eletro.pos(P), 32),
    });
  },
  steps: [
    (o, { M, scene }) => { early(scene, o.rhoL); Eletro.hud(scene, o.PL, o.sL);
      return [Eletro.solidIn(M, o.slab, 0.25), new M.FadeIn(o.Pu), new M.FadeIn(o.PL), new M.FadeIn(o.top), new M.FadeIn(o.bot),
        new M.FadeIn(o.sL)]; },
    (o, { M, scene }) => { Eletro.hud(scene, o.rhoL);
      return [new M.FadeOut(o.Pu), new M.FadeOut(o.top), new M.FadeOut(o.bot), new M.FadeIn(o.Pg), new M.FadeIn(o.top2),
        new M.FadeIn(o.bot2), new M.FadeIn(o.rho), new M.FadeIn(o.rhoL)]; },
    (o, { scene, fast }) => Eletro.cam(scene, fast, 84, -80, 10),
  ],
});

// ---------------------------------------------------------------------------------------------------------
// Example 4.2: a uniformly polarized sphere, P = P ẑ. Inside E = −P/3ε₀ (units of P/ε₀: −1/3); outside the field
// of the dipole p = (4/3)πR³P: (R³/3)[3(ẑ·r̂)r̂ − ẑ]/r³.
const RS = 1.4;
const fieldPol = (x, y, z) => {
  const r = Math.hypot(x, y, z);
  if (r < RS) return [0, 0, -1 / 3];
  const c = z / r, k = RS ** 3 / 3 / r ** 3;
  return [k * 3 * c * x / r, k * 3 * c * y / r, k * (3 * c * z / r - 1)];
};
const CAME = [72, -58, 11];

Eletro.slide('esfera-polarizada', {
  heading: 'Esfera uniformemente polarizada',
  three: { phi: CAME[0] * DEG, theta: CAME[1] * DEG, distance: CAME[2] },
  box: [42, 58],
  spin: 0.08,
  legendAt: { right: 4.2, top: 62 },
  legend: [{ key: 'Pv', tex: '\\mathbf P', color: (P) => Eletro.green(P), from: 1, label: 'polarização' },
           { key: 'Ein', tex: '\\mathbf E', color: (P) => Eletro.gold(P), from: 3, label: 'dentro' },
           { key: 'Eout', tex: '\\mathbf E', color: (P) => Eletro.gold(P), from: 4, label: 'fora' }],
  notes: 'Exemplo 4.2. P uniforme: ρ_b = 0 e σ_b = P cos θ, positivo em cima e negativo embaixo. É o mesmo problema '
    + 'do Exemplo 3.9 (σ = k cos θ), cujo potencial é (k/3ε₀) r cos θ dentro e (k/3ε₀)(R³/r²) cos θ fora. Dentro, '
    + 'r cos θ = z: o campo é uniforme, E = −P/3ε₀, contra P. Fora, é exatamente o potencial de um dipolo pontual '
    + 'p = (4/3)πR³P no centro. As setas mostram a direção; a cor, a intensidade. A legenda liga/desliga P e E.',
  html: () => `<div class="el-box el-tiny" style="width:38%"><span class="el-badge">Exemplo 4.2</span>
    <p class="el-q">Campo de uma esfera de raio $R$ com polarização uniforme $\\mathbf P=P\\,\\hat{\\mathbf z}$.</p>${S([
    [1, '$\\mathbf P$ é o mesmo em todo ponto, então não há carga ligada no volume: $\\rho_b=-\\nabla\\cdot\\mathbf P=0$.'],
    [2, 'Na superfície $\\hat{\\mathbf n}=\\hat{\\mathbf r}$: $\\sigma_b=\\mathbf P\\cdot\\hat{\\mathbf r}=P\\cos\\theta$ '
      + '<span class="el-why">(positiva em cima, negativa embaixo).</span>'],
    [3, 'É o Exemplo 3.9 com $k=P$. Dentro, $$V=\\frac{P}{3\\epsilon_0}\\,r\\cos\\theta=\\frac{P}{3\\epsilon_0}\\,z\\ \\Rightarrow\\ '
      + '\\mathbf E=-\\nabla V=-\\frac{\\mathbf P}{3\\epsilon_0}$$ uniforme e oposto a $\\mathbf P$.'],
    [4, 'Fora, $$V=\\frac{P}{3\\epsilon_0}\\frac{R^3}{r^2}\\cos\\theta=\\frac{\\mathbf p\\cdot\\hat{\\mathbf r}}{4\\pi\\epsilon_0r^2},\\quad\\mathbf p=\\tfrac43\\pi R^3\\mathbf P$$'
      + 'o campo de um dipolo pontual no centro.'],
  ])}</div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(CAME[0] * DEG, CAME[1] * DEG, CAME[2]);
    const pos = Eletro.pos(P), neg = Eletro.neg(P), gold = Eletro.gold(P);
    const charges = new M.Group(...spiral(RS + 0.03, 90).filter((c) => Math.abs(c[2]) > 0.15).map((c) =>
      new M.Sphere({ radius: 0.025 + 0.05 * Math.abs(c[2] / RS), center: c, color: c[2] > 0 ? pos : neg, resolution: 10 })));
    const inside = (x, y, z) => Math.hypot(x, y, z) > RS - 0.2;
    return {
      sphere: new M.Sphere({ radius: RS, color: P.series[0], opacity: 0.22 }),
      Pv: Eletro.field3D(M, P, () => [0, 0, 1], { box: [-1.2, 1.2, -1.2, 1.2, -1.2, 1.2], step: 0.6, len: 0.35, ref: 1,
        color: Eletro.green(P), stop: inside }),
      charges,
      // E inside on a grid shifted by half a step from P's
      Ein: Eletro.field3D(M, P, fieldPol, { box: [-0.9, 0.9, -0.9, 0.9, -0.9, 0.9], step: 0.6, len: 0.35, ref: 1 / 3,
        color: gold, stop: inside }),
      Eout: Eletro.field3D(M, P, fieldPol, { box: [-3, 3, -2, 2, -3, 3], step: 1, len: 0.45, ref: 0.1, color: gold,
        stop: (x, y, z) => Math.hypot(x, y, z) < RS + 0.3 }),
      sL: Eletro.tex(M, '\\sigma_b=P\\cos\\theta', [2.6, 2.7], pos, 30),
    };
  },
  steps: [
    (o, { M, scene }) => { early(scene, o.sL); return [Eletro.solidIn(M, o.sphere, 0.22), new M.FadeIn(o.Pv)]; },
    (o, { M, scene }) => { Eletro.hud(scene, o.sL); return [new M.FadeIn(o.charges), new M.FadeIn(o.sL)]; },
    (o, { M }) => [new M.FadeIn(o.Ein)],
    (o, { M }) => [new M.FadeIn(o.Eout, { duration: 1.5 })],
  ],
});

// ---------------------------------------------------------------------------------------------------------
// Problem 4.10: P = k r inside a sphere of radius R (scene units: R = 1.9, k = 1).
const R10 = 1.9;
const CAM10 = [70, -55, 11];
const build10 = (M, P, scene) => {
  scene.setCameraOrientation(CAM10[0] * DEG, CAM10[1] * DEG, CAM10[2]);
  const pos = Eletro.pos(P), neg = Eletro.neg(P), gold = Eletro.gold(P);
  const inside = (x, y, z) => { const r = Math.hypot(x, y, z); return r > R10 - 0.15 || r < 0.2; };
  return {
    sphere: new M.Sphere({ radius: R10, color: P.series[0], opacity: 0.2 }),
    Pv: Eletro.field3D(M, P, (x, y, z) => [x, y, z], { box: [-1.8, 1.8, -1.8, 1.8, -1.8, 1.8], step: 0.6, len: 0.35, ref: 1.2,
      color: Eletro.green(P), stop: inside }),
    sig: balls(M, spiral(R10 + 0.04, 70), pos, 0.05),
    rho: balls(M, inBall(0.2, R10 - 0.15, 45), neg, 0.04),
    // E = −P/ε₀ inside, on a grid shifted by half a step from P's
    E: Eletro.field3D(M, P, (x, y, z) => [-x, -y, -z], { box: [-1.5, 1.5, -1.5, 1.5, -1.5, 1.5], step: 0.6, len: 0.35, ref: 1.2,
      color: gold, stop: inside }),
    gIn: new M.Sphere({ radius: 1.1, color: gold, opacity: 0.18 }),
    gOut: new M.Sphere({ radius: 2.5, color: gold, opacity: 0.1 }),
    PL: Eletro.tex(M, '\\mathbf P=k\\mathbf r', [-2.9, 2.7], Eletro.green(P), 32),
    sL: Eletro.tex(M, '\\sigma_b=kR', [2.9, 2.7], pos, 30),
    rL: Eletro.tex(M, '\\rho_b=-3k', [2.9, 2.1], neg, 30),
    zL: Eletro.tex(M, 'r>R:\\ \\mathbf E=0', [-2.6, -2.9], P.fg, 30),
  };
};

Eletro.slide('ex-4-10', {
  heading: 'Esfera com polarização P = kr (I)',
  three: { phi: CAM10[0] * DEG, theta: CAM10[1] * DEG, distance: CAM10[2] },
  box: [44, 56],
  notes: 'Problema 4.10, cargas ligadas. σ_b = P·r̂ na superfície = kR. ρ_b = −∇·(k r): em esféricas, '
    + '−(1/r²) d/dr(r²·kr) = −(1/r²)·3kr² = −3k (ou ∇·r = 3). A carga ligada total é kR·4πR² − 3k·(4/3)πR³ = 0, como '
    + 'deve ser para um objeto neutro polarizado.',
  html: () => `<div class="el-box el-tiny" style="width:41%">${Eletro.ex('4.10', 4)}
    <p class="el-q">Uma esfera de raio $R$ tem polarização $\\mathbf P(\\mathbf r)=k\\,\\mathbf r$ ($k$ constante). (a) Calcule as cargas
    ligadas $\\sigma_b$ e $\\rho_b$. (b) Encontre o campo dentro e fora da esfera.</p>${S([
    [1, '$\\mathbf P=k\\mathbf r$ aponta radialmente para fora e cresce com $r$ (setas verdes). '
      + '<span class="el-why">Simetria esférica: tudo dependerá só de $r$.</span>'],
    [2, 'Na superfície, $r=R$ e $\\hat{\\mathbf n}=\\hat{\\mathbf r}$: $$\\sigma_b=\\mathbf P\\cdot\\hat{\\mathbf r}\\big|_{r=R}=k\\,R\\,(\\hat{\\mathbf r}\\cdot\\hat{\\mathbf r})=kR$$'],
    [3, 'No volume, divergência em esféricas: $$\\rho_b=-\\frac{1}{r^2}\\frac{d}{dr}\\left(r^2\\,kr\\right)=-\\frac{3kr^2}{r^2}=-3k$$'
      + 'Checagem: $Q_b=kR\\cdot4\\pi R^2-3k\\cdot\\tfrac43\\pi R^3=0$.'],
  ])}</div>`,
  build: ({ M, P, scene }) => build10(M, P, scene),
  steps: [
    (o, { M, scene }) => { early(scene, o.sL, o.rL); Eletro.hud(scene, o.PL); return [Eletro.solidIn(M, o.sphere, 0.2), new M.FadeIn(o.Pv), new M.FadeIn(o.PL)]; },
    (o, { M, scene }) => { Eletro.hud(scene, o.sL); return [new M.FadeIn(o.sig), new M.FadeIn(o.sL)]; },
    (o, { M, scene }) => { Eletro.hud(scene, o.rL); return [new M.FadeIn(o.rho), new M.FadeIn(o.rL)]; },
  ],
});

Eletro.slide('ex-4-10b', {
  heading: 'Esfera com polarização P = kr (II)',
  three: { phi: CAM10[0] * DEG, theta: CAM10[1] * DEG, distance: CAM10[2] },
  box: [44, 56],
  legend: [{ key: 'Pv', tex: '\\mathbf P', color: (P) => Eletro.green(P), from: 1, label: 'polarização' },
           { key: 'E', tex: '\\mathbf E', color: (P) => Eletro.gold(P), from: 2, label: 'campo' }],
  notes: 'Problema 4.10, campo. Gauss numa esfera de raio r < R: a carga interna é ρ_b·(4/3)πr³ = −4πkr³, então '
    + 'E·4πr² = −4πkr³/ε₀ e E = −kr/ε₀ r̂ = −P/ε₀ (aponta para dentro). Fora, a gaussiana envolve toda a carga '
    + 'ligada, que é zero; com a simetria esférica, E = 0. Note que D = ε₀E + P = 0 em toda parte: não há carga livre.',
  html: () => `<div class="el-box el-tiny" style="width:41%">${Eletro.ex('4.10', 4)}${S([
    [1, 'Simetria esférica: $\\mathbf E=E(r)\\,\\hat{\\mathbf r}$. Uma gaussiana esférica de raio $r<R$ envolve só a carga do volume: '
      + '$$Q_{\\text{int}}=\\rho_b\\cdot\\tfrac43\\pi r^3=-3k\\cdot\\tfrac43\\pi r^3=-4\\pi kr^3$$'],
    [2, 'Lei de Gauss: $$E\\,4\\pi r^2=\\frac{Q_{\\text{int}}}{\\epsilon_0}=-\\frac{4\\pi kr^3}{\\epsilon_0}\\ \\Rightarrow\\ '
      + '\\mathbf E=-\\frac{kr}{\\epsilon_0}\\,\\hat{\\mathbf r}=-\\frac{\\mathbf P}{\\epsilon_0}$$'
      + '<span class="el-why">Aponta para dentro e cresce com $r$ (setas douradas).</span>'],
    [3, 'Para $r>R$ a gaussiana envolve toda a carga ligada, $Q_b=0$: $$E\\,4\\pi r^2=0\\ \\Rightarrow\\ \\mathbf E=0$$'
      + '<span class="el-why">Como não há carga livre, $\\mathbf D=\\epsilon_0\\mathbf E+\\mathbf P=0$ em toda parte.</span>'],
  ])}</div>`,
  build: ({ M, P, scene }) => build10(M, P, scene),
  steps: [
    (o, { M, scene }) => {
      early(scene, o.zL); Eletro.hud(scene, o.PL, o.sL, o.rL);
      o.sphere.opacity = 0.2;
      scene.add(o.sphere, o.Pv, o.sig, o.rho, o.PL, o.sL, o.rL);
      return [Eletro.solidIn(M, o.gIn, 0.18)];
    },
    (o, { M }) => [new M.FadeIn(o.E, { duration: 1.4 })],
    (o, { M, scene }) => { Eletro.hud(scene, o.zL);
      return [new M.FadeOut(o.gIn),Eletro.solidIn(M, o.gOut, 0.1),
        new M.FadeIn(o.zL)]; },
  ],
});
}
