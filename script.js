// ================================
// Fade-in on scroll
// ================================
const fadeObserver = new IntersectionObserver(
  (entries) => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); fadeObserver.unobserve(e.target); }
  }),
  { rootMargin: '0px 0px -60px 0px', threshold: 0.08 }
);
document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

// ================================
// Navbar morph on scroll
// ================================
const nav  = document.getElementById('mainNav');
const hero = document.getElementById('hero');

if (nav && hero) {
  const heroObserver = new IntersectionObserver(
    ([entry]) => nav.classList.toggle('scrolled', !entry.isIntersecting),
    { threshold: 0.15 }
  );
  heroObserver.observe(hero);
}

// ================================
// Protocol — Sticky Stack
// ================================
const track  = document.getElementById('protocolTrack');
const scards = track ? [...track.querySelectorAll('.stack-card')] : [];

function updateStack() {
  if (!scards.length || !track) return;
  const vh      = window.innerHeight;
  const scrolled = -track.getBoundingClientRect().top;

  scards.forEach((card, i) => {
    if (i === scards.length - 1) {
      card.style.transform = '';
      card.style.filter    = '';
      card.style.opacity   = '';
      return;
    }
    const p       = Math.max(0, Math.min(1, (scrolled - i * vh) / vh));
    const scale   = 1 - p * 0.08;
    const blur    = p * 14;
    const opacity = 1 - p * 0.45;
    card.style.transform = `scale(${scale}) translateZ(0)`;
    card.style.filter    = blur > 0.1 ? `blur(${blur}px)` : '';
    card.style.opacity   = opacity;
  });
}

window.addEventListener('scroll', updateStack, { passive: true });
updateStack();

// ================================
// Registration form
// ================================
const form         = document.getElementById('registerForm');
const successBlock = document.getElementById('formSuccess');

if (form) {
  form.addEventListener('submit', async (e) => {
    const action = form.getAttribute('action') || '';
    if (action === '[FORM_ACTION]' || !action) {
      e.preventDefault();
      await handleInlineSubmit();
    }
    // else: form posts naturally to Tally / MailerLite / etc.
  });
}

async function handleInlineSubmit() {
  const btnText = form.querySelector('.btn-submit .btn-text');
  const btnEl   = form.querySelector('button[type=submit]');
  if (!btnText || !btnEl) return;

  const orig = btnText.textContent;
  btnText.textContent = 'Отправляем…';
  btnEl.disabled = true;

  await new Promise(r => setTimeout(r, 700));

  try {
    const res = await fetch('thank-you.html', { method: 'HEAD' });
    if (res.ok) { window.location.href = 'thank-you.html'; return; }
  } catch { /* fall through */ }

  form.hidden = true;
  if (successBlock) successBlock.hidden = false;
}
