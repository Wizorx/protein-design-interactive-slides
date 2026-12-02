// 5.3 Divergência e rotacional de B.
//   div-rot   (3D) 1 ∇·B = 0, ∇×B = μ0J; B de um fio em todo o espaço · 2 superfície fechada: fluxo nulo ·
//             3 Stokes: a lei de Ampère · 4 laço que não envolve corrente
//   ampere    (3D) a lei de Ampère aplicada ao fio: 1 simetria, B = B(s) φ̂ · 2 a amperiana: ∮B·dl = B 2πs ·
//             3 B = μ0I/(2πs), em todo o espaço
//   ex-5-13   (3D) Problema 5.13 (a), corrente na superfície: 1 Ampère com simetria · 2 dentro: B = 0 ·
//             3 fora: μ0I/(2πs)
//   ex-5-13b  (3D) Problema 5.13 (b), J ∝ s: 1 J · 2 a normalização · 3 a corrente envolvida · 4 B dentro e fora
//   ex-5-13c  (2D) Problema 5.13: B(s) nos dois casos: 1 fora · 2 (a): salto μ0K · 3 (b): contínuo
{
const DEG = Eletro.DEG;

Eletro.slide('div-rot', {
  heading: 'Divergência e rotacional de B',
  three: { phi: 66 * DEG, theta: -50 * DEG, distance: 11.5 },
  box: [46, 54],
  notes: 'Calculando a divergência e o rotacional da lei de Biot–Savart (derivando sob a integral) saem ∇·B = 0 e '
    + '∇×B = μ0J. Pelo teorema da divergência, o fluxo de B através de qualquer superfície fechada é zero: tudo o '
    + 'que entra na esfera sai (não há cargas magnéticas). Pelo teorema de Stokes, a circulação de B num laço '
    + 'fechado é μ0 vezes a corrente que atravessa o laço: a lei de Ampère. Um laço que não envolve corrente tem '
    + 'circulação zero, mesmo com B diferente de zero sobre ele.',
  html: () => `<div class="el-box el-small" style="width:40%">
    <p class="el-q">$$\\nabla\\cdot\\mathbf B=0,\\qquad \\nabla\\times\\mathbf B=\\mu_0\\mathbf J$$</p>
    ${Eletro.steps([
      [1, 'Tomando a divergência e o rotacional de Biot–Savart (derivando sob a integral, com $\\nabla\\cdot\\mathbf J=0$ em magnetostática) saem as duas equações acima. '
        + '<span class="el-why">Valem ponto a ponto; as setas mostram o $\\mathbf B$ de um fio.</span>', 1],
      [2, 'Teorema da divergência numa superfície fechada (a esfera): $$\\oint_S\\mathbf B\\cdot d\\mathbf a=\\int_V(\\nabla\\cdot\\mathbf B)\\,d\\tau=0$$'
        + '<span class="el-why">O fluxo que entra sai: as linhas de $\\mathbf B$ não começam nem terminam, não há monopolos magnéticos.</span>', 2],
      [3, 'Teorema de Stokes num laço $C$ que limita a superfície $S$: '
        + '$$\\oint_C\\mathbf B\\cdot d\\mathbf l=\\int_S(\\nabla\\times\\mathbf B)\\cdot d\\mathbf a$$$$=\\mu_0\\int_S\\mathbf J\\cdot d\\mathbf a=\\mu_0 I_{\\text{env}}$$'
        + '<span class="el-why">É a lei de Ampère na forma integral.</span>', 3],
      [4, 'Lei de Ampère num laço que não envolve corrente: $I_{\\text{env}}=0$, logo $$\\oint\\mathbf B\\cdot d\\mathbf l=\\mu_0 I_{\\text{env}}=0$$'
        + '<span class="el-why">mesmo com $\\mathbf B\\neq0$ sobre ele: o que se ganha num trecho se perde no outro.</span>'],
    ])}
  </div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(66 * DEG, -50 * DEG, 11.5);
    const gold = P.series[1];
    return {
      wire: E5.wireZ(M, { radius: 0.07, height: 5.2, color: P.fg }),
      I: E5.arrow(M, [0, 0, 1.5], [0, 0, 1.0], P.fg, 0.09),
      B: Eletro.field3D(M, P, E5.wireB(0), { box: [-2.4, 2.4, -2.4, 2.4, -2, 2], step: 0.8, color: gold, len: 0.4,
        stop: (x, y) => Math.hypot(x, y) < 0.35 }),
      shell: new M.Sphere({ radius: 0.8, center: [1.6, -1.0, 0.6], color: P.accent, opacity: 0.28 }),
      loop: new M.Torus({ radius: 1.45, tubeRadius: 0.05, color: P.series[3], center: [0, 0, -0.4] }),
      out: new M.Torus({ radius: 0.55, tubeRadius: 0.045, color: P.series[4], center: [-1.6, 1.5, 1.0] }),
      leg: [E5.lab(M, 'I', [-3.7, 2.9], P.fg, 34), E5.lab(M, '\\mathbf B', [-3.7, 2.3], gold, 34),
            E5.lab(M, 'S\\ \\text{fechada}', [-3.3, 1.7], P.accent, 30), E5.lab(M, 'C,\\ I_{\\text{env}}=I', [-3.2, -2.4], P.series[3], 30),
            E5.lab(M, 'I_{\\text{env}}=0', [-3.3, -3.0], P.series[4], 30)],
    };
  },
  steps: [
    (o, { M, scene }) => { Eletro.hud(scene, o.leg.slice(0, 2));
      return [new M.FadeIn(o.wire), new M.FadeIn(o.I), new M.FadeIn(o.B, { duration: 1.4 }), ...o.leg.slice(0, 2).map((l) => new M.FadeIn(l))]; },
    (o, { M, scene }) => { Eletro.hud(scene, o.leg[2]); return [Eletro.solidIn(M, o.shell, 0.28), new M.FadeIn(o.leg[2])]; },
    (o, { M, scene }) => { Eletro.hud(scene, o.leg[3]); return [new M.FadeIn(o.loop), new M.FadeIn(o.leg[3])]; },
    (o, { M, scene }) => { Eletro.hud(scene, o.leg[4]); return [new M.FadeIn(o.out), new M.FadeIn(o.leg[4])]; },
  ],
});

// ---------------------------------------------------------------------------------------------------------
// Ampère's law for the long straight wire: an Amperian circle of radius SA, B tangent to it at every point.
const SA = 1.5;

Eletro.slide('ampere', {
  heading: 'A lei de Ampère: o campo do fio',
  three: { phi: 62 * DEG, theta: -50 * DEG, distance: 11.5 },
  box: [46, 54],
  notes: 'Com simetria, a lei de Ampère dá B numa linha. Fio infinito: B só depende de s; não tem componente radial '
    + '(o fluxo por um cilindro coaxial fechado seria não nulo, contra ∇·B = 0) nem componente z (em Biot–Savart, '
    + 'dl × r̂ é perpendicular ao fio). Na amperiana circular, B é tangente (paralelo a dl, desenhados no mesmo '
    + 'ponto) e tem módulo constante: a circulação é B 2πs, que iguala μ0I. Mesmo resultado de Biot–Savart.',
  html: () => `<div class="el-box el-small" style="width:40%">
    ${Eletro.steps([
      [1, 'Simetria do fio infinito: $\\mathbf B$ só depende de $s$. Não há componente radial (o fluxo por um cilindro coaxial seria $\\neq0$, contra $\\nabla\\cdot\\mathbf B=0$) '
        + 'nem componente $z$ (em Biot–Savart, $d\\mathbf l\\times\\hat{\\mathbf r}$ é perpendicular ao fio): $$\\mathbf B=B(s)\\,\\hat\\phi$$', 2],
      [2, 'Amperiana: um círculo de raio $s$ em torno do fio. Nele $\\mathbf B$ tem a direção de $d\\mathbf l$ (vetores desenhados no mesmo ponto) e módulo constante: '
        + '$$\\oint\\mathbf B\\cdot d\\mathbf l=B\\oint dl=B\\,2\\pi s$$'],
      [3, 'A amperiana envolve toda a corrente, $I_{\\text{env}}=I$: $$B\\,2\\pi s=\\mu_0 I\\;\\Rightarrow\\;\\mathbf B=\\frac{\\mu_0 I}{2\\pi s}\\,\\hat\\phi$$'
        + '<span class="el-why">O mesmo resultado de Biot–Savart, em uma linha.</span>'],
    ])}
  </div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(62 * DEG, -50 * DEG, 11.5);
    const gold = P.series[1], green = P.series[3], red = P.series[4];
    const Bt = [];
    for (let k = 0; k < 8; k++) {
      const a = 2 * Math.PI * k / 8, at = [SA * Math.cos(a), SA * Math.sin(a), 0];
      Bt.push(E5.arrow(M, at, [-0.75 * Math.sin(a), 0.75 * Math.cos(a), 0], gold, 0.04));
    }
    return {
      wire: E5.wireZ(M, { radius: 0.07, height: 5.2, color: P.fg }),
      I: E5.arrow(M, [0, 0, 1.5], [0, 0, 1.0], P.fg, 0.09),
      Bt: new M.Group(...Bt),
      loop: new M.Torus({ radius: SA, tubeRadius: 0.035, color: green, center: [0, 0, 0] }),
      dl: E5.arrow(M, [SA, 0, 0], [0, 0.45, 0], red, 0.06),
      sLine: new M.Line3D({ start: [0, 0, 0], end: [SA * Math.cos(-0.6), SA * Math.sin(-0.6), 0], color: P.muted, lineWidth: 3 }),
      B: Eletro.field3D(M, P, E5.wireB(0), { box: [-2.4, 2.4, -2.4, 2.4, -2, 2], step: 0.8, color: gold, len: 0.4,
        stop: (x, y, z) => Math.hypot(x, y) < 0.35 || (Math.abs(z) < 0.3 && Math.abs(Math.hypot(x, y) - SA) < 0.3) }),
      leg: [E5.lab(M, 'I', [-3.7, 2.9], P.fg, 34), E5.lab(M, '\\mathbf B', [-3.7, 2.3], gold, 34),
            E5.lab(M, 's', [-3.7, 1.7], P.muted, 32), E5.lab(M, 'd\\mathbf l', [-3.6, 1.1], red, 32)],
    };
  },
  steps: [
    (o, { M, scene }) => { Eletro.hud(scene, o.leg.slice(0, 2));
      return [new M.FadeIn(o.wire), new M.FadeIn(o.I), new M.FadeIn(o.Bt), ...o.leg.slice(0, 2).map((l) => new M.FadeIn(l))]; },
    (o, { M, scene }) => { Eletro.hud(scene, o.leg.slice(2));
      return [new M.FadeIn(o.loop), new M.FadeIn(o.dl), new M.FadeIn(o.sLine), ...o.leg.slice(2).map((l) => new M.FadeIn(l))]; },
    (o, { M }) => [new M.FadeIn(o.B, { duration: 1.4 })],
  ],
});

