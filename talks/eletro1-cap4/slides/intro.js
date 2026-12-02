// Title and outline of chapter 4. The outline also fills the footer: one section per Griffiths section, with
// the slides of each topic. (These strings are escaped plain text, so they carry words, not formulas.)
Eletro.title({
  chapter: '4',
  title: 'Campos elétricos na matéria',
  subtitle: 'Polarização, cargas ligadas, o deslocamento D e os dielétricos lineares',
});

Eletro.outline([
  ['4.1', 'Polarização', 'dipolos induzidos e moléculas polares · Problema 4.4', [
    ['Dipolos induzidos', ['pol-atomo'], 'o átomo esticado pelo campo e a polarizabilidade'],
    ['Moléculas polares', ['pol-torque'], 'torque e força sobre um dipolo'],
    ['Problema 4.4', ['ex-4-4', 'ex-4-4b'], 'carga pontual e átomo neutro'],
  ]],
  ['4.2', 'Campo de um objeto polarizado', 'cargas ligadas de superfície e de volume · Problema 4.10', [
    ['Cargas ligadas', ['cargas-ligadas', 'ligadas-volume'], 'o potencial de um objeto polarizado'],
    ['Esfera polarizada', ['esfera-polarizada'], 'campo uniforme dentro, dipolo fora'],
    ['Problema 4.10', ['ex-4-10', 'ex-4-10b'], 'esfera com polarização radial crescente'],
  ]],
  ['4.3', 'O deslocamento elétrico', 'lei de Gauss para D e condições de contorno · Problema 4.15', [
    ['Lei de Gauss para D', ['deslocamento'], 'só a carga livre; fio com isolante'],
    ['Condições de contorno', ['contorno'], 'componentes normal e tangencial na fronteira'],
    ['Problema 4.15', ['ex-4-15', 'ex-4-15b'], 'casca com polarização congelada'],
  ]],
  ['4.4', 'Dielétricos lineares', 'susceptibilidade e constante dielétrica · Problema 4.18', [
    ['Meios lineares', ['dieletrico-linear'], 'o dielétrico no capacitor'],
    ['Problema 4.18', ['ex-4-18', 'ex-4-18b'], 'duas chapas no capacitor'],
  ]],
]);
