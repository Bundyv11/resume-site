/*
  The example TCC chart: an IEC standard-inverse relay (pickup 10, TMS 0.3) and a fuse-like curve.
  An illustration only, not a real coordination study. Shared by the drawing and the fault-current slider.
*/
export const RELAY = { i0: 10.3, i1: 1000, t: (i: number) => (0.3 * 0.14) / (Math.pow(i / 10, 0.02) - 1) };
export const FUSE = { i0: 4.83, i1: 130, t: (i: number) => 60 / (Math.pow(i / 4, 2.5) - 1) };
/** Chart area: current 1–1000 across x 60–380, time 0.01–100 s up y 250–28 (log scales). */
export const X = (i: number) => 60 + (320 * Math.log10(i)) / 3;
export const Y = (t: number) => 250 - (222 * (Math.log10(t) + 2)) / 4;
/** Fault-current slider range */
export const FAULT = { min: 11, max: 130, start: 20 };
