/*
  The drawing pinned beside a project write-up follows the reading.
  Blocks of the write-up carry data-f="keys" (from {@keys} marks, src/middleware.ts); parts of the drawing carry
  data-k="keys". The last block that has reached the reading line wins: its parts get `on`, the rest step back (CSS),
  and the view moves to frame them. Before the first marked block, or on {@all}, the whole drawing shows.
  Without JavaScript the pinned drawing is simply the whole drawing.
*/
import { clamp, mix } from '../circuit/util';

type Box = [number, number, number, number];
/** The least scrolling, in px, for which each block of the write-up holds the drawing. */
const HOLD = 64;

export function startPins() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll<HTMLElement>('.p-pin').forEach((pin) => {
    const svg = pin.querySelector<SVGSVGElement>('svg.dwg');
    const scope = pin.closest('.p-explain');
    if (!svg || !scope) return;
    const full = svg.getAttribute('viewBox')!.split(/[\s,]+/).map(Number) as Box;
    const zoom = (pin.dataset.zoom || '.55 .42').split(' ').map(Number);
    const blocks = Array.from(scope.querySelectorAll<HTMLElement>('.prose [data-f]'));
    const parts = Array.from(svg.querySelectorAll<SVGGraphicsElement>('[data-k]')).map((e) => ({ e, k: e.dataset.k!.split(/\s+/) }));
    if (!blocks.length) return;

    let current: HTMLElement | null | undefined;
    let view: Box = [...full];
    let target: Box = [...full];
    let moving = false;

    /** The view that frames the lit parts at the pinned box's shape, kept inside the drawing where it can be. */
    function frameOf(on: SVGGraphicsElement[]): Box {
      const r = svg!.getBoundingClientRect();
      const asp = r.width && r.height ? r.width / r.height : full[2] / full[3];
      let [x0, y0, x1, y1] = [full[0], full[1], full[0] + full[2], full[1] + full[3]];
      if (on.length) {
        x0 = y0 = Infinity; x1 = y1 = -Infinity;
        const toSvg = svg!.getScreenCTM()?.inverse();
        for (const e of on) {
          const b = e.getBBox();
          if (!b.width && !b.height) continue;
          // the part's box in drawing units, through any transform on the way up
          const m = toSvg && e.getScreenCTM() ? toSvg.multiply(e.getScreenCTM()!) : null;
          for (const [px, py] of [[b.x, b.y], [b.x + b.width, b.y], [b.x, b.y + b.height], [b.x + b.width, b.y + b.height]]) {
            const q = m ? new DOMPoint(px, py).matrixTransform(m) : { x: px, y: py };
            x0 = Math.min(x0, q.x); y0 = Math.min(y0, q.y); x1 = Math.max(x1, q.x); y1 = Math.max(y1, q.y);
          }
        }
        if (!isFinite(x0)) return fit(full, asp);
        const pad = 0.08 * Math.max(x1 - x0, y1 - y0) + 18;
        x0 -= pad; y0 -= pad; x1 += pad; y1 += pad;
      }
      const narrow = r.width < 560;
      const minW = full[2] * (narrow ? zoom[1] : zoom[0]);
      let w = Math.max(x1 - x0, minW), h = Math.max(y1 - y0, minW / asp);
      if (w / h < asp) w = h * asp; else h = w / asp;
      // never wider than needed to show the whole drawing
      const whole = fit(full, asp);
      if (w > whole[2]) return whole;
      let cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      cx = clamp(cx, full[0] + w / 2, full[0] + full[2] - w / 2);
      cy = h >= full[3] ? full[1] + full[3] / 2 : clamp(cy, full[1] + h / 2, full[1] + full[3] - h / 2);
      return [cx - w / 2, cy - h / 2, w, h];
    }
    function fit(b: Box, asp: number): Box {
      let w = b[2], h = b[3];
      if (w / h < asp) w = h * asp; else h = w / asp;
      return [b[0] + b[2] / 2 - w / 2, b[1] + b[3] / 2 - h / 2, w, h];
    }

    function apply(block: HTMLElement | null) {
      if (block === current) return;
      current = block;
      const keys = block?.dataset.f?.split(/\s+/) ?? [];
      const all = !keys.length || keys.includes('all');
      svg!.classList.toggle('focus', !all);
      const on: SVGGraphicsElement[] = [];
      for (const p of parts) {
        const hit = !all && p.k.some((k) => keys.includes(k));
        p.e.classList.toggle('on', hit);
        if (hit) on.push(p.e);
      }
      blocks.forEach((b) => b.classList.toggle('is-f', b === block));
      target = frameOf(all ? [] : on);
      if (reduce.matches) { view = [...target]; draw(); } else if (!moving) { moving = true; requestAnimationFrame(step); }
    }

    function draw() { svg!.setAttribute('viewBox', view.map((n) => n.toFixed(1)).join(' ')); }
    let last = 0;
    function step(now: number) {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      const k = 1 - Math.exp(-dt * 5);
      view = view.map((v, i) => mix(v, target[i], k)) as Box;
      draw();
      if (view.every((v, i) => Math.abs(v - target[i]) < 0.3)) { view = [...target]; draw(); moving = false; return; }
      requestAnimationFrame(step);
    }

    function pick() {
      // the reading line sits a little above the middle; on narrow screens the drawing is a strip at the top,
      // so the text is read in the space below it
      const vh = window.innerHeight;
      const pr = pin.getBoundingClientRect();
      const top = pr.width > window.innerWidth * 0.8 ? clamp(pr.bottom, 0, vh * 0.6) : 0;
      const base = top + (vh - top) * 0.4;
      const y = window.scrollY;
      const maxY = document.documentElement.scrollHeight - vh;
      const sr = scope!.getBoundingClientRect();
      if (sr.bottom < 0) { apply(null); return; }
      // the scroll position at which each block reaches the line; then, from the end of the page back, blocks are
      // taken a little earlier where needed so each one holds the drawing for at least HOLD px of scrolling,
      // the last few too, though they can never scroll up to the line
      const at = blocks.map((b) => b.getBoundingClientRect().top + y - base);
      let next = maxY;
      for (let i = at.length - 1; i >= 0; i--) next = at[i] = Math.min(at[i], next - HOLD);
      // a write-up too short for that: spread the blocks over the scrolling there is, once the text is on screen
      const floor = Math.min(sr.top + y - vh * 0.7, maxY - HOLD);
      if (at[0] < floor) { const a0 = at[0], r = (maxY - floor) / (maxY - a0); at.forEach((v, i) => (at[i] = floor + (v - a0) * r)); }
      let best: HTMLElement | null = null;
      for (let i = 0; i < blocks.length && at[i] <= y; i++) best = blocks[i];
      apply(best);
    }
    let queued = false;
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; pick(); }); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    new ResizeObserver(() => { const b = current; current = undefined; apply(b ?? null); }).observe(svg);
    pick();
  });
}
