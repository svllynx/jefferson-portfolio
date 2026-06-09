// ===== Year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Sticky nav border on scroll =====
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// ===== Mobile menu =====
const toggle = document.getElementById('navToggle');
const links = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
links.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// ===== Project filtering =====
const filters = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project');
filters.forEach(btn => {
  btn.addEventListener('click', () => {
    filters.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    const cat = btn.dataset.filter;
    projects.forEach(p => {
      const show = cat === 'all' || p.dataset.cat === cat;
      p.classList.toggle('hide', !show);
    });
  });
});

// ===== Scroll reveal =====
const revealEls = document.querySelectorAll('.card, .project, .about-text, .about-photo, .section-head');
revealEls.forEach(el => el.classList.add('reveal'));
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('in'));
}

// ===== Contact form: graceful Formspree support =====
// If you set the form's action to a Formspree endpoint (https://formspree.io/f/xxxx),
// this submits via fetch and shows an inline success message instead of opening a mail client.
const form = document.getElementById('contactForm');
form.addEventListener('submit', async (e) => {
  const action = form.getAttribute('action') || '';
  if (!action.includes('formspree.io')) return; // fall back to default mailto behavior
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');
  const original = btn.textContent;
  btn.textContent = 'Sending…';
  btn.disabled = true;
  try {
    const res = await fetch(action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });
    if (res.ok) { form.reset(); btn.textContent = 'Sent ✓ — thanks!'; }
    else { btn.textContent = 'Something went wrong'; btn.disabled = false; }
  } catch {
    btn.textContent = 'Network error — try email'; btn.disabled = false;
  }
  setTimeout(() => { btn.textContent = original; btn.disabled = false; }, 4000);
});
