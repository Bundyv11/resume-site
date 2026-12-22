export const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
export const ramp = (x: number, a: number, b: number) => clamp((x - a) / (b - a), 0, 1);
export const ease = (t: number) => t * t * (3 - 2 * t);
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const NS = 'http://www.w3.org/2000/svg';

export function el<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>, parent?: Element): SVGElementTagNameMap[K] {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, String(attrs[k]));
  if (parent) parent.appendChild(e);
  return e;
}

export const $ = <T extends Element = HTMLElement>(root: ParentNode, sel: string) => root.querySelector(sel) as T;
export const $$ = <T extends Element = SVGElement>(root: ParentNode, sel: string) => Array.from(root.querySelectorAll(sel)) as T[];

/** Write a style or attribute only when it changes: cheap frames when nothing moves. */
const memo = new WeakMap<Element, Map<string, string>>();
export function setStyle(e: Element, prop: string, v: string | number) {
  const s = String(v);
  let m = memo.get(e);
  if (!m) memo.set(e, (m = new Map()));
  if (m.get('s:' + prop) === s) return;
  m.set('s:' + prop, s);
  (e as HTMLElement).style.setProperty(prop, s);
}
export function setAttr(e: Element, name: string, v: string | number) {
  const s = String(v);
  let m = memo.get(e);
  if (!m) memo.set(e, (m = new Map()));
  if (m.get('a:' + name) === s) return;
  m.set('a:' + name, s);
  e.setAttribute(name, s);
}
export const opacity = (e: Element, o: number) => setStyle(e, 'opacity', o <= 0.001 ? 0 : o >= 0.999 ? 1 : +o.toFixed(3));

/** Draw a stroke from 0 to t with the pathLength = 1 dash trick. */
export function prepDraw(p: SVGGeometryElement) {
  p.setAttribute('pathLength', '1');
  p.style.strokeDasharray = '1 1';
}
export function draw(p: Element, t: number) {
  setStyle(p, 'stroke-dashoffset', +(1 - clamp(t, 0, 1)).toFixed(4));
  setStyle(p, 'visibility', t > 0 ? 'visible' : 'hidden');
}

/** Mix two hex colours. */
export function mixHex(a: string, b: string, t: number): string {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round(mix((pa >> s) & 255, (pb >> s) & 255, t));
  return '#' + ((1 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).slice(1);
}
