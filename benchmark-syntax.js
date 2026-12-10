'use strict';

(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotion.matches || !window.lottie) return;

  const demo = document.querySelector('.syntax-demo');
  const control = demo.querySelector('.syntax-playback');
  const animation = window.lottie.loadAnimation({
    container: demo.querySelector('.syntax-motion'),
    renderer: 'svg',
    loop: true,
    autoplay: false,
    path: 'benchmark-syntax.json',
  });
  let visible = !window.IntersectionObserver;
  let paused = false;

  function updatePlayback() {
    const playing = visible && !paused && !reducedMotion.matches;
    if (playing) animation.play();
    else animation.pause();
    demo.classList.toggle('syntax-playing', playing);
  }

  animation.addEventListener('DOMLoaded', () => {
    control.hidden = false;
    control.addEventListener('click', () => {
      paused = !paused;
      control.setAttribute('aria-label', paused ? 'Resume animation' : 'Pause animation');
      control.textContent = paused ? '▶' : 'Ⅱ';
      updatePlayback();
    });
    reducedMotion.addEventListener('change', updatePlayback);

    if (window.IntersectionObserver) {
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        updatePlayback();
      });
      observer.observe(demo);
    }
    updatePlayback();
  });
})();
