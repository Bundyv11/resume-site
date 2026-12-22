import { TL, S6, d13At, d13Edges, d10At, d10Edges, tracePaths, d13Hz, s5TracePath, S5 } from '../../data/story';
import { ramp, ease, mix, opacity, setAttr, $, $$ } from './util';
import { toStage, door, type Scene } from './types';
import { T6_END, frozenD13, turned, ptsPath } from './shared';
import { tauOf } from './s5';

/** Seconds on the microcontroller's clock at scroll position u. */
const clockOf = (u: number) => mix(0, T6_END, ramp(u, 12.85, 14.1));

/*
  Scene 6: the key-press trace becomes a pin's square wave. Timer0 ticks every 1 ms;
  D10 blinks at 1 Hz and D13 steps from 5 Hz down to 1 Hz, once a second. LED "L" follows D13.
  Green = logic high, grey = logic low. At the end the D13 trace turns 90° and its edges become rungs.
*/
export function s6(el: HTMLElement): Scene {
  const chip = $(el, '.s6-chip');
  const traces = $(el, '.s6-traces');
  const h13 = $(el, '.s6-h13'), l13 = $(el, '.s6-l13'), h10 = $(el, '.s6-h10'), l10 = $(el, '.s6-l10');
  const hz13 = $(el, '.s6-hz13');
  const glow = $(el, '.s6-glow'), diode = $(el, '.s6-diode');
  const led = $(el, '.s6-led'), scale = $(el, '.s6-scale');
  const morph = $<SVGPathElement>(el, '.s6-morph');
  const keep = [...$$(el, '.s6-traces text'), $(el, '.s6-stub13'), $(el, '.s6-stub10')];
  const span = (S6.traceX1 - S6.traceX0) / S6.perSec;
  const frozen = frozenD13();
  const introPath = s5TracePath(tauOf(TL.s6.reveal[0]));
  const traceMidY = (S5.traceHigh + S5.traceLow) / 2;
  const d13Mid = (S6.d13.hi + S6.d13.lo) / 2;
  let lastClock = NaN;

  return {
    id: 's6', el, a: TL.s6.a, b: TL.s6.b,
    reveal: { from: TL.s6.reveal[0], to: TL.s6.reveal[1], clip: (t, f) => door(toStage(500, traceMidY).y, t, f) },
    update(f) {
      const u = f.u, clk = clockOf(u);
      const show = ramp(u, 12.75, 12.95), turn = ease(ramp(u, 14.2, 14.45)), fadeOut = 1 - ramp(u, 14.12, 14.25);
      opacity(chip, show * fadeOut);
      opacity(led, show * fadeOut);
      opacity(scale, show * fadeOut);
      keep.forEach((t) => opacity(t, show * fadeOut));
      opacity(traces, ramp(u, 12.85, 12.95));
      opacity(h10, fadeOut); opacity(l10, fadeOut); opacity(h13, fadeOut); opacity(l13, fadeOut);

      if (clk !== lastClock) {
        const [a, b] = tracePaths(d13At, d13Edges(clk - span, clk), clk, S6.d13.hi, S6.d13.lo, S6.traceX0, S6.traceX1, S6.perSec);
        const [c, d] = tracePaths(d10At, d10Edges(clk - span, clk), clk, S6.d10.hi, S6.d10.lo, S6.traceX0, S6.traceX1, S6.perSec);
        setAttr(h13, 'd', a || 'M0 0'); setAttr(l13, 'd', b || 'M0 0');
        setAttr(h10, 'd', c || 'M0 0'); setAttr(l10, 'd', d || 'M0 0');
        const on = clk > 0 && d13At(clk);
        glow.classList.toggle('on', on); diode.classList.toggle('on', on);
        const hz = `${d13Hz(clk)} Hz`;
        if (hz13.textContent !== hz) hz13.textContent = hz;
        lastClock = clk;
      }

      // intro: scene 5's trace rises to the D13 pin; outro: the frozen D13 trace turns into the ladder
      if (u < 13) {
        const k = ease(ramp(u, 12.62, 12.9));
        setAttr(morph, 'd', introPath);
        setAttr(morph, 'transform', `translate(0 ${((d13Mid - traceMidY) * k).toFixed(1)})`);
        opacity(morph, 1 - ramp(u, 12.86, 12.96));
      } else {
        setAttr(morph, 'transform', '');
        setAttr(morph, 'd', ptsPath(turned(frozen, turn)));
        opacity(morph, ramp(u, 14.12, 14.22));
      }
    },
  };
}
