/** Each story's own moving parts, by the story's name in the project's front matter. */
import type { HookFactory } from './types';
import { event } from './event';
import { plc } from './plc';
import { avr } from './avr';
import { ac } from './ac';

export const HOOKS: Record<string, HookFactory | undefined> = { event, plc, avr, ac };
