import type { Lang } from '../site';

/** One line of the resume. `project` links the line to a project page slug. */
export interface Item { text: string; project?: string }
export interface Entry { role: string; org: string; when: string; items: Item[] }
export interface Skill { area: string; text: string; project?: string }

export interface ResumeCopy {
  title: string;
  description: string;
  headline: string;
  sections: { work: string; coop: string; activities: string; education: string; skills: string; training: string; languages: string; contact: string };
  work: Entry[];
  coop: Entry[];
  activities: Entry[];
  education: { degree: string; school: string; when: string; project: string; coursesLabel: string; courses: string };
  skills: Skill[];
  training: string;
  languages: string[];
  seeProject: string;
  web: string;
}

export const RESUME: Record<Lang, ResumeCopy> = {
  en: {
    title: 'Resume, Chaiwat Khongmueng',
    description: 'One-page resume of Chaiwat Khongmueng, electrical engineer.',
    headline: 'Electrical Transmission & Distribution (ETD) Engineer at National Power Supply (NPS), Double A Power.',
    sections: { work: 'Work experience', coop: 'Co-op', activities: 'Projects and activities', education: 'Education', skills: 'Skills', training: 'Training', languages: 'Languages', contact: 'Contact' },
    work: [
      {
        role: 'Electrical Transmission & Distribution (ETD) Engineer',
        org: 'National Power Supply (NPS), Double A Power',
        when: 'Jun 2026 – present',
        items: [
          { text: 'Plan maintenance for LV and HV systems across two distribution areas and eight substations.' },
          { text: 'Write work procedures and installation specs for the power network.' },
          { text: 'Investigate electrical failures through root cause analysis and risk assessment.' },
          { text: 'Help test and commission new installations.' },
          { text: 'Find replacements for obsolete equipment and manage critical spares.' },
        ],
      },
    ],
    coop: [
      {
        role: 'R&D co-op, Portable Air Conditioner team',
        org: 'Haier Electric (Thailand)',
        when: 'May – Oct 2025',
        items: [
          { text: 'Two-person project: a Random Forest surrogate model that predicts cooling capacity and power from lab test values, within 1.6% on 5 new tests at standard conditions. I built the Windows program.', project: 'ac-performance-model' },
          { text: 'Supported new product introduction from PP0 to PP2, and worked on bills of materials.' },
          { text: 'Calculated resin-to-masterbatch ratios for injection-moulded parts, and drew container load layouts in Cargo Optimizer.' },
        ],
      },
    ],
    activities: [
      {
        role: 'Circuit design, CMU F1 Club',
        org: 'Go-kart competition',
        when: '2025',
        items: [
          { text: 'Designed and hand-built the 80 V to 4.9 V supply for the charge lamp; it worked as designed throughout the competition.', project: 'battery-status-lamp' },
        ],
      },
      {
        role: 'Electrical volunteer, Rap Nong Khuen Doi',
        org: 'Chiang Mai University',
        when: '2024, 2025',
        items: [
          { text: 'With the university electricians, installed power for 8–9 stations along the 14 km route up to Phra That Doi Suthep.', project: 'event-power' },
        ],
      },
      {
        role: 'President, Electrical Engineering Student Club',
        org: 'Chiang Mai University',
        when: '2024',
        items: [
          { text: 'Led a club of about 20–30 members that powers campus events: 20–40 vendor stalls and stage lighting. More than 84,000 baht of income a year, no outside funding.', project: 'event-power' },
        ],
      },
    ],
    education: {
      degree: 'B.Eng. Electrical Engineering',
      school: 'Chiang Mai University',
      when: '2022 – 2026',
      project: 'Senior project: a machine learning model for air-conditioner performance prediction.',
      coursesLabel: 'Courses',
      courses: 'Power Generation, Transmission and Distribution; Electrical Power System Analysis; High Voltage Engineering; Power Electronics; Control Systems; Microcontroller for Electrical Engineering; Embedded Systems and Communication Protocols for IoT; Mechatronics and Industrial Automation.',
    },
    skills: [
      { area: 'Power', text: 'LV and HV maintenance planning, root cause analysis, temporary power for events.', project: 'event-power' },
      { area: 'Protection', text: 'Time-current curves (TCC) to compare trip times; I built a plotter for them with an AI agent.', project: 'working-with-ai' },
      { area: 'Electronics', text: 'Linear regulator design and hand assembly.', project: 'battery-status-lamp' },
      { area: 'Embedded', text: 'C on the ATmega328P at register level: timers, ports, UART. Arduino; ESP32 in personal hobby projects.', project: 'avr-timers' },
      { area: 'PLC', text: 'Unity Pro on a Modicon M340, in the simulator: ladder, SFC, structured text.', project: 'plc-traffic-light' },
      { area: 'Software', text: 'Python and scikit-learn (Random Forest), a Windows desktop program.', project: 'ac-performance-model' },
      { area: 'AI agents', text: 'Claude Code, Codex and Gemini for side-project tools: I set the direction and test, the agents write most of the code.', project: 'working-with-ai' },
      { area: 'Coursework tools', text: 'LTspice, MATLAB, Revit, SketchUp.' },
      { area: 'Other', text: 'Cargo Optimizer, Microsoft Office.' },
    ],
    training: 'AutoCAD for electrical drawing, training course, Entaneer UpSkill CMU, Jul – Aug 2024.',
    languages: ['Thai: native.', 'English: good reading; fair speaking and writing.'],
    seeProject: 'Project page',
    web: 'Web',
  },
  th: {
    title: 'เรซูเม่ ชัยวัฒน์ คงเมือง',
    description: 'เรซูเม่หนึ่งหน้าของชัยวัฒน์ คงเมือง วิศวกรไฟฟ้า',
    headline: 'วิศวกรระบบส่งและจำหน่ายไฟฟ้า (Electrical Transmission & Distribution, ETD) ที่ National Power Supply (NPS), Double A Power',
    sections: { work: 'ประสบการณ์ทำงาน', coop: 'ประสบการณ์ฝึกงาน (สหกิจศึกษา)', activities: 'โปรเจกต์และกิจกรรม', education: 'การศึกษา', skills: 'ทักษะ', training: 'การอบรม', languages: 'ภาษา', contact: 'ติดต่อ' },
    work: [
      {
        role: 'วิศวกรระบบส่งและจำหน่ายไฟฟ้า (ETD)',
        org: 'National Power Supply (NPS), Double A Power',
        when: 'มิ.ย. 2026 – ปัจจุบัน',
        items: [
          { text: 'วางแผนบำรุงรักษาระบบแรงต่ำและแรงสูงใน 2 พื้นที่จำหน่ายและ 8 สถานีไฟฟ้า' },
          { text: 'เขียนขั้นตอนการทำงานและสเปกการติดตั้งของระบบไฟฟ้า' },
          { text: 'สืบหาสาเหตุไฟฟ้าขัดข้องด้วยการวิเคราะห์หาต้นเหตุ (RCA) และประเมินความเสี่ยง' },
          { text: 'ช่วยทดสอบและ commission งานติดตั้งใหม่' },
          { text: 'หาอุปกรณ์ทดแทนรุ่นที่เลิกผลิต และดูแลอะไหล่สำคัญ' },
        ],
      },
    ],
    coop: [
      {
        role: 'นักศึกษาสหกิจศึกษา ฝ่าย R&D ทีม Portable Air Conditioner',
        org: 'Haier Electric (Thailand)',
        when: 'พ.ค. – ต.ค. 2025',
        items: [
          { text: 'โครงงานสองคน: โมเดล Random Forest ที่ทำนาย Cooling Capacity และ Power จากค่าที่ได้จากการทดสอบ คลาดเคลื่อนไม่เกิน 1.6% กับข้อมูลใหม่ 5 ชุดที่สภาวะมาตรฐาน ผมทำโปรแกรม Windows', project: 'ac-performance-model' },
          { text: 'ช่วยงาน NPI ตั้งแต่ PP0 ถึง PP2 และงาน BOM' },
          { text: 'คำนวณสัดส่วนเรซินกับ masterbatch ของชิ้นงานฉีดพลาสติก และวาด container load layout ใน Cargo Optimizer' },
        ],
      },
    ],
    activities: [
      {
        role: 'ออกแบบวงจร CMU F1 Club',
        org: 'การแข่งขันรถโกคาร์ต',
        when: '2025',
        items: [
          { text: 'ออกแบบและประกอบด้วยมือวงจรจ่ายไฟ 80 V เป็น 4.9 V ให้หลอดแสดงประจุ ทำงานได้ตามที่ออกแบบตลอดการแข่งขัน', project: 'battery-status-lamp' },
        ],
      },
      {
        role: 'อาสาสมัครฝ่ายไฟฟ้า งานรับน้องขึ้นดอย',
        org: 'มหาวิทยาลัยเชียงใหม่',
        when: '2024, 2025',
        items: [
          { text: 'ช่วยช่างไฟของมหาวิทยาลัยติดตั้งไฟตามซุ้ม 8–9 ซุ้ม บนเส้นทาง 14 กิโลเมตรจนถึงพระธาตุดอยสุเทพ', project: 'event-power' },
        ],
      },
      {
        role: 'ประธานชุมนุมไฟฟ้า',
        org: 'มหาวิทยาลัยเชียงใหม่',
        when: '2024',
        items: [
          { text: 'นำชุมนุมที่มีสมาชิกราว 20–30 คน เดินไฟงานกิจกรรมในมหาวิทยาลัย ร้านค้า 20–40 ร้านและไฟเวที รายได้มากกว่า 84,000 บาทต่อปี ไม่ใช้งบภายนอก', project: 'event-power' },
        ],
      },
    ],
    education: {
      degree: 'วิศวกรรมศาสตรบัณฑิต สาขาวิศวกรรมไฟฟ้า',
      school: 'มหาวิทยาลัยเชียงใหม่',
      when: '2022 – 2026',
      project: 'โครงงาน: โมเดล machine learning ทำนายสมรรถนะเครื่องปรับอากาศ',
      coursesLabel: 'วิชาที่เกี่ยวข้อง',
      courses: 'Power Generation, Transmission and Distribution; Electrical Power System Analysis; High Voltage Engineering; Power Electronics; Control Systems; Microcontroller for Electrical Engineering; Embedded Systems and Communication Protocols for IoT; Mechatronics and Industrial Automation',
    },
    skills: [
      { area: 'ไฟฟ้ากำลัง', text: 'วางแผนบำรุงรักษาระบบแรงต่ำและแรงสูง วิเคราะห์หาต้นเหตุ เดินไฟชั่วคราวในงานกิจกรรม', project: 'event-power' },
      { area: 'Protection', text: 'ใช้กราฟ time-current (TCC) เทียบเวลาทริป และทำโปรแกรมวาดกราฟนี้ร่วมกับ AI agent', project: 'working-with-ai' },
      { area: 'อิเล็กทรอนิกส์', text: 'ออกแบบวงจรเรกูเลเตอร์แบบ linear และประกอบด้วยมือ', project: 'battery-status-lamp' },
      { area: 'Embedded', text: 'ภาษา C บน ATmega328P ระดับรีจิสเตอร์: ไทเมอร์ พอร์ต UART ใช้ Arduino และใช้ ESP32 ในโปรเจกต์ส่วนตัว', project: 'avr-timers' },
      { area: 'PLC', text: 'Unity Pro บน Modicon M340 ในซิมูเลเตอร์: ladder, SFC, structured text', project: 'plc-traffic-light' },
      { area: 'ซอฟต์แวร์', text: 'Python และ scikit-learn (Random Forest) โปรแกรม Windows', project: 'ac-performance-model' },
      { area: 'AI agent', text: 'ใช้ Claude Code, Codex และ Gemini ทำเครื่องมือในโปรเจกต์ส่วนตัว ผมกำหนดทิศทางและทดสอบ ส่วน agent เขียนโค้ดเป็นส่วนใหญ่', project: 'working-with-ai' },
      { area: 'โปรแกรมที่ใช้ในวิชาเรียน', text: 'LTspice, MATLAB, Revit, SketchUp' },
      { area: 'อื่น ๆ', text: 'Cargo Optimizer, Microsoft Office' },
    ],
    training: 'คอร์สอบรม AutoCAD เพื่องานเขียนแบบระบบไฟฟ้า Entaneer UpSkill CMU ก.ค. – ส.ค. 2024',
    languages: ['ไทย: ภาษาแม่', 'อังกฤษ: อ่านได้ดี พูดและเขียนได้พอใช้'],
    seeProject: 'หน้าโปรเจกต์',
    web: 'เว็บ',
  },
};
