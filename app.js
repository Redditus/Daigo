function mostrar(topico) {
  const area = document.getElementById('conteudo');

  if (topico === 'arduino') {
    area.innerHTML = `
      <h2>Arduino</h2>
      <p>Introdução ao Arduino Uno.</p>
    `;
  }

  if (topico === 'javascript') {
    area.innerHTML = `
      <h2>JavaScript</h2>
      <p>Fundamentos da programação.</p>
    `;
  }

  if (topico === 'eletronica') {
    area.innerHTML = `
      <h2>Eletrônica</h2>
      <p>Conceitos básicos de eletrônica.</p>
    `;
  }
}

// Registrar Service Worker
if ('serviceWorker' in navigator') {
  navigator.serviceWorker.register('sw.js');
}
