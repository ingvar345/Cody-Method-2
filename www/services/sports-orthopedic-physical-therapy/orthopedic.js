if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (entry.target.animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        entry.target.animate([{ opacity: .65, translate: '0 14px' }, { opacity: 1, translate: '0 0' }], { duration: 450, easing: 'ease-out' });
      }
      observer.unobserve(entry.target);
    }
  }, { threshold: .12 });
  document.querySelectorAll('.pt-section h2, .pt-athletes article, .pt-timeline article').forEach(el => observer.observe(el));
}
