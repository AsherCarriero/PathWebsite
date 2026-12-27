document.documentElement.classList.add('js');

// Mobile menu
const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('#site-nav');
const setMenu = open => {
  nav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? 'Close' : 'Menu';
};
menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuButton.focus(); }
});

// Consultation form: builds an email draft in the visitor's own email app
const form = document.querySelector('.consult');
if (form) form.addEventListener('submit', event => {
  event.preventDefault();
  const v = Object.fromEntries(new FormData(form));
  const body = `${v.question}\n\nTiming: ${v.timing || 'Not specified'}\n\n${v.name}\n${v.org}`;
  location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent('Consultation request: ' + v.org)}&body=${encodeURIComponent(body)}`;
  form.querySelector('[role=status]').textContent = `If no draft opened, email ${form.dataset.email} instead.`;
});

// Findings slider: buttons, swipe, or the left and right arrow keys
const slides = document.querySelector('.slider ul');
if (slides) {
  const total = slides.children.length;
  const count = document.querySelector('.slider .count');
  const current = () => Math.round(slides.scrollLeft / slides.clientWidth);
  const go = step => {
    const i = (current() + step + total) % total;
    slides.scrollTo({ left: i * slides.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  const showCount = () => {
    const text = `${current() + 1} of ${total}`;
    if (count.textContent !== text) count.textContent = text;
  };
  document.querySelector('.slider .prev').addEventListener('click', () => go(-1));
  document.querySelector('.slider .next').addEventListener('click', () => go(1));
  slides.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); go(-1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); go(1); }
  });
  slides.addEventListener('scroll', showCount, { passive: true });
  showCount();
}
