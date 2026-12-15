const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

document.querySelectorAll('[data-open-service]').forEach((button) => {
  button.addEventListener('click', () => {
    document.getElementById(button.dataset.openService)?.showModal();
  });
});

document.querySelectorAll('.service-dialog').forEach((dialog) => {
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.querySelector('.dialog-cta').addEventListener('click', () => dialog.close());
});

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
  navLinks.classList.toggle('open', !isOpen);
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menú');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.section-head, .service-card, .product-card, .process-line article, .project-placeholder, .intro-grid').forEach((element) => {
  element.classList.add('reveal');
  revealObserver.observe(element);
});

const form = document.querySelector('#contact-form');
const status = document.querySelector('#form-status');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  status.className = 'form-note';
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const phone = '5493625233001';
  const message = [
    'Hola NUVIO, quiero consultar por un proyecto.',
    '',
    `Nombre: ${data.get('name')}`,
    `Correo: ${data.get('email')}`,
    `Empresa: ${data.get('company') || 'No indicada'}`,
    `Teléfono: ${data.get('phone') || 'No indicado'}`,
    `¿Qué necesita resolver?: ${data.get('project')}`,
    '',
    'Sobre el proyecto:',
    data.get('message'),
  ].join('\n');

  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  status.textContent = 'WhatsApp se abrió con tu consulta lista. Revisala y enviala para que podamos responderte.';
  status.classList.add('success');
});
