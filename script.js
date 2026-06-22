// VISIARCH — scroll-triggered reveal for philosophy lines
document.addEventListener('DOMContentLoaded', () => {
  const lines = document.querySelectorAll('[data-reveal]');

  if (!('IntersectionObserver' in window)) {
    lines.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.5 });

  lines.forEach(el => observer.observe(el));
});
