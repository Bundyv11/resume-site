import type { Lang } from '../site';
import { RESUME, type Entry } from './resume';

/*
  The home page: a timeline, newest first, grouped like a resume.
  Work, co-op and activities come from the resume data, so both pages always agree.
*/

export type FigKind = 'grid' | 'errors' | 'circuit' | 'route' | 'field' | 'pins' | 'sfc' | 'tcc';
export interface TlEntry extends Entry { fig?: FigKind; project?: string }
export interface TlGroup { id: string; title: string; entries: TlEntry[] }

interface Copy {
  role: string;
  printResume: string;
  experienceLabel: string;
  groups: { side: string };
  coursework: { plc: TlEntry; mcu: TlEntry };
  side: TlEntry;
  skillsTitle: string;
  contactTitle: string;
  contactText: string;
}

const COPY: Record<Lang, Copy> = {
  en: {
    role: 'Electrical Transmission & Distribution (ETD) Engineer at National Power Supply (NPS), Double A Power.',
    printResume: 'Resume, print or PDF',
    experienceLabel: 'Experience',
    groups: { side: 'Side projects' },
    coursework: {
      plc: {
        role: 'PLC course project: a four-way traffic light',
        org: 'Mechatronics and Industrial Automation, Chiang Mai University',
        when: '2026',
        items: [{ text: 'An SFC sequence with pedestrian lamps and Auto and Manual modes on a Modicon M340, run in the simulator. Every change goes through 3 s of all-red.' }],
        fig: 'sfc', project: 'plc-traffic-light',
      },
      mcu: {
        role: 'Microcontroller coursework: timers on an ATmega328P',
        org: 'Chiang Mai University',
        when: '2024 – 2026',
        items: [{ text: 'Register-level C on an Arduino Uno: a 1 ms tick from Timer0, D10 blinking at 1 Hz, D13 stepping from 5 Hz down to 1 Hz.' }],
        fig: 'pins', project: 'avr-timers',
      },
    },
    side: {
      role: 'Working with AI coding agents',
      org: 'Side projects',
      when: '2026',
      items: [
        { text: 'A protection-curve (TCC) plotter, a Discord music bot, a MIDI-to-keyboard player and a Wi‑Fi diagnosis tool.' },
        { text: 'I set the direction, made the design calls and tested them; the agents wrote most of the code.' },
      ],
      fig: 'tcc', project: 'working-with-ai',
    },
    skillsTitle: 'Skills',
    contactTitle: 'Contact',
    contactText: 'Email is the quickest way to reach me.',
  },
  th: {
    role: 'วิศวกรระบบส่งและจำหน่ายไฟฟ้า (Electrical Transmission & Distribution, ETD) ที่ National Power Supply (NPS), Double A Power',
    printResume: 'เรซูเม่ สำหรับพิมพ์หรือ PDF',
    experienceLabel: 'ประสบการณ์',
    groups: { side: 'โปรเจกต์ส่วนตัว' },
    coursework: {
      plc: {
        role: 'โปรเจกต์วิชา PLC: ไฟจราจรสี่แยก',
        org: 'วิชา Mechatronics and Industrial Automation มหาวิทยาลัยเชียงใหม่',
        when: '2026',
        items: [{ text: 'ลำดับการทำงานแบบ SFC มีไฟคนข้าม โหมด Auto และ Manual บน Modicon M340 รันในซิมูเลเตอร์ ทุกครั้งที่เปลี่ยนทางต้องผ่านไฟแดงทุกทาง 3 วินาที' }],
        fig: 'sfc', project: 'plc-traffic-light',
      },
      mcu: {
        role: 'งานวิชาไมโครคอนโทรลเลอร์: ไทเมอร์บน ATmega328P',
        org: 'มหาวิทยาลัยเชียงใหม่',
        when: '2024 – 2026',
        items: [{ text: 'เขียน C ระดับรีจิสเตอร์บน Arduino Uno: tick 1 ms จาก Timer0 ขา D10 กะพริบ 1 Hz ขา D13 ลดจาก 5 Hz ลงทีละขั้นจนถึง 1 Hz' }],
        fig: 'pins', project: 'avr-timers',
      },
    },
    side: {
      role: 'ทำงานร่วมกับ AI coding agent',
      org: 'โปรเจกต์ส่วนตัว',
      when: '2026',
      items: [
        { text: 'โปรแกรมวาดกราฟ protection (TCC) บอทเปิดเพลงใน Discord โปรแกรม MIDI to keyboard และโปรแกรมหาสาเหตุ Wi‑Fi' },
        { text: 'ผมกำหนดทิศทาง ตัดสินใจเรื่องการออกแบบ และทดสอบ ส่วน agent เขียนโค้ดเป็นส่วนใหญ่' },
      ],
      fig: 'tcc', project: 'working-with-ai',
    },
    skillsTitle: 'ทักษะ',
    contactTitle: 'ติดต่อ',
    contactText: 'ติดต่อทางอีเมลเร็วที่สุด',
  },
};

/** Which drawing goes with which resume entry, by its project link. */
const FIG_OF: Record<string, FigKind> = {
  'ac-performance-model': 'errors',
  'battery-status-lamp': 'circuit',
};

function withFig(e: Entry, fig?: FigKind): TlEntry {
  const project = e.items.find((i) => i.project)?.project;
  return { ...e, project, fig: fig ?? (project ? FIG_OF[project] : undefined) };
}

export function timeline(lang: Lang) {
  const r = RESUME[lang], c = COPY[lang];
  const [f1, volunteer, president] = r.activities;
  const groups: TlGroup[] = [
    { id: 'work', title: r.sections.work, entries: r.work.map((e) => withFig(e, 'grid')) },
    { id: 'coop', title: r.sections.coop, entries: r.coop.map((e) => withFig(e)) },
    {
      id: 'activities', title: r.sections.activities,
      entries: [withFig(f1), withFig(volunteer, 'route'), withFig(president, 'field')],
    },
    {
      id: 'education', title: r.sections.education,
      entries: [
        {
          role: r.education.degree, org: r.education.school, when: r.education.when,
          items: [{ text: r.education.project }, { text: `${r.education.coursesLabel}: ${r.education.courses}` }],
        },
        c.coursework.plc,
        c.coursework.mcu,
      ],
    },
    { id: 'side', title: c.groups.side, entries: [c.side] },
  ];
  return { ...c, groups, skills: r.skills, seeProject: r.seeProject };
}
