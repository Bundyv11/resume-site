/*
  Scene 2: the 80 V → 4.9 V lamp supply, ported from circuit-scene.html.
  The same data draws the static SVG (Astro) and the animated one (engine).
  p is the prototype's own scroll unit, 0 to 8.
*/

export const VMAX = 88, VMIN = 60, VZ = 5.6, VBE = 0.7, R1 = 15000, ILOAD = 0.015;

export function solve(vin: number) {
  const iz = (vin - VZ) / R1, vout = VZ - VBE;
  return { vin, iz, vout, pq: (vin - vout) * ILOAD, pr: (vin - VZ) * iz };
}
export type Solved = ReturnType<typeof solve>;

/** [path, net, drawn from p, drawn to p] */
export const WIRES: [string, string, number, number][] = [
  ['M90 292V110H190', 'hv', .35, .6], ['M250 110H330', 'hv', .7, .85], ['M330 110H835V262', 'hv', 4.05, 4.4],
  ['M90 540H560', 'gnd', 2.35, 2.6], ['M90 358V540', 'gnd', .35, .6],
  ['M330 110V300H370', 'hv', 1.05, 1.35], ['M470 300H560', 'ref', 1.65, 1.8],
  ['M560 300V396', 'ref', 2.0, 2.15], ['M560 444V540', 'gnd', 2.25, 2.4],
  ['M560 300H690V412', 'ref', 3.05, 3.35], ['M690 428V540H560', 'gnd', 3.45, 3.7],
  ['M690 300H800', 'ref', 4.1, 4.4],
  ['M835 338V420H950', 'lamp', 4.6, 4.85], ['M950 420V472', 'lamp', 5.0, 5.12], ['M950 488V540H690', 'gnd', 5.15, 5.35],
  ['M950 420H985', 'lamp', 5.1, 5.18], ['M1055 420H1090V458', 'led', 5.26, 5.38], ['M1090 502V540H950', 'gnd', 5.4, 5.6],
];

/** [paths, appears from p, to p] : pack, fuse, R1, zener, C1, Q1, C2, R2, lamp */
export const PARTS: [string[], number, number][] = [
  [['M66 292H114', 'M78 308H102', 'M66 326H114', 'M78 342H102', 'M90 342V358'], .3, .5],
  [['M190 98H250V122H190Z', 'M190 110H250'], .55, .72],
  [['M370 300L379 284L395 316L411 284L427 316L443 284L459 316L470 300'], 1.3, 1.65],
  [['M538 436H582L560 402Z', 'M534 410L540 402H580L586 394', 'M560 396V402', 'M560 436V444'], 2.08, 2.35],
  [['M664 412H716', 'M664 428H716'], 3.3, 3.5],
  [['M857 300A42 42 0 1 1 773 300A42 42 0 1 1 857 300', 'M800 274V326', 'M800 288L835 262', 'M800 312L835 338', 'M819 333L835 338L826 324'], 4.3, 4.65],
  [['M924 472H976', 'M924 488H976'], 5.05, 5.2],
  [['M985 420L991 407L1002 433L1014 407L1026 433L1037 407L1049 433L1055 420'], 5.15, 5.28],
  [['M1068 458H1112L1090 494Z', 'M1068 494H1112', 'M1090 494V502', 'M1122 462L1140 444', 'M1132 444H1140V452', 'M1130 478L1148 460', 'M1140 460H1148V468'], 5.3, 5.5],
];

