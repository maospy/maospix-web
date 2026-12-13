// Visor de capturas: al tocar una miniatura se abre en grande (Esc o clic para cerrar, flechas para pasar)
(function () {
  var fotos = Array.prototype.slice.call(document.querySelectorAll('.shots img'));
  if (!fotos.length) return;
  var visor = document.createElement('div');
  visor.className = 'visor';
  visor.setAttribute('role', 'dialog');
  visor.setAttribute('aria-modal', 'true');
  visor.innerHTML = '<button class="visor-cerrar" aria-label="Cerrar">✕</button>' +
    '<button class="visor-ant" aria-label="Anterior">‹</button><img alt="">' +
    '<button class="visor-sig" aria-label="Siguiente">›</button><p class="visor-texto"></p>';
  document.body.appendChild(visor);
  var img = visor.querySelector('img'), texto = visor.querySelector('.visor-texto'), actual = 0;
  function mostrar(i) {
    actual = (i + fotos.length) % fotos.length;
    img.src = fotos[actual].currentSrc || fotos[actual].src;
    img.alt = texto.textContent = fotos[actual].alt;
  }
  function abrir(i) { mostrar(i); visor.classList.add('abierto'); document.body.style.overflow = 'hidden'; }
  function cerrar() { visor.classList.remove('abierto'); document.body.style.overflow = ''; }
  fotos.forEach(function (f, i) {
    f.tabIndex = 0;
    f.addEventListener('click', function () { abrir(i); });
    f.addEventListener('keydown', function (e) { if (e.key === 'Enter') abrir(i); });
  });
  visor.addEventListener('click', function (e) {
    if (e.target.classList.contains('visor-ant')) mostrar(actual - 1);
    else if (e.target.classList.contains('visor-sig')) mostrar(actual + 1);
    else cerrar();
  });
  document.addEventListener('keydown', function (e) {
    if (!visor.classList.contains('abierto')) return;
    if (e.key === 'Escape') cerrar();
    if (e.key === 'ArrowLeft') mostrar(actual - 1);
    if (e.key === 'ArrowRight') mostrar(actual + 1);
  });
})();
