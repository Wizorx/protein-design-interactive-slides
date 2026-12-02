// Closing summary of chapter 6: one numbered point per section (with the exercise worked in the deck), one per
// click. Formulas in LaTeX, so it is an Eletro.slide with an empty scene rather than Deck.points.
Eletro.slide('resumo', {
  heading: 'Resumo do capítulo 6',
  notes: 'Resumo: a matéria responde ao campo magnético com dipolos alinhados (M); seus efeitos são correntes '
    + 'ligadas; H isola a corrente livre; nos meios lineares tudo é proporcional, nos ferromagnetos não. Sugestão: '
    + 'refazer os problemas da Lista 6.',
  html: () => `<div class="el-box" style="width:88%;left:6%;top:18%">${Eletro.steps([
    [1, `<b>6.1</b> Dipolo num campo: $\\mathbf N=\\mathbf m\\times\\mathbf B$, $\\mathbf F=\\nabla(\\mathbf m\\cdot\\mathbf B)$;
      paramagnetismo ($\\mathbf M\\parallel\\mathbf B$) e diamagnetismo ($\\mathbf M$ contra $\\mathbf B$).
      <span class="el-why">Problema 6.3: $F=3\\mu_0m_1m_2/2\\pi r^4$, atrativa.</span>`],
    [2, `<b>6.2</b> Um objeto magnetizado equivale a correntes ligadas: $\\mathbf J_b=\\nabla\\times\\mathbf M$,
      $\\mathbf K_b=\\mathbf M\\times\\hat{\\mathbf n}$. <span class="el-why">Problema 6.7: $\\mathbf B=\\mu_0\\mathbf M$ dentro do cilindro;
      extra: $\\mathbf B=\\frac23\\mu_0\\sigma R\\omega\\,\\hat{\\mathbf z}$.</span>`],
    [3, `<b>6.3</b> $\\mathbf H=\\mathbf B/\\mu_0-\\mathbf M$, $\\oint\\mathbf H\\cdot d\\mathbf l=I_{f,\\text{enc}}$; mas
      $\\nabla\\cdot\\mathbf H=-\\nabla\\cdot\\mathbf M$. <span class="el-why">Problema 6.12: $\\mathbf H=0$, $\\mathbf B=\\mu_0ks\\,\\hat{\\mathbf z}$.</span>`],
    [4, `<b>6.4</b> Meios lineares: $\\mathbf M=\\chi_m\\mathbf H$, $\\mathbf B=\\mu\\mathbf H$, $\\mu=\\mu_0(1+\\chi_m)$; ferromagnetos:
      histerese. <span class="el-why">Problema 6.17: $\\mathbf J_b=\\chi_m\\mathbf J_f$, corrente ligada total nula.</span>`],
  ])}</div>`,
  build: () => ({}),
  steps: [() => [], () => [], () => [], () => []],
});
