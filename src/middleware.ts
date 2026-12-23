/*
  Every HTML page passes through here at build time, for two things the Markdown can't say by itself.

  1. Line breaks. Browsers break Thai inside words ("งบ|ประมาณ"), and CSS has no switch that stops it.
     So each Thai run between spaces is kept on one line, and lines break only at the spaces the copy already has.
     A run longer than 16 letters is cut into phrases: just before a joining word (และ, ที่, สำหรับ, โดย …),
     or between words when a phrase grows past 14 letters, never inside the compounds and loanwords in WHOLE.
     A zero-width space (&#8203; in Markdown, \u200b in strings) marks an extra break point by hand.
     A number and its unit stay together (80 V, 15 mA, 12 วินาที), and ๆ never starts a line.

  2. Focus marks in the project write-ups. A paragraph, list item, heading or table cell that ends with {@r1 zd}
     gives its block data-f="r1 zd" (a cell marks its whole row); the drawing pinned beside the write-up lights the
     parts with those keys while that block is read (scripts/story/pin.ts). {@all} shows the whole drawing.

  Only the <body> text is touched: <script>, <style>, <svg>, <textarea> and <title> pass through as they are.
*/
import { defineMiddleware } from 'astro:middleware';

const THAI = /[\u0E00-\u0E7F]/;
const UNIT = /(\d) (V|mV|mA|A|W|kΩ|Ω|Hz|kHz|MHz|ms|s|km|°C|%|วินาที|วิ|บาท|ชุด|ร้าน|คน|จุด|กิโลเมตร|กม\.|ต้น|ขั้น|หลัก)(?=[\s<.,;:)]|$)/g;
const MARK = /\s*\{@([\w\s-]+)\}/g;
const SKIP = /^<(script|style|svg|textarea|title)\b/i;
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const BLOCK = new Set(['li', 'tr', 'h2', 'h3']);

