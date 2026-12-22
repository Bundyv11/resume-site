/*
  Timing and shared geometry of the home-page story.
  u = global scroll unit (1 unit = one screen height of scrolling).
  Scenes 3–8 draw in the same square art box, viewBox 0 0 1000 1000,
  so a shape that ends one scene starts the next at the same place on screen.
*/

export const UNIT_SVH = 100;

/** [visible from, visible to] in u; reveal = [from, to] of the clip that opens the scene. */
export const TL = {
  s1: { a: 0, b: 0.92 },
  s2: { a: 0.6, b: 6.25, reveal: [0.635, 0.88] as const },
  s3: { a: 5.6, b: 9.55, reveal: [5.6, 6.0] as const },
  s4: { a: 9.2, b: 11.1, reveal: [9.25, 9.55] as const },
  s5: { a: 10.8, b: 12.75, reveal: [10.85, 11.1] as const },
  s6: { a: 12.45, b: 14.55, reveal: [12.5, 12.75] as const },
  s7: { a: 14.3, b: 16.75, reveal: [14.35, 14.6] as const },
  s8: { a: 16.45, b: 19.1, reveal: [16.5, 16.75] as const },
  s9: { a: 18.8, b: 20, reveal: [18.85, 19.15] as const },
  end: 19.4,
};
export const UNITS = TL.end;

/** Scene 2: prototype unit p from global u. */
export const S2_P0 = 0.6, S2_SCALE = 0.7;
export const pOf = (u: number) => (u - S2_P0) / S2_SCALE;
export const uOfP = (p: number) => S2_P0 + p * S2_SCALE;

/* ---------- small helpers usable at build time ---------- */
const f = (n: number) => +n.toFixed(1);

/** A zig-zag along a straight line, for coils and resistors. */
export function zigzag(x0: number, y0: number, x1: number, y1: number, n: number, amp: number): string {
  const dx = (x1 - x0) / n, dy = (y1 - y0) / n, len = Math.hypot(x1 - x0, y1 - y0);
  const nx = -(y1 - y0) / len, ny = (x1 - x0) / len;
  let d = `M${f(x0)} ${f(y0)}`;
  for (let i = 0; i < n; i++) {
    const s = i % 2 ? -1 : 1;
    d += `L${f(x0 + dx * (i + .5) + nx * amp * s)} ${f(y0 + dy * (i + .5) + ny * amp * s)}`;
  }
  return d + `L${f(x1)} ${f(y1)}`;
}

/* ---------- Scene 3: air conditioner ---------- */
export const S3 = {
  fan: { cx: 580, cy: 480, r: 190 },
  ringPath: 'M580 290A190 190 0 0 1 580 670A190 190 0 0 1 580 290Z',
  housing: 'M310 250H850V710H310Z',
  grille: [
    'M580 345A135 135 0 0 1 580 615A135 135 0 0 1 580 345Z',
    'M580 400A80 80 0 0 1 580 560A80 80 0 0 1 580 400Z',
    'M580 454A26 26 0 0 1 580 506A26 26 0 0 1 580 454Z',
    'M580 290V454', 'M580 506V670', 'M390 480H554', 'M606 480H770',
  ],
  loopPath: 'M370 260H790A40 40 0 0 1 830 300V660A40 40 0 0 1 790 700H370A40 40 0 0 1 330 660V300A40 40 0 0 1 370 260Z',
  zeroPath: 'M140 500H820L860 500L900 500L900 500L860 500H140L100 500L100 500L140 500Z',
  condenser: { box: 'M470 228H690V292H470Z', coil: zigzag(480, 260, 680, 260, 10, 22) },
  evaporator: { box: 'M470 668H690V732H470Z', coil: zigzag(480, 700, 680, 700, 10, 22) },
  compressor: { c: { cx: 830, cy: 480, r: 44 }, mark: 'M798 452L862 468M798 508L862 492' },
  capillary: { mask: 'M316 420H344V540H316Z', coil: zigzag(330, 420, 330, 540, 14, 14) },
  arrows: ['M418 248L400 260L418 272', 'M318 598L330 616L342 598', 'M742 688L760 700L742 712', 'M818 362L830 344L842 362'],
  /** Errors in % of the lab result: [capacity, power] for tests 1–5. */
  errors: [[0.19, -0.92], [-1.54, 0.15], [0.10, -0.01], [0.73, 0.53], [-0.09, 0.03]] as [number, number][],
  band: 1.6,
  y0: 500,
  perPct: 150,
  xs: [220, 360, 500, 640, 780],
};

