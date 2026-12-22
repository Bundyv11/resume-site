/* Words of the air-conditioner model story and its drawing. Counts and percentage errors only, never test values. */
import type { Lang } from '../../site';
import type { StoryCopy } from './types';

type Words = {
  adjust: string; test: string; wait: string; records: string; train: string; testSet: string;
  heatmap: string; inputs: string; trees: string; average: string; capacity: string; power: string;
  predict: string; testNo: string; capLegend: string; powLegend: string;
};

export const AC: Record<Lang, StoryCopy<Words>> = {
  en: {
    caps: [
      ['Adjust, test, wait', 'R&D engineers adjust the capillary tube and the R32 charge, then wait for a lab test. Each iteration takes considerable time. R&D co-op, Haier, 2025.'],
      ['405 records', 'Lab test data, split into 324 records for training and 81 for testing.'],
      ['Input selection', 'Inputs are values measured during the lab test, such as unit current, selected using correlation heatmaps and the model’s feature importance.'],
      ['Random Forest', 'Many decision trees each make a prediction; their average gives the cooling capacity and power input. Model developed in a two-person project.'],
      ['Windows application', 'Built the Windows desktop application for the model. My teammate built the web application in Streamlit.'],
      ['5 new tests', 'Every error is within ±1.6% at standard conditions. Percentage error only; test data is the property of Haier.'],
    ],
    outro: ['Error within 1.6%', 'Against 5 new tests at standard conditions. R&D co-op, Haier Electric (Thailand), 2025.'],
    label: 'Model workflow: the adjust, lab test and wait loop; 405 records split into 324 for training and 81 for testing; inputs selected with a correlation heatmap; a Random Forest whose trees are averaged into cooling capacity and power; a Windows application; prediction error on 5 new tests, all within plus or minus 1.6 percent',
    caption: 'Model workflow and prediction error on 5 new tests. Illustration; percentage error only.',
    words: {
      adjust: 'Adjust capillary / R32', test: 'Lab test', wait: 'Wait for the result', records: '405 records',
      train: 'Training 324', testSet: 'Test 81', heatmap: 'Correlation heatmap', inputs: 'Inputs measured in the test',
      trees: 'Trees', average: 'Average', capacity: 'Capacity', power: 'Power', predict: 'Predict',
      testNo: 'Test', capLegend: 'Capacity', powLegend: 'Power',
    },
  },
  th: {
    caps: [
      ['ปรับ ทดสอบ แล้วรอผล', 'วิศวกร R&D ปรับท่อแคปพิลลารีและปริมาณสารทำความเย็น R32 แล้วรอผลทดสอบจากแล็บ การปรับแต่ละรอบใช้เวลานาน สหกิจศึกษา ฝ่าย R&D Haier ปี 2025'],
      ['ข้อมูล 405 ชุด', 'ข้อมูลจากการทดสอบในแล็บ แบ่งเป็นชุดฝึก 324 ชุด และชุดทดสอบ 81 ชุด'],
      ['คัดเลือกตัวแปรนำเข้า', 'ตัวแปรนำเข้าเป็นค่าที่วัดได้ระหว่างการทดสอบในแล็บ เช่น กระแสของเครื่อง คัดเลือกด้วย heatmap ค่าสหสัมพันธ์ และค่า feature importance ของโมเดล'],
      ['Random Forest', 'ต้นไม้ตัดสินใจหลายต้นทำนายแยกกัน ค่าเฉลี่ยของทุกต้นเป็นผลทำนาย Cooling Capacity และ Power โครงงานสองคน รับผิดชอบการพัฒนาโมเดล'],
      ['โปรแกรม Windows', 'พัฒนาโปรแกรม Windows สำหรับใช้งานโมเดล เว็บแอป Streamlit เป็นงานของเพื่อนร่วมโครงงาน'],
      ['ผลทดสอบใหม่ 5 ชุด', 'ค่าคลาดเคลื่อนทุกจุดอยู่ในช่วง ±1.6% ที่สภาวะมาตรฐาน แสดงเฉพาะเปอร์เซ็นต์ ข้อมูลผลทดสอบเป็นกรรมสิทธิ์ของ Haier'],
    ],
    outro: ['คลาดเคลื่อนไม่เกิน 1.6%', 'เทียบกับผลทดสอบใหม่ 5 ชุดที่สภาวะมาตรฐาน สหกิจศึกษา ฝ่าย R&D Haier Electric (Thailand) ปี 2025'],
    label: 'ขั้นตอนของโมเดล: วงจรปรับ ทดสอบ และรอผล ข้อมูล 405 ชุดแบ่งเป็นชุดฝึก 324 ชุดและชุดทดสอบ 81 ชุด คัดเลือกตัวแปรนำเข้าด้วย heatmap ค่าสหสัมพันธ์ Random Forest ที่เฉลี่ยผลจากต้นไม้หลายต้นเป็น Cooling Capacity และ Power โปรแกรม Windows และค่าคลาดเคลื่อนกับผลทดสอบใหม่ 5 ชุด ทุกจุดอยู่ในช่วงบวกลบ 1.6 เปอร์เซ็นต์',
    caption: 'ขั้นตอนของโมเดล และค่าคลาดเคลื่อนกับผลทดสอบใหม่ 5 ชุด ภาพประกอบ แสดงเฉพาะเปอร์เซ็นต์',
    words: {
      adjust: 'ปรับแคปพิลลารี / R32', test: 'ทดสอบในแล็บ', wait: 'รอผลทดสอบ', records: 'ข้อมูล 405 ชุด',
      train: 'ชุดฝึก 324', testSet: 'ชุดทดสอบ 81', heatmap: 'Heatmap ค่าสหสัมพันธ์', inputs: 'ค่าที่วัดระหว่างทดสอบ',
      trees: 'ต้นไม้ตัดสินใจ', average: 'ค่าเฉลี่ย', capacity: 'Capacity', power: 'Power', predict: 'ทำนาย',
      testNo: 'ชุดที่', capLegend: 'Capacity', powLegend: 'Power',
    },
  },
};
