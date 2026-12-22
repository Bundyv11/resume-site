import type { Lang } from '../site';

type Cap = [heading: string, body: string];

/** Words for the full circuit story on the charge-lamp page. */
export interface CircuitCopy {
  cap: Cap[];
  outro: Cap;
  pack: string; ref: string; out: string; fuse: string; lamp: string;
  drain: string; plot: string; svg: string;
}

export const CIRCUIT: Record<Lang, CircuitCopy> = {
  en: {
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
  th: {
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
};