/* ---------- Scene 4: Discord bot ---------- */
export const S4 = {
  lineY: 500,
  backY: 640,
  nodes: [{ x: 160 }, { x: 500 }, { x: 840 }],
  nodeW: 220, nodeH: 84,
};
export function s4Wave(x: number): number {
  const t = (x - 160) / 680;
  const env = 0.3 + 0.7 * Math.sin(Math.PI * t) ** 2;
  return S4.backY - 46 * env * Math.sin(2 * Math.PI * (x - 160) / 58);
}
export function s4WavePath(): string {
  let d = `M840 ${f(s4Wave(840))}`;
  for (let x = 836; x >= 160; x -= 4) d += `L${x} ${f(s4Wave(x))}`;
  return d;
}

/* ---------- Scene 5: MIDI to keyboard ---------- */
export const S5 = {
  keyTop: 640, whiteH: 160, blackH: 96, whiteW: 112, gap: 8, x0: 84, blackW: 70,
  rollTop: 110, speed: 100,
  traceHigh: 862, traceLow: 902,
};
export const WHITE = ['Z', 'X', 'C', 'V', 'B', 'N', 'M'];
/** black key letter and the white key index it follows */
export const BLACK: [string, number][] = [['S', 0], ['D', 1], ['G', 3], ['H', 4], ['J', 5]];
export const whiteX = (i: number) => S5.x0 + i * (S5.whiteW + S5.gap);
export const blackCx = (after: number) => whiteX(after + 1) - S5.gap / 2;
/** Ode to Joy (public domain). [white key index, start beat, length in beats] */
export const MELODY: [number, number, number][] = (() => {
  const keys = [2, 2, 3, 4, 4, 3, 2, 1, 0, 0, 1, 2, 2, 1, 1];
  const lens = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5, .5, 2];
  let t = 0;
  return keys.map((k, i) => { const n: [number, number, number] = [k, t, lens[i]]; t += lens[i]; return n; });
})();
export const MELODY_BEATS = 15;
export const NOTE_GAP = 0.42;
/** Where scene 4's wave breaks into notes: one note per melody note. */
export function noteStart(i: number): { x: number; y: number } {
  const x = 200 + i * (600 / 14);
  return { x, y: s4Wave(x) };
}

/* ---------- Scene 6: microcontroller ---------- */
export const S6 = {
  body: { x: 120, y: 150, w: 180, h: 700 },
  pinY: (n: number) => (n <= 14 ? 175 + (n - 1) * 50 : 825 - (n - 15) * 50),
  traceX0: 360, traceX1: 920, perSec: 270,
  d13: { pin: 19, hi: 598, lo: 652 },
  d10: { pin: 16, hi: 748, lo: 802 },
  led: { x: 610, y: 470 },
  /** D13 toggles every 100, 125, 166, 250, 500 ms: 5 Hz stepping down to 1 Hz, once a second. */
  d13Half: [0.1, 0.125, 0.166, 0.25, 0.5],
};
/** Level of D13 / D10 at time t seconds (true = high). Both start high. */
export function d13At(t: number): boolean {
  let tt = 0, lvl = true, sec = 0;
  while (tt < t) {
    sec = Math.min(4, Math.floor(tt + 1e-9));
    const h = S6.d13Half[sec];
    if (tt + h > t) break;
    tt += h; lvl = !lvl;
  }
  return lvl;
}
export function d13Edges(t0: number, t1: number): number[] {
  const out: number[] = [];
  let tt = 0;
  while (tt <= t1) {
    const sec = Math.min(4, Math.floor(tt + 1e-9));
    tt += S6.d13Half[sec];
    if (tt > t0 && tt <= t1) out.push(tt);
  }
  return out;
}
export const d10At = (t: number) => Math.floor(t / 0.5 + 1e-9) % 2 === 0;
export function d10Edges(t0: number, t1: number): number[] {
  const out: number[] = [];
  for (let k = Math.ceil(t0 / 0.5); k * 0.5 <= t1; k++) if (k > 0 && k * 0.5 > t0) out.push(k * 0.5);
  return out;
}
export const d13Hz = (t: number) => [5, 4, 3, 2, 1][Math.min(4, Math.max(0, Math.floor(t)))];

