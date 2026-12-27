document.documentElement.classList.add('js');

// Browsers without built-in page transitions still get the slide in
if (!('onpagereveal' in window)) document.documentElement.classList.add('page-fade');
const calm = matchMedia('(prefers-reduced-motion: reduce)');

// Mobile menu: a panel that opens out of the Menu button
const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('#site-nav');
const setMenu = open => {
  if (open) {
    const b = menuButton.getBoundingClientRect();
    const h = document.querySelector('.site-header').getBoundingClientRect();
    nav.style.setProperty('--menu-x', `${b.left + b.width / 2 - h.left - nav.offsetLeft}px`);
    nav.style.setProperty('--menu-y', `${b.top + b.height / 2 - h.top - nav.offsetTop}px`);
  }
  nav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? 'Close' : 'Menu';
};
const menuOpen = () => nav.classList.contains('open');
menuButton.addEventListener('click', event => {
  setMenu(!menuOpen());
  if (menuOpen() && event.detail === 0) nav.querySelector('a').focus(); // opened from the keyboard
});
document.addEventListener('click', event => {
  if (menuOpen() && !menuButton.contains(event.target) && (event.target.closest('a') || !nav.contains(event.target))) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuOpen()) { setMenu(false); menuButton.focus(); }
});

// Menu pill: rests on the current page and glides to the link being pointed at or tapped
const pill = document.createElement('span');
pill.className = 'pill';
nav.prepend(pill);
const here = nav.querySelector('[aria-current]');
let rest = here;
const movePill = (link, glide) => {
  if (!link) { pill.style.opacity = 0; return; }
  pill.classList.toggle('glide', glide && pill.style.opacity === '1');
  pill.style.width = `${link.offsetWidth}px`;
  pill.style.height = `${link.offsetHeight}px`;
  pill.style.transform = `translate(${link.offsetLeft}px,${link.offsetTop}px)`;
  pill.style.opacity = 1;
};
nav.querySelectorAll('a').forEach(link => {
  ['pointerenter', 'pointerdown', 'focus'].forEach(type => link.addEventListener(type, () => movePill(link, true)));
  link.addEventListener('blur', () => movePill(rest, true));
  link.addEventListener('click', event => { if (!(event.metaKey || event.ctrlKey || event.shiftKey)) rest = link; });
});
nav.addEventListener('pointerleave', () => movePill(rest, true));
new ResizeObserver(() => movePill(rest, false)).observe(nav);
addEventListener('pageshow', event => { if (event.persisted) { rest = here; movePill(rest, false); } });
movePill(rest, false);

// Magnetic buttons: lean toward a nearby mouse pointer
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const magnets = document.querySelectorAll('.button, .book');
  const reach = 22, pull = 0.22, limit = 7;
  const clamp = n => Math.max(-limit, Math.min(limit, n));
  document.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || calm.matches) return;
    magnets.forEach(button => {
      const r = button.getBoundingClientRect();
      const [tx, ty = 0] = (getComputedStyle(button).translate.match(/-?[\d.]+/g) || [0]).map(Number);
      const x = event.clientX - (r.left - tx + r.width / 2);
      const y = event.clientY - (r.top - ty + r.height / 2);
      const near = Math.abs(x) < r.width / 2 + reach && Math.abs(y) < r.height / 2 + reach;
      button.style.translate = near ? `${clamp(x * pull)}px ${clamp(y * pull)}px` : '';
    });
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => magnets.forEach(button => { button.style.translate = ''; }));
}

// Photo placeholders: hold each photo's space, then fade the photo in once it has loaded
document.querySelectorAll('main img').forEach(img => {
  if (img.complete) return;
  const box = document.createElement('span');
  box.className = 'skeleton';
  img.replaceWith(box);
  box.append(img);
  const done = () => box.classList.add('ready');
  img.addEventListener('load', done, { once: true });
  img.addEventListener('error', done, { once: true });
  if (img.complete) done();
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

// Sliders (findings on Home, photos on For Students): buttons, swipe, or the left and right arrow keys
document.querySelectorAll('.slider').forEach(slider => {
  const slides = slider.querySelector('ul');
  const total = slides.children.length;
  const count = slider.querySelector('.count');
  const current = () => Math.round(slides.scrollLeft / slides.clientWidth);
  let target = null; // where a scroll in progress is heading, so quick clicks add up
  let settle;
  const go = step => {
    const from = target ?? current();
    target = (from + step + total) % total;
    const wraps = Math.abs(target - from) > 1; // last to first, or first to last: jump
    slides.scrollTo({ left: target * slides.clientWidth, behavior: calm.matches || wraps ? 'auto' : 'smooth' });
    clearTimeout(settle);
    settle = setTimeout(() => { target = null; }, 600);
  };
  const showCount = () => {
    const text = `${current() + 1} of ${total}`;
    if (count.textContent !== text) count.textContent = text;
  };
  slider.querySelector('.prev').addEventListener('click', () => go(-1));
  slider.querySelector('.next').addEventListener('click', () => go(1));
  slides.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); go(-1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); go(1); }
  });
  slides.addEventListener('scroll', showCount, { passive: true });
  showCount();
});
