const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window && !navigator.connection?.saveData) {
  const previews = document.querySelectorAll('[data-loop]');
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (isIntersecting && !reducedMotion.matches) {
        target.src = target.dataset.loop;
        observer.unobserve(target);
      }
    }
  });

  function updateMotion() {
    observer.disconnect();
    for (const image of previews) {
      if (reducedMotion.matches) image.src = image.dataset.poster;
      else observer.observe(image);
    }
  }

  for (const image of previews) image.dataset.poster = image.src;
  reducedMotion.addEventListener('change', updateMotion);
  updateMotion();
}
