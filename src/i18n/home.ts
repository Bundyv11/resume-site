import type { Lang } from '../site';

type Cap = [heading: string, body: string];

export interface HomeCopy {
  role: string;
  hint: string;
  circuit: {
    cap: Cap[];
    outro: Cap;
    pack: string; ref: string; out: string; fuse: string; lamp: string;
    drain: string; plot: string; svg: string;
  };
  ac: { cap: Cap[]; parts: string[]; tuned: string; r32: string; capacity: string; power: string; band: string; test: string; svg: string };
  ai: { cap: Cap; nodes: string[]; play: string; audio: string; svg: string };
  midi: { cap: Cap; svg: string };
  mcu: { cap: Cap; tick: string; svg: string };
  plc: { cap: Cap[]; svg: string };
  field: { cap: Cap[]; stalls: string; stage: string; board: string; summit: string; km: string; svg: string };
  now: { title: string; org: string; duties: string[]; areas: string; feedersLabel: string; emailFeeder: string; resumeFeeder: string; dutiesTitle: string; contactTitle: string; contactText: string };
}

export const HOME: Record<Lang, HomeCopy> = {
  en: {
    role: 'Electrical Transmission & Distribution (ETD) Engineer at National Power Supply (NPS), Double A Power.',
    hint: 'Scroll to follow the wire.',
    circuit: {
      cap: [
        ['80 V in. 4.9 V out.', 'The charge lamp supply I designed and hand-built for the CMU F1 Club go-kart, 2025. The pack is 88 V when full, and the fuse sits first.'],
        ['R1 takes most of the voltage', '15 kΩ stands between the pack and the reference. Nothing flows yet, because there is no way back.'],
        ['The zener holds 5.6 V', 'Now the loop is closed. 82.4 V drops across R1, 5.49 mA flows, and this node stays at 5.6 V.'],
        ['C1 keeps the reference quiet', 'It passes high-frequency noise to ground. No steady current goes through it, so you see no dots.'],
        ['Q1 follows the reference', 'The base sits at 5.6 V and the emitter lands 0.7 V below it. That is the 4.9 V output.'],
        ['The lamp comes on', 'C2 smooths the output and R2 limits the lamp current. The lamp is designed for up to 15 mA; at that limit Q1 turns 1.25 W into heat, so it sits on a heatsink.'],
        ['The voltage falls. The lamp holds.', 'Scroll or drag. The input drops and the output stays at 4.9 V, so the lamp stays equally bright until the charge is gone. That is how the judges see when the discharge is done.'],
      ],
      outro: ['The voltage falls. The lamp holds.', 'Charge lamp supply, CMU F1 Club go-kart, 2025. Values are calculated at the 15 mA design limit.'],
      pack: 'Pack', ref: 'Reference', out: 'Output', fuse: 'Fuse', lamp: 'Lamp',
      drain: 'Pack voltage',
      plot: 'Pack, reference and output voltage as the circuit is built, then as the voltage falls',
      svg: 'Schematic: pack, fuse, R1, zener, C1, NPN transistor, C2, R2 and lamp',
    },
    ac: {
      cap: [
        ['Predicting an air conditioner', 'Co-op at Haier, 2025. To tune a new unit, R&D changes the capillary and the R32 charge, then waits for a lab test.'],
        ['A model in place of the wait', 'With a teammate, I trained a Random Forest model that predicts cooling capacity and power from lab test values: 405 records, 324 to train and 81 to test.'],
        ['Within 1.6% on 5 new tests', 'At standard conditions, against the lab. It still needs values measured after a test, such as the unit’s current, so the next step is a model that starts from the capillary and the R32 charge.'],
      ],
      parts: ['Compressor', 'Condenser', 'Capillary', 'Evaporator'],
      tuned: 'tuned by R&D',
      r32: 'R32 charge',
      capacity: 'Capacity', power: 'Power', band: '±1.6%', test: 'Test',
      svg: 'Condenser fan, refrigerant loop, then the model’s error on 5 new tests: all within 1.6%',
    },
    ai: {
      cap: ['Built with AI agents', 'A Discord music bot for my friends, a MIDI-to-keyboard player, a protection-curve plotter and a Wi‑Fi diagnosis tool. I set the direction and tested them; AI agents wrote most of the code.'],
      nodes: ['Discord', 'Bot', 'Audio server'],
      play: '/play', audio: 'audio',
      svg: 'A /play command goes from Discord to the bot and the audio server, and comes back as sound',
    },
    midi: {
      cap: ['MIDI to keyboard', 'Each note in a MIDI file becomes a key press, on time.'],
      svg: 'Notes fall onto computer keys laid out like a piano: Z S X D C V G B H N J M',
    },
    mcu: {
      cap: ['Square waves from a pin', 'Coursework on an ATmega328P. Timer0 makes a 1 ms tick: 16 MHz ÷ 64 ÷ 250. D10 blinks at 1 Hz; D13 steps from 5 Hz down to 1 Hz, once a second.'],
      tick: '1 ms tick',
      svg: 'ATmega328P with two square waves: 1 Hz on D10, and 5 Hz stepping down to 1 Hz on D13',
    },
    plc: {
      cap: [
        ['A contact closes, a coil turns on', 'Coursework on a Modicon M340 in Unity Pro. The PLC scans the ladder from top to bottom. Press FWD and the motor runs forward; the interlock keeps reverse off.'],
        ['A four-way traffic light', 'The course project: an SFC sequence with pedestrian lamps and Auto and Manual modes. Every change goes through 3 s of all-red. Run in the simulator.'],
      ],
      svg: 'Ladder diagram: motor forward and reverse with seal-in contacts and an interlock',
    },
    field: {
      cap: [
        ['Power for campus events', 'As president of the EE student club, about 20–30 members, I led the team that powered 20–40 stalls and stage lights. More than 84,000 baht of income a year, no outside funding.'],
        ['14 km up Doi Suthep', 'Rap Nong Khuen Doi, 2024 and 2025: with the university electricians, power for 8–9 stations up to Phra That Doi Suthep.'],
      ],
      stalls: 'Stalls', stage: 'Stage', board: 'Distribution board', summit: 'Phra That Doi Suthep', km: '14 km',
      svg: 'Feeders from a distribution board light up stalls and a stage, then stations along a mountain road',
    },
    now: {
      title: 'Electrical Transmission & Distribution (ETD) Engineer',
      org: 'National Power Supply (NPS), Double A Power. Since June 2026.',
      duties: [
        'Plan maintenance for LV and HV systems across two distribution areas and eight substations.',
        'Write work procedures and installation specs for the power network.',
        'Investigate electrical failures through root cause analysis and risk assessment.',
        'Help test and commission new installations.',
        'Find replacements for obsolete equipment and manage critical spares.',
      ],
      areas: 'Two distribution areas, eight substations',
      feedersLabel: 'Projects',
      emailFeeder: 'Email me',
      resumeFeeder: 'Resume',
      dutiesTitle: 'What I do at NPS',
      contactTitle: 'Contact',
      contactText: 'Email is the quickest way to reach me.',
    },
  },
  th: {
    role: 'วิศวกรระบบส่งและจำหน่ายไฟฟ้า (Electrical Transmission & Distribution, ETD) ที่ National Power Supply (NPS), Double A Power',
    hint: 'เลื่อนลงตามสายไฟ',
    circuit: {
      cap: [
        ['เข้า 80 V ออก 4.9 V', 'วงจรจ่ายไฟหลอดแสดงประจุที่ผมออกแบบและประกอบเองให้รถโกคาร์ตของ CMU F1 Club ปี 2025 แบตเต็มที่ 88 V และฟิวส์อยู่ตัวแรก'],
        ['R1 รับแรงดันส่วนใหญ่ไว้', 'ความต้านทาน 15 kΩ คั่นระหว่างแบตกับจุดอ้างอิง ตอนนี้ยังไม่มีกระแส เพราะยังไม่มีทางกลับ'],
        ['ซีเนอร์ล็อกไว้ที่ 5.6 V', 'วงจรครบรอบแล้ว ตกคร่อม R1 82.4 V กระแสไหล 5.49 mA และจุดนี้นิ่งที่ 5.6 V'],
        ['C1 ทำให้แรงดันอ้างอิงนิ่ง', 'สัญญาณรบกวนความถี่สูงลงกราวด์ทางนี้ ไม่มีกระแสตรงไหลผ่าน จึงไม่เห็นจุดวิ่ง'],
        ['Q1 เดินตามแรงดันอ้างอิง', 'ขาเบสอยู่ที่ 5.6 V ขาอิมิตเตอร์ต่ำกว่า 0.7 V ได้เอาต์พุต 4.9 V'],
        ['หลอดติดแล้ว', 'C2 ทำให้เอาต์พุตเรียบ R2 จำกัดกระแสหลอด หลอดออกแบบไว้ที่ไม่เกิน 15 mA ที่ค่านั้น Q1 คายความร้อน 1.25 W จึงติดแผ่นระบายความร้อนไว้'],
        ['แรงดันตก แต่หลอดยังติด', 'เลื่อนต่อหรือลากแถบนี้ แรงดันเข้าลดลง แต่เอาต์พุตอยู่ที่ 4.9 V หลอดจึงสว่างเท่าเดิมจนประจุหมด กรรมการจึงเห็นได้ว่าดิสชาร์จเสร็จเมื่อไร'],
      ],
      outro: ['แรงดันตก แต่หลอดยังติด', 'วงจรจ่ายไฟหลอดแสดงประจุ รถโกคาร์ต CMU F1 Club ปี 2025 ค่าทั้งหมดคำนวณที่ค่าออกแบบสูงสุด 15 mA'],
      pack: 'แบต', ref: 'อ้างอิง', out: 'เอาต์พุต', fuse: 'ฟิวส์', lamp: 'หลอด',
      drain: 'แรงดันแบต',
      plot: 'แรงดันแบต แรงดันอ้างอิง และแรงดันเอาต์พุต ระหว่างต่อวงจร และระหว่างที่แรงดันลดลง',
      svg: 'วงจร: แบต ฟิวส์ R1 ซีเนอร์ C1 ทรานซิสเตอร์ NPN C2 R2 และหลอด',
    },
    ac: {
      cap: [
        ['ทำนายสมรรถนะแอร์', 'สหกิจศึกษาที่ Haier ปี 2025 เวลาปรับแอร์รุ่นใหม่ R&D ต้องเปลี่ยนท่อแคปพิลลารีและปริมาณ R32 แล้วรอผลทดสอบจากแล็บ'],
        ['โมเดลแทนการรอแล็บ', 'ผมกับเพื่อนสร้างโมเดล Random Forest ที่ทำนาย Cooling Capacity และ Power จากค่าที่ได้จากการทดสอบ ใช้ข้อมูล 405 ชุด ฝึก 324 ทดสอบ 81'],
        ['คลาดเคลื่อนไม่เกิน 1.6% กับข้อมูลใหม่ 5 ชุด', 'ที่สภาวะมาตรฐาน เทียบกับผลแล็บ โมเดลยังต้องใช้ค่าที่วัดได้หลังทดสอบ เช่นกระแสของเครื่อง ก้าวต่อไปจึงเป็นโมเดลที่เริ่มจากท่อแคปพิลลารีและปริมาณ R32'],
      ],
      parts: ['คอมเพรสเซอร์', 'คอนเดนเซอร์', 'แคปพิลลารี', 'อีวาพอเรเตอร์'],
      tuned: 'R&D ปรับค่านี้',
      r32: 'ปริมาณ R32',
      capacity: 'Capacity', power: 'Power', band: '±1.6%', test: 'ชุด',
      svg: 'พัดลมคอยล์ร้อน วงจรน้ำยา แล้วความคลาดเคลื่อนของโมเดลกับข้อมูลใหม่ 5 ชุด ทุกชุดไม่เกิน 1.6%',
    },
    ai: {
      cap: ['สร้างร่วมกับ AI agent', 'บอทเปิดเพลงใน Discord ให้เพื่อน ๆ โปรแกรม MIDI to keyboard โปรแกรมวาดกราฟ protection และโปรแกรมหาสาเหตุ Wi‑Fi ผมกำหนดทิศทางและทดสอบ ส่วน AI agent เขียนโค้ดเป็นส่วนใหญ่'],
      nodes: ['Discord', 'บอท', 'เซิร์ฟเวอร์เสียง'],
      play: '/play', audio: 'เสียง',
      svg: 'คำสั่ง /play วิ่งจาก Discord ไปบอทและเซิร์ฟเวอร์เสียง แล้วกลับมาเป็นเสียง',
    },
    midi: {
      cap: ['MIDI to keyboard', 'โน้ตแต่ละตัวในไฟล์ MIDI กลายเป็นการกดปุ่ม ตรงจังหวะ'],
      svg: 'โน้ตตกลงบนปุ่มคีย์บอร์ดที่เรียงเหมือนเปียโน: Z S X D C V G B H N J M',
    },
    mcu: {
      cap: ['คลื่นสี่เหลี่ยมจากขาชิป', 'งานในวิชาเรียนบน ATmega328P Timer0 สร้าง tick ทุก 1 ms: 16 MHz ÷ 64 ÷ 250 ขา D10 กะพริบ 1 Hz ส่วน D13 ลดจาก 5 Hz ลงถึง 1 Hz ทีละขั้นทุกวินาที'],
      tick: 'tick 1 ms',
      svg: 'ATmega328P กับคลื่นสี่เหลี่ยมสองสัญญาณ: D10 ที่ 1 Hz และ D13 ที่ลดจาก 5 Hz ลงถึง 1 Hz',
    },
    plc: {
      cap: [
        ['หน้าสัมผัสปิด คอยล์ทำงาน', 'งานในวิชาเรียนบน Modicon M340 ใน Unity Pro PLC สแกน ladder จากบนลงล่าง กด FWD แล้วมอเตอร์เดินหน้า ส่วน interlock กันไม่ให้ถอยหลังพร้อมกัน'],
        ['ไฟจราจรสี่แยก', 'โปรเจกต์ของวิชา: ลำดับไฟแบบ SFC พร้อมไฟคนข้ามและโหมด Auto กับ Manual ทุกการเปลี่ยนทิศผ่านไฟแดงทุกทิศ 3 วินาที รันในซิมูเลเตอร์'],
      ],
      svg: 'ladder diagram: มอเตอร์เดินหน้าและถอยหลัง พร้อมหน้าสัมผัสค้างและ interlock',
    },
    field: {
      cap: [
        ['ไฟงานกิจกรรมในมหาวิทยาลัย', 'ผมเป็นประธานชุมนุมไฟฟ้า สมาชิกราว 20–30 คน คุมทีมเดินไฟให้ร้านค้า 20–40 ร้านและไฟเวที ชุมนุมมีรายได้มากกว่า 84,000 บาทต่อปี โดยไม่ใช้งบภายนอก'],
        ['14 กิโลเมตรขึ้นดอยสุเทพ', 'งานรับน้องขึ้นดอย ปี 2024 และ 2025 ช่วยช่างไฟของมหาวิทยาลัยติดตั้งไฟตามซุ้ม 8–9 ซุ้ม จนถึงพระธาตุดอยสุเทพ'],
      ],
      stalls: 'ร้านค้า', stage: 'เวที', board: 'ตู้จ่ายไฟ', summit: 'พระธาตุดอยสุเทพ', km: '14 กม.',
      svg: 'สายย่อยจากตู้จ่ายไฟจ่ายให้ร้านค้าและเวที แล้วต่อไปถึงซุ้มตามถนนขึ้นดอย',
    },
    now: {
      title: 'วิศวกรระบบส่งและจำหน่ายไฟฟ้า (ETD)',
      org: 'National Power Supply (NPS), Double A Power ตั้งแต่มิถุนายน 2026',
      duties: [
        'วางแผนบำรุงรักษาระบบแรงต่ำและแรงสูงใน 2 พื้นที่จำหน่ายและ 8 สถานีไฟฟ้า',
        'เขียนขั้นตอนการทำงานและสเปกการติดตั้งของระบบไฟฟ้า',
        'สืบหาสาเหตุไฟฟ้าขัดข้องด้วยการวิเคราะห์หาต้นเหตุ (RCA) และประเมินความเสี่ยง',
        'ช่วยทดสอบและ commission งานติดตั้งใหม่',
        'หาอุปกรณ์ทดแทนรุ่นที่เลิกผลิต และดูแลอะไหล่สำคัญ',
      ],
      areas: '2 พื้นที่จำหน่าย 8 สถานีไฟฟ้า',
      feedersLabel: 'โปรเจกต์',
      emailFeeder: 'ส่งอีเมลหาผม',
      resumeFeeder: 'เรซูเม่',
      dutiesTitle: 'งานที่ NPS',
      contactTitle: 'ติดต่อ',
      contactText: 'ติดต่อทางอีเมลได้เร็วที่สุด',
    },
  },
};
