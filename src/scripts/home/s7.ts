import { gsap } from 'gsap';
import { TL, S7 } from '../../data/story';
import { ramp, opacity, setAttr, $, $$ } from './util';
import { toStage, vdoor, type Scene } from './types';
import { frozenD13, turned, ptsPath } from './shared';

/*
  Scene 7: the turned square wave straightens into a ladder. The PLC scans top to bottom.
  Press FWD: Q1 turns on and seals itself in; its interlock opens in the reverse rung. Release FWD: Q1 holds.
  Red = contact closed and energised.
*/
export function s7(el: HTMLElement): Scene {
  const A = TL.s7.a;
  const morph = $<SVGPathElement>(el, '.s7-morph');
  const ladder = $(el, '.s7-ladder');
  const rail = $(el, '.s7-rail');
  const scan = $<SVGPathElement>(el, '.s7-scan');
  const r0 = $(el, '.s7-rung.r0'), r1 = $(el, '.s7-rung.r1');
  const parts = $$(el, '.s7-rung .ct, .s7-rung .slash, .s7-rung .coil');
  const segs = $$(el, '.s7-rung .seg');
  const labels = $$(el, '.s7-rung .lbl');
  const q = (r: Element, s: string) => $(r, s);
  const always = ['.sa', '.stop', '.stop-slash', '.sb', '.se'];
  const whenOn = ['.sd', '.seal', '.sf', '.sg', '.lock', '.lock-slash', '.sh', '.coil', '.si'];
  const start = q(r0, '.start'), lock1 = q(r1, '.lock-slash');

  const vwave = ptsPath(turned(frozenD13(), 1));
  morph.setAttribute('d', vwave);
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } });
  tl.fromTo(morph, { morphSVG: vwave }, { morphSVG: S7.serp, duration: 0.35, ease: 'power1.inOut' }, 14.6 - A)
    .set({}, {}, TL.s7.b - A);
  tl.progress(1).progress(0);

  let state = -1;
  function setState(s: number) {
    if (s === state) return;
    state = s;
    const on = s >= 1;
    always.forEach((c) => { q(r0, c).classList.add('live'); q(r1, c).classList.add('live'); });
    whenOn.forEach((c) => q(r0, c).classList.toggle('live', on));
    start.classList.toggle('live', s === 1);
    lock1.classList.toggle('gone', on);
  }

  return {
    id: 's7', el, a: TL.s7.a, b: TL.s7.b,
    reveal: { from: TL.s7.reveal[0], to: TL.s7.reveal[1], clip: (t, f) => vdoor(toStage(500, 500).x, t, f) },
    update(f) {
      const u = f.u;
      tl.time(Math.max(0, u - A));
      const inn = ramp(u, 14.9, 15.1), out = 1 - ramp(u, 16.3, 16.5);
      opacity(morph, 1 - ramp(u, 15.0, 15.15));
      opacity(ladder, ramp(u, 14.88, 15.0));
      opacity(rail, 1);
      segs.forEach((s) => opacity(s, inn));
      parts.forEach((p) => opacity(p, ramp(u, 14.95, 15.15) * out));
      labels.forEach((l) => opacity(l, ramp(u, 15.0, 15.2) * out));
      setState(u < 15.25 ? 0 : u < 15.6 ? 1 : 2);
      const sweep = ((u - 14.95) * 2.4) % 1;
      setAttr(scan, 'transform', `translate(0 ${(S7.top + Math.max(0, sweep) * (S7.bottom - S7.top)).toFixed(1)})`);
      opacity(scan, 0.14 * ramp(u, 14.95, 15.05) * out);
    },
  };
}
