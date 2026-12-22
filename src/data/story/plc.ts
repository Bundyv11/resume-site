/*
  The PLC story: one 1400 × 700 sheet. Left, the intersection seen from above, as an HMI screen shows it;
  right, the SFC sequence for one direction and the cycle on a time bar.
  Traffic keeps left. Directions take green in turn: 1 (from the north), 2 (east), 3 (south), 4 (west).
*/
import type { StoryMeta } from './types';

const WHOLE: [number, number, number] = [700, 350, 1450];
const CROSS: [number, number, number] = [418, 350, 760];
const PANEL: [number, number, number] = [1120, 330, 540];

export const PLC: StoryMeta = {
  view: '20 10 1370 680',
  cam: {
    // title, intersection, green, pre-yellow, yellow, all-red, cycle, manual, end
    wide: [WHOLE, [440, 350, 1150], WHOLE, WHOLE, WHOLE, WHOLE, WHOLE, WHOLE, WHOLE],
    tall: [WHOLE, CROSS, CROSS, CROSS, CROSS, CROSS, PANEL, CROSS, CROSS],
  },
  flood: [606, 434],
  floodColor: '#46E07A',
  pinText: 24,
  pinAsp: 1.25,
  pinZoom: [0.5, 0.4],
};

/** Seconds of each step: green, pre-yellow (green still on, pedestrian lamp flashing), yellow, all-red. */
export const STEPS = [12, 3, 3, 3] as const;
export const RUSH_GREEN = 20;
/** One direction's share of the cycle, and the whole cycle: 21 s and 84 s, or 29 s and 116 s at rush hour. */
export const share = (green: number) => green + 9;

/** Cars: queue centre of the first car, the gap back along the queue, and the way they drive off. */
export const CARS: { at: [number, number]; back: [number, number]; go: [number, number] }[] = [
  { at: [450, 191], back: [0, -45], go: [0, 1] },
  { at: [579, 380], back: [45, 0], go: [-1, 0] },
  { at: [390, 509], back: [0, 45], go: [0, -1] },
  { at: [261, 320], back: [-45, 0], go: [1, 0] },
];
/** Car k of a queue pulls away this many seconds into green, then drives at SPEED units a second. */
export const START = [0.6, 2.4, 4.2];
export const SPEED = 75;

/** Signal heads: centre of the red lamp and which way the yellow and green follow; pedestrian lamp top left. */
export const HEADS: { r: [number, number]; d: [number, number]; ped: [number, number] }[] = [
  { r: [506, 164], d: [0, 18], ped: [494, 232] },
  { r: [570, 434], d: [18, 0], ped: [510, 422] },
  { r: [334, 500], d: [0, 18], ped: [322, 444] },
  { r: [234, 266], d: [18, 0], ped: [306, 254] },
];

/** SFC panel: boxes h high, one every pitch units; time bars: k units a second. */
export const SFC = { x: 880, w: 200, h: 44, pitch: 70, tops: [120, 190, 260, 330] as const };
export const BAR = { x: 880, k: 3.8, y: 474, rushY: 558, h: 16 };
