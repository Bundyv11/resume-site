import { TL } from '../../data/story';
import { $, $$ } from './util';
import { door, vdoor, type Scene } from './types';

/** Where scene 9's busbar and breakers sit, in stage px. Scene 8's feeders end here. */
export const bus = {
  vertical: false,
  /** bus line from (x0, y0) to (x1, y1) */
  x0: 0, y0: 0, x1: 0, y1: 0,
  /** where each feeder leaves the bus */
  taps: [] as { x: number; y: number }[],
};

/* Scene 9: the old site's single-line diagram. Paper opens from the busbar. */
export function s9(el: HTMLElement): Scene {
  const ul = $(el, '.feeders');
  return {
    id: 's9', el, a: TL.s9.a, b: TL.s9.b,
    reveal: {
      from: TL.s9.reveal[0], to: TL.s9.reveal[1],
      clip: (t, f) => (bus.vertical ? vdoor(bus.x0, t, f) : door(bus.y0, t, f)),
    },
    resize() {
      const s = el.getBoundingClientRect(), r = ul.getBoundingClientRect();
      const lis = $$<HTMLElement>(el, '.feeder');
      const cbs = lis.map((li) => $(li, '.cb').getBoundingClientRect());
      bus.vertical = getComputedStyle(ul).display === 'block';
      if (bus.vertical) {
        const x = lis[0].getBoundingClientRect().left - s.left + 2;
        bus.x0 = bus.x1 = x;
        bus.y0 = lis[0].getBoundingClientRect().top - s.top;
        bus.y1 = cbs[cbs.length - 1].top + cbs[cbs.length - 1].height / 2 - s.top;
        bus.taps = cbs.map((c) => ({ x, y: c.top + c.height / 2 - s.top }));
      } else {
        const y = r.top - s.top + 2;
        bus.y0 = bus.y1 = y;
        bus.x0 = r.left - s.left;
        bus.x1 = r.right - s.left;
        bus.taps = cbs.map((c) => ({ x: c.left + c.width / 2 - s.left, y }));
      }
    },
    update() { /* static once open */ },
  };
}
