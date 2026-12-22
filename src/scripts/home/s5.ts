import { TL, S5, MELODY, NOTE_GAP, whiteX, noteStart, s5TracePath } from '../../data/story';
import { ramp, ease, mix, opacity, setAttr, $, $$ } from './util';
import { toStage, iris, type Scene } from './types';

/** Beat of the melody at scroll position u (negative = notes still falling in). */
export const tauOf = (u: number) => mix(-2.6, 16.6, ramp(u, 11.2, 12.35));

/* Scene 5: notes from scene 4 drop into lanes and fall onto computer keys laid out like a piano. */
export function s5(el: HTMLElement): Scene {
  const notes = $$<SVGPathElement>(el, '.s5-notes path');
  const keys = $$<SVGGElement>(el, '.key.white');
  const lanes = $(el, '.s5-lanes');
  const noteGroup = $(el, '.s5-notes');
  const keyGroup = $(el, '.s5-keys');
  const trace = $<SVGPathElement>(el, '.s5-trace');
  const laneX = (k: number) => whiteX(k) + S5.whiteW / 2;
  let lastTau = NaN;

  return {
    id: 's5', el, a: TL.s5.a, b: TL.s5.b,
    reveal: {
      from: TL.s5.reveal[0], to: TL.s5.reveal[1],
      clip: (t, f) => { const p = toStage(500, S5.keyTop); return iris(p.x, p.y, t, f); },
    },
    update(f) {
      const u = f.u, tau = tauOf(u);
      const settle = ease(ramp(u, 10.9, 11.25));
      const out = 1 - ramp(u, 12.4, 12.6);
      MELODY.forEach(([k, t, d], i) => {
        const bottom = Math.min(S5.keyTop, S5.keyTop - (t - tau) * S5.speed);
        const top = S5.keyTop - (t + d - NOTE_GAP - tau) * S5.speed;
        const h = Math.max(0, bottom - top);
        const s = noteStart(i);
        // from the small note scene 4 left behind to its place in the lane
        const x = mix(s.x - 14, laneX(k) - 22, settle), y = mix(s.y - 7, top, settle);
        const w = mix(28, 44, settle), hh = mix(14, h, settle);
        setAttr(notes[i], 'd', `M${x.toFixed(1)} ${y.toFixed(1)}h${w.toFixed(1)}v${hh.toFixed(1)}h${(-w).toFixed(1)}Z`);
        const above = settle < 1 ? 1 : ramp(bottom, S5.rollTop - 140, S5.rollTop + 10);
        opacity(notes[i], above * out * (h > 0.5 || settle < 1 ? 1 : 0));
      });
      setAttr(noteGroup, 'clip-path', settle >= 1 ? 'url(#s5clip)' : 'none');
      if (tau !== lastTau) {
        const down = new Set(MELODY.filter(([, t, d]) => t <= tau && tau < t + d - NOTE_GAP).map(([k]) => k));
        keys.forEach((g, i) => g.classList.toggle('down', down.has(i)));
        setAttr(trace, 'd', s5TracePath(Math.max(tau, 0.0001)) || 'M0 0');
        lastTau = tau;
      }
      opacity(lanes, ramp(u, 11.0, 11.25) * out);
      opacity(keyGroup, ramp(u, 10.95, 11.2) * out);
      opacity(trace, ramp(u, 11.2, 11.3));
    },
  };
}
