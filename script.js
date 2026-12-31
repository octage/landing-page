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

const productProcessDialog = document.querySelector('#product-process');
document.querySelectorAll('.product-card .text-link:not([data-product-page])').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    productProcessDialog.showModal();
  });
});
productProcessDialog.querySelectorAll('.dialog-close, .product-process-close').forEach((button) => {
  button.addEventListener('click', () => productProcessDialog.close());
});
productProcessDialog.addEventListener('click', (event) => {
  if (event.target === productProcessDialog) productProcessDialog.close();
});

const projectDetailDialog = document.querySelector('#project-detail');
const projectDetailTitle = document.querySelector('#project-detail-title');
const projectDetailDescription = document.querySelector('#project-detail-description');
document.querySelectorAll('.project-detail-trigger').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    projectDetailTitle.textContent = link.dataset.projectTitle;
    projectDetailDescription.textContent = link.dataset.projectDescription;
    projectDetailDialog.showModal();
  });
});
projectDetailDialog.querySelectorAll('.dialog-close, .project-detail-close').forEach((button) => {
  button.addEventListener('click', () => projectDetailDialog.close());
});
projectDetailDialog.addEventListener('click', (event) => {
  if (event.target === projectDetailDialog) projectDetailDialog.close();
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
const whatsappNumbers = ['5493625233001', '5493625355598'];
const chooseWhatsappNumber = () => Math.random() < 0.5 ? whatsappNumbers[0] : whatsappNumbers[1];
document.querySelectorAll('[data-whatsapp-link]').forEach((link) => {
  link.addEventListener('click', () => {
    link.href = `https://wa.me/${chooseWhatsappNumber()}`;
  });
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  status.className = 'form-note';
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const phone = chooseWhatsappNumber();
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