/** Words a Thai phrase starts with: a long run may break just before one of them. */
const STARTERS = new Set([
  'และ', 'หรือ', 'ที่', 'ซึ่ง', 'โดย', 'เพื่อ', 'สำหรับ', 'ของ', 'ใน', 'จาก', 'กับ', 'ให้', 'ด้วย', 'จึง', 'แต่', 'เมื่อ',
  'ระหว่าง', 'ตาม', 'บน', 'ถึง', 'จน', 'เป็น', 'ได้แก่', 'รวมถึง', 'พร้อม', 'แทน', 'เนื่องจาก', 'ไม่', 'ก่อน', 'หลัง',
  'ขณะ', 'เช่น', 'ทุก', 'ผ่าน', 'ไปยัง', 'อ้างอิง', 'ต่ำกว่า', 'สูงสุด', 'ต้อง',
]);
/** Words the segmenter splits but a line must not: compounds and loanwords. */
const WHOLE = [
  'งบประมาณ', 'ติดตั้ง', 'ขั้นตอน', 'เครื่องมือ', 'เครื่องปรับอากาศ', 'ปรับอากาศ', 'ส่วนตัว', 'รื้อถอน', 'ข้อกำหนด',
  'ทำความเย็น', 'รายได้', 'มากกว่า', 'สี่แยก', 'คนข้าม', 'โปรเจกต์', 'เรซูเม่', 'แคปพิลลารี', 'ปฏิบัติงาน', 'ทั้งหมด',
  'ไฟฟ้า', 'ไมโครคอนโทรลเลอร์', 'คอนโทรลเลอร์', 'ซิมูเลเตอร์', 'รีจิสเตอร์', 'ทรานซิสเตอร์', 'ซีเนอร์', 'คีย์บอร์ด',
  'ฮาร์ดแวร์', 'ซอฟต์แวร์', 'แบตเตอรี่', 'อิมิตเตอร์', 'โมเดล', 'กราวด์', 'ไลบรารี', 'ฟังก์ชัน', 'เซิร์ฟเวอร์',
  'ไดโอด', 'สหกิจศึกษา', 'นักศึกษา', 'มหาวิทยาลัย', 'เชียงใหม่', 'ดอยสุเทพ', 'พระธาตุ', 'สมรรถนะ', 'ชั่วคราว',
  'กิจกรรม', 'ภาคสนาม', 'ผู้ว่าจ้าง', 'สโมสร', 'ปิงปอง', 'เปอร์เซ็นต์', 'ความคลาดเคลื่อน', 'คลาดเคลื่อน', 'กรรมสิทธิ์',
  'ตัวแปร', 'นำเข้า', 'สหสัมพันธ์', 'ตัวต้านทาน', 'ตัวเหนี่ยวนำ', 'แผ่นระบายความร้อน', 'ระบายความร้อน', 'แรงดัน',
  'สูญเสีย', 'คายประจุ', 'ไฟเขียว', 'ไฟเหลือง', 'ไฟแดง', 'ชั่วโมงเร่งด่วน', 'เร่งด่วน', 'นาฬิกา', 'นับถอยหลัง', 'ถอยหลัง',
  'สตาร์ต', 'สต็อป', 'มอเตอร์', 'พัดลม', 'ความถี่', 'ความแรง', 'สัญญาณ', 'เวลาตอบสนอง', 'ตอบสนอง', 'บำรุงรักษา',
  'แรงต่ำ', 'แรงสูง', 'ความผิดปกติ', 'ผิดปกติ', 'เลิกผลิต', 'อะไหล่', 'ทดแทน', 'ระบบส่ง', 'จำหน่าย', 'วิศวกรรม',
  'ความต้องการ', 'การใช้งาน', 'ใช้งาน', 'จ่ายไฟ', 'ส่วนอื่น', 'โครงงาน', 'คำอธิบาย', 'ความเสี่ยง', 'ข้อกำหนดการติดตั้ง',
  'ไฟจราจร', 'ไปยัง', 'วาดกราฟ', 'เขียนแบบ', 'ฉีดพลาสติก', 'แสดงประจุ', 'ความแรงสัญญาณ', 'พระธาตุดอยสุเทพ',
  'รับน้องขึ้นดอย', 'ขึ้นดอยสุเทพ', 'ขึ้นดอย', 'ภาพเคลื่อนไหว', 'กระแสลัดวงจร', 'ลัดวงจร', 'จุดอ้างอิง', 'แรงดันอ้างอิง',
  'ระบบไฟฟ้าชั่วคราว', 'วิศวกรรมไฟฟ้า', 'ระบบไฟฟ้า', 'ทางไฟฟ้า', 'อุปกรณ์ไฟฟ้า', 'สร้างรายได้', 'ไฟคนข้าม', 'ไทเมอร์', 'ประกอบ', 'ข้อมูล', 'ทำนาย', 'สภาวะ', 'มาตรฐาน', 'แล็บ', 'เทรน', 'ไฟล์', 'เพลง', 'ดนตรี', 'กะพริบ', 'เวที', 'ทรัส',
  'หลายต้น', 'เพื่อนร่วมโครงงาน', 'ท่อแคปพิลลารี', 'ตัวแปรนำเข้า', 'ทางเทคนิค', 'เทียบกับ', 'การพัฒนาโมเดล',
  'สี่ทิศ', 'ไฟแดงทุกทิศ', 'ทุกทิศ', 'กลับทางหมุนมอเตอร์', 'ผลทดสอบ',
].sort((a, b) => b.length - a.length);
const MARKS = /[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/g;
const width = (s: string) => s.replace(MARKS, '').length;
const words = new Intl.Segmenter('th', { granularity: 'word' });

/** A long Thai run cut into phrases: before a starter word, or at a word boundary when a phrase grows past 14 letters. */
function phrases(run: string, lead = false): string[] {
  const seg = [...words.segment(run)].map((s) => s.segment);
  // glue back the compounds and loanwords the segmenter split
  const w: string[] = [];
  for (let i = 0; i < seg.length; ) {
    let j = i + 1;
    for (let k = Math.min(seg.length, i + 6); k > i + 1; k--) {
      if (WHOLE.includes(seg.slice(i, k).join(''))) { j = k; break; }
    }
    // a mark on its own is never a word, and closing punctuation stays with the word before it
    const piece = seg.slice(i, j).join('');
    if (w.length && (width(piece) === 0 || /^[,.;:!?%)\]]+$/.test(piece))) w[w.length - 1] += piece; else w.push(piece);
    i = j;
  }
  // การ, ความ and ผู้ make a noun of the next word: they never end a line
  for (let i = w.length - 2; i >= 0; i--) if (['การ', 'ความ', 'ผู้'].includes(w[i])) w.splice(i, 2, w[i] + w[i + 1]);
  const out: string[] = [];
  let cur = '';
  for (const x of w) {
    const starter = STARTERS.has(x) && width(cur) >= 4;
    const tooLong = width(cur) >= 5 && width(cur + x) > 14;
    if (cur && (starter || tooLong)) { out.push(cur); cur = ''; }
    cur += x;
  }
  if (cur) out.push(cur);
  // never leave a scrap of a word or two letters on its own at the end, unless it leads into an English word
  // that follows (ด้วย PLC): then it goes to the next line with that word
  if (!lead && out.length > 1 && width(out[out.length - 1]) < 4) out[out.length - 2] += out.pop();
  return out;
}

