document.addEventListener('DOMContentLoaded', initFormulario);


/* FORMULARIO DE INSCRIPCION — validacion y envio */

function initFormulario() {
  var btn = document.getElementById('fi-submit');
  if (!btn) return;

  btn.addEventListener('click', function () {
    var ok = true;

    // valida un campo y muestra/oculta error
    function v(id, errId, cond, msg) {
      var el  = document.getElementById(id);
      var err = document.getElementById(errId);
      if (!el || !err) return;
      var valido = cond(el);
      el.classList.toggle('error', !valido);
      err.textContent = valido ? '' : msg;
      if (!valido) ok = false;
    }

    v('fi-nombre',  'err-nombre',  function (e) { return e.value.trim().length >= 3; },  'Escribe tu nombre completo.');
    v('fi-cedula',  'err-rne',  function (e) { return e.value.trim().length >= 6; },  'Escribe tu RNE.');
    v('fi-tel',     'err-tel',     function (e) { return e.value.trim().length >= 7; },  'Escribe un teléfono válido.');
    v('fi-grado',   'err-grado',   function (e) { return e.value !== ''; },              'Selecciona un grado.');
    v('fi-carrera', 'err-carrera', function (e) { return e.value !== ''; },              'Selecciona una carrera.');

    // email es opcional pero si hay algo se valida
    var email = document.getElementById('fi-email');
    if (email && email.value.trim()) {
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      email.classList.toggle('error', !emailOk);
      document.getElementById('err-email').textContent = emailOk ? '' : 'Correo inválido.';
      if (!emailOk) ok = false;
    }

    if (!ok) return;

    // simular envio
    btn.textContent = 'Enviando...';
    btn.disabled = true;
    setTimeout(function () {
      document.getElementById('form-exito').hidden = false;
      btn.style.display = 'none';
      document.querySelectorAll('#form-inscripcion input, #form-inscripcion select, #form-inscripcion textarea')
        .forEach(function (el) { el.disabled = true; });
    }, 900);
  });
}