/** A logic trace flowing out of a pin: newest sample at x0, older to the right. Returns [high segments, low segments + edges]. */
export function tracePaths(at: (t: number) => boolean, edges: number[], tNow: number, hi: number, lo: number, x0: number, x1: number, perSec: number): [string, string] {
  const xOf = (t: number) => x0 + (tNow - t) * perSec;
  const tMin = tNow - (x1 - x0) / perSec;
  const cuts = [tNow, ...edges.filter(e => e > tMin && e <= tNow).sort((a, b) => b - a), tMin];
  let H = '', L = '';
  for (let i = 0; i < cuts.length - 1; i++) {
    const a = cuts[i], b = Math.max(0, cuts[i + 1]);
    if (a <= 0) break;
    const mid = (a + b) / 2, high = at(mid), y = high ? hi : lo;
    const seg = `M${f(xOf(a))} ${y}H${f(Math.min(x1, xOf(b)))}`;
    if (high) H += seg; else L += seg;
    if (i < cuts.length - 2 && b > 0 && b > tMin) L += `M${f(xOf(b))} ${hi}V${lo}`;
  }
  return [H, L];
}

/* ---------- Scene 7: PLC ladder ---------- */
export const S7 = {
  railL: 150, railR: 850, top: 140, bottom: 860,
  rungs: [280, 600], branch: 110,
  vwave: 'M430 140V260H570V380H430V500H570V620H430V740H570V860',
  serp: 'M150 140V280H850V600H150V860',
};

/* ---------- Scene 8: event power ---------- */
export const S8 = {
  bus: 150,
  bulbs: Array.from({ length: 15 }, (_, i) => 200 + i * 50),
  roofs: [200, 340, 480, 620, 760],
  stage: { x0: 600, x1: 880, truss: 610, deck: 770 },
  pars: [640, 707, 773, 840],
  /** The road up the mountain: cubic segments [x0,y0, c1x,c1y, c2x,c2y, x1,y1]. */
  route: [
    [150, 860, 360, 880, 660, 850, 720, 780],
    [720, 780, 770, 720, 420, 700, 330, 640],
    [330, 640, 250, 580, 560, 560, 700, 500],
    [700, 500, 820, 450, 520, 420, 420, 370],
    [420, 370, 330, 320, 560, 280, 660, 250],
    [660, 250, 740, 225, 800, 200, 850, 170],
  ] as number[][],
  /** Stations as [segment, t]: 9 stations, the last at the summit. */
  stations: [[0, .45], [0, .95], [1, .6], [2, .3], [2, .9], [3, .55], [4, .2], [4, .85], [5, 1]] as [number, number][],
};
export function routePath(): string {
  return S8.route.map((s, i) => (i ? '' : `M${s[0]} ${s[1]}`) + `C${s[2]} ${s[3]} ${s[4]} ${s[5]} ${s[6]} ${s[7]}`).join('');
}
export function routePoint(seg: number, t: number): { x: number; y: number } {
  const [x0, y0, a, b, c, d, x1, y1] = S8.route[seg], m = 1 - t;
  return {
    x: m * m * m * x0 + 3 * m * m * t * a + 3 * m * t * t * c + t * t * t * x1,
    y: m * m * m * y0 + 3 * m * m * t * b + 3 * m * t * t * d + t * t * t * y1,
  };
}

/** Scene 5: is any key down at beat t? A short gap between notes makes each press visible. */
export const keyDownAt = (t: number) => MELODY.some(([, s, d]) => t >= s && t < s + d - NOTE_GAP);
export const KEY_EDGES = MELODY.flatMap(([, s, d]) => [s, s + d - NOTE_GAP]);
export const S5_X1 = S5.x0 + 7 * S5.whiteW + 6 * S5.gap;
export function s5TracePath(tau: number): string {
  const [h, l] = tracePaths(keyDownAt, KEY_EDGES, tau, S5.traceHigh, S5.traceLow, S5.x0, S5_X1, S5.speed);
  return h + l;
}
