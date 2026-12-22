/*
  The microcontroller story: a 1600 × 720 sheet. Left, the ATmega328P (DIP-28 drawn on its side) with the 16 MHz crystal,
  the two timer chains and the main loop inside; top right, pins D13 and D10 with their LEDs and a 5 s scope trace;
  bottom right, two 74HC595 shift registers and the 4-digit display.
  Trace geometry is shared by the drawing (components/story/draw/Avr.astro) and its moving parts (scripts/story/avr.ts).
*/
import type { StoryMeta } from './types';

export const AVR: StoryMeta = {
  view: '20 20 1600 720',
  cam: {
    // title, chip, Timer0, Timer1, D10, D13, display, main loop, end
    wide: [[820, 380, 1700], [450, 500, 1100], [420, 450, 760], [420, 470, 760], [1090, 190, 1060], [1090, 190, 1060], [1130, 500, 800], [600, 440, 1000], [820, 380, 1700]],
    tall: [[820, 380, 1700], [450, 480, 760], [360, 440, 520], [360, 460, 520], [1310, 190, 600], [1310, 190, 600], [1150, 500, 560], [545, 440, 630], [820, 380, 1700]],
  },
  flood: [900, 134],
  floodColor: '#46E07A',
  pinText: 22,
  pinAsp: 1.5,
};

/** Scope: x of 0 s, units per second, and each trace's high and low y. */
export const SCOPE = { x0: 1060, perS: 100, d13: { hi: 70, lo: 110 }, d10: { hi: 190, lo: 230 } };

/** D13 runs 5, 4, 3, 2, 1 Hz, one step a second; D10 runs 1 Hz. Both start high at each whole second. */
export const freq13 = (t: number) => Math.max(1, 5 - Math.floor(Math.min(t, 4.999)));
export const freq10 = () => 1;

/** High intervals in seconds over 0–5 s for one output. */
export function highs(freq: (t: number) => number): [number, number][] {
  const out: [number, number][] = [];
  for (let s = 0; s < 5; s++) {
    const half = 0.5 / freq(s);
    for (let t = s; t < s + 1 - 1e-9; t += 2 * half) out.push([t, t + half]);
  }
  return out;
}
export const isHigh = (hs: [number, number][], t: number) => hs.some(([a, b]) => t >= a && t < b);

/** Seven-segment patterns, segments a to g. */
export const SEG: Record<number, string> = { 0: 'abcdef', 1: 'bc', 2: 'abdeg', 3: 'abcdg', 4: 'bcfg', 5: 'acdfg', 6: 'acdefg', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
