/*
  The home-page story. The page scrolls natively; one value u follows the scroll position
  with a little lag, and every scene is drawn from u alone, so scrolling back undoes everything.
*/
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { UNITS } from '../../data/story';
import { clamp, ramp, ease, opacity, setStyle, $, $$ } from './util';
import { hand, type Frame, type Scene } from './types';
import { s1 } from './s1';
import { s2 } from './s2';
import { s3 } from './s3';
import { s4 } from './s4';
import { s5 } from './s5';
import { s6 } from './s6';
import { s7 } from './s7';
import { s8 } from './s8';
import { s9 } from './s9';

const HIDDEN = 'inset(0 0 100% 0)';

export function startStory() {
  const root = document.documentElement;
  if (!root.classList.contains('motion')) return;
  const story = document.getElementById('story');
  const stage = document.getElementById('stage');
  const header = document.getElementById('hd');
  if (!story || !stage || !header) return;

  gsap.registerPlugin(ScrollTrigger, MorphSVGPlugin, DrawSVGPlugin);
  ScrollTrigger.config({ ignoreMobileResize: true });

  const get = (id: string) => $<HTMLElement>(stage, `[data-scene="${id}"]`);
  const scenes: Scene[] = [
    s1(get('s1')), s2(get('s2')), s3(get('s3')), s4(get('s4')), s5(get('s5')),
    s6(get('s6')), s7(get('s7')), s8(get('s8')), s9(get('s9')),
  ];
  const caps = scenes.map((s) => $$<HTMLElement>(s.el, '.cap[data-in]').map((c) => ({ c, a: +c.dataset.in!, b: +c.dataset.out! })));

  const st = ScrollTrigger.create({ trigger: story, start: 'top top', end: 'bottom bottom' });
  const goal = () => clamp(st.progress, 0, 1) * UNITS;
  const scrollToU = (u: number) => window.scrollTo({ top: st.start + (clamp(u, 0, UNITS) / UNITS) * (st.end - st.start), behavior: 'instant' as ScrollBehavior });

  const f: Frame = { u: goal(), dt: 0, W: 0, H: 0, tall: false, resized: true };
  let dirty = true;

  function measure() {
    const r = stage!.getBoundingClientRect();
    f.W = r.width; f.H = r.height;
    f.tall = f.W < 736 || f.W / f.H < 1;
    const art = $<HTMLElement>(stage!, '.s3 .art').getBoundingClientRect();
    hand.art = { left: art.left - r.left, top: art.top - r.top, s: art.width / 1000 };
    f.resized = true;
    dirty = true;
  }
  new ResizeObserver(measure).observe(stage);
  measure();

  const lastClip = new Map<Scene, string>();
  function frame(dtMs: number) {
    const dt = Math.min(0.05, dtMs / 1000);
    const g = goal();
    const prev = f.u;
    f.u += (g - f.u) * (1 - Math.exp(-dt * 6));
    if (Math.abs(g - f.u) < 0.0004) f.u = g;
    f.dt = dt;
    const moving = f.u !== prev || dirty;
    const live = scenes.some((s) => s.live && f.u >= s.a && f.u <= s.b && s.live(f.u));
    if (!moving && !live) return;

    if (f.resized) scenes.forEach((s) => s.resize?.(f));
    let top: Scene | undefined;
    for (const s of scenes) {
      const on = f.u >= s.a && f.u <= s.b;
      let clip = HIDDEN;
      if (on) {
        if (s.reveal && f.u < s.reveal.to) {
          const t = ease(ramp(f.u, s.reveal.from, s.reveal.to));
          clip = t <= 0 ? HIDDEN : s.reveal.clip(t, f);
          if (t > 0.92) top = s;
        } else {
          clip = 'none';
          top = s;
        }
      }
      if (s.id !== 's1' && lastClip.get(s) !== clip) { s.el.style.clipPath = clip; lastClip.set(s, clip); }
      s.el.classList.toggle('on', on && clip !== HIDDEN);
      if (on && (moving || (s.live && s.live(f.u)))) s.update(f);
    }
    // captions: opacity only, so screen readers and keyboard focus still reach them
    caps.forEach((list) => list.forEach(({ c, a, b }) => {
      const o = ramp(f.u, a, a + 0.15) * (1 - ramp(f.u, b - 0.15, b));
      opacity(c, o);
      c.classList.toggle('live', o > 0.5);
    }));
    if (top) header!.style.setProperty('--hd-ink', top.el.dataset.tone === 'dark' ? '#F2F3F5' : '#000');
    header!.classList.toggle('solid', story!.getBoundingClientRect().bottom < header!.offsetHeight + 4);
    f.resized = false;
    dirty = false;
  }

  gsap.ticker.add((_t, dtMs) => frame(dtMs));
  window.addEventListener('scroll', () => { dirty = true; }, { passive: true });
  // Rotating a phone changes the story's height in pixels: stay at the same point of the story, not the same pixel.
  let keepU = f.u, storyH = story.offsetHeight;
  ScrollTrigger.addEventListener('refreshInit', () => { keepU = f.u; });
  ScrollTrigger.addEventListener('refresh', () => {
    if (story.offsetHeight !== storyH) {
      storyH = story.offsetHeight;
      if (keepU > 0 && keepU < UNITS) { scrollToU(keepU); f.u = keepU; }
    }
    dirty = true;
  });

  // Keyboard: focusing something inside the story scrolls to where it is shown.
  stage.addEventListener('focusin', (e) => {
    const t = e.target as HTMLElement;
    const at = t.closest<HTMLElement>('[data-u]');
    if (at) { scrollToU(+at.dataset.u!); f.u = goal(); dirty = true; }
  });
  // Skip link goes to the single-line diagram at the end of the story.
  document.querySelector<HTMLAnchorElement>('.skip')?.addEventListener('click', (e) => {
    e.preventDefault();
    scrollToU(UNITS);
    f.u = goal(); dirty = true;
    document.getElementById('projects')?.focus({ preventScroll: true });
  });
  // The drain slider in scene 2 moves the scroll position.
  (scenes[1] as Scene & { bindSlider?: (go: (u: number) => void) => void }).bindSlider?.((u) => { scrollToU(u); });

  // Arriving from a project page's "All projects" link: start at the single-line diagram.
  if (location.hash === '#projects') { scrollToU(UNITS); f.u = goal(); dirty = true; }

  frame(16);
  root.classList.add('ready');
  setStyle(stage, 'visibility', 'visible');
}
