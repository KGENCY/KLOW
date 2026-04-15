import type { Translatable } from '@/lib/i18n';

export type ProblemSolutionCopy = {
  forWhom: Translatable;
  solution: Translatable;
};

export const PROBLEM_SOLUTION_COPY: Record<string, ProblemSolutionCopy> = {
  '피부 보습': {
    forWhom: {
      ko: '하루만 지나도 푸석해지는 피부가 신경 쓰이는 사람들을 위한',
      en: 'For skin that goes tight and dry by midday',
      th: 'สำหรับผิวที่แห้งและตึงตั้งแต่กลางวัน',
    },
    solution: {
      ko: '속까지 수분을 채워 오래 잡아줘요',
      en: 'Pulls moisture deep in and locks it for hours.',
      th: 'เติมน้ำให้ผิวลึกและกักเก็บไว้ยาวนาน',
    },
  },
  '피부 보호': {
    forWhom: {
      ko: '외부 자극에 쉽게 약해지는 피부를 가진 사람들을 위한',
      en: 'For skin that weakens fast under daily stressors',
      th: 'สำหรับผิวที่อ่อนแอจากมลภาวะรอบตัว',
    },
    solution: {
      ko: '장벽을 단단히 채워 자극을 막아줘요',
      en: 'Reinforces the barrier so stressors bounce off.',
      th: 'เสริมเกราะผิวให้แข็งแรง ป้องกันสิ่งกระตุ้น',
    },
  },
  '수렴 진정': {
    forWhom: {
      ko: '쉽게 붉어지고 예민한 피부가 고민인 사람들을 위한',
      en: 'For skin quick to flush and sting',
      th: 'สำหรับผิวที่แดงและแสบง่าย',
    },
    solution: {
      ko: '열감과 붉음을 빠르게 가라앉혀줘요',
      en: 'Calms heat and redness right down.',
      th: 'ลดความร้อนและรอยแดงอย่างรวดเร็ว',
    },
  },
  '각질 제거': {
    forWhom: {
      ko: '거칠고 들뜨는 결이 신경 쓰이는 사람들을 위한',
      en: 'For rough texture that ruins your base',
      th: 'สำหรับผิวสากที่ทำให้เมคอัพไม่เนียน',
    },
    solution: {
      ko: '묵은 각질을 정돈해 결을 매끈하게 해요',
      en: 'Sweeps away build-up for smoother texture.',
      th: 'ขจัดเซลล์ผิวเก่า ผิวเรียบเนียนขึ้น',
    },
  },
  '수분 증발 차단': {
    forWhom: {
      ko: '발라도 금방 건조해지는 게 답답한 사람들을 위한',
      en: 'For skin that won’t hold moisture, no matter what',
      th: 'สำหรับผิวที่ทาอะไรก็แห้งเร็ว',
    },
    solution: {
      ko: '얇은 막을 만들어 수분 증발을 막아줘요',
      en: 'Forms a light seal so moisture stays put.',
      th: 'สร้างเกราะบางกันการสูญเสียความชุ่มชื้น',
    },
  },
  '탄력 개선': {
    forWhom: {
      ko: '탄력 잃은 피부가 신경 쓰이기 시작한 사람들을 위한',
      en: 'For skin starting to feel slack and tired',
      th: 'สำหรับผิวที่เริ่มหย่อนคล้อยและขาดความกระชับ',
    },
    solution: {
      ko: '속을 단단히 받쳐 탄탄한 결로 가꿔줘요',
      en: 'Builds support deep down for firmer skin.',
      th: 'เสริมโครงสร้างผิวให้แน่นและกระชับ',
    },
  },
};
