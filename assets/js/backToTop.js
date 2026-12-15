(() => {
  const button = document.getElementById('back-to-top');

  function updateVisibility() {
    const page = document.scrollingElement;
    const scrollableHeight = page.scrollHeight - page.clientHeight;
    const threshold = Math.min(100, scrollableHeight / 2);

    button.hidden = page.scrollTop <= threshold;
  }

  window.addEventListener('scroll', updateVisibility, { passive: true });
  window.addEventListener('resize', updateVisibility);
  window.addEventListener('pageshow', updateVisibility);
  updateVisibility();

  button.addEventListener('click', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'instant' : 'smooth'
    });
  });
})();
