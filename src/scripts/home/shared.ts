import { S6, d13At, d13Edges, mixPts } from './shared-math';
export { mixPts };

/** The time on scene 6's clock when it stops: the trace freezes and turns into the ladder. */
export const T6_END = 5.4;

/** D13's trace frozen at T6_END, as one continuous line (newest at the pin, older to the right). */
export function frozenD13(): [number, number][] {
  const { traceX0: x0, traceX1: x1, perSec } = S6, { hi, lo } = S6.d13;
  const tMin = T6_END - (x1 - x0) / perSec;
  const lvl = (t: number) => (d13At(t) ? hi : lo);
  const pts: [number, number][] = [[x0, lvl(T6_END - 1e-6)]];
  for (const e of d13Edges(tMin, T6_END).sort((a, b) => b - a)) {
    if (e >= T6_END) continue;
    const x = x0 + (T6_END - e) * perSec;
    pts.push([x, lvl(e + 1e-6)], [x, lvl(e - 1e-6)]);
  }
  pts.push([x1, lvl(tMin + 1e-6)]);
  return pts;
}

/** Turn the frozen trace by 90°·k and stretch it so that at k = 1 its edges are the ladder's rungs. */
export function turned(pts: [number, number][], k: number): [number, number][] {
  const c0 = { x: 640, y: (S6.d13.hi + S6.d13.lo) / 2 }, c1 = { x: 500, y: 500 };
  const half = (S6.d13.lo - S6.d13.hi) / 2, len = (S6.traceX1 - S6.traceX0) / 2;
  const th = (Math.PI / 2) * k, cs = Math.cos(th), sn = Math.sin(th);
  const sx = 1 + (70 / half - 1) * k, sy = 1 + (360 / len - 1) * k;
  const cx = c0.x + (c1.x - c0.x) * k, cy = c0.y + (c1.y - c0.y) * k;
  return pts.map(([x, y]) => {
    const dx = x - c0.x, dy = y - c0.y;
    const rx = dx * cs - dy * sn, ry = dx * sn + dy * cs;
    return [cx + rx * sx, cy + ry * sy];
  });
}

export const ptsPath = (pts: [number, number][]) => 'M' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');
