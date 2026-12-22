import type { Lang } from '../site';

/** Words inside and under the drawings. `label` is what a screen reader hears; `caption` sits under the drawing. */
export const FIG = {
  en: {
    grid: {
      label: 'Single-line diagram: an incoming line, a transformer, a busbar and five feeders, each with a closed breaker',
      caption: 'A generic single-line diagram, not the real network.',
    },
    errors: {
      label: 'Error of the model on 5 new tests at standard conditions: every point is within plus or minus 1.6 percent',
      caption: 'Error on 5 new tests at standard conditions. Only the error is shown; the lab results belong to Haier.',
      test: 'Test', capacity: 'Capacity', power: 'Power',
    },
    circuit: {
      label: 'The lamp supply: the 88 V pack through R1 to a 5.6 V zener reference, an NPN transistor follows it to give 4.9 V to the lamp',
      caption: 'The supply that runs the charge lamp from the 80 V pack.',
      lamp: 'Lamp',
      legend: ['Pack 80 V', 'Ref. 5.6 V', 'Out 4.9 V', '0 V'],
    },
    route: {
      label: 'A feeder climbing 14 km with 9 lit stations, the last at Phra That Doi Suthep',
      caption: '8–9 stations along the 14 km route up to Phra That Doi Suthep.',
      summit: 'Phra That Doi Suthep', start: '0', km: '14 km',
    },
    field: {
      label: 'A distribution board feeds a line of festoon lights over the stalls, and stage lights on a truss',
      caption: 'One board, two feeders: festoon lights over the stalls, and stage lights.',
      board: 'Board', stalls: 'Stalls', stage: 'Stage',
    },
    pins: {
      label: 'ATmega328P: pin D13 steps from 5 Hz down to 1 Hz, one step per second, while pin D10 blinks at 1 Hz, over 5 seconds',
      caption: 'Both outputs over 5 seconds, from one 1 ms tick. Green: high, grey: low.',
      d13: 'D13 · PB5', d10: 'D10 · PB2', f13: '5 Hz → 1 Hz', f10: '1 Hz', sec: '1 s',
    },
    sfc: {
      label: 'SFC chart for one direction: green 12 seconds, pre-yellow 3 seconds with the walk lamp flashing, yellow 3 seconds, all red 3 seconds, then the next direction',
      caption: 'One direction of the SFC. The 4 directions run in turn: 84 s a cycle, 116 s at rush hour.',
      steps: ['Green', 'Pre-yellow', 'Yellow', 'All red'],
      times: ['12 s', '3 s', '3 s', '3 s'],
      notes: ['20 s at rush hour', 'Walk lamp flashes', '', ''],
      next: 'Next direction',
    },
    tcc: {
      label: 'Time-current curves on log scales: a fuse curve below a relay curve',
      caption: 'The kind of chart the plotter draws: a fuse curve and a relay curve. An illustration, not a real study.',
      current: 'Current (log)', time: 'Time, s (log)', fuse: 'Fuse', relay: 'Relay',
    },
  },
  th: {
    grid: {
      label: 'single-line diagram: สายเข้า หม้อแปลง บัสบาร์ และวงจรย่อย 5 วงจร แต่ละวงจรมีเบรกเกอร์ปิดอยู่',
      caption: 'single-line diagram แบบทั่วไป ไม่ใช่ผังระบบจริง',
    },
    errors: {
      label: 'ค่าคลาดเคลื่อนของโมเดลกับข้อมูลทดสอบใหม่ 5 ชุดที่สภาวะมาตรฐาน ทุกจุดอยู่ในช่วงบวกลบ 1.6 เปอร์เซ็นต์',
      caption: 'ค่าคลาดเคลื่อนกับข้อมูลทดสอบใหม่ 5 ชุดที่สภาวะมาตรฐาน แสดงเฉพาะค่าคลาดเคลื่อน ผลแล็บเป็นของ Haier',
      test: 'ชุดที่', capacity: 'Capacity', power: 'Power',
    },
    circuit: {
      label: 'วงจรจ่ายไฟหลอด: แบต 88 V ผ่าน R1 ไปซีเนอร์ 5.6 V เป็นแรงดันอ้างอิง ทรานซิสเตอร์ NPN ตามแรงดันนั้นจ่าย 4.9 V ให้หลอด',
      caption: 'วงจรจ่ายไฟให้หลอดแสดงประจุจากแบต 80 V',
      lamp: 'หลอด',
      legend: ['แบต 80 V', 'อ้างอิง 5.6 V', 'ออก 4.9 V', '0 V'],
    },
    route: {
      label: 'สายไฟขึ้นเขาระยะ 14 กิโลเมตร มี 9 จุดที่ไฟติด จุดสุดท้ายคือพระธาตุดอยสุเทพ',
      caption: '8–9 ซุ้มบนเส้นทาง 14 กิโลเมตรจนถึงพระธาตุดอยสุเทพ',
      summit: 'พระธาตุดอยสุเทพ', start: '0', km: '14 กม.',
    },
    field: {
      label: 'ตู้จ่ายไฟจ่ายให้ไฟปิงปองเหนือร้านค้า และไฟเวทีบนทรัส',
      caption: 'ตู้เดียว สองวงจร: ไฟปิงปองเหนือร้านค้า และไฟเวที',
      board: 'ตู้ไฟ', stalls: 'ร้านค้า', stage: 'เวที',
    },
    pins: {
      label: 'ATmega328P: ขา D13 ลดจาก 5 Hz ลงทีละขั้นทุกวินาทีจนถึง 1 Hz ขณะที่ขา D10 กะพริบ 1 Hz ตลอด 5 วินาที',
      caption: 'เอาต์พุตทั้งสองขาใน 5 วินาที จาก tick 1 ms ตัวเดียว สีเขียว: สถานะสูง สีเทา: สถานะต่ำ',
      d13: 'D13 · PB5', d10: 'D10 · PB2', f13: '5 Hz → 1 Hz', f10: '1 Hz', sec: '1 วิ',
    },
    sfc: {
      label: 'แผนภาพ SFC ของหนึ่งทิศทาง: ไฟเขียว 12 วินาที เหลืองล่วงหน้า 3 วินาทีพร้อมไฟคนข้ามกะพริบ ไฟเหลือง 3 วินาที ไฟแดงทุกทาง 3 วินาที แล้วไปทิศถัดไป',
      caption: 'SFC ของหนึ่งทิศทาง ทั้ง 4 ทิศสลับกัน รอบละ 84 วินาที ช่วงเร่งด่วน 116 วินาที',
      steps: ['เขียว', 'เหลืองล่วงหน้า', 'เหลือง', 'แดงทุกทาง'],
      times: ['12 วิ', '3 วิ', '3 วิ', '3 วิ'],
      notes: ['20 วิ ช่วงเร่งด่วน', 'ไฟคนข้ามกะพริบ', '', ''],
      next: 'ทิศถัดไป',
    },
    tcc: {
      label: 'กราฟเวลากับกระแสแบบสเกลลอการิทึม: เส้นของฟิวส์อยู่ต่ำกว่าเส้นของรีเลย์',
      caption: 'ตัวอย่างกราฟที่โปรแกรมวาด: เส้นฟิวส์กับเส้นรีเลย์ เป็นภาพประกอบ ไม่ใช่งานศึกษาจริง',
      current: 'กระแส (log)', time: 'เวลา วินาที (log)', fuse: 'ฟิวส์', relay: 'รีเลย์',
    },
  },
} as const satisfies Record<Lang, unknown>;
