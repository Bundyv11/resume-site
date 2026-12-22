/*
  Moving parts of the air-conditioner model story (components/story/draw/Ac.astro):
  a token runs round the adjust / test / wait loop and the clock hand turns while the first caption is on;
  the 405 records slide from one grid into 324 for training and 81 for testing as the page scrolls.
*/
import type { HookFactory } from './types';
import { DOTS, LOOP, SPLIT, splitAt } from '../../data/story/ac';
import { ramp, ease, mix, setAttr, opacity } from '../circuit/util';

const ON: [number, number] = [0.85, 1.9];
/** The records appear column by column over this p range. */
const SHOW: [number, number] = [1.075, 1.375];

export const ac: HookFactory = (_scene, svg) => {
  const token = svg.querySelector<SVGCircleElement>('.ac-token');
  const hand = svg.querySelector<SVGPathElement>('.ac-hand');
  const [inkPath, testPath] = Array.from(svg.querySelectorAll<SVGPathElement>('.ac-dots path'));
  const starts = DOTS.map(([sx]) => splitAt(sx));
  const shows = DOTS.map(([sx]) => SHOW[0] + ((sx - DOTS[0][0]) / 351) * (SHOW[1] - SHOW[0]));

  // the loop as segments, for a token moving at a steady speed
  const seg = LOOP.slice(1).map((q, i) => ({ a: LOOP[i], b: q, len: Math.hypot(q[0] - LOOP[i][0], q[1] - LOOP[i][1]) }));
  const total = seg.reduce((s, x) => s + x.len, 0);
  let run = 0;
  let state = '';

  return {
    busy: (p) => p > ON[0] && p < ON[1],
    frame(p, dt) {
      // the loop: one lap every 2.4 s while it is on screen
      const vis = ramp(p, ON[0], ON[0] + 0.1) * (1 - ramp(p, ON[1] - 0.1, ON[1]));
      if (token) {
        opacity(token, vis);
        if (vis > 0) {
          run = (run + dt * (total / 2.4)) % total;
          let d = run;
          const s = seg.find((x) => (d -= x.len) < 0) ?? seg[seg.length - 1];
          const t = 1 + d / s.len;
          setAttr(token, 'cx', mix(s.a[0], s.b[0], t).toFixed(1));
          setAttr(token, 'cy', mix(s.a[1], s.b[1], t).toFixed(1));
          if (hand) setAttr(hand, 'transform', `rotate(${((run / total) * 360).toFixed(1)} 370 228)`);
        }
      }

      // the records: they appear column by column, then each slides in its own window;
      // a test record turns green as it leaves. Nothing to write while nothing changes.
      const now = p < SHOW[0] ? 'none' : p > SPLIT[1] ? 'after' : p < SPLIT[0] && p > SHOW[1] ? 'before' : 'moving';
      if (now === state && now !== 'moving') return;
      state = now;
      let ink = '', green = '';
      DOTS.forEach(([sx, sy, ex, ey, test], i) => {
        if (p < shows[i]) return;
        const t = ease(ramp(p, starts[i], starts[i] + 0.16));
        const d = `M${mix(sx, ex, t).toFixed(1)} ${mix(sy, ey, t).toFixed(1)}h0`;
        if (test && t > 0) green += d;
        else ink += d;
      });
      setAttr(inkPath, 'd', ink);
      setAttr(testPath, 'd', green);
    },
  };
};
