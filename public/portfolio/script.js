// ---- sticky header state
const bar = document.querySelector('.topbar');
addEventListener('scroll', () => bar.classList.toggle('stuck', scrollY > 24), { passive: true });

// ---- cursor spotlight
const spot = document.getElementById('spotlight');
addEventListener('pointermove', (e) => {
  spot.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%)`;
}, { passive: true });

// ---- scroll reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach((en, i) => {
    if (en.isIntersecting) {
      setTimeout(() => en.target.classList.add('in'), i * 70);
      io.unobserve(en.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// ---- animated counters
const counters = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target;
    const target = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.decimals || '0', 10);
    const start = performance.now();
    const step = (t) => {
      const p = Math.min((t - start) / 1100, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(dec).padStart(dec ? 0 : 2, '0');
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    counters.unobserve(el);
  });
}, { threshold: 0.6 });
document.querySelectorAll('.num').forEach((el) => counters.observe(el));

// ---- terminal typing loop
const phrases = [
  'whoami → python & full-stack developer',
  'cat stack.txt → django · react · fastapi · faiss',
  'status → open to 2026 roles',
];
const out = document.getElementById('typed');
let pi = 0, ci = 0, deleting = false;
function type() {
  const s = phrases[pi];
  out.textContent = s.slice(0, ci);
  if (!deleting && ci < s.length) { ci++; setTimeout(type, 42); }
  else if (!deleting) { deleting = true; setTimeout(type, 1900); }
  else if (ci > 0) { ci--; setTimeout(type, 18); }
  else { deleting = false; pi = (pi + 1) % phrases.length; setTimeout(type, 320); }
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) type();
else out.textContent = phrases[0];

// ---- active nav link
const links = [...document.querySelectorAll('.nav a')];
const navIo = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id));
  });
}, { threshold: 0.35 });
['work', 'stack', 'path', 'contact'].forEach((id) => {
  const el = document.getElementById(id);
  if (el) navIo.observe(el);
});
