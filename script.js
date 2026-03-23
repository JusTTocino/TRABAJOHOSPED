// Fade-up on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });

document.querySelectorAll('.proj-card, .db-card, .compare-block, .about-text, .about-visual, .cc, .band-item').forEach(el => {
  el.classList.add('fade-up');
  observer.observe(el);
});

// Animate score numbers
function animateNum(el, to) {
  let start = null;
  const from = 0;
  const duration = 1000;
  const step = (ts) => {
    if (!start) start = ts;
    const p = Math.min((ts - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(from + (to - from) * eased);
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

let animated = false;
const vitals = document.querySelector('.vitals');
if (vitals) {
  new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !animated) {
      animated = true;
      const b = document.querySelector('.cb-score.rs');
      const a = document.querySelector('.cb-score.gs');
      if (b) animateNum(b, 38);
      if (a) animateNum(a, 79);
    }
  }, { threshold: 0.2 }).observe(vitals);
}

// Nav active link highlight
const sections = document.querySelectorAll('section[id], header');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) current = s.id; });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? '#38bdf8' : '';
  });
}, { passive: true });
