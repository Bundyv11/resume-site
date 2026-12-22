/*
  The scroll story engine for the project pages, the circuit page's pattern made general (see scripts/circuit/page.ts).
  p runs from 0 (title on paper) to N = captions + 1 (result on paper). Caption i is on from p = i to i + 1.
  The drawing is declared in the markup:
    data-d="a b"  the stroke draws from p = a to p = b (any path, line, rect or circle)
    data-o="a b"  fades in from a to b          data-x="a b"  fades out from a to b
  Anything else moves in the story's hook (scripts/story/<kind>.ts), called every frame after these.
  The camera rests on each step and glides to the next, from the meta's cam table.
*/
import { clamp, ramp, ease, mix, opacity, setStyle, setAttr, $, $$ } from '../circuit/util';
import { HOOKS } from './hooks';

const pair = (s?: string) => (s ? (s.trim().split(/\s+/).map(Number) as [number, number]) : null);

export function startStory() {
  const root = document.documentElement;
  if (!root.classList.contains('motion')) return;
  const story = document.getElementById('story');
  const header = document.getElementById('hd');
  const el = document.querySelector<HTMLElement>('.st');
  if (!story || !header || !el) return;

  const N = Number(el.dataset.steps);
  const cam = JSON.parse(el.dataset.cam!) as { wide: number[][]; tall: number[][] };
  const [fx, fy] = el.dataset.flood!.split(' ').map(Number);
  const floodColor = el.dataset.floodColor || '#46E07A';
  const asp0 = Number(el.dataset.asp) || 2.54;
  const svg = $<SVGSVGElement>(el, 'svg.st-svg');
  const dark = $(el, '.dark'), title = $(el, '.p-title'), read = $(el, '.read');
  const flood = $(el, '.flood'), outro = $(el, '.outro'), aside = el.querySelector<HTMLElement>('.st-aside');
  const caps = $$<HTMLElement>(el, '.cap[data-p]');
  const ghost = el.querySelector<SVGGElement>('.ghost');

  // declared parts
  type Part = { e: SVGElement | HTMLElement; d: [number, number] | null; o: [number, number] | null; x: [number, number] | null };
  const parts: Part[] = $$<SVGElement>(el, '[data-d],[data-o],[data-x]').map((e) => {
    const d = pair(e.dataset.d);
    if (d) { e.setAttribute('pathLength', '1'); e.style.strokeDasharray = '1 1'; e.style.strokeDashoffset = '1'; }
    return { e, d, o: pair(e.dataset.o), x: pair(e.dataset.x) };
  });
  const hook = HOOKS[el.dataset.story!]?.(el, svg);

  let tall = false;
  let dirty = true;
  function measure() {
    const r = el!.getBoundingClientRect();
    tall = r.width < 736 || r.width / r.height < 1;
    dirty = true;
  }
  new ResizeObserver(measure).observe(el);
  measure();

  const goal = () => {
    const r = story.getBoundingClientRect();
    return clamp(-r.top / (r.height - window.innerHeight), 0, 1) * N;
  };

  function camera(p: number) {
    const box = svg.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const c = cam[tall ? 'tall' : 'wide'];
    const k = Math.floor(clamp(p, 0, N - 0.001));
    const glide = k === 0 ? ease(ramp(p, 0.3, 0.9)) : ease(ramp(p - k, 0, 0.45));
    const A = [0, 1, 2].map((i) => mix(c[k][i], c[Math.min(k + 1, c.length - 1)][i], glide));
    const asp = box.width / box.height, vw = tall ? A[2] : Math.max(A[2], (A[2] * asp) / asp0), vh = vw / asp;
    setAttr(svg, 'viewBox', [A[0] - vw / 2, A[1] - vh / 2, vw, vh].map((n) => n.toFixed(2)).join(' '));
  }

  function floodAt(rel: DOMRect) {
    const m = svg.getScreenCTM();
    if (!m) return { x: rel.width / 2, y: rel.height / 2, far: Math.hypot(rel.width, rel.height) };
    const x = fx * m.a + m.e - rel.left, y = fy * m.d + m.f - rel.top;
    return { x, y, far: Math.hypot(Math.max(x, rel.width - x), Math.max(y, rel.height - y)) };
  }

  let p = goal(), last = 0;
  function frame(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    const g = goal(), prev = p;
    p += (g - p) * (1 - Math.exp(-dt * 6));
    if (Math.abs(g - p) < 0.0004) p = g;
    if (p === prev && !dirty && !hook?.busy?.(p)) { requestAnimationFrame(frame); return; }
    dirty = false;

    // paper to dark, like a door opening
    const open = ease(ramp(p, 0.05, 0.4));
    setStyle(dark, 'clip-path', `inset(${(50 - 50 * open).toFixed(2)}% 0 ${(50 - 50 * open).toFixed(2)}% 0)`);
    opacity(title, 1 - ramp(p, 0.1, 0.3));
    title.style.visibility = p > 0.3 ? 'hidden' : '';
    opacity(read, ramp(p, 0.4, 0.55) * (1 - ramp(p, N - 0.95, N - 0.75)));
    if (aside) opacity(aside, ramp(p, 0.45, 0.6));

    camera(p);
    if (ghost) opacity(ghost, mix(1, 0.32, open));
    for (const t of parts) {
      let o = 1;
      if (t.d) {
        const k = ramp(p, t.d[0], t.d[1]);
        setStyle(t.e, 'stroke-dashoffset', +(1 - k).toFixed(4));
        o = k > 0 ? 1 : 0;
      }
      if (t.o) o *= ramp(p, t.o[0], t.o[1]);
      if (t.x) o *= 1 - ramp(p, t.x[0], t.x[1]);
      opacity(t.e, o);
    }
    hook?.frame(p, dt, tall);

    caps.forEach((n, i) => {
      const from = i === 0 ? 0.45 : i;
      const o = ramp(p, from, from + 0.14) * (i === caps.length - 1 ? 1 - ramp(p, N - 0.95, N - 0.75) : 1 - ramp(p, i + 0.86, i + 1));
      opacity(n, o);
      n.classList.toggle('live', o > 0.5);
    });

    // the light at the flood point grows until it is the next page
    const r = el!.getBoundingClientRect();
    const f = floodAt(r), k = ease(ramp(p, N - 0.85, N - 0.3));
    setStyle(flood, 'background', `color-mix(in srgb, #E3E6E1 ${Math.round(ramp(p, N - 0.8, N - 0.4) * 100)}%, ${floodColor})`);
    setStyle(flood, 'clip-path', `circle(${(f.far * k).toFixed(1)}px at ${f.x.toFixed(1)}px ${f.y.toFixed(1)}px)`);
    const oo = ramp(p, N - 0.4, N - 0.2);
    opacity(outro, oo);
    outro.style.visibility = oo > 0 ? 'visible' : 'hidden';

    const onDark = open > 0.5 && k < 0.6;
    header!.style.setProperty('--hd-ink', onDark ? '#F2F3F5' : '#000');
    header!.classList.toggle('solid', story!.getBoundingClientRect().bottom < header!.offsetHeight + 4);
    requestAnimationFrame(frame);
  }

  window.addEventListener('scroll', () => { dirty = true; }, { passive: true });
  requestAnimationFrame(frame);
}
