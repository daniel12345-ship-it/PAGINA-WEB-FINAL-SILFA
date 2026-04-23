document.addEventListener('DOMContentLoaded', initLightbox);


/* LIGHTBOX — ver fotos ampliadas al hacer clic */

function initLightbox() {
  var figs = document.querySelectorAll('.fotos-grid figure');
  if (!figs.length) return;

  // crear overlay
  var lb      = document.createElement('div');
  var img     = document.createElement('img');
  var cerrar  = document.createElement('button');
  var caption = document.createElement('div');

  lb.className      = 'lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Ver imagen ampliada');
  cerrar.className  = 'lightbox-cerrar';
  cerrar.innerHTML  = '&times;';
  cerrar.setAttribute('aria-label', 'Cerrar imagen');
  caption.className = 'lightbox-caption';

  lb.appendChild(cerrar);
  lb.appendChild(img);
  lb.appendChild(caption);
  document.body.appendChild(lb);

  // abrir al hacer clic en figura
  figs.forEach(function (fig) {
    fig.addEventListener('click', function () {
      var cap = fig.querySelector('figcaption');
      img.src             = fig.querySelector('img').src;
      img.alt             = cap ? cap.textContent : '';
      caption.textContent = img.alt;
      lb.classList.add('open');
      cerrar.focus();
      document.body.style.overflow = 'hidden';
    });
  });

  cerrar.addEventListener('click', close);
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lb.classList.contains('open')) close();
  });

  function close() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
    img.src = '';
  }
}
