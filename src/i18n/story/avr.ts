/* Words of the microcontroller story and its drawing. */
import type { Lang } from '../../site';
import type { StoryCopy } from './types';

type Words = {
  t0: string; t1: string; loop: string; c10: string; c13: string; cdisp: string;
  d13: string; d10: string; f13: string; f10: string; sec: string; disp: string; seg: string; dig: string; s1: string;
};

export const AVR: Record<Lang, StoryCopy<Words>> = {
  en: {
    caps: [
      ['Registers, no Arduino library', 'Coursework labs on an Arduino Uno (ATmega328P, 16 MHz). Timers and I/O ports configured directly through registers.'],
      ['Timer0: 1 ms time base', 'CTC mode. 16 MHz ÷ 64 ÷ 250 = 1 kHz, one tick every 1 ms.'],
      ['Timer1: exactly 1 s', '16 MHz ÷ 1024 ÷ 15,625 = 1 Hz.'],
      ['D10 blinks at 1 Hz', 'Pin D10 (PB2, pin 16), over 5 s. Green: high, grey: low.'],
      ['D13 steps from 5 Hz to 1 Hz', 'Pin D13 (PB5, pin 19) drops one step every second: 5, 4, 3, 2, 1 Hz.'],
      ['4-digit display', 'Driven through two 74HC595 shift registers, showing the current D13 frequency.'],
      ['One main loop', 'All tasks run in one main loop that polls the timer flags, with a separate counter for each task.'],
    ],
    outro: ['16 MHz ÷ 1024 ÷ 15,625 = 1 Hz', 'Timer1 period of exactly 1 s, set through registers on an ATmega328P. Coursework, Chiang Mai University.'],
    label: 'ATmega328P with a 16 MHz crystal. Timer0 divides by 64 and 250 for a 1 ms time base; Timer1 divides by 1024 and 15,625 for 1 s. One main loop drives pin D10 at 1 Hz, pin D13 from 5 Hz down to 1 Hz, and a 4-digit display through two 74HC595 shift registers.',
    caption: 'Timer chains, the main loop and the outputs over 5 s. Green: high, grey: low.',
    words: {
      t0: 'Timer0 · CTC', t1: 'Timer1', loop: 'main loop', c10: 'counter · D10', c13: 'counter · D13', cdisp: 'counter · display',
      d13: 'D13 · PB5', d10: 'D10 · PB2', f13: '5 Hz → 1 Hz', f10: '1 Hz', sec: 's', disp: '4-digit display', seg: 'Segments', dig: 'Digits', s1: '1 s',
    },
  },
  th: {
    caps: [
      ['ตั้งค่าผ่านรีจิสเตอร์โดยตรง', 'การทดลองในรายวิชาบน Arduino Uno (ATmega328P, 16 MHz) ตั้งค่าไทเมอร์และพอร์ตผ่านรีจิสเตอร์ ไม่ใช้ฟังก์ชันจากไลบรารีของ Arduino'],
      ['Timer0: ฐานเวลา 1 ms', 'โหมด CTC 16 MHz ÷ 64 ÷ 250 = 1 kHz นับหนึ่งครั้งทุก 1 ms'],
      ['Timer1: คาบ 1 วินาทีพอดี', '16 MHz ÷ 1,024 ÷ 15,625 = 1 Hz'],
      ['ขา D10 กะพริบ 1 Hz', 'ขา D10 (PB2 ขา 16) ในช่วง 5 วินาที สีเขียว: สถานะสูง สีเทา: สถานะต่ำ'],
      ['ขา D13 ลดจาก 5 Hz ถึง 1 Hz', 'ขา D13 (PB5 ขา 19) ลดความถี่ทีละขั้นทุก 1 วินาที: 5, 4, 3, 2, 1 Hz'],
      ['จอแสดงผล 4 หลัก', 'ขับผ่าน shift register 74HC595 สองตัว แสดงความถี่ปัจจุบันของขา\u00A0D13'],
      ['main loop เดียว', 'ทุกงานรันใน main loop เดียว ตรวจแฟล็กของไทเมอร์ และใช้ตัวนับแยกของแต่ละงาน'],
    ],
    outro: ['16 MHz ÷ 1,024 ÷ 15,625 = 1 Hz', 'คาบ 1 วินาทีพอดีจาก Timer1 ตั้งค่าผ่านรีจิสเตอร์บน ATmega328P งานในรายวิชา มหาวิทยาลัยเชียงใหม่'],
    label: 'ATmega328P กับคริสตัล 16 MHz Timer0 หารด้วย 64 และ 250 ได้ฐานเวลา 1 ms Timer1 หารด้วย 1,024 และ 15,625 ได้ 1 วินาที main loop เดียวขับขา D10 ที่ 1 Hz ขา D13 จาก 5 Hz ลงถึง 1 Hz และจอแสดงผล 4 หลักผ่าน shift register 74HC595 สองตัว',
    caption: 'Timer0, Timer1, main loop และเอาต์พุตตลอด 5 วินาที สีเขียว: สถานะสูง สีเทา: สถานะต่ำ',
    words: {
      t0: 'Timer0 · CTC', t1: 'Timer1', loop: 'main loop', c10: 'ตัวนับ D10', c13: 'ตัวนับ D13', cdisp: 'ตัวนับ จอแสดงผล',
      d13: 'D13 · PB5', d10: 'D10 · PB2', f13: '5 Hz → 1 Hz', f10: '1 Hz', sec: 'วิ', disp: 'จอแสดงผล 4 หลัก', seg: 'เซกเมนต์', dig: 'หลัก', s1: '1 วิ',
    },
  },
};
