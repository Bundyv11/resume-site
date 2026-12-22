/*
  The air-conditioner model story: a 1440 × 820 sheet in two rows.
  Top: the R&D loop, the 405 records splitting into 324 / 81, input selection and the Random Forest.
  Bottom: the Windows application, then the error on 5 new tests inside the ±1.6% band.
  Only counts and percentage errors appear; no test values (data/errors.ts).
*/
import type { StoryMeta } from './types';
import { ERRORS } from '../errors';

export const AC: StoryMeta = {
  view: '0 0 1440 820',
  cam: {
    // title (whole sheet, faint), loop, records, inputs, forest, app, results, end
    wide: [[720, 410, 1500], [300, 225, 900], [730, 215, 900], [1080, 220, 900], [1180, 235, 900], [390, 630, 900], [1060, 630, 900], [1060, 630, 900]],
    tall: [[720, 410, 1500], [215, 228, 460], [728, 215, 560], [1105, 200, 440], [1300, 235, 380], [320, 720, 600], [1095, 765, 690], [1095, 765, 690]],
  },
  // the test 2 capacity point, the largest error, still inside the band
  flood: [963, 712],
  floodColor: '#46E07A',
  pinText: 22,
  pinZoom: [0.45, 0.36],
};

/* ---------- records: 405 dots, 81 of them move to the test block ---------- */
const COLS = 27, ROWS = 15, GAP = 13, X0 = 480, Y0 = 120;
/** A fixed pseudo-random pick of 81 of the 405 records (the split is random in the project; this pick is only a picture of it). */
function pick(): Set<number> {
  let s = 7;
  const out = new Set<number>();
  while (out.size < 81) {
    s = (s * 1103515245 + 12345) % 2147483648;
    out.add(s % 405);
  }
  return out;
}
const TEST = pick();
/** [start x, start y, end x, end y, 1 if test] per record, in order. */
export const DOTS: [number, number, number, number, number][] = (() => {
  const out: [number, number, number, number, number][] = [];
  let train = 0, test = 0;
  for (let i = 0; i < COLS * ROWS; i++) {
    const sx = X0 + (i % COLS) * GAP, sy = Y0 + Math.floor(i / COLS) * GAP;
    if (TEST.has(i)) {
      out.push([sx, sy, 878 + (test % 9) * GAP, Y0 + Math.floor(test / 9) * GAP, 1]);
      test++;
    } else {
      out.push([sx, sy, X0 + (train % COLS) * GAP, Y0 + Math.floor(train / COLS) * GAP, 0]);
      train++;
    }
  }
  return out;
})();
/** p range of the split: each dot moves in its own short window, left to right. */
export const SPLIT: [number, number] = [1.45, 1.92];
export const splitAt = (sx: number) => SPLIT[0] + ((sx - X0) / (COLS * GAP)) * (SPLIT[1] - SPLIT[0] - 0.16);

/* ---------- the R&D loop ---------- */
/** The loop the token runs around: adjust → lab test → wait → back. */
export const LOOP: [number, number][] = [[180, 108], [180, 348], [370, 348], [370, 108], [180, 108]];

/* ---------- results: percentage error per test ---------- */
export const CHART = { x0: 800, x1: 1380, zero: 620, perPct: 60, xs: [860, 975, 1090, 1205, 1320] };
export const yPct = (pct: number) => CHART.zero - pct * CHART.perPct;
export { ERRORS };
