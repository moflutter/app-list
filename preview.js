for (const button of document.querySelectorAll('[data-loop]')) {
  const image = button.previousElementSibling;
  const poster = image.src;
  button.hidden = false;

  function stop() {
    image.src = poster;
    button.textContent = 'Play';
    button.setAttribute('aria-pressed', 'false');
  }

  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') {
      stop();
      return;
    }

    button.setAttribute('aria-pressed', 'true');
    button.textContent = 'Cancel';
    image.src = button.dataset.loop;
  });

  image.addEventListener('load', () => {
    if (image.src !== poster) button.textContent = 'Stop';
  });

  image.addEventListener('error', () => {
    if (image.src === poster) return;
    stop();
    button.textContent = 'Retry';
  });
}
