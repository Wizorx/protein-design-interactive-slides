// Closing summary of chapter 3: one numbered point per section (formulas in LaTeX), each with the exercises
// worked in the deck.
Deck.slide('resumo', {
  steps: 4,
  notes: 'Resumo: quatro técnicas para achar V sem integrar a distribuição de carga diretamente. Sugestão de '
    + 'estudo: refazer os problemas da Lista 3 indicados em cada seção.',
  mount(frame, { css }) {
    css('.rs-box { position: absolute; left: 6%; top: 17%; width: 88%; font-size: var(--t-body); line-height: 1.4; }'
      + '.rs-box .el-steps > li { margin-bottom: .75em; } .rs-box .el-why { font-size: var(--t-small); }');
    frame.innerHTML = Eletro.md(`<h2 class="deck-heading reveal-in in">Resumo do capítulo 3</h2>
      <div class="rs-box">${Eletro.steps([
        [1, '<b>Laplace:</b> $\\nabla^2V=0$ onde não há carga. Propriedade da média, sem extremos no interior; teoremas de unicidade. '
          + '<span class="el-why">Problema 3.3: $V=-c/r+k$ e $V=c\\ln s+k$.</span>'],
        [2, '<b>Imagens:</b> troque o condutor por cargas fictícias que reproduzam o contorno. Plano: $-q$ em $z=-d$; esfera: '
          + '$q\'=-\\frac{R}{a}q$ em $b=\\frac{R^2}{a}$, mais uma carga no centro. <span class="el-why">Problema 3.8 e extra da Lista 3.</span>'],
        [3, '<b>Separação de variáveis:</b> séries de soluções-produto. Cartesianas: $e^{-n\\pi x/a}\\sin\\frac{n\\pi y}{a}$ (Fourier); '
          + 'esféricas: $\\left(A_lr^l+\\frac{B_l}{r^{l+1}}\\right)P_l(\\cos\\theta)$. <span class="el-why">Problemas 3.12 e 3.20.</span>'],
        [4, '<b>Multipolos:</b> de longe vale o primeiro termo que não se anula: monopolo $\\propto1/r$, dipolo $\\propto1/r^2$, '
          + 'quadrupolo $\\propto1/r^3$. <span class="el-why">Problema 3.33: $\\mathbf E=\\frac{1}{4\\pi\\epsilon_0r^3}\\left[3(\\mathbf p\\cdot\\hat{\\mathbf r})\\hat{\\mathbf r}-\\mathbf p\\right]$.</span>'],
      ])}</div>`);
    Eletro.texify(frame);
    return { enter: (step, animate) => Deck.show(frame, step, animate) };
  },
});
