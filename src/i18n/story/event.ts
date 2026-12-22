/* Words of the event power story and its drawing. */
import type { Lang } from '../../site';
import type { StoryCopy } from './types';

type Words = { board: string; stalls: string; stage: string; festoon: string; stageLights: string; summit: string; km: string };

export const EVENT: Record<Lang, StoryCopy<Words>> = {
  en: {
    caps: [
      ['Field distribution board', 'Temporary power for campus events, installed before each event and removed afterwards. The board and field equipment were built by the club.'],
      ['Stalls and festoon lighting', 'Temporary power for 20–40 vendor stalls, with festoon lighting over the stalls.'],
      ['Stage lighting', 'Stage lights on a truss, on a separate circuit from the same board.'],
      ['Club president, 2024', 'Led the Electrical Engineering Student Club, about 20–30 members, and coordinated with clients inside the university: the student union, faculties and clubs.'],
      ['Rap Nong Khuen Doi, 2024 and 2025', 'Electrical volunteer. Assisted the university electricians in building field power equipment and installed power at 8–9 stations along the 14 km route.'],
      ['Up to Phra That Doi Suthep', 'The last station is at Phra That Doi Suthep, on the summit.'],
    ],
    outro: ['Over 84,000 baht a year', 'Income for the club from event power work, with no outside funding.'],
    label: 'A field distribution board with two circuits: festoon lighting over the stalls and stage lighting on a truss. The 14 km route up Doi Suthep with lit stations, the last at Phra That Doi Suthep.',
    caption: 'Field board with two circuits, and the stations on the route up Doi Suthep. Illustration, not an actual layout.',
    words: { board: 'Board', stalls: '20–40 stalls', stage: 'Stage', festoon: 'Festoon lights', stageLights: 'Stage lights', summit: 'Phra That Doi Suthep', km: '14 km' },
  },
  th: {
    caps: [
      ['ตู้จ่ายไฟภาคสนาม', 'ระบบไฟฟ้าชั่วคราวสำหรับงานกิจกรรมในมหาวิทยาลัย ติดตั้งก่อนงานและรื้อถอนหลังงาน ตู้จ่ายไฟและอุปกรณ์ภาคสนามเป็นของที่ชมรมประกอบเอง'],
      ['ร้านค้าและไฟปิงปอง', 'ระบบไฟฟ้าชั่วคราวสำหรับร้านค้า 20–40 ร้าน พร้อมไฟปิงปองเหนือร้านค้า'],
      ['ไฟเวที', 'ไฟเวทีติดตั้งบนโครงทรัส ใช้ตู้จ่ายไฟเดียวกันแต่แยกวงจร'],
      ['ประธานชมรม ปี 2024', 'บริหารชมรมนักศึกษาวิศวกรรมไฟฟ้าที่มีสมาชิกประมาณ 20–30 คน และประสานงานกับผู้ว่าจ้างภายในมหาวิทยาลัย ได้แก่ สโมสรนักศึกษา คณะ และชมรมต่าง ๆ'],
      ['รับน้องขึ้นดอย ปี 2024 และ 2025', 'อาสาสมัครฝ่ายไฟฟ้า ช่วยช่างไฟฟ้าของมหาวิทยาลัยประกอบอุปกรณ์ไฟฟ้าภาคสนาม และติดตั้งระบบไฟที่ซุ้ม 8–9 จุด บนเส้นทาง 14 กิโลเมตร'],
      ['ถึงพระธาตุดอยสุเทพ', 'ซุ้มสุดท้ายอยู่ที่พระธาตุดอยสุเทพบนยอดดอย'],
    ],
    outro: ['รายได้มากกว่า 84,000 บาทต่อปี', 'รายได้ของชมรมจากงานระบบไฟฟ้าชั่วคราว โดยไม่ใช้งบประมาณจากภายนอก'],
    label: 'ตู้จ่ายไฟภาคสนาม 2 วงจร: ไฟปิงปองเหนือร้านค้า และไฟเวทีบนโครงทรัส เส้นทาง 14 กิโลเมตรขึ้นดอยสุเทพ มีซุ้มติดไฟตลอดทาง ซุ้มสุดท้ายอยู่ที่พระธาตุดอยสุเทพ',
    caption: 'ตู้จ่ายไฟ 2 วงจร และซุ้มบนเส้นทางขึ้นดอยสุเทพ ภาพประกอบ ไม่ใช่ผังจริง',
    words: { board: 'ตู้จ่ายไฟ', stalls: 'ร้านค้า 20–40 ร้าน', stage: 'เวที', festoon: 'ไฟปิงปอง', stageLights: 'ไฟเวที', summit: 'พระธาตุดอยสุเทพ', km: '14 กม.' },
  },
};
