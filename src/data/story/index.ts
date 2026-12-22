/** Each story's drawing size, camera and flood point, by the story's name in the project's front matter. */
import type { StoryMeta } from './types';
import { EVENT } from './event';
import { PLC } from './plc';
import { AVR } from './avr';
import { AC } from './ac';

export type StoryKind = 'event' | 'plc' | 'avr' | 'ac';
export const META: Record<StoryKind, StoryMeta> = { event: EVENT, plc: PLC, avr: AVR, ac: AC };
