// Closing summary of chapter 5: one numbered point per section (one per click), each with the exercise worked
// in the deck. Formulas in LaTeX through Eletro.slide; no scene.
Eletro.slide('resumo', {
  heading: 'Resumo do capítulo 5',
  notes: 'Resumo: a força magnética, as duas maneiras de calcular B (Biot–Savart e Ampère) e o potencial vetor. '
    + 'Sugestão de estudo: refazer os problemas da Lista 5 indicados em cada seção.',
  html: () => `<div class="el-box" style="width:88%;left:6%;top:18%">${Eletro.steps([
    [1, '<b>5.1</b> $\\mathbf F=q(\\mathbf E+\\mathbf v\\times\\mathbf B)$: a força magnética não realiza trabalho. '
      + '<span class="el-why">Órbitas com $\\omega=qB/m$, hélices, cicloides · Problema 5.3: $v=E/B$, $q/m=E/(B^2R)$.</span>'],
    [2, '<b>5.2</b> $\\mathbf B=\\frac{\\mu_0}{4\\pi}\\int\\frac{I\\,d\\mathbf l\\times\\hat{\\mathbf r}}{r^2}$. '
      + '<span class="el-why">Trecho reto: $\\frac{\\mu_0 I}{4\\pi s}(\\sin\\theta_2-\\sin\\theta_1)$ · Problema 5.8: polígono $\\to\\mu_0 I/(2R)$.</span>'],
    [3, '<b>5.3</b> $\\nabla\\cdot\\mathbf B=0$, $\\nabla\\times\\mathbf B=\\mu_0\\mathbf J$: $\\oint\\mathbf B\\cdot d\\mathbf l=\\mu_0 I_{\\text{env}}$. '
      + '<span class="el-why">Útil com simetria · Problema 5.13: $B=\\mu_0 I s^2/(2\\pi a^3)$ dentro, $\\mu_0 I/(2\\pi s)$ fora.</span>'],
    [4, '<b>5.4</b> $\\mathbf B=\\nabla\\times\\mathbf A$, com $\\nabla\\cdot\\mathbf A=0$ e $\\nabla^2\\mathbf A=-\\mu_0\\mathbf J$. '
      + '<span class="el-why">$\\mathbf A$ segue a corrente · Problema 5.25: $A=-\\frac{\\mu_0 I}{2\\pi}\\ln\\frac{s}{R}$ fora, $\\frac{\\mu_0 I}{4\\pi}\\left(1-\\frac{s^2}{R^2}\\right)$ dentro.</span>'],
  ])}</div>`,
  build: () => ({}),
  steps: [() => [], () => [], () => [], () => []],
});
