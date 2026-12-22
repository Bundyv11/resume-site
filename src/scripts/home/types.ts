export interface Frame {
  u: number;
  dt: number;
  /** stage size in px */
  W: number;
  H: number;
  tall: boolean;
  /** true on the first frame after a resize */
  resized: boolean;
}

export interface Scene {
  id: string;
  el: HTMLElement;
  /** visible from u = a to u = b */
  a: number;
  b: number;
  /** clip that opens the scene over the previous one, starting from the handoff shape */
  reveal?: { from: number; to: number; clip: (t: number, f: Frame) => string };
  update(f: Frame): void;
  /** needs frames even when u is still (current dots) */
  live?: (u: number) => boolean;
  resize?(f: Frame): void;
}

/** Art box of scenes 3–8 in stage px: x = left + ax * s, y = top + ay * s */
export interface ArtBox { left: number; top: number; s: number }

/** Shapes handed from one scene to the next, in stage px. */
export const hand = {
  s1WireY: 0,
  lamp: { x: 0, y: 0, far: 0 },
  art: { left: 0, top: 0, s: 1 } as ArtBox,
};
export const toStage = (ax: number, ay: number) => ({ x: hand.art.left + ax * hand.art.s, y: hand.art.top + ay * hand.art.s });
export const toArt = (x: number, y: number) => ({ x: (x - hand.art.left) / hand.art.s, y: (y - hand.art.top) / hand.art.s });

export const door = (y: number, t: number, f: Frame) => `inset(${(y * (1 - t)).toFixed(1)}px 0 ${((f.H - y) * (1 - t)).toFixed(1)}px 0)`;
export const vdoor = (x: number, t: number, f: Frame) => `inset(0 ${((f.W - x) * (1 - t)).toFixed(1)}px 0 ${(x * (1 - t)).toFixed(1)}px)`;
export function iris(x: number, y: number, t: number, f: Frame) {
  const far = Math.hypot(Math.max(x, f.W - x), Math.max(y, f.H - y));
  return `circle(${(far * t).toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`;
}
