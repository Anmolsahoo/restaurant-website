/* ============ Sticky Nav ============ */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  const bt = document.getElementById('backTop');
  if (bt) bt.classList.toggle('visible', window.scrollY > 500);
});

/* ============ Mobile menu ============ */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    hamburger.classList.remove('active'); navLinks.classList.remove('open');
  }));
}

/* ============ Scroll Reveal ============ */
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ============ Counters ============ */
const counters = document.querySelectorAll('.counter strong');
const cio = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = +el.dataset.target;
    let cur = 0; const step = Math.max(1, Math.ceil(target/80));
    const t = setInterval(() => {
      cur += step;
      if (cur >= target) { cur = target; clearInterval(t); }
      el.textContent = cur.toLocaleString() + (target >= 1000 ? '+' : '');
    }, 24);
    cio.unobserve(el);
  });
}, { threshold: 0.6 });
counters.forEach(c => cio.observe(c));

/* ============ Countdown ============ */
const cdEnd = new Date(); cdEnd.setDate(cdEnd.getDate() + 5);
function tickCountdown() {
  const d = document.getElementById('cdDays'); if (!d) return;
  const diff = Math.max(0, cdEnd - Date.now());
  const days = Math.floor(diff / 86400000);
  const hrs = Math.floor((diff / 3600000) % 24);
  const mins = Math.floor((diff / 60000) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  d.textContent = String(days).padStart(2,'0');
  document.getElementById('cdHours').textContent = String(hrs).padStart(2,'0');
  document.getElementById('cdMins').textContent = String(mins).padStart(2,'0');
  document.getElementById('cdSecs').textContent = String(secs).padStart(2,'0');
}
tickCountdown(); setInterval(tickCountdown, 1000);

/* ============ Lightbox ============ */
const lb = document.getElementById('lightbox');
if (lb) {
  document.querySelectorAll('.m-item').forEach(a => {
    a.addEventListener('click', e => { e.preventDefault(); document.getElementById('lbImg').src = a.href; lb.classList.add('active'); });
  });
  lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-close')) lb.classList.remove('active'); });
}

/* ============ Cart counter (demo) ============ */
let cartCount = 0;
function bumpCart() {
  cartCount++;
  document.querySelectorAll('.cart-count').forEach(el => el.textContent = cartCount);
}
window.bumpCart = bumpCart;

/* ============ FAQ ============ */
document.querySelectorAll('.faq-q').forEach(q => q.addEventListener('click', () => q.parentElement.classList.toggle('open')));

/* ============ Gallery filter ============ */
document.querySelectorAll('[data-gallery-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-gallery-filter]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.galleryFilter;
    document.querySelectorAll('.m-item').forEach(el => {
      el.style.display = (f === 'all' || el.dataset.cat === f) ? '' : 'none';
    });
  });
});
