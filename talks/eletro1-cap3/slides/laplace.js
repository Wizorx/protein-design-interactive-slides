// 3.1 A equação de Laplace. Every slide pairs the figure with numbered explanatory text (qualitative reason +
// derivation, formulas in LaTeX) revealed click by click.
//   laplace-eq     1 Poisson a partir de Gauss · 2 Laplace onde não há carga · 3 o problema típico: V nas fronteiras
//   laplace-1d     1 V'' = 0 e os valores nas pontas · 2 integrando: a reta · 3 a média dos vizinhos (dedução)
//   laplace-media  (3D) 1 membrana presa à moldura · 2 relaxação até a solução · 3 média num círculo ·
//                  4 vista rasante: sem picos nem vales no interior
//   ex-3-3         Problema 3.3: 1 laplaciano radial · 2 integrando: V = -c/r + k · 3 cilíndricas: V = c ln s + k ·
//                  4 as constantes
//   unicidade      1 primeiro teorema · 2 a prova: V3 = V1 - V2 · 3 segundo teorema · 4 consequência
{
const L = -4.1;   // x of the left column of equations
const S = Eletro.steps;

Eletro.slide('laplace-eq', {
  heading: 'Da equação de Poisson à de Laplace',
  notes: 'Onde há carga, o potencial obedece Poisson; numa região sem carga, Laplace. O problema típico do '
    + 'capítulo: conhecemos V nas fronteiras (condutores a potenciais dados) e queremos V no meio, sem conhecer '
    + 'a carga induzida. As técnicas do capítulo (imagens, separação de variáveis, multipolos) resolvem Laplace.',
  html: () => `<div class="el-box el-right el-small" style="width:45%">${S([
    [1, 'Partimos da lei de Gauss na forma diferencial, $\\nabla\\cdot\\mathbf E=\\rho/\\epsilon_0$, e de '
      + '$\\mathbf E=-\\nabla V$ (o campo eletrostático tem rotacional nulo). Substituindo:'
      + '$$\\nabla\\cdot(-\\nabla V)=\\frac{\\rho}{\\epsilon_0}\\;\\Rightarrow\\;\\nabla^2V=-\\frac{\\rho}{\\epsilon_0}$$'
      + '<span class="el-why">É a <b>equação de Poisson</b>: a densidade $\\rho$ é a fonte de $V$.</span>'],
    [2, 'Numa região <b>sem carga</b>, $\\rho=0$ e sobra a <b>equação de Laplace</b>, $\\nabla^2V=0$. Em cartesianas, '
      + 'a soma das três segundas derivadas de $V$ é zero.'],
    [3, 'O problema típico: conhecemos $V$ nas <b>fronteiras</b> (condutores a potenciais dados), mas não a carga '
      + 'induzida neles, então não dá para integrar a lei de Coulomb. Resolvemos $\\nabla^2V=0$ com essas '
      + 'condições de contorno.'],
  ])}</div>`,
  build: ({ M, P }) => ({
    poisson: new M.MathTex({ latex: '\\nabla^2 V = -\\dfrac{\\rho}{\\epsilon_0}', color: P.fg, fontSize: 50 }).moveTo([L, 1.9, 0]),
    laplace: new M.MathTex({ latex: '\\nabla^2 V = 0', color: P.accent, fontSize: 50 }).moveTo([L, 0.3, 0]),
    cart: new M.MathTex({ latex: '\\dfrac{\\partial^2 V}{\\partial x^2}+\\dfrac{\\partial^2 V}{\\partial y^2}+\\dfrac{\\partial^2 V}{\\partial z^2}=0',
      color: P.muted, fontSize: 34 }).moveTo([L, -0.95, 0]),
    bc: new M.MathTex({ latex: 'V\\big|_{\\text{fronteira}}\\ \\text{dado} \\;\\Rightarrow\\; V\\ \\text{no interior}', color: P.series[1], fontSize: 34 })
      .moveTo([L, -2.4, 0]),
  }),
  steps: [
    ({ poisson }, { M }) => [new M.Write(poisson)],
    ({ laplace, cart }, { M }) => [new M.Write(laplace), new M.FadeIn(cart)],
    ({ bc }, { M }) => [new M.Write(bc)],
  ],
});

// ---------------------------------------------------------------------------------------------------------
Eletro.slide('laplace-1d', {
  heading: 'Laplace em uma dimensão',
  notes: 'O caso 1D já mostra tudo: a solução é uma reta, fixada pelos dois valores de contorno, e cada ponto é '
    + 'a média dos vizinhos à mesma distância. Consequência: não há máximos nem mínimos locais no interior.',
  html: () => `<div class="el-box el-right el-tiny" style="width:42%">${S([
    [1, 'Se $V$ depende só de $x$, Laplace vira $\\dfrac{d^2V}{dx^2}=0$. As condições de contorno são os valores '
      + '$V(0)$ e $V(L)$ nas duas pontas.'],
    [2, 'Integrando uma vez: $\\dfrac{dV}{dx}=m$ (constante). Integrando de novo: $V(x)=mx+b$. '
      + 'As duas constantes saem dos dois valores de contorno: $b=V(0)$ e $m=\\dfrac{V(L)-V(0)}{L}$. '
      + '<span class="el-why">A solução existe e é única.</span>'],
    [3, 'Média dos vizinhos: $$\\tfrac12\\left[V(x+a)+V(x-a)\\right]=\\tfrac12\\left[m(x+a)+b+m(x-a)+b\\right]=mx+b=V(x)$$'
      + '<span class="el-why">Logo $V$ não tem máximos nem mínimos locais: os extremos ficam nas pontas. Essa '
      + 'propriedade vale em 2D e 3D.</span>'],
  ])}</div>`,
  build: ({ M, P }) => {
    const axes = new M.Axes({ xRange: [0, 6, 1], yRange: [0, 5, 1], xLength: 7, yLength: 5, color: P.muted })
      .moveTo([-3.6, -0.4, 0]);
    const V = (x) => 4.2 - 0.5 * x, xa = 3, a = 1.6;
    return {
      axes,
      labels: [Eletro.tex(M, 'x', axes.c2p(6.3, 0.35), P.muted, 34), Eletro.tex(M, 'V', axes.c2p(0.4, 5.2), P.muted, 34)],
      ends: [new M.Dot({ point: axes.c2p(0, V(0)), color: P.fg, radius: 0.11 }), new M.Dot({ point: axes.c2p(6, V(6)), color: P.fg, radius: 0.11 })],
      endL: [Eletro.tex(M, 'V(0)', axes.c2p(0.55, V(0) + 0.45), P.fg, 30), Eletro.tex(M, 'V(L)', axes.c2p(5.6, V(6) + 0.5), P.fg, 30)],
      line: axes.plot(V, { color: P.accent, strokeWidth: 5 }),
      nbrs: [
        new M.Dot({ point: axes.c2p(xa - a, V(xa - a)), color: P.series[1], radius: 0.1 }),
        new M.Dot({ point: axes.c2p(xa + a, V(xa + a)), color: P.series[1], radius: 0.1 }),
        new M.DashedLine({ start: axes.c2p(xa - a, 0), end: axes.c2p(xa - a, V(xa - a)), color: P.series[1], strokeWidth: 2 }),
        new M.DashedLine({ start: axes.c2p(xa + a, 0), end: axes.c2p(xa + a, V(xa + a)), color: P.series[1], strokeWidth: 2 }),
        Eletro.tex(M, 'x-a', axes.c2p(xa - a, -0.4), P.series[1], 28), Eletro.tex(M, 'x+a', axes.c2p(xa + a, -0.4), P.series[1], 28),
      ],
      mid: new M.Dot({ point: axes.c2p(xa, V(xa)), color: P.series[4], radius: 0.14 }),
    };
  },
  steps: [
    (o, { M }) => [new M.Create(o.axes), ...o.labels.map((l) => new M.FadeIn(l)), ...o.ends.map((d) => new M.GrowFromCenter(d)),
      ...o.endL.map((l) => new M.FadeIn(l))],
    (o, { M }) => [new M.Create(o.line)],
    async (o, { M, play }) => {
      await play(...o.nbrs.map((n) => new M.FadeIn(n)));
      await play(new M.GrowFromCenter(o.mid));
      await play(new M.Indicate(o.mid));
    },
  ],
});

// ---------------------------------------------------------------------------------------------------------
// Laplace in 2D as a stretched membrane (a 3D scene): the edge of the square is held at a fixed height V(x, y),
// the inside starts flat and relaxes (each grid point -> mean of its neighbours) to the solution of ∇²V = 0.
// The relaxation snapshots are computed once in build(); the surface is redrawn from them (Surface3D.setFunc).
const N = 25, H = 3, DX = 2 * H / (N - 1);               // grid on [-3, 3]², spacing 0.25
const edge = (x, y) => (y >= H - 1e-9 ? 1.4 * Math.cos(Math.PI * x / (2 * H))
  : y <= -H + 1e-9 ? -1.0 * Math.sin(Math.PI * x / H) : 0);
function relax() {
  const v = Array.from({ length: N }, (_, j) => Array.from({ length: N }, (_, i) => {
    const x = -H + i * DX, y = -H + j * DX;
    return (i === 0 || j === 0 || i === N - 1 || j === N - 1) ? edge(x, y) : 0;
  }));
  const snaps = [v.map((r) => r.slice())];
  let it = 0;
  for (let s = 1; s <= 30; s++) {
    const target = Math.round(220 * (s / 30) ** 2);
    for (; it < target; it++) {               // over-relaxed Gauss–Seidel: same fixed point, fewer sweeps
      for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) {
        const avg = (v[j][i - 1] + v[j][i + 1] + v[j - 1][i] + v[j + 1][i]) / 4;
        v[j][i] += 1.6 * (avg - v[j][i]);
      }
    }
    snaps.push(v.map((r) => r.slice()));
  }
  return snaps;
}
// bilinear value of a snapshot at (x, y)
const at = (g, x, y) => {
  const fi = Math.min(N - 1.0001, Math.max(0, (x + H) / DX)), fj = Math.min(N - 1.0001, Math.max(0, (y + H) / DX));
  const i = Math.floor(fi), j = Math.floor(fj), a = fi - i, b = fj - j;
  return (1 - a) * (1 - b) * g[j][i] + a * (1 - b) * g[j][i + 1] + (1 - a) * b * g[j + 1][i] + a * b * g[j + 1][i + 1];
};

