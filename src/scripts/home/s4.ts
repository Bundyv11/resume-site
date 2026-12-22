import { gsap } from 'gsap';
import { TL, S4 } from '../../data/story';
import { ramp, ease, mix, opacity, setAttr, $, $$ } from './util';
import { toStage, door, type Scene } from './types';

/*
  Scene 4: the zero line is now a message line. /play goes from Discord to the bot to the audio server,
  sound comes back as a wave, and the wave breaks into notes for scene 5.
*/
export function s4(el: HTMLElement): Scene {
  const A = TL.s4.a;
  const nodes = $$<SVGGElement>(el, '.s4-node');
  const msg = $<SVGGElement>(el, '.s4-msg');
  const back = $(el, '.s4-back');
  const wave = $<SVGPathElement>(el, '.s4-wave');
  const audio = $(el, '.s4-audio');
  const notes = $$<SVGPathElement>(el, '.s4-notes path');
  const line = $(el, '.s4-line');

  const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } });
  nodes.forEach((n, i) => {
    tl.fromTo($(n, 'path'), { drawSVG: '50% 50%', opacity: 0, fillOpacity: 0 }, { drawSVG: '0% 100%', opacity: 1, fillOpacity: 1, duration: 0.18 }, 9.45 + i * 0.07 - A)
      .fromTo($(n, 'text'), { opacity: 0 }, { opacity: 1, duration: 0.1 }, 9.55 + i * 0.07 - A);
  });
  tl.fromTo(wave, { drawSVG: '0% 0%' }, { drawSVG: '0% 100%', duration: 0.32 }, 10.3 - A)
    .set({}, {}, TL.s4.b - A);
  tl.progress(1).progress(0);

  return {
    id: 's4', el, a: TL.s4.a, b: TL.s4.b,
    reveal: { from: TL.s4.reveal[0], to: TL.s4.reveal[1], clip: (t, f) => door(toStage(0, S4.lineY).y, t, f) },
    update(f) {
      const u = f.u;
      tl.time(Math.max(0, u - A));
      // the message rides the line: Discord → bot → audio server
      const leg1 = ease(ramp(u, 9.8, 10.02)), leg2 = ease(ramp(u, 10.08, 10.28));
      const x = mix(0, S4.nodes[1].x - S4.nodes[0].x, leg1) + mix(0, S4.nodes[2].x - S4.nodes[1].x, leg2);
      setAttr(msg, 'transform', `translate(${x.toFixed(1)} 0)`);
      opacity(msg, ramp(u, 9.68, 9.78) * (1 - ramp(u, 10.28, 10.36)));
      opacity(back, ramp(u, 10.26, 10.34) * (1 - ramp(u, 10.7, 10.85)));
      opacity(audio, ramp(u, 10.4, 10.5) * (1 - ramp(u, 10.7, 10.8)));
      opacity(wave, ramp(u, 10.3, 10.31) * (1 - ramp(u, 10.66, 10.8)));
      opacity(line, 1 - ramp(u, 10.7, 10.85));
      const nodesOut = 1 - ramp(u, 10.7, 10.85);
      nodes.forEach((n) => opacity(n, nodesOut));
      notes.forEach((n, i) => opacity(n, ramp(u, 10.62 + i * 0.008, 10.7 + i * 0.008)));
    },
  };
}
