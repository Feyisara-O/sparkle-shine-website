// app.js — entry point, initializes all interactive modules
import { initNav } from './nav.js';
import { initCalculator } from './calculator.js';
import { initBeforeAfter } from './beforeafter.js';
import { initCarousel } from './carousel.js';
import { initAccordion } from './accordion.js';
import { initModal } from './modal.js';
import { initImageFallback } from './image-fallback.js';

function init() {
  initNav();
  initCalculator();
  initBeforeAfter();
  initCarousel();
  initAccordion();
  initModal();
  initImageFallback();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
