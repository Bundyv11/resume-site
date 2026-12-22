/*
  Moving parts of the microcontroller story. From the D10 caption on, the scroll is time: each caption runs 0 to 5 s,
  the sweep line moves across the scope, the traces are revealed up to it, the LEDs follow their pin,
  and from the display caption on the last digit shows the current D13 frequency. In the main-loop caption
  the two timer flags blink as they are set: Timer1 once a second, Timer0 far more often.
  Nothing moves by itself, so frames are only drawn while the page scrolls.
*/
import type { HookFactory } from './types';
import { ramp, opacity, setAttr } from '../circuit/util';
import { SCOPE, highs, isHigh, freq13, freq10, SEG } from '../../data/story/avr';

export const avr: HookFactory = (_scene, svg) => {
  const q = <T extends Element = SVGElement>(s: string) => svg.querySelector(s) as T | null;
  const clip13 = q('#avr-c13 rect'), clip10 = q('#avr-c10 rect');
  const cur = q('.avr-cur'), label = q<SVGTextElement>('.avr-t');
  const l13 = q('.avr-l13'), l10 = q('.avr-l10'), g13 = q('.avr-g13'), g10 = q('.avr-g10');
  const f0 = q('.avr-f0'), f1 = q('.avr-f1');
  const seg = Array.from(svg.querySelectorAll<SVGPathElement>('.avr-dig [data-seg]'));
  const h13 = highs(freq13), h10 = highs(freq10);
  const width = 5 * SCOPE.perS + 10;

  return {
    frame(p) {
      // time in the 5 s run of the current caption, held at 5 s once the runs are over
      const k = Math.floor(p);
      const t = p >= 7 ? 5 : p < 3 ? 0 : 5 * ramp(p, k + 0.12, k + 0.88);
      const r10 = ramp(p, 3.12, 3.88), r13 = ramp(p, 4.12, 4.88);
      if (clip10) setAttr(clip10, 'width', (width * r10).toFixed(1));
      if (clip13) setAttr(clip13, 'width', (width * r13).toFixed(1));

      if (cur) {
        opacity(cur, ramp(p, 3.05, 3.12) * (1 - ramp(p, 6.9, 7.05)));
        setAttr(cur, 'transform', `translate(${(t * SCOPE.perS).toFixed(1)} 0)`);
      }
      if (label) { const s = `${t.toFixed(1)} s`; if (label.textContent !== s) label.textContent = s; }

      const on10 = p >= 3.12 && isHigh(h10, t), on13 = p >= 4.12 && isHigh(h13, t);
      if (l10) opacity(l10, on10 ? 1 : 0);
      if (g10) opacity(g10, on10 ? 0.85 : 0);
      if (l13) opacity(l13, on13 ? 1 : 0);
      if (g13) opacity(g13, on13 ? 0.85 : 0);

      // flags: on once their timer is built; in the main-loop caption they blink as they are set
      const loop = p >= 6.05 && p < 7;
      if (f0) opacity(f0, loop ? ((t * 25) % 1 < 0.5 ? 1 : 0.15) : p >= 1.75 ? 1 : 0);
      if (f1) opacity(f1, loop ? (t % 1 < 0.15 ? 1 : 0.15) : p >= 2.5 ? 1 : 0);

      const lit = p >= 5.45 ? SEG[freq13(t)] : '';
      for (const e of seg) opacity(e, lit.includes(e.dataset.seg!) ? 1 : 0);
    },
  };
};
