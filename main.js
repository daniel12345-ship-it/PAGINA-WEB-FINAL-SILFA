document.addEventListener('DOMContentLoaded', function () {
  initNav();
  initScrollBar();
  initBackTop();
  initReveal();
  initNavActivo();
  initLazy();
  initCopiar();
  initTooltip();
});


/* NAV — hamburger en movil */

function initNav() {
  var toggle = document.getElementById('nav-toggle');
  var nav    = document.getElementById('nav-principal');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = nav.classList.toggle('abierto');
    toggle.classList.toggle('abierto', open);
    toggle.setAttribute('aria-expanded', open);
    nav.setAttribute('aria-hidden', !open);
  });

  document.addEventListener('click', function (e) {
    if (!toggle.contains(e.target) && !nav.contains(e.target)) cerrarNav();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('abierto')) {
      cerrarNav(); toggle.focus();
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 780) { cerrarNav(); nav.removeAttribute('aria-hidden'); }
  });

  function cerrarNav() {
    nav.classList.remove('abierto');
    toggle.classList.remove('abierto');
    toggle.setAttribute('aria-expanded', 'false');
    nav.setAttribute('aria-hidden', 'true');
  }
}


/* BARRA DE PROGRESO DE LECTURA */

function initScrollBar() {
  var bar = document.createElement('div');
  bar.className = 'scroll-bar';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  window.addEventListener('scroll', function () {
    var total = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (total > 0 ? (window.scrollY / total) * 100 : 0).toFixed(1) + '%';
  }, { passive: true });
}


/* BOTON VOLVER ARRIBA */

function initBackTop() {
  var btn = document.createElement('button');
  btn.className = 'back-top';
  btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="18 15 12 9 6 15"/></svg>';
  btn.setAttribute('aria-label', 'Volver al inicio de la pagina');
  document.body.appendChild(btn);
  window.addEventListener('scroll', function () {
    btn.classList.toggle('visible', window.scrollY > 300);
  }, { passive: true });
  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


/* REVEAL — animacion de entrada al hacer scroll */

function initReveal() {
  var els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('visible'); });
    return;
  }
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  els.forEach(function (el) { obs.observe(el); });
}


/* NAV ACTIVO — marca el link segun la URL */

function initNavActivo() {
  var actual = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(function (a) {
    if (a.getAttribute('href') === actual && !a.classList.contains('on')) {
      a.classList.add('on');
      a.setAttribute('aria-current', 'page');
    }
  });
}


/* LAZY — fade al cargar imagenes */

function initLazy() {
  document.querySelectorAll('img[loading="lazy"]').forEach(function (img) {
    if (img.complete && img.naturalWidth > 0) { img.style.opacity = '1'; return; }
    img.style.cssText = 'opacity:0;transition:opacity .35s';
    img.addEventListener('load',  function () { img.style.opacity = '1'; });
    img.addEventListener('error', function () { img.style.opacity = '0.4'; });
  });
}


/* COPIAR — click en tel/email del area de contacto */

function initCopiar() {
  var els = document.querySelectorAll('.cont-datos a[href^="tel:"], .cont-datos a[href^="mailto:"]');
  els.forEach(function (el) {
    el.title = 'Clic para copiar';
    el.addEventListener('click', function (e) {
      e.preventDefault();
      var txt = (el.getAttribute('href') || '').replace(/^tel:|^mailto:/, '') || el.textContent.trim();
      if (navigator.clipboard) {
        navigator.clipboard.writeText(txt)
          .then(function () { toast('Copiado: ' + txt); })
          .catch(function () { copiarFallback(txt); });
      } else { copiarFallback(txt); }
    });
  });
}

function copiarFallback(txt) {
  var ta = document.createElement('textarea');
  ta.value = txt; ta.style.cssText = 'position:fixed;opacity:0';
  document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); toast('Copiado: ' + txt); } catch (e) {}
  document.body.removeChild(ta);
}


/* TOOLTIP — hover en chips de empresas */

function initTooltip() {
  var chips = document.querySelectorAll('.empresa[data-info]');
  if (!chips.length) return;
  var tip = document.createElement('div');
  tip.style.cssText = 'position:fixed;background:rgba(26,26,46,.95);color:#fff;font-size:.75rem;padding:5px 10px;border-radius:5px;pointer-events:none;opacity:0;transition:opacity .15s;z-index:9000;white-space:nowrap';
  document.body.appendChild(tip);
  chips.forEach(function (c) {
    c.addEventListener('mouseenter', function (e) { tip.textContent = c.getAttribute('data-info'); tip.style.opacity = '1'; pos(e); });
    c.addEventListener('mousemove', pos);
    c.addEventListener('mouseleave', function () { tip.style.opacity = '0'; });
  });
  function pos(e) { tip.style.left = (e.clientX + 12) + 'px'; tip.style.top = (e.clientY - 28) + 'px'; }
}


/* TOAST — notificacion temporal en pantalla */

function toast(msg) {
  var el = document.querySelector('.toast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.remove('visible');
  void el.offsetWidth;
  requestAnimationFrame(function () { el.classList.add('visible'); });
  clearTimeout(el._t);
  el._t = setTimeout(function () { el.classList.remove('visible'); }, 2500);
}
