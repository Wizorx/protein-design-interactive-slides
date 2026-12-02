// Title and outline of chapter 5. The outline also fills the footer: one section per Griffiths section, with
// the slides of each topic. (Footer and outline text are plain text: no formulas there.)
Eletro.title({
  chapter: '5',
  title: 'Magnetostática',
  subtitle: 'Força de Lorentz, Biot–Savart, lei de Ampère e potencial vetor',
});

Eletro.outline([
  ['5.1', 'A força de Lorentz', 'cíclotron, hélice, cicloide · Problema 5.3', [
    ['Lorentz', ['lorentz', 'lorentz-helice'], 'órbitas circulares e hélices; a força magnética não realiza trabalho'],
    ['Cicloide', ['cicloide'], 'Exemplo 5.2: campos elétrico e magnético cruzados'],
    ['Problema 5.3', ['ex-5-3', 'ex-5-3b'], 'a razão carga/massa de J. J. Thomson'],
  ]],
  ['5.2', 'A lei de Biot–Savart', 'trecho reto de fio · Problema 5.8', [
    ['Biot–Savart', ['biot-savart', 'biot-fio'], 'a lei e o campo de um trecho reto de fio'],
    ['Problema 5.8', ['ex-5-8', 'ex-5-8b'], 'do quadrado ao polígono e ao círculo'],
  ]],
  ['5.3', 'Divergência e rotacional de B', 'lei de Ampère · Problema 5.13', [
    ['Ampère', ['div-rot', 'ampere'], 'divergência nula, rotacional e a lei de Ampère'],
    ['Problema 5.13', ['ex-5-13', 'ex-5-13b', 'ex-5-13c'], 'o campo dentro e fora de um fio grosso'],
  ]],
  ['5.4', 'O potencial vetor', 'A de um fio · Problema 5.25 e extra', [
    ['Potencial vetor', ['potencial-vetor', 'potencial-poisson'], 'o rotacional de A, o calibre e a equação de Poisson'],
    ['Problema 5.25', ['ex-5-25', 'ex-5-25b'], 'o potencial vetor dentro e fora do fio'],
  ]],
]);
