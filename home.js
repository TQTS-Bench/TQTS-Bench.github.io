'use strict';

const chapterNav = document.querySelector('.chapter-nav');
const chapters = [...chapterNav.querySelectorAll('a')].map(link => ({
  link,
  section: document.querySelector(link.hash),
}));
let activeChapter = chapters[0];
let chapterFrame = 0;

function updateChapter() {
  chapterFrame = 0;
  const firstSection = chapters[0].section;
  const readingLine = parseFloat(getComputedStyle(firstSection).scrollMarginTop) + 12;
  const atBottom = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
  const current = (
    atBottom ? chapters.at(-1) : chapters.findLast(({section}) => section.getBoundingClientRect().top <= readingLine)
  ) ?? chapters[0];

  if (current !== activeChapter) {
    activeChapter.link.removeAttribute('aria-current');
    current.link.setAttribute('aria-current', 'location');
    activeChapter = current;
  }
}

function scheduleChapterUpdate() {
  if (!chapterFrame) chapterFrame = requestAnimationFrame(updateChapter);
}

window.addEventListener('scroll', scheduleChapterUpdate, {passive: true});
window.addEventListener('resize', scheduleChapterUpdate);
window.addEventListener('pageshow', scheduleChapterUpdate);
scheduleChapterUpdate();

const figureViewer = document.querySelector('.figure-viewer');
const enlargedImage = figureViewer.querySelector('img');
const imageViewport = figureViewer.querySelector('.figure-viewport');
let figureTrigger;

for (const trigger of document.querySelectorAll('.figure-trigger')) {
  trigger.addEventListener('click', () => {
    const thumbnail = trigger.querySelector('img');
    enlargedImage.alt = thumbnail.alt;
    enlargedImage.width = Number(thumbnail.getAttribute('width'));
    enlargedImage.height = Number(thumbnail.getAttribute('height'));
    enlargedImage.src = thumbnail.currentSrc || thumbnail.src;
    figureTrigger = trigger;
    figureViewer.showModal();
    imageViewport.scrollLeft = 0;
  });
}

for (const control of figureViewer.querySelectorAll('button')) {
  control.addEventListener('click', () => figureViewer.close());
}

figureViewer.addEventListener('click', event => {
  if (event.target === figureViewer) figureViewer.close();
});

figureViewer.addEventListener('close', () => figureTrigger?.focus({preventScroll: true}));