/** Names that never break inside: a line may end after "Supply" but not in "Double A / Power". */
const KEEP = ['National Power Supply', 'Public Company Limited', 'Double A Power', 'Double A', 'จำกัด (มหาชน)'];

function text(t: string): string {
  for (const k of KEEP) t = t.split(k).join(k.replace(/ /g, '\u00a0'));
  t = t.replace(/&#8203;|&#x200b;/gi, '\u200b').replace(UNIT, '$1\u00a0$2').replace(/(\S) ๆ/g, '$1\u00a0ๆ');
  // a range of numbers stays on one line (20–40); a spaced dash ends a line, never starts one (May – Oct)
  t = t.replace(/(\d)([–-])(?=\d)/g, '$1\u2060$2\u2060').replace(/ ([–—]) /g, '\u00a0$1 ');
  // in Thai a number is followed by its classifier: keep them together (20–40 ร้าน, 8–9 จุด)
  t = t.replace(/(\d) (?=[\u0E00-\u0E7F])/g, '$1\u00a0');
  if (!THAI.test(t)) return t;
  // a run is anything between spaces (an entity like &amp; stays whole); wrap the runs that hold Thai
  const out = t.replace(/([^\s\u200b]+(?:\u00a0ๆ)?)( (?=[A-Za-z]))?/g, (_, run: string, sp?: string) => {
    if (!THAI.test(run) || run.length < 2) return run + (sp ?? '');
    const parts = width(run) > 16 && !run.includes('&') ? phrases(run, !!sp) : [run];
    const lead = !!sp && parts.length > 1 && width(parts[parts.length - 1]) < 4;
    return parts.map((p) => `<span class="nw">${p}</span>`).join('\u200b') + (sp ? (lead ? '\u00a0' : ' ') : '');
  });
  // in a flex box (a header link, a button) every span would be an item of its own and the spaces between them
  // would be dropped: text that became several pieces is held in one span
  const [, before, core, after] = /^(\s*)([\s\S]*?)(\s*)$/.exec(out)!;
  if (!core.includes('<span') || /^<span class="nw">[^<]*<\/span>$/.test(core)) return out;
  return `${before}<span class="tw">${core}</span>${after}`;
}

export function rewrite(html: string): string {
  const open = html.search(/<body[\s>]/i);
  if (open < 0) return html;
  const close = html.lastIndexOf('</body>');
  const body = html.slice(open, close < 0 ? undefined : close);
  const out: string[] = [];
  /** open elements: name and the index of the start tag in `out` */
  const stack: { name: string; at: number }[] = [];
  let i = 0;
  while (i < body.length) {
    if (body[i] === '<') {
      const skip = SKIP.exec(body.slice(i, i + 12));
      if (skip) {
        const end = body.toLowerCase().indexOf(`</${skip[1].toLowerCase()}>`, i);
        const stop = end < 0 ? body.length : end + skip[1].length + 3;
        out.push(body.slice(i, stop));
        i = stop;
        continue;
      }
      const gt = body.indexOf('>', i);
      const stop = gt < 0 ? body.length : gt + 1;
      const tag = body.slice(i, stop);
      const m = /^<(\/?)([a-zA-Z][\w-]*)/.exec(tag);
      if (m) {
        const name = m[2].toLowerCase();
        if (m[1]) {
          const k = stack.map((s) => s.name).lastIndexOf(name);
          if (k >= 0) stack.length = k;
        } else if (!VOID.has(name) && !tag.endsWith('/>')) {
          stack.push({ name, at: out.length });
        }
      }
      out.push(tag);
      i = stop;
    } else {
      const lt = body.indexOf('<', i);
      const stop = lt < 0 ? body.length : lt;
      let t = body.slice(i, stop);
      t = t.replace(MARK, (_, keys: string) => {
        const target = [...stack].reverse().find((s) => BLOCK.has(s.name)) ?? [...stack].reverse().find((s) => s.name === 'p');
        if (target) out[target.at] = out[target.at].replace(/^<([\w-]+)/, `<$1 data-f="${keys.trim().split(/\s+/).join(' ')}"`);
        return '';
      });
      out.push(text(t));
      i = stop;
    }
  }
  return html.slice(0, open) + out.join('') + (close < 0 ? '' : html.slice(close));
}

export const onRequest = defineMiddleware(async (_ctx, next) => {
  const res = await next();
  if (!(res.headers.get('content-type') ?? '').includes('text/html')) return res;
  const html = await res.text();
  return new Response(rewrite(html), { status: res.status, statusText: res.statusText, headers: res.headers });
});
