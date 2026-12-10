'use strict';

(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotion.matches || !window.lottie) return;

  const demo = document.querySelector('.syntax-demo');
  const control = demo.querySelector('.syntax-playback');
  const thought = demo.querySelector('.syntax-thought-text').textContent;
  const typedThought = demo.querySelector('.syntax-thought-typed');
  const animation = window.lottie.loadAnimation({
    container: demo.querySelector('.syntax-motion'),
    renderer: 'svg',
    loop: true,
    autoplay: false,
    path: 'benchmark-syntax.json?v=20261211',
  });
  let visible = !window.IntersectionObserver;
  let paused = false;
  let displayedCharacters = 0;
  // At 30 fps, the final 90 frames hold the complete sentence for three seconds.
  const typingStartFrame = 16;
  const typingEndFrame = 74;

  animation.addEventListener('enterFrame', ({currentTime}) => {
    const progress = (currentTime - typingStartFrame) / (typingEndFrame - typingStartFrame);
    const count = Math.max(0, Math.min(thought.length, Math.floor(progress * thought.length)));
    if (count === displayedCharacters) return;

    displayedCharacters = count;
    typedThought.textContent = thought.slice(0, count);
    typedThought.classList.toggle('syntax-thought-complete', count === thought.length);
  });

  function updatePlayback() {
    const playing = visible && !paused && !reducedMotion.matches;
    if (playing) animation.play();
    else animation.pause();
    demo.classList.toggle('syntax-playing', playing);
  }

  animation.addEventListener('DOMLoaded', () => {
    demo.classList.add('syntax-typing');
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
