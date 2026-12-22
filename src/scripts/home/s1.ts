import { TL } from '../../data/story';
import { ramp, ease, setStyle, opacity, $ } from './util';
import { hand, type Scene } from './types';

/** Scene 1: name, role, an orange line from the left. Scrolling closes the contactor; the line past it goes live. */
export function s1(el: HTMLElement): Scene {
  const blade = $<SVGElement>(el, '.k-blade');
  const live = $(el, '.w-live');
  const hint = $(el, '.s1-hint');
  const wire = $(el, '.s1-wire');
  const title = $(el, '.s1-title');
  return {
    id: 's1', el, a: TL.s1.a, b: TL.s1.b,
    resize() {
      const r = wire.getBoundingClientRect(), s = el.getBoundingClientRect();
      hand.s1WireY = r.top - s.top + 40.5;
    },
    update(f) {
      const k = ease(ramp(f.u, 0.1, 0.36));
      setStyle(blade, 'transform', `rotate(${(-28 * (1 - k)).toFixed(2)}deg)`);
      setStyle(live, 'transform', `scaleX(${ease(ramp(f.u, 0.36, 0.56)).toFixed(4)})`);
      opacity(hint, 1 - ramp(f.u, 0.04, 0.16));
      opacity(title, 1 - ramp(f.u, 0.7, 0.86));
    },
  };
}
