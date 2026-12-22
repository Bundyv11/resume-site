/*
  Home page timeline. The orange line runs down the spine to a point 65% down the screen;
  each entry's breaker closes once the line reaches it, and opens again if the reader scrolls back up.
*/
import { watchFigures } from './figures';

const REACH = 0.65;

export function startTimeline() {
  const root = document.documentElement;
  watchFigures();
  if (!root.classList.contains('motion')) return;

  const tl = document.getElementById('experience');
  const spine = tl?.querySelector<HTMLElement>('.tl-spine');
  if (!tl || !spine) return;
  const entries = [...tl.querySelectorAll<HTMLElement>('.tl-e')].map((el) => ({ el, cb: el.querySelector<HTMLElement>('.tl-cb')! }));

  let raf = 0;
  const update = () => {
    raf = 0;
    // Until the contactor closes, nothing downstream is live.
    const reach = tl.classList.contains('closed') ? innerHeight * REACH : -Infinity;
    // Read every position first, then write, so the browser lays out once per frame.
    const r = spine.getBoundingClientRect();
    const closed = entries.map(({ cb }) => { const c = cb.getBoundingClientRect(); return c.top + c.height / 2 <= reach; });
    const p = r.height > 0 ? Math.min(1, Math.max(0, (reach - r.top) / r.height)) : 1;
    spine.style.setProperty('--p', p.toFixed(4));
    entries.forEach(({ el }, i) => el.classList.toggle('on', closed[i]));
  };
  const queue = () => { if (!raf) raf = requestAnimationFrame(update); };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  update();
  root.classList.add('ready');

  // Close the contactor just after load, then let the line follow the scroll without easing.
  setTimeout(() => {
    tl.classList.add('closed');
    setTimeout(update, 300);
    setTimeout(() => tl.classList.add('tracking'), 650);
  }, 250);
}