// ---------------------------------------------------------------------------------------------------------
// Problem 5.13: a long wire of radius WA along z. (a) the current on its surface (K = I/2πa); (b) J ∝ s.
const WA = 1.1;
const thick = (M, P) => E5.wireZ(M, { radius: WA, height: 4.6, color: P.series[0], opacity: 0.22 });
const phiHat = (x, y, m) => { const s = Math.hypot(x, y); return s < 1e-6 ? [0, 0, 0] : [-y / s * m, x / s * m, 0]; };
const statement = `<p class="el-q">Um fio longo de raio $a$ conduz uma corrente estacionária $I$. Encontre $\\mathbf B$ dentro e fora do fio
  se (a) a corrente está distribuída uniformemente na superfície; (b) a densidade de corrente é $J\\propto s$.</p>`;

Eletro.slide('ex-5-13', {
  heading: 'Fio grosso (a): corrente na superfície',
  three: { phi: 64 * DEG, theta: -50 * DEG, distance: 12 },
  box: [46, 54],
  legend: [{ key: 'K', tex: '\\mathbf K', color: (P) => P.series[4], from: 1, label: 'corrente superficial' },
           { key: 'B', tex: '\\mathbf B', color: (P) => P.series[1], from: 3, label: 'campo magnético' }],
  notes: 'Problema 5.13 (a). A corrente corre na superfície do fio (setas vermelhas, desenhadas na própria '
    + 'superfície). Pela simetria, B = B(s) φ̂ e Ampère numa amperiana circular dá B 2πs = μ0 I_env. Dentro, a '
    + 'amperiana não envolve corrente: B = 0 (não há setas dentro do cilindro). Fora, envolve tudo: μ0I/(2πs), '
    + 'como um fio fino. O campo salta de μ0K na superfície.',
  html: () => `<div class="el-box el-small" style="width:40%">${Eletro.ex('5.13 (a)', 5)}${statement}
    ${Eletro.steps([
      [1, 'Pela simetria, $\\mathbf B=B(s)\\,\\hat\\phi$; Ampère numa amperiana circular de raio $s$: $$B\\,2\\pi s=\\mu_0 I_{\\text{env}}(s)$$', 2],
      [2, 'Dentro ($s<a$) a amperiana não envolve corrente nenhuma: $I_{\\text{env}}=0\\;\\Rightarrow\\;\\mathbf B=0$.'],
      [3, 'Fora ($s>a$) ela envolve toda a corrente: $$\\mathbf B=\\frac{\\mu_0 I}{2\\pi s}\\,\\hat\\phi$$'
        + '<span class="el-why">Na superfície $B$ salta de $0$ a $\\mu_0 I/(2\\pi a)=\\mu_0 K$, com $K=I/(2\\pi a)$.</span>'],
    ])}
  </div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(64 * DEG, -50 * DEG, 12);
    const red = P.series[4], green = P.series[3], gold = P.series[1];
    const K = [];
    for (let k = 0; k < 10; k++) for (const z of [-1.6, 0.0, 1.6]) {
      const a = 2 * Math.PI * k / 10;
      K.push(E5.arrow(M, [WA * Math.cos(a), WA * Math.sin(a), z - 0.3], [0, 0, 0.6], red, 0.035));
    }
    return {
      wire: thick(M, P),
      K: new M.Group(...K),
      inner: new M.Torus({ radius: 0.55, tubeRadius: 0.035, color: green, center: [0, 0, 0.8] }),
      outer: new M.Torus({ radius: 1.9, tubeRadius: 0.035, color: green, center: [0, 0, 0.8] }),
      B: Eletro.field3D(M, P, (x, y) => (Math.hypot(x, y) < WA ? [0, 0, 0] : phiHat(x, y, 1 / Math.hypot(x, y))),
        { box: [-2.4, 2.4, -2.4, 2.4, -2, 2], step: 0.8, color: gold, len: 0.4 }),
      leg: [E5.lab(M, 'I_{\\text{env}}=0', [-3.3, 2.9], green, 30), E5.lab(M, 'I_{\\text{env}}=I', [-3.3, 2.3], green, 30)],
    };
  },
  steps: [
    (o, { M }) => [Eletro.solidIn(M, o.wire, 0.22), new M.FadeIn(o.K)],
    (o, { M, scene }) => { Eletro.hud(scene, o.leg[0]); return [new M.FadeIn(o.inner), new M.FadeIn(o.leg[0])]; },
    (o, { M, scene }) => { Eletro.hud(scene, o.leg[1]); return [new M.FadeIn(o.outer), new M.FadeIn(o.leg[1]), new M.FadeIn(o.B, { duration: 1.4 })]; },
  ],
});

const S0 = 0.65;   // the Amperian circle / shell inside the wire in (b)

Eletro.slide('ex-5-13b', {
  heading: 'Fio grosso (b): corrente proporcional a s',
  three: { phi: 64 * DEG, theta: -50 * DEG, distance: 12 },
  box: [46, 54],
  legend: [{ key: 'J', tex: '\\mathbf J', color: (P) => P.series[4], from: 1, label: 'densidade de corrente' },
           { key: 'B', tex: '\\mathbf B', color: (P) => P.series[1], from: 4, label: 'campo magnético' }],
  notes: 'Problema 5.13 (b). J = ks ẑ: nula no eixo e máxima na superfície (as setas de J ficam mais fortes para '
    + 'fora). A constante k sai da corrente total, somando cascas cilíndricas de área 2πs ds: I = 2πka³/3. A '
    + 'corrente dentro de uma amperiana de raio s < a é I s³/a³, e Ampère dá B = μ0Is²/(2πa³) dentro; fora, '
    + 'μ0I/(2πs). As setas de B mostram o campo crescendo dentro do fio e caindo fora.',
  html: () => `<div class="el-box el-small" style="width:40%">${Eletro.ex('5.13 (b)', 5)}
    ${Eletro.steps([
      [1, 'Escrevemos $\\mathbf J=ks\\,\\hat{\\mathbf z}$: <span class="el-why">nula no eixo, máxima na superfície.</span>', 2],
      [2, 'A constante $k$ sai da corrente total, somando cascas de raio $s$ e área $2\\pi s\\,ds$: '
        + '$$I=\\int_0^a ks\\,2\\pi s\\,ds=\\frac{2\\pi k a^3}{3}\\;\\Rightarrow\\;J=\\frac{3I}{2\\pi a^3}\\,s$$', 3],
      [3, 'Corrente dentro da amperiana de raio $s<a$: $$I_{\\text{env}}=\\int_0^s ks\'\\,2\\pi s\'\\,ds\'=\\frac{2\\pi k s^3}{3}=I\\,\\frac{s^3}{a^3}$$'],
      [4, 'Ampère: $$B\\,2\\pi s=\\mu_0 I\\,\\frac{s^3}{a^3}\\;\\Rightarrow\\;\\mathbf B=\\frac{\\mu_0 I s^2}{2\\pi a^3}\\,\\hat\\phi\\quad(s<a)$$'
        + '<span class="el-why">Fora, como em (a): $\\mu_0 I/(2\\pi s)$.</span>'],
    ])}
  </div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(64 * DEG, -50 * DEG, 12);
    const red = P.series[4], green = P.series[3], gold = P.series[1];
    return {
      wire: thick(M, P),
      J: Eletro.field3D(M, P, (x, y) => { const s = Math.hypot(x, y); return s < WA ? [0, 0, s / WA + 1e-9] : [0, 0, 0]; },
        { box: [-1.0, 1.0, -1.0, 1.0, -1.8, 2.2], step: 0.5, color: red, len: 0.4, ref: 1, radius: 0.025 }),
      shell: E5.wireZ(M, { radius: S0, height: 4.6, color: P.accent, opacity: 0.3 }),
      amp: new M.Torus({ radius: S0, tubeRadius: 0.035, color: green, center: [0, 0, 2.3] }),
      B: Eletro.field3D(M, P, (x, y) => { const s = Math.hypot(x, y); return phiHat(x, y, s < WA ? (s / WA) ** 2 : WA / s); },
        { box: [-2.4, 2.4, -2.4, 2.4, -2, 2], step: 0.8, color: gold, len: 0.4, ref: 1 }),
      leg: [E5.lab(M, '2\\pi s\\,ds', [-3.4, 2.9], P.accent, 30), E5.lab(M, 'I_{\\text{env}}(s)', [-3.4, 2.3], green, 30)],
    };
  },
  steps: [
    (o, { M }) => [Eletro.solidIn(M, o.wire, 0.22), new M.FadeIn(o.J, { duration: 1.2 })],
    (o, { M, scene }) => { Eletro.hud(scene, o.leg[0]); return [Eletro.solidIn(M, o.shell, 0.3), new M.FadeIn(o.leg[0])]; },
    (o, { M, scene }) => { Eletro.hud(scene, o.leg[1]); return [new M.FadeIn(o.amp), new M.FadeIn(o.leg[1])]; },
    (o, { M }) => [new M.FadeIn(o.B, { duration: 1.4 })],
  ],
});

