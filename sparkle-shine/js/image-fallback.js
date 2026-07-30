// image-fallback.js — keeps layout stable and hides the native broken-image
// glyph for any .responsive-img whose src file doesn't exist yet (e.g.
// before real production assets have been dropped into /assets).

export function initImageFallback() {
  const images = document.querySelectorAll('.responsive-img');

  images.forEach((img) => {
    img.addEventListener('error', () => {
      img.classList.add('img-load-error');
    });
    img.addEventListener('load', () => {
      // A previously-failed src can succeed after a later swap (e.g.
      // gallery filter switching to a room whose asset does exist).
      img.classList.remove('img-load-error');
    });
  });
}
