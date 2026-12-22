import { TL, S8 } from '../../data/story';
import { ramp, ease, mix, opacity, setAttr, prepDraw, draw, el as svgEl, $, $$ } from './util';
import { toStage, toArt, vdoor, type Scene } from './types';
import { bus } from './s9';

/*
  Scene 8: the ladder's left rail is now a distribution board and the rungs are feeders.
  Stalls and stage lights come on one by one; then a feeder runs 14 km up the mountain to 8–9 stations.
  At the end every feeder runs back into one busbar: the busbar of scene 9.
*/
export function s8(el: HTMLElement): Scene {
  const board = $<SVGPathElement>(el, '.s8-board');
  const boardLabel = $(el, '.s8-a > text');
  const f1 = $<SVGPathElement>(el, '.s8-f1'), f2 = $<SVGPathElement>(el, '.s8-f2');
  const stalls = $(el, '.s8-stalls');
  const bulbs = $$(el, '.s8-bulbs .bulb');
  const stage = $(el, '.s8-stage');
  const pars = $$(el, '.s8-stage .bulb');
  const partA = [stalls, $(el, '.s8-bulbs'), stage, f1, f2];
  const partB = $(el, '.s8-b');
  const route = $<SVGPathElement>(el, '.s8-route');
  const stations = $$(el, '.s8-b .station');
  const bLabels = $$(el, '.s8-b > path.ln, .s8-b > text');
  const gMerge = $(el, '.s8-merge');
  [board, f1, f2, route].forEach((p) => prepDraw(p as unknown as SVGGeometryElement));

  // where each station sits along the road, as a fraction of its length
  const total = route.getTotalLength();
  const at = stations.map((g) => {
    const c = $(g, '.lamp');
    const cx = +c.getAttribute('cx')!, cy = +c.getAttribute('cy')!;
    let best = 0, bd = Infinity;
    for (let i = 0; i <= 200; i++) {
      const p = route.getPointAtLength((total * i) / 200), d = Math.hypot(p.x - cx, p.y - cy);
      if (d < bd) { bd = d; best = i / 200; }
    }
    return best;
  });
  // left to right, so the lines into the busbar taps (also left to right) never cross
  const sources = stations
    .map((g) => { const c = $(g, '.lamp'); return { x: +c.getAttribute('cx')!, y: +c.getAttribute('cy')! }; })
    .sort((p, q) => p.x - q.x);

  let lines: SVGPathElement[] = [];
  const busLine = svgEl('path', { d: 'M0 0' }, gMerge);

  return {
    id: 's8', el, a: TL.s8.a, b: TL.s8.b,
    reveal: { from: TL.s8.reveal[0], to: TL.s8.reveal[1], clip: (t, f) => vdoor(toStage(S8.bus, 500).x, t, f) },
    update(f) {
      const u = f.u;
      // part A: board, feeders, stalls, stage
      draw(board, ease(ramp(u, 16.55, 16.75)));
      opacity(board, 1 - ramp(u, 18.5, 18.7));
      opacity(boardLabel, ramp(u, 16.7, 16.85) * (1 - ramp(u, 17.65, 17.8)));
      draw(f1, ease(ramp(u, 16.7, 16.95)));
      draw(f2, ease(ramp(u, 16.75, 16.98)));
      opacity(stalls, ramp(u, 16.82, 17.0));
      bulbs.forEach((b, i) => b.classList.toggle('on', u >= 16.92 + i * 0.028));
      opacity(stage, ramp(u, 16.95, 17.1));
      pars.forEach((b, i) => b.classList.toggle('on', u >= 17.32 + i * 0.04));
      const aOut = 1 - ramp(u, 17.65, 17.85);
      partA.forEach((p) => { if (p !== f1 && p !== f2) opacity(p, aOut); });
      if (u > 17.6) { opacity(f1, aOut); opacity(f2, aOut); } else { opacity(f1, 1); opacity(f2, 1); }

      // part B: 14 km up the mountain
      const bOut = 1 - ramp(u, 18.5, 18.68);
      opacity(partB, ramp(u, 17.78, 17.85));
      const run = ease(ramp(u, 17.82, 18.35));
      draw(route, run);
      opacity(route, bOut);
      stations.forEach((g, i) => { g.classList.toggle('on', run >= at[i] - 0.002 && u < 18.7); opacity(g, run > at[i] - 0.05 ? 1 - ramp(u, 18.6, 18.76) : 0); });
      bLabels.forEach((t) => opacity(t, ramp(u, 18.2, 18.35) * bOut));

      // every feeder runs back into the busbar of scene 9
      if (lines.length !== bus.taps.length) {
        lines.forEach((l) => l.remove());
        lines = bus.taps.map(() => svgEl('path', { d: 'M0 0' }, gMerge));
      }
      // each station drops a vertical feeder to the busbar's level, then the feeders slide onto the taps
      const k1 = ease(ramp(u, 18.45, 18.6)), k2 = ease(ramp(u, 18.58, 18.82)), k3 = ease(ramp(u, 18.6, 18.8));
      const taps = bus.taps.map((p) => toArt(p.x, p.y));
      lines.forEach((l, j) => {
        const s = sources[Math.min(sources.length - 1, Math.round((j * (sources.length - 1)) / Math.max(1, lines.length - 1)))];
        const t = taps[j];
        const x = mix(s.x, t.x, k2), top = mix(s.y, t.y, k2), end = mix(s.y, t.y, k1);
        setAttr(l, 'd', `M${x.toFixed(1)} ${top.toFixed(1)}V${end.toFixed(1)}`);
        opacity(l, k1 > 0 && k2 < 1 ? 1 : 0);
      });
      const b0 = toArt(bus.x0, bus.y0), b1 = toArt(bus.x1, bus.y1);
      const mid = { x: (b0.x + b1.x) / 2, y: (b0.y + b1.y) / 2 };
      const e0 = { x: mix(mid.x, b0.x, k3), y: mix(mid.y, b0.y, k3) }, e1 = { x: mix(mid.x, b1.x, k3), y: mix(mid.y, b1.y, k3) };
      setAttr(busLine, 'd', `M${e0.x.toFixed(1)} ${e0.y.toFixed(1)}L${e1.x.toFixed(1)} ${e1.y.toFixed(1)}`);
      opacity(busLine, k3 > 0 ? 1 : 0);
    },
  };
}
