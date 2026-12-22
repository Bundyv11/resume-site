/* Words of the PLC traffic light story and its drawing. */
import type { Lang } from '../../site';
import type { StoryCopy } from './types';

type Words = {
  /** step names and times: green, pre-yellow, yellow, all-red */
  step0: string; step1: string; step2: string; step3: string;
  time0: string; time1: string; time2: string; time3: string;
  rushNote: string; next: string; dir: string; s: string;
  normal: string; rush: string; auto: string; manual: string; idle: string; ped: string; sfc: string;
};

export const PLC: Record<Lang, StoryCopy<Words>> = {
  en: {
    caps: [
      ['Four-way intersection', 'Group course project: a four-way intersection with pedestrian signals and Auto and Manual modes, programmed in Unity Pro for a Schneider Modicon M340 and tested in the simulator. Responsible for the HMI screen and part of the control logic.'],
      ['Green, 12 s', 'The main sequence is written in SFC. One direction runs green while the other three stay red.'],
      ['Pre-yellow, 3 s', 'Green stays on and the pedestrian lamp flashes.'],
      ['Yellow, 3 s', 'Yellow for 3 s, then all-red.'],
      ['All-red, 3 s', 'Only one SFC step is active at a time, so only one direction can be green.'],
      ['84 s per cycle', 'The four directions take turns. During rush hours (06:00–08:59 and 16:00–18:59) green is 20 s and the cycle is 116 s, based on the program’s internal clock.'],
      ['Manual mode', 'Green moves to the chosen direction, always through all-red first.'],
    ],
    outro: ['84 s per cycle', '116 s in rush hours. Tested in the Unity Pro simulator, not on hardware.'],
    label: 'Top view of a four-way intersection with a signal head and a pedestrian lamp on each approach, beside the SFC sequence for one direction: green 12 s, pre-yellow 3 s, yellow 3 s, all-red 3 s, then the next direction. Cycle 84 s, 116 s at rush hour.',
    caption: 'Intersection and SFC sequence. Illustration, not the actual HMI screen.',
    words: {
      step0: 'Green', step1: 'Pre-yellow', step2: 'Yellow', step3: 'All-red',
      time0: '12 s', time1: '3 s', time2: '3 s', time3: '3 s',
      rushNote: '20 s at rush hour', next: 'Next direction', dir: 'Direction', s: 's',
      normal: 'Normal', rush: 'Rush hour', auto: 'Auto', manual: 'Manual', idle: 'Ready', ped: 'Pedestrian lamp', sfc: 'SFC, one direction',
    },
  },
  th: {
    caps: [
      ['สี่แยกพร้อมไฟคนข้าม', 'โปรเจกต์กลุ่มในรายวิชา ควบคุมสี่แยกที่มีไฟคนข้าม โหมด Auto และ Manual เขียนด้วย Unity Pro สำหรับ Schneider Modicon M340 และทดสอบในซิมูเลเตอร์ รับผิดชอบหน้าจอ HMI และ logic ควบคุมบางส่วน'],
      ['ไฟเขียว 12 วินาที', 'ลำดับการทำงานหลัก\u200bเขียนด้วย SFC ทิศที่ได้ไฟเขียวปล่อยรถ อีกสามทิศเป็นไฟแดง'],
      ['เหลืองล่วงหน้า 3 วินาที', 'ไฟเขียวยังติดอยู่ และไฟคนข้ามกะพริบ'],
      ['ไฟเหลือง 3 วินาที', 'ไฟเหลือง 3 วินาที แล้วเข้าสู่ไฟแดงทุกทิศ'],
      ['ไฟแดงทุกทิศ 3 วินาที', 'SFC ทำงานได้ครั้งละหนึ่งขั้น จึงมีไฟเขียวได้เพียงทิศเดียว'],
      ['รอบละ 84 วินาที', 'ไฟเขียวเวียน\u200bครบสี่ทิศในหนึ่งรอบ ชั่วโมงเร่งด่วน (06:00–08:59 และ 16:00–18:59) ไฟเขียว 20 วินาที รอบละ 116 วินาที อ้างอิงนาฬิกาภายในโปรแกรม'],
      ['โหมด Manual', 'เปลี่ยนไฟเขียวไปยังทิศที่เลือก โดยผ่าน\u200bไฟแดงทุกทิศ\u200bก่อนทุกครั้ง'],
    ],
    outro: ['รอบละ 84 วินาที', 'และ 116 วินาทีในชั่วโมงเร่งด่วน ทดสอบในซิมูเลเตอร์ของ Unity Pro ไม่ได้ทดสอบกับฮาร์ดแวร์จริง'],
    label: 'ภาพสี่แยกมุมบน แต่ละทิศมีไฟจราจรและไฟคนข้าม ข้างกันเป็นลำดับ SFC ของหนึ่งทิศ: ไฟเขียว 12 วินาที เหลืองล่วงหน้า 3 วินาที ไฟเหลือง 3 วินาที ไฟแดงทุกทิศ 3 วินาที แล้วไปทิศถัดไป รอบละ 84 วินาที ชั่วโมงเร่งด่วน 116 วินาที',
    caption: 'สี่แยกและลำดับ SFC ภาพประกอบ ไม่ใช่หน้าจอ HMI จริง',
    words: {
      step0: 'เขียว', step1: 'เหลืองล่วงหน้า', step2: 'เหลือง', step3: 'แดงทุกทิศ',
      time0: '12 วิ', time1: '3 วิ', time2: '3 วิ', time3: '3 วิ',
      rushNote: '20 วิ ชั่วโมงเร่งด่วน', next: 'ทิศถัดไป', dir: 'ทิศ', s: 'วิ',
      normal: 'ช่วงปกติ', rush: 'ชั่วโมงเร่งด่วน', auto: 'Auto', manual: 'Manual', idle: 'พร้อม', ped: 'ไฟคนข้าม', sfc: 'SFC ของหนึ่งทิศ',
    },
  },
};
