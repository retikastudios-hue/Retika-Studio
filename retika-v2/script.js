'use strict';
const services=[
 ['Diseño gráfico','Diseño editorial, packaging, papelería y piezas publicitarias.','<path d="M8 5h14l8 8v18H8zM22 5v8h8M12 25l6-10 6 10M14 22h8"/>'],
 ['Branding','Logotipos, identidad visual y sistemas de marca con propósito.','<path d="m18 4 14 8-14 8-14-8zM4 18l14 8 14-8M4 24l14 8 14-8"/>'],
 ['Fotografía y video','Retratos, fotografía de producto, cobertura, grabación y edición audiovisual.','<rect x="4" y="10" width="28" height="21" rx="3"/><path d="m10 10 4-5h8l4 5"/><circle cx="18" cy="20" r="7"/>'],
 ['Diseño y desarrollo web','Páginas web, landing pages, catálogos digitales y diseño UX/UI.','<rect x="3" y="5" width="30" height="26" rx="2"/><path d="M3 12h30m-20 4-5 5 5 5m10-10 5 5-5 5m-3-11-4 12"/>'],
 ['Redes sociales','Diseño de contenido visual, piezas digitales y comunicación de marca.','<rect x="10" y="3" width="16" height="30" rx="3"/><path d="M15 28h6M15 7h6"/>'],
 ['Organización de eventos','Bodas, quince años, cumpleaños, graduaciones y eventos corporativos.','<rect x="4" y="8" width="28" height="24" rx="2"/><path d="M4 15h28M11 4v8M25 4v8m-13 11 4 4 8-9"/>']
];
const grid=document.querySelector('#service-grid'), select=document.querySelector('#service');
services.forEach(([name,desc,icon],i)=>{const card=document.createElement('article');card.className='service-card';card.innerHTML=`<svg viewBox="0 0 36 36" aria-hidden="true">${icon}</svg><h3>${name}</h3><p>${desc}</p><a href="#contacto" data-service="${i}">Cotizar servicio <span aria-hidden="true">↗</span></a>`;grid.append(card);select.add(new Option(name,name));});select.add(new Option('Otro / varios servicios','Otro / varios servicios'));
grid.addEventListener('click',e=>{const a=e.target.closest('[data-service]');if(a)select.value=services[Number(a.dataset.service)][0];});
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#nav');function closeMenu(){toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Abrir menú');nav.classList.remove('open');}toggle.addEventListener('click',()=>{if(nav.classList.contains('open'))closeMenu();else{nav.classList.add('open');toggle.setAttribute('aria-expanded','true');toggle.setAttribute('aria-label','Cerrar menú');}});nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();toggle.focus();}});window.addEventListener('resize',()=>{if(window.innerWidth>760)closeMenu()});const links=[...nav.querySelectorAll('a')];function activeNav(){let id='inicio';for(const link of links){const sec=document.querySelector(link.hash);if(sec&&sec.getBoundingClientRect().top<=130)id=sec.id;}if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-30)id='contacto';for(const link of links){const active=link.hash==='#'+id;link.classList.toggle('active',active);if(active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');}}window.addEventListener('scroll',activeNav,{passive:true});activeNav();
const form=document.querySelector('#contact-form');form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form);const text=`¡Hola, Retika Studios!\n\nMi nombre es ${d.get('name').trim()}.\nCorreo: ${d.get('email').trim()}\nServicio: ${d.get('service')}\n\nProyecto:\n${d.get('message').trim()}`;const status=document.querySelector('#form-status');if(e.submitter?.value==='email'){location.href='mailto:retikastudios@gmail.com?subject='+encodeURIComponent('Consulta web — '+d.get('service'))+'&body='+encodeURIComponent(text);status.textContent='Confirma el envío en tu aplicación de correo.';}else{const a=document.createElement('a');a.href='https://wa.me/50376875609?text='+encodeURIComponent(text);a.target='_blank';a.rel='noopener noreferrer';a.click();status.textContent='Tu mensaje está preparado. Confirma el envío en WhatsApp.';}});document.querySelector('#year').textContent=new Date().getFullYear();

// V2.1 — Animaciones progresivas. El contenido sigue visible sin soporte o con movimiento reducido.
(() => {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window) || motion.matches) return;
  const targets = [...document.querySelectorAll([
    '.hero-art', '.section-heading', '.service-card', '.steps > div',
    '.team-grid > article', '.portfolio-grid > article', '.social-more',
    '#contact-form', '.contact-info', '.cta .wrap', '.footer-inner'
  ].join(','))];
  const pending = new Set();
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting || entry.boundingClientRect.top < 0) reveal(entry.target);
    });
  }, {threshold: 0, rootMargin: '0px'});
  function reveal(el, immediate = false) {
    if (!pending.delete(el)) return;
    observer.unobserve(el);
    if (immediate) el.classList.remove('scroll-reveal');
    el.classList.remove('is-pending');
  }
  targets.forEach(el => {
    // No ocultar los elementos que ya se ven al cargar o al recargar la página.
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    const parent = el.parentElement;
    const stagger = parent.matches('.service-grid, .steps, .team-grid, .portfolio-grid')
      ? Math.min([...parent.children].indexOf(el) % 3 * 55, 110) : 0;
    el.style.setProperty('--reveal-delay', `${stagger}ms`);
    el.classList.add('scroll-reveal', 'is-pending');
    pending.add(el);
    observer.observe(el);
  });
  // Si se navega con el teclado, mostrar de inmediato el elemento enfocado.
  document.addEventListener('focusin', e => {
    const el = e.target.closest('.scroll-reveal');
    if (el) reveal(el, true);
  });
  // Evitar que un salto rápido a una sección deje contenido anterior oculto.
  let frame = 0;
  function revealPassed() {
    frame = 0;
    for (const el of pending) if (el.getBoundingClientRect().bottom < 0) reveal(el, true);
  }
  window.addEventListener('scroll', () => {
    if (pending.size && !frame) frame = requestAnimationFrame(revealPassed);
  }, {passive: true});
  const onMotionChange = e => {
    if (e.matches) {
      for (const el of pending) reveal(el, true);
      observer.disconnect();
    }
  };
  if (motion.addEventListener) motion.addEventListener('change', onMotionChange);
  else if (motion.addListener) motion.addListener(onMotionChange);
})();
