import { gsap } from 'gsap';
import { TL, S3 } from '../../data/story';
import { ramp, ease, mix, mixHex, opacity, setAttr, setStyle, $, $$ } from './util';
import { hand, toArt, type Scene } from './types';

/*
  Scene 3: the lamp's light floods the screen, shrinks into the condenser fan,
  the fan ring becomes the refrigerant loop, the loop flattens into the zero line,
  and the model's errors on 5 new tests sit on it. Only % errors, never watts.
*/
export function s3(el: HTMLElement): Scene {
  const A = TL.s3.a;
  const ring = $<SVGPathElement>(el, '.s3-ring');
  const housing = $<SVGPathElement>(el, '.s3-housing');
  const grille = $$<SVGPathElement>(el, '.s3-grille path');
  const parts = $(el, '.s3-loopparts');
  const labels = $(el, '.s3-labels');
  const band = $(el, '.s3-band');
  const legend = $(el, '.s3-legend');
  const zero = $(el, '.s3-zero');
  const tests = $$<SVGGElement>(el, '.s3-test').map((g, i) => ({
    stem: $<SVGPathElement>(g, 'path'), dots: $$<SVGCircleElement>(g, 'circle'), num: $(g, 'text'), err: S3.errors[i], x: S3.xs[i],
  }));
  ring.style.vectorEffect = 'non-scaling-stroke';

  const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } });
  tl.fromTo([housing, ...grille], { drawSVG: '0%', opacity: 0 }, { drawSVG: '100%', opacity: 1, duration: 0.28, stagger: 0.025 }, 6.3 - A)
    .to([housing, ...grille], { drawSVG: '50% 50%', duration: 0.16 }, 6.78 - A)
    .set([housing, ...grille], { opacity: 0 }, 6.95 - A)
    .fromTo(ring, { morphSVG: { shape: S3.ringPath, shapeIndex: 0 } }, { morphSVG: { shape: S3.loopPath, shapeIndex: 0 }, duration: 0.4, ease: 'power1.inOut' }, 6.86 - A)
    .fromTo(parts, { opacity: 0 }, { opacity: 1, duration: 0.2 }, 7.15 - A)
    .fromTo(labels, { opacity: 0 }, { opacity: 1, duration: 0.15 }, 7.28 - A)
    .to([parts, labels], { opacity: 0, duration: 0.14 }, 7.55 - A)
    .to(ring, { morphSVG: { shape: S3.zeroPath, shapeIndex: 0 }, duration: 0.36, ease: 'power1.inOut' }, 7.6 - A)
    .set({}, {}, TL.s3.b - A);
  tl.progress(1).progress(0);

  const yOf = (pct: number) => S3.y0 - pct * S3.perPct;
  return {
    id: 's3', el, a: TL.s3.a, b: TL.s3.b,
    reveal: {
      from: TL.s3.reveal[0], to: TL.s3.reveal[1],
      clip: (t) => `circle(${(hand.lamp.far * t).toFixed(1)}px at ${hand.lamp.x.toFixed(1)}px ${hand.lamp.y.toFixed(1)}px)`,
    },
    update(f) {
      const u = f.u;
      tl.time(Math.max(0, u - A));
      // the flood: lamp green fading into aluminium grey, like the prototype
      const g = ramp(u, 5.64, 5.95);
      setStyle(el, 'background', g >= 1 ? '' : mixHex('#46E07A', '#D3DADD', g));

      // the light's edge: same circle as the flood, then it shrinks onto the fan
      const lamp = toArt(hand.lamp.x, hand.lamp.y), far = hand.lamp.far / hand.art.s;
      const grow = ease(ramp(u, TL.s3.reveal[0], TL.s3.reveal[1]));
      const k = ease(ramp(u, 6.0, 6.45));
      const r = mix(far * grow, S3.fan.r, k), cx = mix(lamp.x, S3.fan.cx, k), cy = mix(lamp.y, S3.fan.cy, k);
      const sc = r / S3.fan.r;
      setAttr(ring, 'transform', k >= 1 ? '' : `translate(${(cx - S3.fan.cx * sc).toFixed(2)} ${(cy - S3.fan.cy * sc).toFixed(2)}) scale(${sc.toFixed(4)})`);
      setStyle(ring, 'stroke', mixHex('#46E07A', '#000000', ramp(u, 6.05, 6.45)));
      setStyle(ring, 'stroke-width', (5 * hand.art.s).toFixed(2) + 'px');
      opacity(ring, u < 7.96 ? 1 : 0);
      opacity(zero, u >= 7.96 ? 1 : 0);

      const out = 1 - ease(ramp(u, 9.0, 9.25));
      opacity(band, ramp(u, 7.95, 8.15) * out);
      opacity(legend, ramp(u, 8.1, 8.3) * out);
      tests.forEach((tt, i) => {
        const kk = ease(ramp(u, 8.05 + i * 0.1, 8.25 + i * 0.1)) * out;
        const yc = mix(S3.y0, yOf(tt.err[0]), kk), yp = mix(S3.y0, yOf(tt.err[1]), kk);
        setAttr(tt.dots[0], 'cy', yc.toFixed(1));
        setAttr(tt.dots[1], 'cy', yp.toFixed(1));
        setAttr(tt.stem, 'd', `M${tt.x - 16} ${S3.y0}V${yc.toFixed(1)}M${tt.x + 16} ${S3.y0}V${yp.toFixed(1)}`);
        const o = ramp(u, 8.05 + i * 0.1, 8.12 + i * 0.1) * (1 - ramp(u, 9.15, 9.25));
        opacity(tt.dots[0], o); opacity(tt.dots[1], o); opacity(tt.stem, o);
        opacity(tt.num, ramp(u, 8.05 + i * 0.1, 8.2 + i * 0.1) * out);
      });
    },
  };
}
