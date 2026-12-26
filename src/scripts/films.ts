// Films run only while they are seen. Somebody who wants less motion starts them with the button.
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
for (const film of document.querySelectorAll('video')) {
  const button = film.closest('[data-film]')!.querySelector<HTMLButtonElement>('.hold')!;
  let off = calm;
  const run = (on: boolean) => (on && !off ? film.play().catch(() => {}) : film.pause());
  film.onplay = film.onpause = () => {
    button.textContent = film.paused ? 'Play film' : 'Pause';
  };
  if (calm) button.textContent = 'Play film';
  button.onclick = () => {
    off = !film.paused;
    run(true);
  };
  new IntersectionObserver((seen) => run(seen.at(-1)!.isIntersecting)).observe(film);
}
