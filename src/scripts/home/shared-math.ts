export { S6, d13At, d13Edges } from '../../data/story';

export const mixPts = (a: [number, number][], b: [number, number][], t: number): [number, number][] =>
  a.map(([x, y], i) => [x + (b[i][0] - x) * t, y + (b[i][1] - y) * t]);
