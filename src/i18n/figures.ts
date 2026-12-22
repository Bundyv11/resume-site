import type { Lang } from '../site';

/** Words inside and under the drawings. `label` is what a screen reader hears; `caption` sits under the drawing. */
export const FIG = {
  en: {
    grid: {
      label: 'Single-line diagram: an incoming line, a transformer, a busbar and five feeders, each with a closed breaker',
      caption: 'Generic single-line diagram for illustration, not an actual network.',
    },
    errors: {
      label: 'Prediction error on 5 new tests at standard conditions: every point is within plus or minus 1.6 percent',
      caption: 'Prediction error on 5 new tests at standard conditions. Percentage error only; test data is the property of Haier.',
      test: 'Test', capacity: 'Capacity', power: 'Power',
    },
    circuit: {
      label: 'Lamp supply: the 80 V pack through R1 to a 5.6 V zener reference; an NPN emitter follower gives 4.9 V to the lamp',
      caption: 'Charge indicator lamp supply from the 80 V battery pack.',
      lamp: 'Lamp',
      legend: ['Pack 80 V', 'Ref. 5.6 V', 'Out 4.9 V', '0 V'],
    },
    route: {
      label: 'A feeder along the 14 km route with 9 lit stations, the last at Phra That Doi Suthep',
      caption: '8–9 stations along the 14 km route to Phra That Doi Suthep.',
      summit: 'Phra That Doi Suthep', start: '0', km: '14 km',
    },
    field: {
      label: 'A distribution board feeds festoon lighting over the stalls and stage lighting on a truss',
      caption: 'Distribution board with two feeders: festoon lighting over the stalls, and stage lighting.',
      board: 'Board', stalls: 'Stalls', stage: 'Stage',
    },
    pins: {
      label: 'ATmega328P: pin D13 steps from 5 Hz down to 1 Hz, one step per second, while pin D10 blinks at 1 Hz, over 5 seconds',
      caption: 'D13 and D10 outputs over 5 s, from one 1 ms time base. Green: high, grey: low.',
      d13: 'D13 · PB5', d10: 'D10 · PB2', f13: '5 Hz → 1 Hz', f10: '1 Hz', sec: '1 s',
    },
    sfc: {
      label: 'SFC chart for one direction: green 12 seconds, pre-yellow 3 seconds with the pedestrian lamp flashing, yellow 3 seconds, all red 3 seconds, then the next direction',
      caption: 'SFC sequence for one direction. Four directions in turn; cycle time 84 s (116 s at rush hour).',
      steps: ['Green', 'Pre-yellow', 'Yellow', 'All-red'],
      times: ['12 s', '3 s', '3 s', '3 s'],
      notes: ['20 s at rush hour', 'Pedestrian lamp flashing', '', ''],
      next: 'Next direction',
    },
    tcc: {
      label: 'Time-current curves on log scales: a fuse curve below a relay curve',
      caption: 'Example TCC plot: fuse and relay curves. For illustration only, not an actual study.',
      current: 'Current (log)', time: 'Time, s (log)', fuse: 'Fuse', relay: 'Relay',
      fault: 'Fault current', below: '< 0.01 s', margin: 'Margin',
      liveCaption: 'Example TCC plot: fuse and relay curves, for illustration only. Move the fault current to compare trip times.',
    },
    bot: {
      label: 'Discord music bot: a web dashboard sends commands to the bot; the bot and an audio node run in Docker on a personal PC and play audio into a Discord voice channel',
      caption: 'Discord music bot: web dashboard, bot and audio node running in Docker.',
      dash: 'Web dashboard', bot: 'Bot', audio: 'Audio node', voice: 'Voice channel', host: 'Docker, personal PC', audioFlow: 'Audio',
    },
    midi: {
      label: 'MIDI to keyboard: each note on a piano roll becomes a key press at the time the note starts',
      caption: 'Each MIDI note is sent as a key press at the note start time.',
      file: 'MIDI file', keys: 'Keys', time: 'Time',
    },
    wifi: {
      label: 'Wi-Fi log: signal strength and ping over time; during a drop the signal falls below minus 80 dBm and ping rises above 250 ms',
      caption: 'Example log: a connection drop shows as low signal and high ping at the same time.',
      signal: 'Signal, dBm', ping: 'Ping, ms', time: 'Time', drop: 'Drop',
    },
  },
  th: {
    grid: {
      label: 'single-line diagram: สายขาเข้า หม้อแปลง บัสบาร์ และสายป้อน 5 วงจร เบรกเกอร์ทุกตัวอยู่ในสถานะสับ (closed)',
      caption: 'single-line diagram ทั่วไปเพื่อประกอบคำอธิบาย ไม่ใช่ผังระบบจริง',
    },
    errors: {
      label: 'ค่าคลาดเคลื่อนของผลทำนายเทียบกับผลทดสอบใหม่ 5 ชุดที่สภาวะมาตรฐาน ทุกจุดอยู่ในช่วงบวกลบ 1.6 เปอร์เซ็นต์',
      caption: 'ค่าคลาดเคลื่อนของผลทำนายเทียบกับผลทดสอบใหม่ 5 ชุดที่สภาวะมาตรฐาน แสดงเฉพาะเปอร์เซ็นต์ ข้อมูลผลทดสอบเป็นกรรมสิทธิ์ของ Haier',
      test: 'ชุดที่', capacity: 'Capacity', power: 'Power',
    },
    circuit: {
      label: 'วงจรจ่ายไฟหลอด: แบต 80 V ผ่าน R1 ไปยังซีเนอร์ 5.6 V เป็นแรงดันอ้างอิง ทรานซิสเตอร์ NPN แบบ emitter follower จ่าย 4.9 V ให้หลอด',
      caption: 'วงจรจ่ายไฟหลอดแสดงประจุจากแบตเตอรี่ 80 V',
      lamp: 'หลอด',
      legend: ['แบต 80 V', 'อ้างอิง 5.6 V', 'เอาต์พุต 4.9 V', '0 V'],
    },
    route: {
      label: 'สายป้อนตามเส้นทาง 14 กิโลเมตร มี 9 จุดที่ไฟติด จุดสุดท้ายคือพระธาตุดอยสุเทพ',
      caption: 'ซุ้ม 8–9 จุดบนเส้นทาง 14 กิโลเมตรถึงพระธาตุดอยสุเทพ',
      summit: 'พระธาตุดอยสุเทพ', start: '0', km: '14 กม.',
    },
    field: {
      label: 'ตู้จ่ายไฟป้อนไฟปิงปองเหนือร้านค้าและไฟเวทีบนทรัส',
      caption: 'ตู้จ่ายไฟ 2 วงจร: ไฟปิงปองเหนือร้านค้า และไฟเวที',
      board: 'ตู้ไฟ', stalls: 'ร้านค้า', stage: 'เวที',
    },
    pins: {
      label: 'ATmega328P: ขา D13 ลดจาก 5 Hz ลงทีละขั้นทุกวินาทีจนถึง 1 Hz ขณะที่ขา D10 กะพริบ 1 Hz ตลอด 5 วินาที',
      caption: 'เอาต์พุตขา D13 และ D10 ในช่วง 5 วินาที จากฐานเวลา 1 ms เดียวกัน สีเขียว: สถานะสูง สีเทา: สถานะต่ำ',
      d13: 'D13 · PB5', d10: 'D10 · PB2', f13: '5 Hz → 1 Hz', f10: '1 Hz', sec: '1 วิ',
    },
    sfc: {
      label: 'แผนภาพ SFC ของหนึ่งทิศทาง: ไฟเขียว 12 วินาที เหลืองล่วงหน้า 3 วินาทีพร้อมไฟคนข้ามกะพริบ ไฟเหลือง 3 วินาที ไฟแดงทุกทิศ 3 วินาที แล้วไปทิศถัดไป',
      caption: 'ลำดับ SFC ของหนึ่งทิศทาง ทั้ง 4 ทิศทำงานวนตามลำดับ รอบละ 84 วินาที (ชั่วโมงเร่งด่วน 116 วินาที)',
      steps: ['เขียว', 'เหลืองล่วงหน้า', 'เหลือง', 'แดงทุกทิศ'],
      times: ['12 วิ', '3 วิ', '3 วิ', '3 วิ'],
      notes: ['20 วิ ชั่วโมงเร่งด่วน', 'ไฟคนข้ามกะพริบ', '', ''],
      next: 'ทิศถัดไป',
    },
    tcc: {
      label: 'กราฟเวลากับกระแสแบบสเกลลอการิทึม: เส้นของฟิวส์อยู่ต่ำกว่าเส้นของรีเลย์',
      caption: 'ตัวอย่างกราฟ TCC: เส้นฟิวส์และเส้นรีเลย์ เพื่อประกอบคำอธิบาย ไม่ใช่ข้อมูลจากงานจริง',
      current: 'กระแส (log)', time: 'เวลา วินาที (log)', fuse: 'ฟิวส์', relay: 'รีเลย์',
      fault: 'กระแสลัดวงจร', below: '< 0.01 วิ', margin: 'ส่วนต่าง',
      liveCaption: 'ตัวอย่างกราฟ TCC: เส้นฟิวส์และเส้นรีเลย์ ใช้ประกอบคำอธิบายเท่านั้น เลื่อนค่ากระแสลัดวงจรเพื่อเทียบเวลาทริป',
    },
    bot: {
      label: 'บอทเปิดเพลงใน Discord: แดชบอร์ดบนเว็บส่งคำสั่งให้บอท บอทและเซิร์ฟเวอร์เสียงรันใน Docker บนเครื่องส่วนตัว และส่งเสียงเข้าห้องเสียงของ Discord',
      caption: 'บอทเปิดเพลงใน Discord: แดชบอร์ดบนเว็บ บอท และเซิร์ฟเวอร์เสียงที่รันใน Docker',
      dash: 'แดชบอร์ดเว็บ', bot: 'บอท', audio: 'เซิร์ฟเวอร์เสียง', voice: 'ห้องเสียง', host: 'Docker บนเครื่องส่วนตัว', audioFlow: 'เสียง',
    },
    midi: {
      label: 'MIDI to keyboard: แปลงโน้ตแต่ละตัวบน piano roll เป็นการกดปุ่ม ณ เวลาเริ่มของโน้ต',
      caption: 'แปลงโน้ตแต่ละตัวในไฟล์ MIDI เป็นการกดปุ่ม ณ เวลาเริ่มของโน้ต',
      file: 'ไฟล์ MIDI', keys: 'ปุ่ม', time: 'เวลา',
    },
    wifi: {
      label: 'บันทึก Wi-Fi: ความแรงสัญญาณและ ping ตามเวลา ช่วงที่หลุด สัญญาณต่ำกว่าลบ 80 dBm และ ping สูงกว่า 250 ms',
      caption: 'ตัวอย่างข้อมูล: ช่วงที่การเชื่อมต่อหลุด สัญญาณต่ำและ ping สูงในเวลาเดียวกัน',
      signal: 'สัญญาณ dBm', ping: 'Ping ms', time: 'เวลา', drop: 'หลุด',
    },
  },
} as const satisfies Record<Lang, unknown>;