Eletro.slide('laplace-media', {
  heading: 'Laplace em 2D: uma membrana esticada',
  notes: 'A solução de Laplace em 2D se comporta como uma membrana elástica presa a uma moldura: a altura da '
    + 'moldura é o potencial no contorno. Método de relaxação: troque cada ponto pela média dos vizinhos e repita; '
    + 'a superfície converge para a solução. Propriedade da média: V no centro de um círculo (em 3D, de uma '
    + 'esfera) é a média de V sobre ele. Logo não há picos nem vales no interior: os extremos ficam na moldura. '
    + 'Daí o teorema de Earnshaw (Problema 3.2).',
  three: { phi: 62 * Eletro.DEG, theta: -58 * Eletro.DEG, distance: 12 },
  box: [0, 58],
  html: () => `<div class="el-box el-right el-tiny" style="width:38%">${S([
    [1, '<b>Moldura fixa.</b> Em 2D desenhamos $V(x,y)$ como altura. O contorno do quadrado é mantido num potencial '
      + 'dado (a moldura dourada); por dentro começamos com $V=0$.'],
    [2, '<b>Relaxação.</b> Discretizando, $\\nabla^2V=0$ vira $V_{i,j}=\\tfrac14\\left(V_{i+1,j}+V_{i-1,j}+V_{i,j+1}+V_{i,j-1}\\right)$: '
      + 'cada ponto é a média dos quatro vizinhos. Repetindo a troca, a superfície converge para a solução.'],
    [3, '<b>Média sobre o círculo.</b> $$V(\\mathbf r_0)=\\frac{1}{2\\pi R}\\oint V\\,dl$$ '
      + '<span class="el-why">Em 3D: $V$ no centro é a média sobre uma esfera, $\\frac{1}{4\\pi R^2}\\oint V\\,da$.</span>'],
    [4, '<b>Sem picos nem vales.</b> Um máximo no interior não pode ser a média dos vizinhos; os extremos ficam na moldura. '
      + '<span class="el-why">Daí o teorema de Earnshaw: nenhuma carga fica em equilíbrio estável só com forças eletrostáticas.</span>'],
  ], { 1: 2, 2: 3 })}</div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(62 * Eletro.DEG, -58 * Eletro.DEG, 12);   // build() runs on every rebuild: reset the camera
    const snaps = relax(), last = snaps[snaps.length - 1];
    const surfAt = (g) => (u, v) => [u, v, at(g, u, v)];
    const surf = new M.Surface3D({ func: surfAt(snaps[0]), uRange: [-H, H], vRange: [-H, H], uResolution: N - 1,
      vResolution: N - 1, color: P.accent, opacity: 0.85, doubleSided: true });
    const mesh = new M.Surface3D({ func: surfAt(snaps[0]), uRange: [-H, H], vRange: [-H, H], uResolution: 12,
      vResolution: 12, color: P.fg, opacity: 0.35, wireframe: true });
    const rim = [];
    for (let k = 0; k <= 96; k++) {          // the frame, walked round the square
      const t = k / 96 * 4, s = t % 1, side = Math.floor(t) % 4;
      const [x, y] = [[-H + 2 * H * s, -H], [H, -H + 2 * H * s], [H - 2 * H * s, H], [-H, H - 2 * H * s]][side];
      rim.push([x, y, edge(x, y)]);
    }
    const x0 = 0.4, y0 = 0.6, r0 = 1.4;
    const loop = Array.from({ length: 64 }, (_, k) => {
      const a = 2 * Math.PI * k / 64, x = x0 + r0 * Math.cos(a), y = y0 + r0 * Math.sin(a);
      return [x, y, at(last, x, y) + 0.04];
    });
    return {
      surf, mesh, snaps, surfAt,
      frame: new M.TubeFromPoints({ points: rim, radius: 0.06, color: P.series[1], closed: true }),
      axes: new M.ThreeDAxes({ xRange: [-3.5, 3.5, 1], yRange: [-3.5, 3.5, 1], zRange: [-2, 2, 1], xLength: 7, yLength: 7,
        zLength: 4, axisColor: P.muted }),
      loop: new M.TubeFromPoints({ points: loop, radius: 0.045, color: P.series[4], closed: true }),
      centre: new M.Sphere({ center: [x0, y0, at(last, x0, y0) + 0.05], radius: 0.13, color: P.series[4] }),
    };
  },
  steps: [
    ({ axes, frame, surf, mesh }, { M }) => [new M.FadeIn(axes), new M.Create(frame), new M.FadeIn(surf), new M.FadeIn(mesh)],
    ({ surf, mesh, snaps, surfAt }, { M }) => {
      const k = (a) => snaps[Math.round(a * (snaps.length - 1))];
      return [new M.UpdateFromAlphaFunc(surf, (m, a) => m.setFunc(surfAt(k(a))), { duration: 3.5, rateFunc: (t) => t }),
              new M.UpdateFromAlphaFunc(mesh, (m, a) => m.setFunc(surfAt(k(a))), { duration: 3.5, rateFunc: (t) => t })];
    },
    ({ loop, centre }, { M }) => [new M.FadeIn(loop), new M.FadeIn(centre)],
    (o, { scene, fast }) => Eletro.cam(scene, fast, 82, -25, 12),
  ],
});

// ---------------------------------------------------------------------------------------------------------
Eletro.slide('ex-3-3', {
  heading: 'Laplace com simetria esférica e cilíndrica',
  notes: 'Problema 3.3. Com V = V(r), só sobra o termo radial do laplaciano; integrando duas vezes, V = -c/r + k '
    + '(o potencial de uma carga pontual, ou o de um capacitor esférico entre as cascas). Com V = V(s) em '
    + 'cilíndricas, V = c ln s + k: o potencial de um fio ou de um cabo coaxial. As constantes vêm do contorno.',
  html: () => `<div class="el-box el-tiny" style="width:46%">${Eletro.ex('3.3', 3)}
    <p class="el-q">Encontre a solução geral da equação de Laplace em esféricas quando $V$ depende só de $r$, e em
    cilíndricas quando $V$ depende só de $s$.</p>${S([
    [1, 'Em esféricas, se $V=V(r)$, as derivadas em $\\theta$ e $\\phi$ somem e só fica o termo radial do laplaciano:'
      + '$$\\frac{1}{r^2}\\frac{d}{dr}\\left(r^2\\frac{dV}{dr}\\right)=0$$'],
    [2, 'Multiplicando por $r^2$ e integrando: $r^2\\dfrac{dV}{dr}=c$. Então $\\dfrac{dV}{dr}=\\dfrac{c}{r^2}$ e, integrando de novo,'
      + '$$V(r)=-\\frac{c}{r}+k$$<span class="el-why">É o potencial de uma carga pontual, mais uma constante.</span>'],
    [3, 'Em cilíndricas, com $V=V(s)$: $\\dfrac{1}{s}\\dfrac{d}{ds}\\left(s\\dfrac{dV}{ds}\\right)=0\\Rightarrow s\\dfrac{dV}{ds}=c'
      + '\\Rightarrow\\dfrac{dV}{ds}=\\dfrac{c}{s}$, logo $$V(s)=c\\ln s+k$$<span class="el-why">É o potencial de um fio infinito carregado.</span>'],
    [4, 'As constantes $c$ e $k$ saem das condições de contorno: por exemplo, os potenciais das duas cascas de um '
      + 'capacitor esférico ou dos dois condutores de um cabo coaxial.'],
  ], { 1: 2, 2: 3 })}</div>`,
  build: ({ M, P }) => {
    const axes = new M.Axes({ xRange: [0, 6, 1], yRange: [-1.5, 4, 1], xLength: 6, yLength: 4.6, color: P.muted })
      .moveTo([4.2, -0.2, 0]);
    const sph = (r) => 0.9 / r, cyl = (s) => 0.8 - 0.9 * Math.log(s);
    return {
      axes,
      labels: [Eletro.tex(M, 'r,\\;s', axes.c2p(5.8, 0.45), P.muted, 32), Eletro.tex(M, 'V', axes.c2p(0.4, 4.2), P.muted, 34)],
      g1: axes.plot(sph, { xRange: [0.23, 6], color: P.series[1], strokeWidth: 5 }),
      g2: axes.plot(cyl, { xRange: [0.15, 6], color: P.series[3], strokeWidth: 5 }),
      t1: Eletro.tex(M, '-\\dfrac{c}{r}+k', axes.c2p(1.6, 2.4), P.series[1], 32),
      t2: Eletro.tex(M, 'c\\ln s+k', axes.c2p(4.6, -0.3), P.series[3], 32),
      note: Eletro.tex(M, '(c<0)', axes.c2p(4.6, -1.0), P.muted, 26),
    };
  },
  steps: [
    ({ axes, labels }, { M }) => [new M.Create(axes), ...labels.map((l) => new M.FadeIn(l))],
    ({ g1, t1 }, { M }) => [new M.Create(g1), new M.FadeIn(t1)],
    ({ g2, t2, note }, { M }) => [new M.Create(g2), new M.FadeIn(t2), new M.FadeIn(note)],
    ({ g1, g2 }, { M }) => [new M.Indicate(g1), new M.Indicate(g2)],
  ],
});

// ---------------------------------------------------------------------------------------------------------
// Uniqueness: a volume bounded by S. Step 3 puts conductors with given charges inside (second theorem).
Eletro.slide('unicidade', {
  heading: 'Teoremas de unicidade',
  notes: 'Primeiro teorema: em um volume, V é único se a densidade de carga e o valor de V na fronteira são dados. '
    + 'Prova: a diferença de duas soluções obedece Laplace e é zero na fronteira; pela propriedade da média, é '
    + 'zero em todo lugar. É isso que legitima o método das imagens: se adivinhamos uma solução que satisfaz as '
    + 'condições, ela é a solução. Segundo teorema: com condutores, basta dar a carga total de cada um.',
  html: () => `<div class="el-box el-right el-tiny" style="width:41%">${S([
    [1, '<b>1º teorema.</b> Se a densidade $\\rho$ dentro de um volume e o potencial $V$ na superfície $S$ que o envolve são dados, '
      + 'então $V$ é único dentro do volume.'],
    [2, '<b>Prova.</b> Sejam $V_1$ e $V_2$ duas soluções e $V_3=V_1-V_2$. Então $\\nabla^2V_3=\\nabla^2V_1-\\nabla^2V_2=-\\frac{\\rho}{\\epsilon_0}+\\frac{\\rho}{\\epsilon_0}=0$ '
      + 'e $V_3=0$ em $S$. Como $V_3$ obedece Laplace, não tem máximos nem mínimos no interior: logo $V_3\\equiv0$ e $V_1=V_2$.'],
    [3, '<b>2º teorema.</b> Com condutores dentro do volume, basta dar $\\rho$ e a carga total $Q_i$ de cada condutor: o campo $\\mathbf E$ fica único.'],
    [4, '<b>Consequência prática.</b> Qualquer solução que satisfaça as condições é <i>a</i> solução, mesmo que obtida por um truque '
      + '(imagens, separação de variáveis).'],
  ])}</div>`,
  build: ({ M, P }) => {
    const c = [-3.6, -0.3, 0];
    const blob = new M.Ellipse({ width: 7.2, height: 5.2, color: P.accent, strokeWidth: 5, fillOpacity: 0.07 }).moveTo(c);
    const rho = [[-1.9, 1.2], [-2.6, 0.2], [0.9, 1.4], [2.6, 0.4], [-0.4, -1.6], [0.6, 0.6], [-2.2, -1.0]]
      .map(([x, y], k) => new M.Dot({ point: [c[0] + x, c[1] + y, 0], radius: 0.07, color: k % 2 ? P.series[4] : P.series[2] }));
    // circle and label kept apart: a MathTex inside a VGroup loses its position (it renders asynchronously)
    const cond = (x, y, r, q) => [
      new M.Circle({ radius: r, color: P.fg, fillOpacity: 0.25, strokeWidth: 3 }).moveTo([c[0] + x, c[1] + y, 0]),
      new M.MathTex({ latex: q, color: P.fg, fontSize: 30 }).moveTo([c[0] + x, c[1] + y, 0])];
    return {
      blob, rho,
      S: new M.MathTex({ latex: 'V\\ \\text{dado em } S', color: P.accent, fontSize: 32 }).moveTo([c[0] + 2.6, c[1] + 2.85, 0]),
      vol: new M.MathTex({ latex: '\\rho\\ \\text{dado}', color: P.muted, fontSize: 30 }).moveTo([c[0] - 2.5, c[1] + 1.75, 0]),
      diff: new M.MathTex({ latex: '\\nabla^2 V_3 = 0,\\quad V_3\\big|_S = 0 \\;\\Rightarrow\\; V_3 \\equiv 0', color: P.fg, fontSize: 32 })
        .moveTo([c[0], c[1] - 3.15, 0]),
      conds: [...cond(-0.6, 0.2, 0.7, 'Q_1'), ...cond(1.6, -1.0, 0.55, 'Q_2')],
    };
  },
  steps: [
    ({ blob, rho, S, vol }, { M }) => [new M.Create(blob), ...rho.map((d) => new M.FadeIn(d)), new M.FadeIn(S), new M.FadeIn(vol)],
    ({ diff }, { M }) => [new M.Write(diff)],
    ({ conds, diff }, { M }) => [...conds.map((m) => new M.FadeIn(m)), new M.FadeOut(diff)],
    () => [],
  ],
});
}
