import { TL, pOf, uOfP } from '../../data/story';
import { VMAX, VMIN } from '../../data/circuit';
import { mix } from './util';
import { circuit } from './circuit';
import { hand, door, type Scene, type Frame } from './types';

/** Scene 2 on the home page: about half the prototype's length. The dark opens like a door along the scene-1 line. */
export function s2(el: HTMLElement): Scene & { bindSlider(go: (u: number) => void): void } {
  let tall = false;
  const c = circuit(el, { tallOf: () => tall });
  return {
    id: 's2', el, a: TL.s2.a, b: TL.s2.b,
    reveal: { from: TL.s2.reveal[0], to: TL.s2.reveal[1], clip: (t: number, f: Frame) => door(hand.s1WireY, t, f) },
    live: (u) => pOf(u) > 2.55 && pOf(u) < 7.75,
    resize(f) { tall = f.tall; },
    update(f) {
      c.draw(pOf(f.u), f.dt);
      const r = el.getBoundingClientRect();
      hand.lamp = c.lamp(r);
    },
    bindSlider(go) {
      c.slider.addEventListener('input', () => {
        go(uOfP(mix(6.15, 6.95, (VMAX - +c.slider.value) / (VMAX - VMIN))));
      });
    },
  };
}
