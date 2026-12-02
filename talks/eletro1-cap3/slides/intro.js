// Title and outline of chapter 3. The outline also fills the footer: one section per Griffiths section, with
// the slides of each topic.
Eletro.title({
  chapter: '3',
  title: 'Técnicas especiais',
  subtitle: 'Laplace, imagens, separação de variáveis e multipolos',
});

Eletro.outline([
  ['3.1', 'A equação de Laplace', 'propriedade da média, unicidade · Problema 3.3', [
    ['Laplace', ['laplace-eq', 'laplace-1d', 'laplace-media'], 'Poisson, Laplace e a propriedade da média'],
    ['Problema 3.3', ['ex-3-3'], 'soluções que dependem só de r ou de s'],
    ['Unicidade', ['unicidade'], 'os dois teoremas de unicidade'],
  ]],
  ['3.2', 'O método das imagens', 'plano aterrado, esfera · Problema 3.8 e extra', [
    ['Plano', ['imagens-plano'], 'carga diante de um plano aterrado'],
    ['Problema 3.8', ['ex-3-8', 'ex-3-8b', 'extra-l3'], 'esfera aterrada, neutra e carregada'],
  ]],
  ['3.3', 'Separação de variáveis', 'cartesianas e esféricas · Problemas 3.12 e 3.20', [
    ['Cartesianas', ['sep-cartesianas', 'sep-modos', 'ex-3-12'], 'o vão infinito e as séries de Fourier'],
    ['Esféricas', ['sep-legendre', 'ex-3-20'], 'polinômios de Legendre; esfera em campo uniforme'],
  ]],
  ['3.4', 'Expansão em multipolos', 'monopolo, dipolo, quadrupolo · Problema 3.33', [
    ['Multipolos', ['multipolos'], 'a série em 1/r'],
    ['Problema 3.33', ['ex-3-33'], 'o campo do dipolo sem coordenadas'],
  ]],
]);
