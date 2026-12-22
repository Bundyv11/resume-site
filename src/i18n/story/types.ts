/** Words of one story: captions in order, the closing line, what a screen reader hears for the drawing,
    the line under the pinned copy, and the words inside the drawing. */
export interface StoryCopy<W = Record<string, string>> {
  caps: [heading: string, body: string][];
  outro: [heading: string, body: string];
  label: string;
  caption: string;
  words: W;
}
