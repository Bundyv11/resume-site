/*
  Drawings draw themselves in once, when they scroll into view.
  Without motion the CSS shows them complete, so this only matters with html.motion.
*/
export function watchFigures(scope: ParentNode = document) {
  const figs = scope.querySelectorAll<HTMLElement>('.fig-d');
  if (!figs.length) return;
  if (!('IntersectionObserver' in window)) {
    figs.forEach((f) => f.classList.add('on'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('on');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.2 },
  );
  figs.forEach((f) => io.observe(f));
}
