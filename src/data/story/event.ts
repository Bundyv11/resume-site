/* The event power story: a 1640 × 700 sheet, campus on the left, the Doi route on the right. */
import type { StoryMeta } from './types';

export const EVENT: StoryMeta = {
  view: '20 10 1610 700',
  cam: {
    // title (whole sheet, faint), board, stalls, stage, campus lit, route, summit, end
    wide: [[820, 360, 1700], [420, 470, 900], [250, 470, 720], [640, 470, 720], [410, 470, 900], [1235, 400, 1250], [1400, 250, 1000], [1400, 250, 1000]],
    tall: [[820, 360, 1700], [420, 480, 520], [210, 470, 440], [645, 470, 440], [410, 470, 780], [1235, 400, 800], [1470, 220, 440], [1470, 220, 440]],
  },
  flood: [1592, 92],
  floodColor: '#FFC56B',
  pinText: 24,
};
