/*
  Drawings draw themselves in once, when they scroll into view.
  Without motion the CSS shows them complete and still, so this only matters with html.motion.
*/
export function watchFigures(scope: ParentNode = document) {
  const figs = scope.querySelectorAll<HTMLElement>('.fig-d');
  if (!figs.length) return;
  if (!('IntersectionObserver' in window)) {
    figs.forEach((f) => f.classList.add('on'));
    return;
  }
  // `on` once: the drawing draws in. `in` while on screen: small loops (packets, playhead) run only then.
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) e.target.classList.add('on');
        e.target.classList.toggle('in', e.isIntersecting);
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.2 },
  );
  figs.forEach((f) => io.observe(f));
}
