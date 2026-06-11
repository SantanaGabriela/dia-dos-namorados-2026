document.addEventListener('DOMContentLoaded', () => {
  const inicio = new Date('2016-10-30T00:00:00');
  const hoje = new Date();

  const anosEl = document.getElementById('anos');
  const mesesEl = document.getElementById('meses');
  const diasEl = document.getElementById('dias');
  const horasEl = document.getElementById('horas-juntos');
  const diasTotaisEl = document.getElementById('dias-totais');
  const surpriseBtn = document.getElementById('surprise-btn');
  const surpriseMessage = document.getElementById('surprise-message');

  function atualizarTempo() {
    const diff = hoje - inicio;
    const totalDias = Math.floor(diff / (1000 * 60 * 60 * 24));
    const totalHoras = Math.floor(diff / (1000 * 60 * 60));

    let anos = hoje.getFullYear() - inicio.getFullYear();
    let meses = hoje.getMonth() - inicio.getMonth();
    let dias = hoje.getDate() - inicio.getDate();

    if (dias < 0) {
      meses -= 1;
      dias += new Date(hoje.getFullYear(), hoje.getMonth(), 0).getDate();
    }

    if (meses < 0) {
      anos -= 1;
      meses += 12;
    }

    if (anosEl) anosEl.textContent = String(anos);
    if (mesesEl) mesesEl.textContent = String(meses);
    if (diasEl) diasEl.textContent = String(dias);
    if (horasEl) horasEl.textContent = `${totalHoras.toLocaleString('pt-BR')} horas`;
    if (diasTotaisEl) diasTotaisEl.textContent = `${totalDias.toLocaleString('pt-BR')} dias`;

    return { totalDias, totalHoras };
  }

  atualizarTempo();

  const elementos = document.querySelectorAll('.motivo, .mensagem, .contador, .final');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('mostrar');
      }
    });
  }, { threshold: 0.15 });

  elementos.forEach((elemento) => observer.observe(elemento));

  const botao = document.querySelector('.botao');
  if (botao) {
    setInterval(() => {
      botao.classList.add('pulse');
      setTimeout(() => botao.classList.remove('pulse'), 1000);
    }, 4000);
  }

  if (surpriseBtn && surpriseMessage) {
    surpriseBtn.addEventListener('click', () => {
      surpriseMessage.classList.toggle('show');
      surpriseBtn.textContent = surpriseMessage.classList.contains('show') ? 'Mensagem revelada ❤️' : 'Clique aqui ❤️';
    });
  }

  const heartsContainer = document.getElementById('hearts-container');
  function criarCoracao() {
    if (!heartsContainer) return;

    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.textContent = '❤';
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${10 + Math.random() * 25}px`;
    heart.style.animationDuration = `${10 + Math.random() * 15}s`;

    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 25000);
  }

  setInterval(criarCoracao, 1200);

});
