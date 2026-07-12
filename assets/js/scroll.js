document.addEventListener('DOMContentLoaded', function () {
  const cards = document.querySelectorAll('.card-design');
  if (!cards.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  cards.forEach((el, i) => {
    el.style.setProperty('--delay', `${i * 100}ms`);
    observer.observe(el);
  });
});