// ---------------------------------------------------------------------------------------------------------
// B(s) for both cases in units of μ0I/(2πa), with x = s/a.
Eletro.slide('ex-5-13c', {
  heading: 'Fio grosso: B(s) nos dois casos',
  notes: 'Problema 5.13, comparação. Fora do fio, os dois casos dão μ0I/(2πs): só importa a corrente total. '
    + 'Dentro: (a) B = 0 e um salto μ0K na superfície, onde corre a corrente superficial; (b) B cresce como s² e '
    + 'encontra o valor de fora em s = a: contínuo, porque não há corrente superficial.',
  html: () => `<div class="el-box el-small" style="width:42%">${Eletro.ex('5.13', 5)}
    ${Eletro.steps([
      [1, 'Fora, nos dois casos, $B=\\dfrac{\\mu_0 I}{2\\pi s}$: <span class="el-why">a amperiana envolve toda a corrente; só importa o total.</span>'],
      [2, '(a) $B=0$ dentro e um salto na superfície: $$\\Delta B=\\frac{\\mu_0 I}{2\\pi a}=\\mu_0 K,\\qquad K=\\frac{I}{2\\pi a}$$'
        + '<span class="el-why">Uma corrente superficial faz $\\mathbf B$ saltar.</span>'],
      [3, '(b) Dentro, $B=\\dfrac{\\mu_0 I s^2}{2\\pi a^3}$; em $s=a$ vale $\\dfrac{\\mu_0 I}{2\\pi a}$, '
        + '<span class="el-why">igual ao valor de fora: $B$ é contínuo, pois não há corrente superficial.</span>'],
    ])}
  </div>`,
  build: ({ M, P }) => {
    const axes = new M.Axes({ xRange: [0, 4, 1], yRange: [0, 1.2, 0.2], xLength: 6.0, yLength: 4.4, color: P.muted }).moveTo([4.0, -0.4, 0]);
    return {
      axes,
      xl: Eletro.tex(M, 's/a', axes.c2p(3.8, 0.1), P.muted, 28),
      yl: Eletro.tex(M, 'B\\big/\\tfrac{\\mu_0 I}{2\\pi a}', axes.c2p(0.9, 1.32), P.muted, 26),
      edge: new M.DashedLine({ start: axes.c2p(1, 0), end: axes.c2p(1, 1.15), color: P.muted, strokeWidth: 2 }),
      edgeL: Eletro.tex(M, 's=a', axes.c2p(1, -0.1), P.muted, 24),
      outside: axes.plot((x) => 1 / x, { xRange: [1, 4], color: P.fg, strokeWidth: 4.5 }),
      lo: Eletro.tex(M, '\\propto 1/s', axes.c2p(2.4, 0.62), P.fg, 26),
      inA: axes.plot(() => 0.004, { xRange: [0, 1], color: P.series[4], strokeWidth: 6 }),
      jumpA: new M.DashedLine({ start: axes.c2p(1, 0), end: axes.c2p(1, 1), color: P.series[4], strokeWidth: 3.5 }),
      la: Eletro.tex(M, '(a)\\ B=0', axes.c2p(0.5, 0.12), P.series[4], 24),
      lj: Eletro.tex(M, '\\mu_0 K', axes.c2p(1.35, 0.5), P.series[4], 24),
      inB: axes.plot((x) => x * x, { xRange: [0, 1], color: P.accent, strokeWidth: 5 }),
      lb: Eletro.tex(M, '(b)\\ \\propto s^2', axes.c2p(0.45, 0.75), P.accent, 26),
    };
  },
  steps: [
    (o, { M }) => [new M.Create(o.axes), new M.FadeIn(o.xl), new M.FadeIn(o.yl), new M.Create(o.edge), new M.FadeIn(o.edgeL),
      new M.Create(o.outside), new M.FadeIn(o.lo)],
    (o, { M }) => [new M.Create(o.inA), new M.Create(o.jumpA), new M.FadeIn(o.la), new M.FadeIn(o.lj)],
    (o, { M }) => [new M.Create(o.inB), new M.FadeIn(o.lb)],
  ],
});
}
