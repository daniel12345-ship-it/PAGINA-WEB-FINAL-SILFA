document.addEventListener('DOMContentLoaded', initCarrerasModal);


/* MODAL DE CARRERAS — detalle al hacer clic en cada carrera */

var CARRERAS = {
  gat: {
    nombre: 'Gestión Administrativa y Tributaria',
    desc:   'Forma profesionales para gestionar empresas, llevar contabilidad, tramitar impuestos y administrar RRHH. Ideal para el sector empresarial y fiscal dominicano.',
    materias: ['Comunicación empresarial','Contabilidad y gestión de datos','Operaciones de compraventa','Impuestos al consumo y sobre la renta','Gestión de tesorería y RRHH','Formación en Centros de Trabajo'],
    salidas: 'Asistente contable, auxiliar administrativo, gestor de RRHH, empleado fiscal.',
    duracion: '3 años — 4TO A 6TO GRADO',
    ico: '<svg width="22" height="22" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>'
  },
  dai: {
    nombre: 'Desarrollo de Aplicaciones Informáticas',
    desc:   'Prepara técnicos en programación, diseño web y bases de datos. Aprenderás a construir software, administrar sistemas y crear portales web.',
    materias: ['Análisis y diseño de sistemas','Desarrollo y mantenimiento de aplicaciones','Bases de datos','Diseño de portales web y multimedia','Formación en Centros de Trabajo'],
    salidas: 'Programador junior, soporte técnico, diseñador web, técnico en redes.',
    duracion: '3 años — 4TO A 6TO GRADO',
    ico: '<svg width="22" height="22" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>'
  },
  ie: {
    nombre: 'Instalaciones Eléctricas',
    desc:   'Forma técnicos en instalaciones eléctricas residenciales, comerciales e industriales. Puedes trabajar con EDEESTE/EDENORTE u operar de forma independiente.',
    materias: ['Dibujo técnico eléctrico','Instalaciones residenciales y comerciales','Redes eléctricas aéreas y subterráneas','Automatización eléctrica','Formación en Centros de Trabajo'],
    salidas: 'Electricista técnico, instalador solar, operario de plantas, técnico de mantenimiento.',
    duracion: '3 años — 4TO A 6TO GRADO',
    ico: '<svg width="22" height="22" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>'
  },
  raa: {
    nombre: 'Refrigeración y Acondicionamiento de Aire',
    desc:   'Entrena técnicos en instalación y mantenimiento de equipos de frío y aire acondicionado. Alta demanda laboral por el clima tropical del Caribe.',
    materias: ['Montaje y mantenimiento de equipos','Instalaciones de frío comercial e industrial','Sistemas de acondicionamiento de aire','Electricidad aplicada a la refrigeración','Formación en Centros de Trabajo'],
    salidas: 'Técnico HVAC, instalador split, técnico de frigorífica, mantenimiento de supermercados.',
    duracion: '3 años — 4TO A 6TO GRADO',
    ico: '<svg width="22" height="22" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" viewBox="0 0 24 24"><line x1="12" y1="2" x2="12" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>'
  }
};

function initCarrerasModal() {
  var bloques = document.querySelectorAll('.carrera-bloque[data-carrera]');
  if (!bloques.length) return;

  // crear modal
  var overlay = document.createElement('div');
  overlay.className = 'carrera-modal-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.innerHTML =
    '<div class="carrera-modal-box">' +
      '<button class="carrera-modal-cerrar" aria-label="Cerrar">&times;</button>' +
      '<div class="carrera-modal-head">' +
        '<span class="carrera-modal-ico"></span>' +
        '<div>' +
          '<p class="carrera-modal-tag">Bachillerato Tecnico Profesional</p>' +
          '<h2 class="carrera-modal-nombre"></h2>' +
        '</div>' +
      '</div>' +
      '<p class="carrera-modal-desc"></p>' +
      '<div class="carrera-modal-body">' +
        '<div class="carrera-modal-col"><h4>Materias</h4><ul class="carrera-modal-lista"></ul></div>' +
        '<div class="carrera-modal-col">' +
          '<h4>Salidas laborales</h4><p class="carrera-modal-salidas"></p>' +
          '<h4 style="margin-top:14px">Duracion</h4><p class="carrera-modal-dur"></p>' +
      '</div>' +
    '</div>';
  document.body.appendChild(overlay);

  var cerrarBtn = overlay.querySelector('.carrera-modal-cerrar');

  // abrir modal con datos de la carrera
  function abrir(clave) {
    var d = CARRERAS[clave];
    if (!d) return;
    overlay.querySelector('.carrera-modal-ico').innerHTML  = d.ico;
    overlay.querySelector('.carrera-modal-nombre').textContent  = d.nombre;
    overlay.querySelector('.carrera-modal-desc').textContent    = d.desc;
    overlay.querySelector('.carrera-modal-salidas').textContent = d.salidas;
    overlay.querySelector('.carrera-modal-dur').textContent     = d.duracion;
    var lista = overlay.querySelector('.carrera-modal-lista');
    lista.innerHTML = '';
    d.materias.forEach(function (m) {
      var li = document.createElement('li'); li.textContent = m; lista.appendChild(li);
    });
    overlay.classList.add('open');
    cerrarBtn.focus();
    document.body.style.overflow = 'hidden';
  }

  function cerrar() { overlay.classList.remove('open'); document.body.style.overflow = ''; }

  // agregar hint y evento a cada bloque
  bloques.forEach(function (b) {
    b.setAttribute('tabindex', '0');
    b.setAttribute('role', 'button');
    b.setAttribute('aria-label', 'Ver detalles de ' + b.querySelector('h3').textContent.trim());
    var hint = document.createElement('span');
    hint.className = 'carrera-ver-mas'; hint.textContent = 'Ver detalles';
    b.appendChild(hint);
    b.addEventListener('click', function () { abrir(b.getAttribute('data-carrera')); });
    b.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(b.getAttribute('data-carrera')); }
    });
  });

  cerrarBtn.addEventListener('click', cerrar);
  overlay.addEventListener('click', function (e) { if (e.target === overlay) cerrar(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('open')) cerrar();
  });
}
