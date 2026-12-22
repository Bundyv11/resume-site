/*
  Moving parts of the PLC story. Scrolling scrubs a simulated clock:
  caption 1 is the 12 s of green, 2 the 3 s of pre-yellow, 3 the yellow, 4 the all-red, 5 the rest of the 84 s cycle,
  6 a Manual switch from direction 1 to direction 2 through all-red. Lamps, pedestrian lamps, cars, the active SFC step,
  the clock and the play head on the time bar all follow that clock, forwards and backwards.
*/
import type { HookFactory } from './types';
import { CARS, START, SPEED, STEPS, BAR, share } from '../../data/story/plc';
import { PLC as COPY } from '../../i18n/story/plc';
import { ramp, opacity, setAttr } from '../circuit/util';

type Light = 'r' | 'y' | 'g';
interface State {
  clock: number; mode: 'idle' | 'auto' | 'manual'; dir: number; step: number; heads: Light[]; peds: boolean[];
  /** seconds since each direction's green began (0 while it waits), and when its cars stop pulling away */
  run: number[]; stop: number[]; bar: number | null; text: string;
}

const SHARE = share(STEPS[0]);
const GO = STEPS[0] + STEPS[1];

export const plc: HookFactory = (_scene, svg) => {
  const lang = (document.documentElement.lang === 'th' ? 'th' : 'en') as 'en' | 'th';
  const w = COPY[lang].words;
  const stepName = [w.step0, w.step1, w.step2, w.step3];
  const q = <T extends Element>(sel: string) => svg.querySelector<T>(sel)!;
  const lamps = [0, 1, 2, 3].map((d) => (['r', 'y', 'g'] as Light[]).map((c) => ({ c, on: q(`[data-lamp="${d}-${c}"]`), glow: q(`[data-glow="${d}-${c}"]`) })));
  const peds = [0, 1, 2, 3].map((d) => ({ r: q(`[data-ped="${d}-r"]`), g: q(`[data-ped="${d}-g"]`) }));
  const cars = [0, 1, 2, 3].map((d) => [0, 1, 2].map((k) => q<SVGRectElement>(`[data-car="${d}-${k}"]`)));
  const steps = [0, 1, 2, 3].map((i) => ({ hi: q(`[data-step="${i}"]`), token: q(`[data-token="${i}"]`) }));
  const clock = svg.querySelector<SVGTextElement>('[data-clock]');
  const phase = q<SVGTextElement>('[data-phase]');
  const head = svg.querySelector<SVGPathElement>('[data-playhead]');

  function auto(T: number): State {
    const t = Math.min(T, 4 * SHARE - 0.001), dir = Math.floor(t / SHARE), local = t - dir * SHARE;
    const step = local < STEPS[0] ? 0 : local < GO ? 1 : local < GO + STEPS[2] ? 2 : 3;
    const heads = [0, 1, 2, 3].map((i): Light => (i !== dir ? 'r' : step < 2 ? 'g' : step === 2 ? 'y' : 'r'));
    // pedestrian lamp of the green direction: on through green, flashing through pre-yellow
    const pedsOn = [0, 1, 2, 3].map((i) => i === dir && (step === 0 || (step === 1 && Math.floor(local * 2) % 2 === 0)));
    const run = [0, 1, 2, 3].map((i) => (i === dir ? local : 0));
    return { clock: T, mode: 'auto', dir, step, heads, peds: pedsOn, run, stop: [GO, GO, GO, GO], bar: T, text: `${w.auto} · ${w.dir} ${dir + 1} · ${stepName[step]}` };
  }
  function manual(m: number): State {
    // direction 1 on green; direction 2 chosen at 2 s; all-red for 3 s; then direction 2 on green
    const before = m < 2, red = m >= 2 && m < 5;
    const dir = before ? 0 : 1, step = red ? 3 : 0;
    const heads = [0, 1, 2, 3].map((i): Light => (!red && i === dir ? 'g' : 'r'));
    const pedsOn = [0, 1, 2, 3].map((i) => !red && i === dir);
    const text = before ? `${w.manual} · ${w.dir} 1 · ${stepName[0]}` : `${w.manual} → ${w.dir} 2 · ${stepName[step]}`;
    return { clock: m, mode: 'manual', dir, step, heads, peds: pedsOn, run: [1 + m, Math.max(0, m - 5), 0, 0], stop: [3, Infinity, 0, 0], bar: null, text };
  }
  function stateAt(p: number): State {
    if (p < 1) {
      return { clock: 0, mode: 'idle', dir: -1, step: -1, heads: ['r', 'r', 'r', 'r'], peds: [false, false, false, false], run: [0, 0, 0, 0], stop: [0, 0, 0, 0], bar: 0, text: `${w.auto} · ${w.idle}` };
    }
    if (p < 2) return auto(STEPS[0] * ramp(p, 1.08, 1.92));
    if (p < 3) return auto(STEPS[0] + STEPS[1] * ramp(p, 2.08, 2.92));
    if (p < 4) return auto(GO + STEPS[2] * ramp(p, 3.08, 3.92));
    if (p < 5) return auto(GO + STEPS[2] + STEPS[3] * ramp(p, 4.08, 4.92));
    if (p < 6) return auto(SHARE + 3 * SHARE * ramp(p, 5.05, 5.55));
    return manual(8 * ramp(p, 6.05, 6.95));
  }

  let lastText = '', lastClock = '';
  return {
    frame(p) {
      const s = stateAt(p);
      const show = ramp(p, 0.8, 0.9);
      lamps.forEach((head, d) => head.forEach((l) => {
        const on = s.heads[d] === l.c ? show : 0;
        opacity(l.on, on);
        if (l.glow) opacity(l.glow, on * 0.9);
      }));
      // a flashing pedestrian lamp is dark between flashes, not red
      const flashing = (d: number) => s.mode === 'auto' && s.step === 1 && d === s.dir;
      peds.forEach((pd, d) => { opacity(pd.g, s.peds[d] ? show : 0); opacity(pd.r, s.peds[d] || flashing(d) ? 0 : show); });
      cars.forEach((row, d) => row.forEach((car, k) => {
        const moving = START[k] < s.stop[d];
        const dist = moving ? Math.max(0, s.run[d] - START[k]) * SPEED : 0;
        setAttr(car, 'transform', dist ? `translate(${(CARS[d].go[0] * dist).toFixed(1)} ${(CARS[d].go[1] * dist).toFixed(1)})` : '');
      }));
      steps.forEach((st, i) => { const o = i === s.step ? ramp(p, 1, 1.1) : 0; opacity(st.hi, o); opacity(st.token, o); });
      if (head) {
        if (s.bar === null) opacity(head, 0);
        else setAttr(head, 'transform', `translate(${(s.bar * BAR.k).toFixed(1)} 0)`);
      }
      const c = `t = ${String(Math.floor(s.clock)).padStart(2, '0')} ${w.s}`;
      if (clock && c !== lastClock) { clock.textContent = c; lastClock = c; }
      if (s.text !== lastText) { phase.textContent = s.text; lastText = s.text; }
    },
  };
};
