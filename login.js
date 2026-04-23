
var panelActivo = 'login';

document.addEventListener('DOMContentLoaded', function () {


  var formLogin   = document.getElementById('form-login');
  var inputLU     = document.getElementById('l-usuario');
  var inputLC     = document.getElementById('l-clave');
  var errorLogin  = document.getElementById('error-login');
  var btnVerL     = document.getElementById('ver-login');

  // Elementos del registro
  var formReg     = document.getElementById('form-registro');
  var inputRN     = document.getElementById('r-nombre');
  var inputRU     = document.getElementById('r-usuario');
  var inputRC     = document.getElementById('r-clave');
  var inputRC2    = document.getElementById('r-clave2');
  var errorReg    = document.getElementById('error-registro');
  var okReg       = document.getElementById('ok-registro');
  var btnVerR     = document.getElementById('ver-registro');

  // Botones para cambiar de panel
  var btnIrReg    = document.getElementById('ir-registro');
  var btnIrLogin  = document.getElementById('ir-login');

  // Paneles
  var panelLogin  = document.getElementById('panel-login');
  var panelReg    = document.getElementById('panel-registro');

  // // Cambiar entre login y registro
  

  if (btnIrReg) {
    btnIrReg.addEventListener('click', function (e) {
      e.preventDefault();
      mostrarPanel('registro');
    });
  }

  if (btnIrLogin) {
    btnIrLogin.addEventListener('click', function (e) {
      e.preventDefault();
      mostrarPanel('login');
    });
  }

  function mostrarPanel(cual) {
    panelActivo = cual;
    if (cual === 'login') {
      panelLogin.hidden = false;
      panelReg.hidden   = true;
    } else {
      panelLogin.hidden = true;
      panelReg.hidden   = false;
    }
    // Limpiar errores al cambiar de panel
    limpiarErrores();
  }

// Limpiar errores al escribir en cualquier input//

  document.querySelectorAll('input').forEach(function (el) {
    el.addEventListener('input', limpiarErrores);
  });

  function limpiarErrores() {
    [errorLogin, errorReg, okReg].forEach(function (el) {
      if (el) { el.textContent = ''; el.hidden = true; }
    });
    document.querySelectorAll('input.error').forEach(function (el) {
      el.classList.remove('error');
    });
  }



  // // SUBMIT LOGIN — buscar usuario en localStorage

  if (formLogin) {
    formLogin.addEventListener('submit', function (e) {
      e.preventDefault();

      var usuario = inputLU.value.trim().toLowerCase();
      var clave   = inputLC.value;

      if (!usuario || !clave) {
        mostrarError(errorLogin, 'Completa todos los campos.');
        return;
      }

      // Obtener usuarios guardados
      var usuarios = obtenerUsuarios();
      var encontrado = usuarios.find(function (u) {
        return u.usuario === usuario && u.clave === clave;
      });

      if (encontrado) {
        // Guardar sesión activa
        localStorage.setItem('poli_sesion', JSON.stringify({
          usuario: encontrado.usuario,
          nombre:  encontrado.nombre
        }));

        var btn = formLogin.querySelector('button[type="submit"]');
        btn.textContent = '¡Bienvenido, ' + encontrado.nombre + '!';
        btn.disabled = true;
        btn.style.background = '#16a34a';

        // Redirigir al index tras 1 segundo
        setTimeout(function () {
          window.location.href = 'index.html';
        }, 1000);

      } else {
        mostrarError(errorLogin, 'Usuario o contraseña incorrectos.');
        inputLU.classList.add('error');
        inputLC.classList.add('error');
        agitar(formLogin);
      }
    });
  }


 
  // // validar y guardar nuevo usuario


  if (formReg) {
    formReg.addEventListener('submit', function (e) {
      e.preventDefault();

      var nombre  = inputRN.value.trim();
      var usuario = inputRU.value.trim().toLowerCase();
      var clave   = inputRC.value;
      var clave2  = inputRC2.value;

      // Validaciones
      if (!nombre || !usuario || !clave || !clave2) {
        mostrarError(errorReg, 'Completa todos los campos.');
        return;
      }

      if (usuario.length < 3) {
        mostrarError(errorReg, 'El usuario debe tener al menos 3 caracteres.');
        inputRU.classList.add('error');
        return;
      }

      if (clave.length < 4) {
        mostrarError(errorReg, 'La contraseña debe tener al menos 4 caracteres.');
        inputRC.classList.add('error');
        return;
      }

      if (clave !== clave2) {
        mostrarError(errorReg, 'Las contraseñas no coinciden.');
        inputRC.classList.add('error');
        inputRC2.classList.add('error');
        agitar(formReg);
        return;
      }

      // Verificar si el usuario ya existe
      var usuarios = obtenerUsuarios();
      var existe = usuarios.find(function (u) {
        return u.usuario === usuario;
      });

      if (existe) {
        mostrarError(errorReg, 'Ese nombre de usuario ya está registrado.');
        inputRU.classList.add('error');
        return;
      }

      // Guardar el nuevo usuario
      usuarios.push({ nombre: nombre, usuario: usuario, clave: clave });
      localStorage.setItem('poli_usuarios', JSON.stringify(usuarios));

      // Mostrar mensaje de éxito y volver al login
      okReg.textContent  = '¡Registro exitoso! Ahora puedes iniciar sesión.';
      okReg.hidden = false;
      formReg.reset();

      setTimeout(function () {
        mostrarPanel('login');
        inputLU.value = usuario; // prellenar el usuario
        inputLU.focus();
      }, 1800);
    });
  }


  // // Funciones auxiliares


  // Obtener lista de usuarios del localStorage
  function obtenerUsuarios() {
    try {
      return JSON.parse(localStorage.getItem('poli_usuarios')) || [];
    } catch (e) {
      return [];
    }
  }

  // Mostrar un mensaje de error en un elemento
  function mostrarError(el, msg) {
    el.textContent = msg;
    el.hidden = false;
  }

  // Animación de shake cuando hay error
  function agitar(el) {
    el.classList.add('shake');
    setTimeout(function () { el.classList.remove('shake'); }, 500);
  }

});
