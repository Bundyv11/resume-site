/** What the story engine needs to know about one drawing. */
export interface StoryMeta {
  /** The whole drawing, in drawing units: the static layout and the pinned copy start from it. */
  view: string;
  /** Camera per step, [centre x, centre y, width]: one entry per caption, plus the title and the end (captions + 2). */
  cam: { wide: [number, number, number][]; tall: [number, number, number][] };
  /** Where the light floods out at the end, in drawing units, and its colour. */
  flood: [number, number];
  floodColor: string;
  /** Width over height that `cam` widths are planned for on wide screens (default 2.54, as on the circuit page). */
  asp?: number;
  /** Text size of the pinned copy, in drawing units (default 22). */
  pinText?: number;
  /** Width over height of the pinned copy on wide screens (default 4 / 3). */
  pinAsp?: number;
  /** Narrowest the pinned copy zooms to, as a share of the whole width: [wide screens, narrow screens]. */
  pinZoom?: [number, number];
}
