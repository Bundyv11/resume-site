/*
  Scene 2, ported from circuit-scene.html without changing its meaning.
  Everything is a function of p (0 to 8): wires draw, current dots run only when a loop is closed,
  dot spacing follows the current, capacitors carry no dots, the plot scrubs both ways.
*/
import { VMAX, VMIN, VZ, VBE, ILOAD, WIRES, PARTS, LABELS, LOOPS, CAM, LAMP, solve, valueText, type Solved } from '../../data/circuit';
import { clamp, ramp, ease, mix, el as svgEl, $, $$, setAttr, setStyle, opacity } from './util';

const vinAt = (p: number) => mix(VMAX, VMIN, ramp(p, 6.15, 6.95));

function poly(pts: readonly (readonly number[])[]) {
  const acc = [0];
  for (let i = 1; i < pts.length; i++) acc.push(acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return {
    len: acc[acc.length - 1],
    at(d: number) {
      let i = 1;
      while (i < acc.length - 1 && acc[i] < d) i++;
      const t = (d - acc[i - 1]) / (acc[i] - acc[i - 1]);
      return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t];
    },
  };
}

export interface Circuit {
  draw(p: number, dt: number): void;
  /** lamp centre in px relative to `rel`, and the radius that covers it */
  lamp(rel: DOMRect): { x: number; y: number; far: number };
  slider: HTMLInputElement;
  dragging: () => boolean;
}

