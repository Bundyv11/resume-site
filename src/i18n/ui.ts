import type { Lang } from '../site';

export const UI = {
  en: {
    name: 'Chaiwat Khongmueng',
    resume: 'Resume',
    other: 'ไทย',
    otherLabel: 'อ่านหน้านี้เป็นภาษาไทย',
    skipContent: 'Skip to content',
    projects: 'Projects',
    back: 'All projects',
    prevProject: 'Previous',
    nextProject: 'Next',
    email: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    print: 'Print or save as PDF',
    footer: '© 2026 Chaiwat Khongmueng',
    homeTitle: 'Chaiwat Khongmueng, electrical engineer',
    homeDescription:
      'Chaiwat Khongmueng, Electrical Transmission & Distribution (ETD) Engineer at National Power Supply Public Company Limited (Double A Power). Power, electronics and software projects.',
  },
  th: {
    name: 'ชัยวัฒน์ คงเมือง',
    resume: 'เรซูเม่',
    other: 'EN',
    otherLabel: 'Read this page in English',
    skipContent: 'ข้ามไปที่เนื้อหา',
    projects: 'โปรเจกต์',
    back: 'โปรเจกต์ทั้งหมด',
    prevProject: 'ก่อนหน้า',
    nextProject: 'ถัดไป',
    email: 'อีเมล',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    print: 'พิมพ์หรือบันทึกเป็น PDF',
    footer: '© 2026 ชัยวัฒน์ คงเมือง',
    homeTitle: 'ชัยวัฒน์ คงเมือง วิศวกรไฟฟ้า',
    homeDescription:
      'ชัยวัฒน์ คงเมือง วิศวกรระบบส่งและจำหน่ายไฟฟ้า (ETD) ที่บริษัท เนชั่นแนล เพาเวอร์ ซัพพลาย จำกัด (มหาชน) หรือ Double A Power รวมงานด้านไฟฟ้ากำลัง อิเล็กทรอนิกส์ และซอฟต์แวร์',
  },
} as const satisfies Record<Lang, Record<string, string>>;
