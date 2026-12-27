'use strict';
const CONFIG = {
  whatsapp: '5565996730547',
  mensagem: 'Olá! Vim pelo site da Brazilian Lux Fight e gostaria de mais informações.',
  endereco: 'Rua Campolina - Jardim Jockey Club, Cuiabá - MT, 78094-710'
};
document.querySelectorAll('[data-wa]').forEach(a => {
  const extra = a.dataset.wa ? ' ' + a.dataset.wa : '';
  a.href = 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(CONFIG.mensagem + extra);
  a.target = '_blank'; a.rel = 'noopener noreferrer';
});
document.querySelectorAll('[data-map]').forEach(a => {
  a.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(CONFIG.endereco);
  a.target = '_blank'; a.rel = 'noopener noreferrer';
});
const btn = document.querySelector('.burger'), nav = document.querySelector('.nav');
btn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('open'); btn.setAttribute('aria-expanded', false); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', false); } });