/** Labels: [copy key or fixed text or value id, x, y, anchor, from p, colour] */
export type LabelKey = 'pack' | 'fuse' | 'lamp';
export type ValueId = 'vin' | 'iz' | 'pq' | 'ilim' | 'vout';
export const LABELS: [{ key: LabelKey } | { text: string } | { value: ValueId }, number, number, 'start' | 'middle' | 'end', number, string?][] = [
  [{ key: 'pack' }, 128, 318, 'start', .5], [{ value: 'vin' }, 128, 340, 'start', .5, 'hv'],
  [{ key: 'fuse' }, 220, 86, 'middle', .72],
  [{ text: 'R1  15 kΩ' }, 420, 268, 'middle', 1.6], [{ value: 'iz' }, 420, 346, 'middle', 2.6, 'hv'],
  [{ text: 'ZD' }, 602, 414, 'start', 2.3], [{ text: '5.6 V' }, 602, 436, 'start', 2.6, 'ref'],
  [{ text: 'C1' }, 728, 426, 'start', 3.5],
  [{ text: 'Q1  NPN' }, 870, 288, 'start', 4.6], [{ value: 'pq' }, 870, 310, 'start', 5.65, 'hv'],
  [{ text: 'C2' }, 912, 486, 'end', 5.2],
  [{ key: 'lamp' }, 1050, 474, 'end', 5.5], [{ value: 'ilim' }, 1050, 496, 'end', 5.65, 'lamp'],
  [{ text: 'R2' }, 1020, 396, 'middle', 5.28],
  [{ value: 'vout' }, 892, 404, 'middle', 4.85, 'lamp'],
];

export function valueText(id: ValueId, s: Solved): string {
  switch (id) {
    case 'vin': return s.vin.toFixed(1) + ' V';
    case 'iz': return (s.iz * 1000).toFixed(2) + ' mA';
    case 'pq': return s.pq.toFixed(2) + ' W';
    case 'ilim': return '≤ 15 mA';
    case 'vout': return s.vout.toFixed(1) + ' V';
  }
}

/** Current loops: dots switch on only when the loop is closed. */
export const LOOPS = [
  { on: 2.6, pts: [[90, 292], [90, 110], [330, 110], [330, 300], [560, 300], [560, 540], [90, 540], [90, 358]], load: false, shift: 0 },
  { on: 5.6, pts: [[90, 292], [90, 110], [835, 110], [835, 262], [800, 288], [800, 312], [835, 338], [835, 420], [1090, 420], [1090, 540], [90, 540], [90, 358]], load: true, shift: 21 },
] as const;

/** Camera: [centre x, centre y, width] per step, for wide and tall screens. */
export const CAM = {
  wide: [[590, 325, 1372], [380, 228, 900], [400, 232, 880], [430, 398, 880], [560, 398, 880], [690, 272, 900], [860, 402, 880], [590, 325, 1372], [590, 325, 1372]],
  tall: [[590, 325, 1200], [190, 270, 430], [380, 260, 430], [500, 380, 460], [630, 390, 420], [810, 330, 420], [990, 420, 440], [910, 350, 540], [910, 350, 540]],
} as const;

/** The lamp, where the green flood starts. */
export const LAMP = { x: 1090, y: 480 };
/** Whole circuit, for the static drawing. */
export const STATIC_VIEWBOX = '40 60 1130 500';

/*
  The pinned copy beside the write-up (components/story/CircuitPin.astro): which focus keys light each wire, part and label,
  and which way current runs along each wire (1 with the path, -1 against it, 0 none drawn).
  Keys: pack, fuse, bus (the 80 V line), r1, zd, ref, c1, q1, out (4.9 V), c2, r2, lamp, gnd.
*/
export const WIRE_KEYS: [keys: string, flow: number][] = [
  ['pack fuse bus', 1], ['fuse bus', 1], ['bus q1', 1], ['gnd', 0], ['pack gnd', 0],
  ['bus r1', 1], ['r1 zd ref', 1], ['zd ref', 1], ['zd gnd', 1],
  ['c1 ref', 0], ['c1 gnd', 0], ['q1 ref', 0],
  ['q1 out', 1], ['c2 out', 0], ['c2 gnd', 0], ['r2 out', 1], ['r2 lamp', 1], ['lamp gnd', 0],
];
export const PART_KEYS = ['pack', 'fuse', 'r1', 'zd', 'c1', 'q1', 'c2', 'r2', 'lamp'];
export const LABEL_KEYS = ['pack', 'pack bus', 'fuse', 'r1', 'r1', 'zd', 'zd ref', 'c1', 'q1', 'q1', 'c2', 'lamp', 'lamp r2', 'r2', 'out q1'];
