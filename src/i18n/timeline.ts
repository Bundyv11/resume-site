import type { Lang } from '../site';
import { RESUME, type Entry } from './resume';

/*
  The home page: a timeline, newest first, grouped like a resume.
  Work, co-op and activities come from the resume data, so both pages always agree.
*/

export const FIG_KINDS = ['grid', 'errors', 'circuit', 'route', 'field', 'pins', 'sfc', 'tcc', 'bot', 'midi', 'wifi'] as const;
export type FigKind = (typeof FIG_KINDS)[number];
export interface TlEntry extends Entry { fig?: FigKind; project?: string }
export interface TlGroup { id: string; title: string; entries: TlEntry[] }

interface Copy {
  /** the lines under the name: job title, its field, "at", the company */
  hero: { title: string; field: string; at: string; org: string; group: string };
  email: string;
  resume: string;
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
    hero: { title: 'ETD Engineer', field: '(Electrical Transmission & Distribution)', at: 'at', org: 'National Power Supply Public Company Limited', group: 'Double A Power, the energy company of the Double A group' },
    email: 'Email',
    resume: 'Resume',
    printResume: 'Print or save as PDF',
    experienceLabel: 'Experience',
    groups: { side: 'Side projects' },
    coursework: {
      plc: {
        role: 'Four-way traffic light control on a PLC (course project)',
        org: 'Mechatronics and Industrial Automation, Chiang Mai University',
        when: '2026',
        items: [
          { text: 'Group project to program a four-way traffic light with pedestrian signals and Auto and Manual modes for a Modicon M340 in Unity Pro (SFC, Ladder, Structured Text); tested in the simulator only.' },
          { text: 'Designed the HMI screen and wrote part of the control logic.' },
        ],
        fig: 'sfc', project: 'plc-traffic-light',
      },
      mcu: {
        role: 'ATmega328P timer programming (coursework)',
        org: 'Chiang Mai University',
        when: '2024 – 2026',
        items: [{ text: 'Wrote register-level C on an Arduino Uno for a 1 ms Timer0 time base, LED outputs at set frequencies, a 4-digit display driven through shift registers and a UART command interface.' }],
        fig: 'pins', project: 'avr-timers',
      },
    },
    side: {
      role: 'Personal tools built with AI coding agents',
      org: 'Side projects',
      when: '2026',
      items: [
        { text: 'Developed a TCC protection-curve plotter, a Discord music bot, a MIDI-to-keyboard player and a Wi‑Fi diagnostic tool.' },
        { text: 'Defined the requirements and tested each tool; the agents wrote most of the code.' },
      ],
      fig: 'tcc', project: 'working-with-ai',
    },
    skillsTitle: 'Skills',
    contactTitle: 'Contact',
    contactText: '',
  },
  th: {
    hero: { title: 'ETD Engineer', field: '(Electrical Transmission & Distribution)', at: 'ที่', org: 'บริษัท เนชั่นแนล เพาเวอร์ ซัพพลาย จำกัด (มหาชน)', group: 'Double A Power บริษัทพลังงานในเครือ Double A' },
    email: 'อีเมล',
    resume: 'เรซูเม่',
    printResume: 'พิมพ์หรือบันทึกเป็น PDF',
    experienceLabel: 'ประสบการณ์',
    groups: { side: 'โปรเจกต์ส่วนตัว' },
    coursework: {
      plc: {
        role: 'ระบบควบคุมไฟจราจรสี่แยกด้วย PLC (โปรเจกต์รายวิชา)',
        org: 'วิชา Mechatronics and Industrial Automation มหาวิทยาลัยเชียงใหม่',
        when: '2026',
        items: [
          { text: 'โปรเจกต์กลุ่ม ระบบควบคุมไฟจราจรสี่แยกพร้อมไฟคนข้าม โหมด Auto และ Manual สำหรับ Modicon M340 เขียนด้วย Unity Pro (SFC, Ladder, Structured Text) ทดสอบในซิมูเลเตอร์' },
          { text: 'ออกแบบหน้าจอ HMI และเขียน logic ควบคุมบางส่วน' },
        ],
        fig: 'sfc', project: 'plc-traffic-light',
      },
      mcu: {
        role: 'การเขียนโปรแกรมไทเมอร์บน ATmega328P (งานรายวิชา)',
        org: 'มหาวิทยาลัยเชียงใหม่',
        when: '2024 – 2026',
        items: [{ text: 'เขียนภาษา C ระดับรีจิสเตอร์บน Arduino Uno: สร้างฐานเวลา 1 ms จาก Timer0 ขับ LED ตามความถี่ที่กำหนด ขับจอ 4 หลักผ่าน shift register และรับคำสั่งผ่าน UART' }],
        fig: 'pins', project: 'avr-timers',
      },
    },
    side: {
      role: 'เครื่องมือส่วนตัวที่พัฒนาด้วย AI coding agent',
      org: 'โปรเจกต์ส่วนตัว',
      when: '2026',
      items: [
        { text: 'พัฒนาโปรแกรมวาดกราฟ TCC สำหรับงาน protection, บอทเปิดเพลงใน Discord, โปรแกรม MIDI to keyboard และโปรแกรมวิเคราะห์ปัญหา Wi‑Fi' },
        { text: 'กำหนดความต้องการและทดสอบการใช้งานเอง ให้ agent เขียนโค้ดส่วนใหญ่' },
      ],
      fig: 'tcc', project: 'working-with-ai',
    },
    skillsTitle: 'ทักษะ',
    contactTitle: 'ติดต่อ',
    contactText: '',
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
