/** A story's own moving parts, on top of what the markup declares (see engine.ts). */
export interface StoryHook {
  /** Every frame, after the declared draw-ins and fades. p runs from 0 to the number of captions + 1. */
  frame(p: number, dt: number, tall: boolean): void;
  /** True while something moves by itself at this p, so frames keep running when the scroll is still. */
  busy?(p: number): boolean;
}
export type HookFactory = (scene: HTMLElement, svg: SVGSVGElement) => StoryHook;
