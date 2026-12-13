// Roda antes do primeiro desenho, para a página não piscar no modo errado. O servidor põe a escolha
// guardada em data-escolha; sem ela, vale o modo do Windows. Depois, quem cuida é src/client/tema.ts.
(function () {
  var raiz = document.documentElement;
  var escuro = window.matchMedia('(prefers-color-scheme: dark)').matches;
  raiz.dataset.tema = raiz.dataset.escolha || (escuro ? 'escuro' : 'claro');
})();
