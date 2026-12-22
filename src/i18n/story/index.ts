/** Each story's words, by the story's name in the project's front matter. */
import type { Lang } from '../../site';
import type { StoryCopy } from './types';
import { EVENT } from './event';
import { PLC } from './plc';
import { AVR } from './avr';
import { AC } from './ac';

export const COPY: Record<string, Record<Lang, StoryCopy<Record<string, string>>>> = { event: EVENT, plc: PLC, avr: AVR, ac: AC };
