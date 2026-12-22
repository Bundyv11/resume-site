/*
  The charge-lamp project page: the whole circuit story from circuit-scene.html, p from 0 to 8.
  Paper opens like a door into the dark, the circuit builds, the pack drains, the lamp floods the page.
  Same rule as the home page: the page scrolls natively and the drawing follows the scroll with a little lag.
*/
import { VMAX, VMIN } from '../data/circuit';
import { circuit } from './home/circuit';
import { clamp, ramp, ease, mix, opacity, setStyle, $ } from './home/util';

const STEPS = 8;

export function startCircuitPage() {
  const root = document.documentElement;
  if (!root.classList.contains('motion')) return;
  const story = document.getElementById('story');
  const header = document.getElementById('hd');
  const el = document.querySelector<HTMLElement>('.s2-full');
  if (!story || !header || !el) return;

  let tall = false;
  const c = circuit(el, { tallOf: () => tall });
  const dark = $(el, '.dark'), title = $(el, '.p-title'), read = $(el, '.read');
  const flood = $(el, '.flood'), outro = $(el, '.outro');
  const ghost = $(el, '.c-ghost');

  const goal = () => {
    const r = story.getBoundingClientRect();
    return clamp(-r.top / (r.height - window.innerHeight), 0, 1) * STEPS;
  };
  const scrollToP = (p: number) => {
    const r = story.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + r.top + (clamp(p, 0, STEPS) / STEPS) * (r.height - window.innerHeight), behavior: 'instant' as ScrollBehavior });
  };

  let dirty = true;
  function measure() {
    const r = el!.getBoundingClientRect();
    tall = r.width < 736 || r.width / r.height < 1;
    dirty = true;
  }
  new ResizeObserver(measure).observe(el);
  measure();

  let p = goal(), last = 0;
  function frame(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    const g = goal(), prev = p;
    p += (g - p) * (1 - Math.exp(-dt * 6));
    if (Math.abs(g - p) < 0.0004) p = g;
    // nothing moves and no current flows: skip the frame
    if (p === prev && !dirty && !(p > 2.55 && p < 7.75)) { requestAnimationFrame(frame); return; }
    dirty = false;

    // paper to dark, like a door opening on the wire
    const open = ease(ramp(p, 0.05, 0.4));
    setStyle(dark, 'clip-path', `inset(${(50 - 50 * open).toFixed(2)}% 0 ${(50 - 50 * open).toFixed(2)}% 0)`);
    opacity(title, 1 - ramp(p, 0.1, 0.3));
    title.style.visibility = p > 0.3 ? 'hidden' : '';
    opacity(read, ramp(p, 0.4, 0.55) * (1 - ramp(p, 7.05, 7.25)));
    c.draw(p, dt);
    opacity(ghost, mix(1, 0.32, open));

    // the lamp grows until it is the next page
    const r = el!.getBoundingClientRect();
    const lamp = c.lamp(r), k = ease(ramp(p, 7.15, 7.7));
    setStyle(flood, 'background', `color-mix(in srgb, #E3E6E1 ${Math.round(ramp(p, 7.2, 7.6) * 100)}%, #46E07A)`);
    setStyle(flood, 'clip-path', `circle(${(lamp.far * k).toFixed(1)}px at ${lamp.x.toFixed(1)}px ${lamp.y.toFixed(1)}px)`);
    const oo = ramp(p, 7.6, 7.8);
    opacity(outro, oo);
    outro.style.visibility = oo > 0 ? 'visible' : 'hidden';

    const onDark = open > 0.5 && k < 0.6;
    header!.style.setProperty('--hd-ink', onDark ? '#F2F3F5' : '#000');
    header!.classList.toggle('solid', story!.getBoundingClientRect().bottom < header!.offsetHeight + 4);
    requestAnimationFrame(frame);
  }

  // The drain slider moves the scroll position, like the prototype.
  c.slider.addEventListener('input', () => scrollToP(mix(6.15, 6.95, (VMAX - +c.slider.value) / (VMAX - VMIN))));
  // Keyboard: focusing the slider brings the drain step into view.
  c.slider.addEventListener('focus', () => { if (p < 6 || p > 7) { scrollToP(6.5); p = goal(); } });

  window.addEventListener('scroll', () => { dirty = true; }, { passive: true });
  requestAnimationFrame(frame);
  root.classList.add('ready');
}
