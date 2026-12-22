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
      ['80 V in, 4.9 V out', 'Charge indicator lamp supply, CMU F1 Club go-kart, 2025. Battery pack 80 V nominal, 88 V when fully charged. Fuse at the input.'],
      ['R1, 15 kΩ', 'Series resistor between the pack and the zener reference.'],
      ['Zener reference, 5.6 V', 'R1 drops 82.4 V and carries 5.49 mA. The zener holds the reference node at 5.6 V.'],
      ['C1, reference filter', 'Filters noise on the reference node.'],
      ['Q1, emitter follower', 'Base at 5.6 V, emitter 0.7 V lower. Output voltage 4.9 V.'],
      ['Lamp on', 'C2 smooths the output and R2 limits the lamp current. The lamp is designed for up to 15 mA; at that current Q1 dissipates up to 1.25 W and is mounted on a heatsink.'],
      ['Pack discharge', 'As the pack voltage falls, the output holds at 4.9 V and the lamp brightness stays constant until the pack is fully discharged. Scroll or drag the slider to change the pack voltage.'],
    ],
    outro: ['Output held at 4.9 V', 'Charge indicator lamp supply, CMU F1 Club go-kart, 2025. Values calculated at the 15 mA design limit.'],
    pack: 'Pack', ref: 'Reference', out: 'Output', fuse: 'Fuse', lamp: 'Lamp',
    drain: 'Pack voltage',
    plot: 'Pack, reference and output voltage as the circuit is built, then as the pack voltage falls',
    svg: 'Schematic: pack, fuse, R1, zener, C1, NPN transistor, C2, R2 and lamp',
  },
  th: {
    cap: [
      ['อินพุต 80 V เอาต์พุต 4.9 V', 'วงจรจ่ายไฟหลอดแสดงประจุ รถโกคาร์ต CMU F1 Club ปี 2025 แบตเตอรี่แรงดันใช้งาน 80 V และ 88 V เมื่อชาร์จเต็ม มีฟิวส์ที่ด้านเข้า'],
      ['R1 15 kΩ', 'ตัวต้านทานอนุกรมระหว่างแบตเตอรี่กับจุดอ้างอิง ยังไม่มีกระแสไหลจนกว่าวงจรจะครบผ่านซีเนอร์'],
      ['แรงดันอ้างอิงจากซีเนอร์ 5.6 V', 'แรงดันตกคร่อม R1 82.4 V กระแส 5.49 mA ซีเนอร์รักษาแรงดันที่จุดอ้างอิงไว้ที่ 5.6 V'],
      ['C1 กรองแรงดันอ้างอิง', 'ส่งสัญญาณรบกวนความถี่สูงลงกราวด์ ไม่มีกระแสตรงไหลผ่าน'],
      ['Q1 แบบ emitter follower', 'ขาเบส 5.6 V ขาอิมิตเตอร์ต่ำกว่าขาเบส 0.7 V จึงได้แรงดันเอาต์พุต 4.9 V'],
      ['หลอดติด', 'C2 ทำให้เอาต์พุตเรียบ R2 จำกัดกระแสหลอด ออกแบบให้หลอดใช้กระแสไม่เกิน 15 mA ที่กระแสดังกล่าว Q1 สูญเสียกำลังสูงสุด 1.25 W จึงติดตั้งแผ่นระบายความร้อน'],
      ['การคายประจุของแบตเตอรี่', 'เมื่อแรงดันแบตเตอรี่ลดลง เอาต์พุตยังคงอยู่ที่ 4.9 V ความสว่างของหลอดจึงคงที่จนแบตเตอรี่คายประจุหมด เลื่อนหน้าหรือลากแถบเพื่อเปลี่ยนแรงดันแบตเตอรี่'],
    ],
    outro: ['เอาต์พุตคงที่ 4.9 V', 'วงจรจ่ายไฟหลอดแสดงประจุ รถโกคาร์ต CMU F1 Club ปี 2025 ค่าทั้งหมดคำนวณที่กระแสออกแบบสูงสุด 15 mA'],
    pack: 'แบต', ref: 'อ้างอิง', out: 'เอาต์พุต', fuse: 'ฟิวส์', lamp: 'หลอด',
    drain: 'แรงดันแบตเตอรี่',
    plot: 'แรงดันแบตเตอรี่ แรงดันอ้างอิง และแรงดันเอาต์พุต ระหว่างต่อวงจร และระหว่างที่แรงดันแบตเตอรี่ลดลง',
    svg: 'วงจร: แบตเตอรี่ ฟิวส์ R1 ซีเนอร์ C1 ทรานซิสเตอร์ NPN C2 R2 และหลอด',
  },
};
