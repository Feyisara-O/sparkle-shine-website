// beforeafter.js — draggable before/after comparison sliders (one per room panel)

function setSliderPosition(percent, slider, handle, afterLayer) {
  const clamped = Math.min(100, Math.max(0, percent));
  handle.style.left = `${clamped}%`;
  afterLayer.style.clipPath = `inset(0 0 0 ${clamped}%)`;
  slider.setAttribute('aria-valuenow', Math.round(clamped));
}

function initSingleSlider(slider) {
  const handle = slider.querySelector('.ba-handle');
  const afterLayer = slider.querySelector('.ba-after');
  if (!handle || !afterLayer) return;

  let dragging = false;

  const getPercentFromClientX = (clientX) => {
    const rect = slider.getBoundingClientRect();
    return ((clientX - rect.left) / rect.width) * 100;
  };

  const onPointerMove = (clientX) => {
    if (!dragging) return;
    setSliderPosition(getPercentFromClientX(clientX), slider, handle, afterLayer);
  };

  // Mouse
  handle.addEventListener('mousedown', () => { dragging = true; });
  window.addEventListener('mousemove', (e) => onPointerMove(e.clientX));
  window.addEventListener('mouseup', () => { dragging = false; });

  slider.addEventListener('mousedown', (e) => {
    dragging = true;
    onPointerMove(e.clientX);
  });

  // Touch
  handle.addEventListener('touchstart', () => { dragging = true; }, { passive: true });
  slider.addEventListener('touchstart', (e) => {
    dragging = true;
    onPointerMove(e.touches[0].clientX);
  }, { passive: true });
  window.addEventListener('touchmove', (e) => {
    if (!dragging) return;
    onPointerMove(e.touches[0].clientX);
  }, { passive: true });
  window.addEventListener('touchend', () => { dragging = false; });

  // Keyboard
  slider.addEventListener('keydown', (e) => {
    const current = Number(slider.getAttribute('aria-valuenow'));
    let next = current;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = current - 5;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = current + 5;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = 100;
    if (next !== current) {
      e.preventDefault();
      setSliderPosition(next, slider, handle, afterLayer);
    }
  });
}

export function initBeforeAfter() {
  // Initialize drag/touch/keyboard behavior independently for every panel's slider.
  const sliders = document.querySelectorAll('.ba-slider');
  sliders.forEach(initSingleSlider);

  // Gallery filter tabs simply show/hide the matching panel — every panel
  // keeps its own permanent <img> pair, so no src swapping is needed.
  const tabs = document.querySelectorAll('.gallery-tab');
  const panels = document.querySelectorAll('.ba-panel');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.filter;

      tabs.forEach((t) => t.setAttribute('aria-selected', 'false'));
      tab.setAttribute('aria-selected', 'true');

      panels.forEach((panel) => {
        panel.hidden = panel.dataset.panel !== key;
      });
    });
  });
}
