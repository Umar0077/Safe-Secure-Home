// Both the public home page and the demo login mount the same slideshow.
document.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const stories = hero.querySelectorAll('.story');
  const photos = hero.querySelectorAll('.hero-photos img');
  const form = hero.querySelector('.hero-form');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const interval = Number(hero.dataset.delay) || 3000;
  let current = 0;
  let timer;
  let inView = true;
  let preload;

  function schedule() {
    clearTimeout(timer);
    clearTimeout(preload);
    if (!hero.isConnected || motion.matches || !inView || document.hidden || form.matches(':focus-within') || document.querySelector('dialog[open]')) return;
    // Let the first photograph and fonts load before decoding the upcoming scene.
    preload = setTimeout(() => {
      const incoming=photos[(current+1)%photos.length];
      incoming.classList.add('warm');
      incoming.decode().catch(()=>{});
    }, Math.min(interval / 2, 1450));
    timer = setTimeout(advance, interval);
  }

  function advance() {
    const next = (current + 1) % photos.length;
    const nextPhoto=photos[next];
    if (!nextPhoto.complete || !nextPhoto.naturalWidth) {
      nextPhoto.classList.add('waiting');
      nextPhoto.addEventListener('load',()=>nextPhoto.classList.remove('waiting'),{once:true});
    }
    // Leave the last image behind the incoming one so the crossfade never dips to black.
    photos.forEach((photo, i) => {
      photo.classList.remove('warm');
      photo.classList.toggle('previous', i === current);
      photo.classList.toggle('active', i === next);
      stories[i].classList.toggle('active', i === next);
      stories[i].setAttribute('aria-hidden', String(i !== next));
    });
    current = next;
    schedule();
  }

  motion.addEventListener('change', schedule);
  form.addEventListener('focusin', schedule);
  form.addEventListener('focusout', () => queueMicrotask(schedule));
  document.addEventListener('visibilitychange', schedule);
  document.querySelectorAll('dialog').forEach(dialog => dialog.addEventListener('toggle', schedule));
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting !== inView) {
        inView = entry.isIntersecting;
        schedule();
      }
    }).observe(hero);
  }
  schedule();
});
