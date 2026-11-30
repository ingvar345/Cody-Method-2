(() => {
  if (!('IntersectionObserver' in window) || !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('card-entered');
      observer.unobserve(entry.target);
    }
  });

  document.querySelectorAll('.care-steps > li, .care-pair > article, .town-service-band .service-option')
    .forEach(card => observer.observe(card));
})();
