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
    headline: 'ETD Engineer at National Power Supply Public Company Limited (Double A Power).',
    sections: { work: 'Work experience', coop: 'Co-op', activities: 'Projects and activities', education: 'Education', skills: 'Skills', training: 'Training', languages: 'Languages', contact: 'Contact' },
    work: [
      {
        role: 'Electrical Transmission & Distribution (ETD) Engineer',
        org: 'National Power Supply Public Company Limited (Double A Power)',
        when: 'Jun 2026 – present',
        items: [
          { text: 'Plan maintenance for LV and HV systems across two distribution areas and eight substations.' },
          { text: 'Prepare work procedures and installation specifications for the power network.' },
          { text: 'Investigate electrical failures using root cause analysis, and carry out risk assessments.' },
          { text: 'Take part in testing and commissioning of new installations.' },
          { text: 'Source replacements for obsolete equipment and manage critical spares.' },
        ],
      },
    ],
    coop: [
      {
        role: 'R&D co-op, Portable Air Conditioner team',
        org: 'Haier Electric (Thailand)',
        when: 'May – Oct 2025',
        items: [
          { text: 'Developed a Random Forest surrogate model (two-person project) that predicts cooling capacity and power input from lab test data, with prediction error within 1.6% on 5 new tests at standard conditions. Built the Windows desktop application for the model.', project: 'ac-performance-model' },
          { text: 'Supported new product introduction (NPI) from PP0 to PP2 and maintained bills of materials.' },
          { text: 'Calculated resin-to-masterbatch ratios for injection-moulded parts and prepared container load layouts in Cargo Optimizer.' },
        ],
      },
    ],
    activities: [
      {
        role: 'Circuit design, CMU F1 Club',
        org: 'Go-kart competition',
        when: '2025',
        items: [
          { text: 'Designed and hand-built an 80 V to 4.9 V linear supply for the charge indicator lamp; it operated as designed throughout the competition.', project: 'battery-status-lamp' },
        ],
      },
      {
        role: 'Electrical volunteer, Rap Nong Khuen Doi',
        org: 'Chiang Mai University',
        when: '2024, 2025',
        items: [
          { text: 'Assisted the university electricians in installing power at 8–9 stations along the 14 km route to Phra That Doi Suthep.', project: 'event-power' },
        ],
      },
      {
        role: 'President, Electrical Engineering Student Club',
        org: 'Chiang Mai University',
        when: '2024',
        items: [
          { text: 'Led a club of 20–30 members providing temporary power for campus events (20–40 vendor stalls and stage lighting). Generated over 84,000 baht in annual income without outside funding.', project: 'event-power' },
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
      { area: 'Protection', text: 'Time-current curve (TCC) analysis for trip-time comparison; TCC plotter built with AI coding agents.', project: 'working-with-ai' },
      { area: 'Electronics', text: 'Linear regulator design and hand assembly.', project: 'battery-status-lamp' },
      { area: 'Embedded', text: 'Register-level C on the ATmega328P (timers, I/O ports, UART); Arduino; ESP32 for personal projects.', project: 'avr-timers' },
      { area: 'PLC', text: 'SFC, Ladder and Structured Text in Unity Pro for the Modicon M340 (simulator).', project: 'plc-traffic-light' },
      { area: 'Software', text: 'Python, scikit-learn (Random Forest), Windows desktop applications.', project: 'ac-performance-model' },
      { area: 'AI agents', text: 'Claude Code, Codex and Gemini for personal software tools; responsible for requirements and testing, with most of the code written by the agents.', project: 'working-with-ai' },
      { area: 'Coursework tools', text: 'LTspice, MATLAB, Revit, SketchUp.' },
      { area: 'Other', text: 'Cargo Optimizer, Microsoft Office.' },
    ],
    training: 'AutoCAD for electrical drawing, Entaneer UpSkill CMU, Jul – Aug 2024.',
    languages: ['Thai: native.', 'English: good reading; fair speaking and writing.'],
    seeProject: 'Project page',
    web: 'Web',
  },
  th: {
    title: 'เรซูเม่ ชัยวัฒน์ คงเมือง',
    description: 'เรซูเม่หนึ่งหน้าของชัยวัฒน์ คงเมือง วิศวกรไฟฟ้า',
    headline: 'วิศวกรระบบส่งและจำหน่ายไฟฟ้า (ETD) ที่บริษัท เนชั่นแนล เพาเวอร์ ซัพพลาย จำกัด (มหาชน) หรือ Double A Power',
    sections: { work: 'ประสบการณ์\u200bทำงาน', coop: 'ประสบการณ์\u200bฝึกงาน (สหกิจศึกษา)', activities: 'โปรเจกต์\u200bและกิจกรรม', education: 'การศึกษา', skills: 'ทักษะ', training: 'การอบรม', languages: 'ภาษา', contact: 'ติดต่อ' },
    work: [
      {
        role: 'วิศวกรระบบส่งและจำหน่ายไฟฟ้า (ETD)',
        org: 'บริษัท เนชั่นแนล เพาเวอร์ ซัพพลาย จำกัด (มหาชน) หรือ Double A Power',
        when: 'มิ.ย. 2026 – ปัจจุบัน',
        items: [
          { text: 'วางแผนบำรุงรักษาระบบแรงต่ำและแรงสูงใน 2 พื้นที่จำหน่ายและ 8 สถานีไฟฟ้า' },
          { text: 'จัดทำขั้นตอนการปฏิบัติงานและข้อกำหนดการติดตั้งของระบบไฟฟ้า' },
          { text: 'วิเคราะห์หาสาเหตุความผิดปกติทางไฟฟ้า (Root Cause Analysis) และประเมินความเสี่ยง' },
          { text: 'ร่วมงานทดสอบและ commissioning ระบบที่ติดตั้งใหม่' },
          { text: 'จัดหาอุปกรณ์ทดแทนรุ่นที่เลิกผลิต และบริหารอะไหล่สำคัญ (critical spares)' },
        ],
      },
    ],
    coop: [
      {
        role: 'นักศึกษาสหกิจศึกษา ฝ่าย R&D ทีม Portable Air Conditioner',
        org: 'Haier Electric (Thailand)',
        when: 'พ.ค. – ต.ค. 2025',
        items: [
          { text: 'พัฒนา surrogate model แบบ Random Forest (โครงงานสองคน) สำหรับทำนาย Cooling Capacity และ Power จากข้อมูลการทดสอบ ค่าคลาดเคลื่อนไม่เกิน 1.6% เมื่อเทียบกับผลทดสอบใหม่ 5 ชุดที่สภาวะมาตรฐาน และเขียนโปรแกรม Windows สำหรับใช้งานโมเดล', project: 'ac-performance-model' },
          { text: 'สนับสนุนงาน NPI ช่วง PP0 ถึง PP2 และจัดทำ BOM' },
          { text: 'คำนวณสัดส่วนเรซินต่อ masterbatch ของชิ้นงานฉีดพลาสติก และจัดทำ container load layout ด้วย Cargo Optimizer' },
        ],
      },
    ],
    activities: [
      {
        role: 'ออกแบบวงจร CMU F1 Club',
        org: 'การแข่งขันรถโกคาร์ต',
        when: '2025',
        items: [
          { text: 'ออกแบบวงจรจ่ายไฟแบบ linear ลดแรงดัน 80 V เหลือ 4.9 V สำหรับหลอดแสดงประจุ และประกอบวงจรด้วยมือ วงจรทำงานตามที่ออกแบบตลอดการแข่งขัน', project: 'battery-status-lamp' },
        ],
      },
      {
        role: 'อาสาสมัครฝ่ายไฟฟ้า งานรับน้องขึ้นดอย',
        org: 'มหาวิทยาลัยเชียงใหม่',
        when: '2024, 2025',
        items: [
          { text: 'ช่วยช่างไฟฟ้าของมหาวิทยาลัยติดตั้งระบบไฟที่ซุ้ม 8–9 จุด บนเส้นทาง 14 กิโลเมตรถึงพระธาตุดอยสุเทพ', project: 'event-power' },
        ],
      },
      {
        role: 'ประธานชมรมนักศึกษาวิศวกรรมไฟฟ้า',
        org: 'มหาวิทยาลัยเชียงใหม่',
        when: '2024',
        items: [
          { text: 'บริหารชมรมที่มีสมาชิก 20–30 คน ให้บริการระบบไฟฟ้าชั่วคราวสำหรับงานกิจกรรมในมหาวิทยาลัย (ร้านค้า 20–40 ร้านและไฟเวที) สร้างรายได้มากกว่า 84,000 บาทต่อปี โดยไม่ใช้งบประมาณภายนอก', project: 'event-power' },
        ],
      },
    ],
    education: {
      degree: 'วิศวกรรมศาสตรบัณฑิต สาขาวิศวกรรมไฟฟ้า',
      school: 'มหาวิทยาลัยเชียงใหม่',
      when: '2022 – 2026',
      project: 'โครงงานวิศวกรรม: โมเดล machine learning ทำนายสมรรถนะเครื่องปรับอากาศ',
      coursesLabel: 'วิชาที่เกี่ยวข้อง',
      courses: 'Power Generation, Transmission and Distribution; Electrical Power System Analysis; High Voltage Engineering; Power Electronics; Control Systems; Microcontroller for Electrical Engineering; Embedded Systems and Communication Protocols for IoT; Mechatronics and Industrial Automation',
    },
    skills: [
      { area: 'ไฟฟ้ากำลัง', text: 'วางแผนบำรุงรักษาระบบแรงต่ำและแรงสูง วิเคราะห์หาสาเหตุความผิดปกติ ติดตั้งระบบไฟฟ้าชั่วคราวสำหรับงานกิจกรรม', project: 'event-power' },
      { area: 'Protection', text: 'วิเคราะห์กราฟ time-current (TCC) เพื่อเทียบเวลาทริป และพัฒนาโปรแกรมวาดกราฟ TCC ด้วย AI coding agent', project: 'working-with-ai' },
      { area: 'อิเล็กทรอนิกส์', text: 'ออกแบบวงจร linear regulator และประกอบวงจรด้วยมือ', project: 'battery-status-lamp' },
      { area: 'Embedded', text: 'ภาษา C ระดับรีจิสเตอร์บน ATmega328P (ไทเมอร์, พอร์ต I/O, UART), Arduino, ESP32 (โปรเจกต์ส่วนตัว)', project: 'avr-timers' },
      { area: 'PLC', text: 'SFC, Ladder และ Structured Text บน Unity Pro สำหรับ Modicon M340 (ซิมูเลเตอร์)', project: 'plc-traffic-light' },
      { area: 'ซอฟต์แวร์', text: 'Python, scikit-learn (Random Forest), โปรแกรม Windows', project: 'ac-performance-model' },
      { area: 'AI agent', text: 'ใช้ Claude Code, Codex และ Gemini พัฒนาเครื่องมือส่วนตัว กำหนดความต้องการและทดสอบเอง ให้ agent เขียนโค้ดส่วนใหญ่', project: 'working-with-ai' },
      { area: 'โปรแกรมที่ใช้ในวิชาเรียน', text: 'LTspice, MATLAB, Revit, SketchUp' },
      { area: 'อื่น ๆ', text: 'Cargo Optimizer, Microsoft Office' },
    ],
    training: 'คอร์สอบรม AutoCAD สำหรับงานเขียนแบบระบบไฟฟ้า (Entaneer UpSkill CMU) ก.ค. – ส.ค. 2024',
    languages: ['ไทย: ภาษาแม่', 'อังกฤษ: อ่านได้ดี พูดและเขียนได้พอใช้'],
    seeProject: 'หน้าโปรเจกต์',
    web: 'เว็บ',
  },
};
