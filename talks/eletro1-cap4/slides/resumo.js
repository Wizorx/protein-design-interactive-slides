// Closing summary of chapter 4: one row per section (with its key formulas in LaTeX and the exercise worked in
// the deck), one per click.
{
const rs = (num, title, body) => `<p><b><span style="color:var(--accent)">${num}</span>&nbsp; ${title}</b><br>
  <span class="el-why">${body}</span></p>`;
Eletro.slide('resumo', {
  heading: 'Resumo do capítulo 4',
  notes: 'Resumo: a matéria responde ao campo polarizando-se; a polarização equivale a cargas ligadas; D separa a '
    + 'carga livre, que controlamos; e nos meios lineares tudo se resume à constante dielétrica. Sugestão de '
    + 'estudo: refazer os problemas da Lista 4 indicados em cada seção.',
  html: () => `<div class="el-box" style="width:88%;left:6%;top:18%">${Eletro.steps([
    [1, rs('4.1', 'Polarização: o campo induz ou alinha dipolos',
      '$\\mathbf p=\\alpha\\mathbf E$; torque $\\mathbf N=\\mathbf p\\times\\mathbf E$; força $\\mathbf F=(\\mathbf p\\cdot\\nabla)\\mathbf E$ · '
      + 'Problema 4.4: $F=2\\alpha q^2/(4\\pi\\epsilon_0)^2r^5$, atrativa')],
    [2, rs('4.2', 'Um objeto polarizado equivale a cargas ligadas',
      '$\\sigma_b=\\mathbf P\\cdot\\hat{\\mathbf n}$, $\\rho_b=-\\nabla\\cdot\\mathbf P$; esfera uniforme: $\\mathbf E=-\\mathbf P/3\\epsilon_0$ dentro, '
      + 'dipolo fora · Problema 4.10: $\\mathbf E=-\\mathbf P/\\epsilon_0$ dentro, $0$ fora')],
    [3, rs('4.3', 'O deslocamento só enxerga a carga livre',
      '$\\mathbf D=\\epsilon_0\\mathbf E+\\mathbf P$, $\\oint\\mathbf D\\cdot d\\mathbf a=Q_{f,\\text{int}}$, mas $\\nabla\\times\\mathbf D=\\nabla\\times\\mathbf P$ · '
      + 'Problema 4.15: $\\mathbf D=0$, $\\mathbf E=-\\mathbf P/\\epsilon_0$')],
    [4, rs('4.4', 'Meios lineares: uma constante resume tudo',
      '$\\mathbf P=\\epsilon_0\\chi_e\\mathbf E$, $\\mathbf D=\\epsilon\\mathbf E$, $\\epsilon_r=1+\\chi_e$, $C=\\epsilon_rC_0$ · '
      + 'Problema 4.18: $V=\\frac{7}{6}\\,\\sigma a/\\epsilon_0$')],
  ])}</div>`,
  build: () => ({}),
  steps: [() => [], () => [], () => [], () => []],
});
}
