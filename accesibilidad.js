document.addEventListener('DOMContentLoaded', initAccesibilidad);


/* PANEL DE ACCESIBILIDAD — ajuste de tamano de texto */

function initAccesibilidad() {
  var panel  = document.getElementById('acc');
  var boton  = document.getElementById('acc-btn');
  var menu   = document.getElementById('acc-menu');
  var btnMas = document.getElementById('aup');
  var btnMen = document.getElementById('adn');
  if (!panel || !boton) return;

  // restaurar tamano guardado
  var tam = parseInt(localStorage.getItem('poli-fontsize') || '15');
  document.documentElement.style.fontSize = tam + 'px';

  boton.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = panel.classList.toggle('open');
    boton.setAttribute('aria-expanded', open);
    menu.setAttribute('aria-hidden', !open);
  });

  if (btnMas) btnMas.addEventListener('click', function () { if (tam < 22) aplicar(tam += 2); });
  if (btnMen) btnMen.addEventListener('click', function () { if (tam > 12) aplicar(tam -= 2); });

  document.addEventListener('click', function (e) {
    if (!panel.contains(e.target)) cerrar();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && panel.classList.contains('open')) { cerrar(); boton.focus(); }
  });

  function aplicar(px) {
    document.documentElement.style.fontSize = px + 'px';
    try { localStorage.setItem('poli-fontsize', px); } catch (e) {}
  }

  function cerrar() {
    panel.classList.remove('open');
    boton.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-hidden', 'true');
  }
}
