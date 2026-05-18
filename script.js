
function desenharCaminhoAbelhinha() {
  const caminho = document.querySelector('.caminho');
  const svg = document.querySelector('.linha-svg');
  const path = document.querySelector('#caminhoLinha');
  const circles = document.querySelectorAll('.caminho .circle');

  if (!caminho || !svg || !path || circles.length < 2) return;

  const containerRect = caminho.getBoundingClientRect();

  const pontos = Array.from(circles).map(circle => {
    const rect = circle.getBoundingClientRect();

    return {
      x: rect.left - containerRect.left + rect.width / 2,
      y: rect.top - containerRect.top + rect.height / 2
    };
  });

  svg.setAttribute('viewBox', `0 0 ${containerRect.width} ${containerRect.height}`);

  let d = `M ${pontos[0].x} ${pontos[0].y}`;

  for (let i = 1; i < pontos.length; i++) {
    const anterior = pontos[i - 1];
    const atual = pontos[i];

    const meioX = (anterior.x + atual.x) / 2;

    d += `
      C ${meioX} ${anterior.y},
        ${meioX} ${atual.y},
        ${atual.x} ${atual.y}
    `;
  }

  path.setAttribute('d', d);
}

window.addEventListener('load', desenharCaminhoAbelhinha);
window.addEventListener('resize', desenharCaminhoAbelhinha);





const bolhas = document.querySelectorAll('.bolha');

const observarBolhas = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      const bolha = entrada.target;
      const index = [...bolhas].indexOf(bolha);

      setTimeout(() => {
        bolha.classList.add('visible');
      }, index * 200);

      observarBolhas.unobserve(bolha);
    }
  });
}, {
  threshold: 0.3
});

bolhas.forEach((bolha) => observarBolhas.observe(bolha));


function toggleEndereco(card) {
  card.classList.toggle('ativo');
}