// 3.4 Expansão em multipolos. Each slide: the 3D figure plus numbered steps (qualitative reason + derivation,
// formulas in LaTeX), revealed per click.
//   multipolos  (3D) 1 a expansão de 1/|r - r'| (dedução) · 2 monopolo · 3 dipolo · 4 quadrupolo · 5 a câmera gira
//   ex-3-33     (3D, campo em todo o espaço) Problema 3.33: 1 o campo em esféricas (dedução) · 2 decomposição de p
//               no ponto r · 3 o campo E nesse ponto: 3(p·r̂)r̂ e -p, todos aplicados no ponto · 4 o campo em todo o
//               espaço, girando em torno do eixo
{
const DEG = Eletro.DEG, S = Eletro.steps;

Eletro.slide('multipolos', {
  heading: 'A expansão em multipolos',
  three: { phi: 90 * DEG, theta: -90 * DEG, distance: 12 },
  box: [42, 58],
  notes: 'Longe de uma distribuição localizada, expanda 1/|r − r\'| em potências de r\'/r: os coeficientes são os '
    + 'polinômios de Legendre do ângulo entre r e r\'. O primeiro termo é o monopolo (a carga total, ∝ 1/r); se '
    + 'ela é zero, domina o dipolo (∝ 1/r²); se também o dipolo é zero, o quadrupolo (∝ 1/r³).',
  html: () => `<div class="el-box el-tiny" style="width:40%">${S([
    [1, 'Pela lei dos cossenos, $|\\mathbf r-\\mathbf r\'|^2=r^2+r\'^2-2rr\'\\cos\\alpha$. Para $r\\gg r\'$, a função geradora dos '
      + 'polinômios de Legendre dá $$\\frac{1}{|\\mathbf r-\\mathbf r\'|}=\\frac{1}{r}\\sum_{n=0}^{\\infty}\\left(\\frac{r\'}{r}\\right)^nP_n(\\cos\\alpha)$$'
      + 'Levando em $V=\\frac{1}{4\\pi\\epsilon_0}\\int\\frac{\\rho\\,d\\tau\'}{|\\mathbf r-\\mathbf r\'|}$:'
      + '$$V(\\mathbf r)=\\frac{1}{4\\pi\\epsilon_0}\\sum_{n=0}^{\\infty}\\frac{1}{r^{n+1}}\\int (r\')^nP_n(\\cos\\alpha)\\,\\rho\\,d\\tau\'$$'],
    [2, '<b>$n=0$, monopolo:</b> $P_0=1$, então $V\\approx\\frac{1}{4\\pi\\epsilon_0}\\frac{Q}{r}$ com $Q=\\int\\rho\\,d\\tau\'$: de longe, só a carga total.'],
    [3, '<b>$n=1$, dipolo:</b> $P_1=\\cos\\alpha$ e $r\'\\cos\\alpha=\\hat{\\mathbf r}\\cdot\\mathbf r\'$, logo '
      + '$V\\approx\\frac{1}{4\\pi\\epsilon_0}\\frac{\\mathbf p\\cdot\\hat{\\mathbf r}}{r^2}$, com $\\mathbf p=\\int\\mathbf r\'\\rho\\,d\\tau\'$. Domina quando $Q=0$.'],
    [4, '<b>$n=2$, quadrupolo:</b> com $Q=0$ e $\\mathbf p=0$ (como na figura), sobra $V\\propto\\frac{1}{r^3}$. Cada termo cai uma potência de $r$ mais rápido.'],
    [5, '<span class="el-why">Girando: são objetos 3D. O dipolo tem uma direção ($\\mathbf p$ é um vetor), por isso $V$ depende do ângulo.</span>'],
  ], { 1: 3 })}</div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(90 * DEG, -90 * DEG, 12);
    const pos = Eletro.pos(P), neg = Eletro.neg(P);
    const ball = (c, sign) => new M.Sphere({ radius: 0.26, center: c, color: sign > 0 ? pos : neg });
    const rod = (a, b) => new M.Line3D({ start: a, end: b, color: P.muted, lineWidth: 2 });
    const X = 3.0, h = 0.6, z0 = 0.6;
    return {
      mono: ball([-X, 0, z0], 1),
      di: new M.Group(rod([0, 0, z0 - h], [0, 0, z0 + h]), ball([0, 0, z0 + h], 1), ball([0, 0, z0 - h], -1)),
      quad: new M.Group(rod([X - h, 0, z0 + h], [X + h, 0, z0 + h]), rod([X + h, 0, z0 + h], [X + h, 0, z0 - h]),
        rod([X + h, 0, z0 - h], [X - h, 0, z0 - h]), rod([X - h, 0, z0 - h], [X - h, 0, z0 + h]),
        ball([X - h, 0, z0 + h], 1), ball([X + h, 0, z0 + h], -1), ball([X + h, 0, z0 - h], 1), ball([X - h, 0, z0 - h], -1)),
      labels: [
        [Eletro.tex(M, '\\text{monopolo}', [-X, -1.3], P.fg, 30), Eletro.tex(M, 'V\\propto 1/r', [-X, -2.0], P.muted, 30)],
        [Eletro.tex(M, '\\text{dipolo}', [0, -1.3], P.fg, 30), Eletro.tex(M, 'V\\propto 1/r^2', [0, -2.0], P.muted, 30)],
        [Eletro.tex(M, '\\text{quadrupolo}', [X, -1.3], P.fg, 30), Eletro.tex(M, 'V\\propto 1/r^3', [X, -2.0], P.muted, 30)],
      ],
    };
  },
  steps: [
    () => [],
    (o, { M, scene }) => { Eletro.hud(scene, o.labels[0]); return [new M.FadeIn(o.mono), ...o.labels[0].map((l) => new M.FadeIn(l))]; },
    (o, { M, scene }) => { Eletro.hud(scene, o.labels[1]); return [new M.FadeIn(o.di), ...o.labels[1].map((l) => new M.FadeIn(l))]; },
    (o, { M, scene }) => { Eletro.hud(scene, o.labels[2]); return [new M.FadeIn(o.quad), ...o.labels[2].map((l) => new M.FadeIn(l))]; },
    (o, { scene, fast }) => Eletro.cam(scene, fast, 72, -75, 12, 2.5),
  ],
});

// ---------------------------------------------------------------------------------------------------------
// The pure dipole p = p ẑ at the origin:  E ∝ [3 (p·r̂) r̂ − p] / r³, in all of space.
const dip3 = (x, y, z) => {
  const r = Math.hypot(x, y, z) || 1e-9, c = z / r;
  return [3 * c * x / r / r ** 3, 3 * c * y / r / r ** 3, (3 * c * z / r - 1) / r ** 3];
};
const PT = [1.7, 0, 1.3];                               // the point where E is drawn (world)

Eletro.slide('ex-3-33', {
  heading: 'O campo do dipolo, sem coordenadas',
  three: { phi: 72 * DEG, theta: -70 * DEG, distance: 10.5 },
  box: [42, 58],
  legend: [{ key: 'field', tex: '\\mathbf E', color: (P) => P.series[1], from: 4, label: 'campo em todo o espaço' },
           { key: 'parts', tex: '3(\\mathbf p\\cdot\\hat{\\mathbf r})\\hat{\\mathbf r},\\,-\\mathbf p', color: (P) => P.series[4], from: 3, label: 'partes' }],
  legendAt: { right: 3, top: 70 },
  notes: 'Problema 3.33. Em esféricas, com p ao longo de z, E = p/(4πε0 r³)(2 cos θ r̂ + sin θ θ̂). Escrevendo '
    + 'p = (p·r̂) r̂ + (p·θ̂) θ̂ = p cos θ r̂ − p sin θ θ̂, o termo 2 cos θ r̂ + sin θ θ̂ é exatamente 3(p·r̂)r̂ − p. A '
    + 'forma final não cita eixo nenhum. No ponto escolhido, os vetores 3(p·r̂)r̂ e −p estão aplicados no próprio '
    + 'ponto, sobrepostos ao E (a soma). As setas em todo o espaço mostram a simetria em torno do eixo.',
  html: () => `<div class="el-box el-tiny" style="width:40%">${Eletro.ex('3.33', 3)}
    <p class="el-q">Mostre que o campo de um dipolo puro pode ser escrito na forma livre de coordenadas
    $$\\mathbf E_{\\text{dip}}(\\mathbf r)=\\frac{1}{4\\pi\\epsilon_0}\\frac{1}{r^3}\\left[3(\\mathbf p\\cdot\\hat{\\mathbf r})\\hat{\\mathbf r}-\\mathbf p\\right]$$</p>${S([
    [1, 'Com $\\mathbf p=p\\,\\hat{\\mathbf z}$, $V=\\frac{p\\cos\\theta}{4\\pi\\epsilon_0r^2}$. Gradiente em esféricas: '
      + '$E_r=-\\frac{\\partial V}{\\partial r}=\\frac{2p\\cos\\theta}{4\\pi\\epsilon_0r^3}$, $E_\\theta=-\\frac{1}{r}\\frac{\\partial V}{\\partial\\theta}=\\frac{p\\sin\\theta}{4\\pi\\epsilon_0r^3}$:'
      + '$$\\mathbf E=\\frac{p}{4\\pi\\epsilon_0r^3}\\left(2\\cos\\theta\\,\\hat{\\mathbf r}+\\sin\\theta\\,\\hat{\\theta}\\right)$$'],
    [2, 'Decompomos $\\mathbf p$ na base local do ponto $\\mathbf r$ (seta cinza):'
      + '$$\\mathbf p=(\\mathbf p\\cdot\\hat{\\mathbf r})\\hat{\\mathbf r}+(\\mathbf p\\cdot\\hat{\\theta})\\hat{\\theta}=p\\cos\\theta\\,\\hat{\\mathbf r}-p\\sin\\theta\\,\\hat{\\theta}$$'],
    [3, 'Então $p\\left(2\\cos\\theta\\,\\hat{\\mathbf r}+\\sin\\theta\\,\\hat{\\theta}\\right)=3p\\cos\\theta\\,\\hat{\\mathbf r}-\\left(p\\cos\\theta\\,\\hat{\\mathbf r}-p\\sin\\theta\\,\\hat{\\theta}\\right)=3(\\mathbf p\\cdot\\hat{\\mathbf r})\\hat{\\mathbf r}-\\mathbf p$. '
      + 'No ponto: $3(\\mathbf p\\cdot\\hat{\\mathbf r})\\hat{\\mathbf r}$ (vermelho) e $-\\mathbf p$ (azul) somam $\\mathbf E$ (dourado). Nenhuma coordenada sobrou.'],
    [4, '<span class="el-why">O campo em todo o espaço (cor = intensidade, caindo como $1/r^3$): sai pela ponta de $\\mathbf p$ e volta pela base, com simetria em torno do eixo.</span>'],
  ], { 1: 2, 2: 3 })}</div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(72 * DEG, -70 * DEG, 10.5);
    const r = Math.hypot(PT[0], PT[2]), rh = [PT[0] / r, 0, PT[2] / r];
    const [ex, , ez] = dip3(...PT);
    // all three vectors drawn at the point, in one scale: 3(p·r̂)r̂, -p and their sum E (∝ 3(p·r̂)r̂ − p)
    const k = 0.75, pr = rh[2];
    const end = (v) => [PT[0] + k * v[0], 0, PT[2] + k * v[2]];
    const along = [3 * pr * rh[0], 0, 3 * pr * rh[2]], minusP = [0, 0, -1];
    const sum = [along[0] + minusP[0], 0, along[2] + minusP[2]];
    const arrow = (v, color, rad = 0.03) => new M.Arrow3D({ start: PT, end: end(v), color, shaftRadius: rad, tipRadius: rad * 3 });
    return {
      p: new M.Arrow3D({ start: [0, 0, -0.55], end: [0, 0, 0.55], color: P.accent, shaftRadius: 0.05, tipRadius: 0.13 }),
      pL: Eletro.tex(M, '\\mathbf p', [-0.5, 0.75], P.accent, 38),
      rVec: new M.Arrow3D({ start: [0, 0, 0], end: PT, color: P.muted, shaftRadius: 0.025, tipRadius: 0.08 }),
      parts: new M.Group(arrow(along, P.series[4]), arrow(minusP, P.accent)),
      E: arrow(sum, P.series[1], 0.045),
      check: Math.abs(Math.atan2(sum[2], sum[0]) - Math.atan2(ez, ex)) < 1e-9,   // the sum points along the true E
      field: Eletro.field3D(M, P, dip3, { box: [-2.4, 2.4, -2.4, 2.4, -2.4, 2.4], step: 0.8, color: P.series[1],
        stop: (x, y, z) => Math.hypot(x, y, z) < 0.6 }),
    };
  },
  steps: [
    (o, { M, scene }) => { Eletro.hud(scene, o.pL); return [new M.FadeIn(o.p), new M.FadeIn(o.pL)]; },
    (o, { M }) => [new M.FadeIn(o.rVec)],
    (o, { M }) => [new M.FadeIn(o.parts), new M.FadeIn(o.E)],
    (o, { M }) => [new M.FadeIn(o.field)],
  ],
  spin: 0.1,
});
}