export function circuit(root: HTMLElement, opts: { tallOf: () => boolean }): Circuit {
  const svg = $<SVGSVGElement>(root, 'svg.circuit');
  const wires = $$<SVGPathElement>(root, '.c-wires path');
  const parts = $$<SVGGElement>(root, '.c-parts > g').map((g) => $$<SVGPathElement>(g, 'path'));
  const labels = $$<SVGTextElement>(root, '.c-labels text');
  const gDots = $<SVGGElement>(root, '.c-dots');
  const gGhost = $<SVGGElement>(root, '.c-ghost');
  const glowZ = $(root, '.glowZ'), glowQ = $(root, '.glowQ'), glowL = $(root, '.glowL');
  const caps = $$<HTMLElement>(root, '.cap[data-p]');
  const drain = $(root, '.drain');
  const slider = $<HTMLInputElement>(root, '.drain input');
  const plot = $<HTMLCanvasElement>(root, 'canvas.plot');
  const ctx = plot.getContext('2d')!;
  const plotFont = getComputedStyle(root).fontFamily;

  [...wires, ...parts.flat()].forEach((p) => { p.style.strokeDasharray = '1 1'; p.style.strokeDashoffset = '1'; });
  const loops = LOOPS.map((lp) => ({
    ...lp, path: poly(lp.pts), dots: Array.from({ length: 70 }, () => svgEl('circle', { r: 3.6, fill: '#fff', opacity: 0 }, gDots)),
  }));

  let dragging = false;
  slider.addEventListener('pointerdown', () => { dragging = true; });
  window.addEventListener('pointerup', () => { dragging = false; });
  slider.addEventListener('change', () => { dragging = false; });

  function drawPlot(p: number, s: Solved) {
    const dpr = Math.min(2, window.devicePixelRatio || 1), w = plot.clientWidth, h = plot.clientHeight;
    if (!w || !h) return;
    if (plot.width !== Math.round(w * dpr) || plot.height !== Math.round(h * dpr)) { plot.width = Math.round(w * dpr); plot.height = Math.round(h * dpr); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const right = 96, bot = h - 6, top = 12, pw = w - right;
    const X = (q: number) => ramp(q, 0.35, 7) * pw, Y = (v: number) => bot - (bot - top) * v / 95;
    ctx.strokeStyle = '#39444B'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, bot); ctx.lineTo(pw, bot); ctx.stroke();
    const end = Math.min(p, 7);
    function trace(from: number, fn: (q: number) => number, color: string, label: string, dy: number) {
      if (end <= from) return;
      ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(X(from), Y(0)); ctx.lineTo(X(from), Y(fn(from)));
      for (let q = from; q < end; q += 0.04) ctx.lineTo(X(q), Y(fn(q)));
      ctx.lineTo(X(end), Y(fn(end))); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(X(end), Y(fn(end)), 4, 0, 7); ctx.fill();
      ctx.fillStyle = color; ctx.font = `500 15px ${plotFont}`; ctx.textBaseline = 'middle';
      ctx.fillText(label, X(end) + 12, Y(fn(end)) + dy);
    }
    trace(0.5, vinAt, '#FF7A1A', s.vin.toFixed(0) + ' V', 0);
    trace(2.6, () => VZ, '#5AA9FF', '5.6 V', end > 4.7 ? -16 : -4);
    trace(4.7, () => VZ - VBE, '#46E07A', '4.9 V', 2);
  }

  let phase = 0;
  function draw(p: number, dt: number) {
    const s = solve(vinAt(p));
    const box = svg.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const tall = opts.tallOf(), cam = CAM[tall ? 'tall' : 'wide'];

    // camera rests on a step, then glides to the next
    const k = Math.floor(clamp(p, 0, 7.999)), glide = k === 0 ? ease(ramp(p, 0.3, 0.9)) : ease(ramp(p - k, 0, 0.45));
    const A = [0, 1, 2].map((i) => mix(cam[k][i], cam[k + 1][i], glide));
    const asp = box.width / box.height, vw = tall ? A[2] : Math.max(A[2], A[2] * asp / 2.54), vh = vw / asp;
    setAttr(svg, 'viewBox', [A[0] - vw / 2, A[1] - vh / 2, vw, vh].map((n) => n.toFixed(2)).join(' '));
    opacity(gGhost, mix(1, 0.32, ease(ramp(p, 0.05, 0.4))));

    WIRES.forEach((w, i) => { const t = ramp(p, w[2], w[3]); setStyle(wires[i], 'stroke-dashoffset', +(1 - t).toFixed(4)); opacity(wires[i], t > 0 ? 1 : 0); });
    PARTS.forEach((pt, i) => { const t = ease(ramp(p, pt[1], pt[2])); parts[i].forEach((n) => { setStyle(n, 'stroke-dashoffset', +(1 - t).toFixed(4)); opacity(n, t > 0 ? 1 : 0); }); });
    LABELS.forEach((l, i) => {
      opacity(labels[i], ramp(p, l[4], l[4] + 0.12));
      if ('value' in l[0]) { const v = valueText(l[0].value, s); if (labels[i].textContent !== v) labels[i].textContent = v; }
    });

    opacity(glowZ, ramp(p, 2.6, 2.75) * 0.8);
    opacity(glowQ, ramp(p, 5.6, 5.75) * clamp(s.pq / 1.25, 0, 1) * 0.85);
    opacity(glowL, ramp(p, 5.6, 5.7));

    phase += dt * 95;
    loops.forEach((lp) => {
      const vis = ramp(p, lp.on, lp.on + 0.1), amps = lp.load ? ILOAD : s.iz, gap = 46 * ILOAD / amps, n = Math.floor(lp.path.len / gap);
      lp.dots.forEach((c, i) => {
        if (!vis || i > n) { setAttr(c, 'opacity', 0); return; }
        const d = i * gap + (phase + lp.shift) % gap;
        if (d > lp.path.len) { setAttr(c, 'opacity', 0); return; }
        const q = lp.path.at(d);
        c.setAttribute('cx', q[0].toFixed(1)); c.setAttribute('cy', q[1].toFixed(1)); setAttr(c, 'opacity', vis.toFixed(3));
      });
    });

    caps.forEach((n, i) => {
      const from = i === 0 ? 0.45 : i;
      const o = ramp(p, from, from + 0.14) * (i === caps.length - 1 ? 1 - ramp(p, 7.05, 7.25) : 1 - ramp(p, i + 0.86, i + 1));
      opacity(n, o);
      n.classList.toggle('live', o > 0.5);
    });
    opacity(drain, ramp(p, 6, 6.12) * (1 - ramp(p, 7.05, 7.2)));
    if (!dragging) slider.value = s.vin.toFixed(1);
    slider.setAttribute('aria-valuetext', `${s.vin.toFixed(1)} V in, ${s.vout.toFixed(1)} V out`);
    drawPlot(p, s);
  }

  function lamp(rel: DOMRect) {
    const m = svg.getScreenCTM();
    if (!m) return { x: rel.width * 0.8, y: rel.height * 0.5, far: Math.hypot(rel.width, rel.height) };
    const x = LAMP.x * m.a + m.e - rel.left, y = LAMP.y * m.d + m.f - rel.top;
    return { x, y, far: Math.hypot(Math.max(x, rel.width - x), Math.max(y, rel.height - y)) };
  }

  return { draw, lamp, slider, dragging: () => dragging };
}
