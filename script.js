(function () {
  'use strict';

  // Scroll suave para enlaces internos
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Cerrar menú móvil si está abierto
        document.querySelector('.nav').classList.remove('open');
      }
    });
  });

  // Menú móvil
  var menuToggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      nav.classList.toggle('open');
      menuToggle.setAttribute('aria-label', nav.classList.contains('open') ? 'Cerrar menú' : 'Abrir menú');
    });
  }

  // Header transparente en top, sólido al hacer scroll
  var header = document.querySelector('.header');
  if (header) {
    var updateHeaderOnScroll = function () {
      if (window.scrollY > 10) {
        header.classList.add('header--scrolled');
      } else {
        header.classList.remove('header--scrolled');
      }
    };
    window.addEventListener('scroll', updateHeaderOnScroll);
    updateHeaderOnScroll();
  }

  // Formulario: sin backend, solo prevención de envío por defecto (opcional)
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      // Opción 1: abrir mailto con los datos
      var name = (document.getElementById('name') && document.getElementById('name').value) || '';
      var email = (document.getElementById('email') && document.getElementById('email').value) || '';
      var phone = (document.getElementById('phone') && document.getElementById('phone').value) || '';
      var message = (document.getElementById('message') && document.getElementById('message').value) || '';
      var subject = encodeURIComponent('Contacto Sociedad Secreta - ' + name);
      var body = encodeURIComponent(
        'Nombre: ' + name + '\nEmail: ' + email + '\nTeléfono: ' + phone + '\n\nMensaje:\n' + message
      );
      window.location.href = 'mailto:info@sociedadsecreta.com.ar?subject=' + subject + '&body=' + body;
    });
  }
})();
