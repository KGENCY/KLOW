// ── Types ─────────────────────────────────────────────────────

import type { AgeGroup } from '../../lib/klowUserState';
export type { AgeGroup };

export interface QuizOption {
  emoji: string;
  text: string;
  score?: Record<string, number>;
  crosssell?: string | null;
}

export interface QuizQuestion {
  label: string;
  question: string;
  type?: 'CROSSSELL_DATA' | 'AGE_DATA';
  options: QuizOption[];
}

export const AGE_GROUP_BY_INDEX: AgeGroup[] = ['teen', 'twenties', 'thirties', 'forties'];

export interface ResultProduct {
  brand: string;
  name: string;
  emoji: string;
  discount: string;
  price: string;
  original: string;
}

export interface ResultVideo {
  influencer: string;
  country: string;
  caption: string;
  duration: string;
}

export interface ResultCopy {
  emoji: string;
  name: string;
  badge: string;
  headline: string;
  copy: string[];
  good: string[];
  bad: string[];
  star: { male: string; female: string };
  productGradient: string;
  videoGradient: string;
  products: ResultProduct[];
  videos: ResultVideo[];
}

export interface CrosssellCopyItem {
  emoji: string;
  title: string;
  sub: string;
}

export type ResultTypeKey =
  | '속건조유목민'
  | '번들폭주형'
  | '민감폭발형'
  | '장벽붕괴형'
  | '수분중독형'
  | '탄력저하형';

// ── Questions ─────────────────────────────────────────────────

export const QUESTIONS: QuizQuestion[] = [
  {
    label: '기본 정보',
    question: '몇 살대예요?',
    type: 'AGE_DATA',
    options: [
      { emoji: '🌱', text: '10대', score: {} },
      { emoji: '✨', text: '20대', score: {} },
      { emoji: '🌿', text: '30대', score: {} },
      { emoji: '💪', text: '40대 이상', score: {} },
    ],
  },
  {
    label: '아침 첫 느낌',
    question: '아침에 눈 떴을 때 피부 첫 느낌은?',
    options: [
      { emoji: '😣', text: '뭔가 당기고 불편해, 빨리 뭐라도 발라야 할 것 같아', score: { 속건조: 3 } },
      { emoji: '😅', text: '얼굴이 이미 번들거리는 느낌', score: { 유분: 3 } },
      { emoji: '😌', text: '그냥 괜찮은 것 같아', score: {} },
      { emoji: '😰', text: '뭔가 올라온 것 같아, 손이 먼저 가', score: { 민감: 3 } },
    ],
  },
  {
    label: '세안 후 첫 느낌',
    question: '세수하고 타월로 물기 닦는 순간 느낌은?',
    options: [
      { emoji: '😣', text: '닦자마자 당기기 시작해', score: { 속건조: 3 } },
      { emoji: '😅', text: '닦았는데 금방 또 번들거려', score: { 유분: 3 } },
      { emoji: '😌', text: '그냥 보통, 별 느낌 없어', score: {} },
      { emoji: '🌡', text: '뭔가 빨개지거나 따가워', score: { 민감: 3 } },
    ],
  },
  {
    label: '운명의 순간',
    question: '마음에 드는 사람 앞에서 갑자기 조명 밝아졌을 때',
    options: [
      { emoji: '🏜', text: '각질이랑 푸석함이 다 보일 것 같아', score: { 속건조: 3 } },
      { emoji: '🕳', text: '모공이랑 피지가 제일 먼저 눈에 띌 것 같아', score: { 유분: 3 } },
      { emoji: '🌋', text: '하필 이날 트러블 올라온 게 보일 것 같아', score: { 민감: 3 } },
      { emoji: '📉', text: '윤곽이 처져 보이거나 칙칙해 보일 것 같아', score: { 탄력: 3 } },
    ],
  },
  {
    label: '제품 반응',
    question: '스킨케어 다 바르고 30분 뒤 피부 상태는?',
    options: [
      { emoji: '💨', text: '이미 당기기 시작해, 수분이 다 날아간 느낌', score: { 속건조: 3 } },
      { emoji: '🛢', text: '번들거려서 기름종이 찾게 돼', score: { 유분: 3 } },
      { emoji: '✅', text: '그냥 평범하게 촉촉해', score: {} },
      { emoji: '🌡', text: '뭔가 올라오거나 붉어지기 시작해', score: { 민감: 3 } },
    ],
  },
  {
    label: '두피 상태',
    question: '요즘 머리 감고 다음날 아침은?',
    type: 'CROSSSELL_DATA',
    options: [
      { emoji: '🌵', text: '두피가 건조하고 가려워', crosssell: 'dry_scalp' },
      { emoji: '🛢', text: '기름이 올라와서 또 감아야 할 것 같아', crosssell: 'oily_scalp' },
      { emoji: '🌾', text: '머릿결이 푸석하고 끊어지는 것 같아', crosssell: 'damaged_hair' },
      { emoji: '👍', text: '딱히 불편한 거 없어', crosssell: null },
    ],
  },
  {
    label: '바디 케어',
    question: '샤워하고 바디로션 안 바르면?',
    type: 'CROSSSELL_DATA',
    options: [
      { emoji: '😖', text: '금방 당기고 가려워서 꼭 발라야 해', crosssell: 'body_basic' },
      { emoji: '🙆', text: '가끔 까먹어도 별로 불편하지 않아', crosssell: 'body_basic' },
      { emoji: '💅', text: '바디 케어는 꼼꼼하게 챙기는 편이야', crosssell: null },
    ],
  },
  {
    label: '피부 스트레스',
    question: '피부 때문에 가장 스트레스받는 순간은?',
    options: [
      { emoji: '☀️', text: '오후 되면 얼굴이 번들거리고 무너질 때', score: { 유분: 2 } },
      { emoji: '🎉', text: '중요한 날 갑자기 트러블 올라올 때', score: { 민감: 2 } },
      { emoji: '🪞', text: '거울 볼 때마다 탄력이 없어 보일 때', score: { 탄력: 3 } },
      { emoji: '❄️', text: '히터 켜면 피부가 바짝 마를 때', score: { 속건조: 2 } },
      { emoji: '🤷', text: '딱히 없는데 그냥 관리하고 싶어', score: {} },
    ],
  },
];

// ── Result theme / age copy / ingredients ─────────────────────

export interface TypeTheme {
  bg: string;
  border: string;
  accent: string;
  light: string;
}

export const TYPE_THEMES: Record<ResultTypeKey, TypeTheme> = {
  속건조유목민: { bg: '#EFF8FF', border: '#BFDBFE', accent: '#3B82F6', light: '#EFF8FF' },
  번들폭주형:   { bg: '#FFFBEB', border: '#FDE68A', accent: '#D97706', light: '#FFFBEB' },
  민감폭발형:   { bg: '#F0FDF4', border: '#BBF7D0', accent: '#3d7a5f', light: '#f0f7f3' },
  장벽붕괴형:   { bg: '#F0FDFA', border: '#99F6E4', accent: '#0D9488', light: '#F0FDFA' },
  수분중독형:   { bg: '#EFF6FF', border: '#BAE6FD', accent: '#0284C7', light: '#EFF6FF' },
  탄력저하형:   { bg: '#FFF1F2', border: '#FECDD3', accent: '#E11D48', light: '#FFF1F2' },
};

export const AGE_GROUP_LABEL: Record<AgeGroup, string> = {
  teen: '10대',
  twenties: '20대',
  thirties: '30대',
  forties: '40대 이상',
};

export const AGE_COPY: Record<ResultTypeKey, Record<AgeGroup, string>> = {
  속건조유목민: {
    teen:     '10대 피부는 수분 공급만 잘 해줘도 확 달라져',
    twenties: '20대 속건조는 지금 잡아야 나이 들어서 편해',
    thirties: '30대부터는 수분이랑 영양을 같이 챙겨야 해',
    forties:  '40대 이상은 수분 잠금이 핵심이야, 오일까지 함께',
  },
  번들폭주형: {
    teen:     '10대 지성은 과도한 세안이 오히려 피지를 늘려',
    twenties: '20대 번들거림은 수분 부족이 원인인 경우가 많아',
    thirties: '30대는 피지 잡으면서 노화도 같이 신경 써야 해',
    forties:  '40대는 피지보다 모공 케어에 더 집중해야 할 때야',
  },
  민감폭발형: {
    teen:     '10대 민감성은 최대한 단순하게, 자극 없이가 답이야',
    twenties: '20대 민감성은 장벽 강화가 근본적인 해결책이야',
    thirties: '30대는 진정하면서 초기 노화도 같이 잡아야 해',
    forties:  '40대는 얇아진 피부 장벽부터 다시 채워야 해',
  },
  장벽붕괴형: {
    teen:     '10대 장벽 붕괴는 잘못된 세안 습관이 원인일 수 있어',
    twenties: '20대는 지금 장벽 회복에만 집중하면 금방 나아져',
    thirties: '30대 장벽 붕괴는 회복하면서 영양도 같이 줘야 해',
    forties:  '40대는 장벽 회복과 탄력 케어를 동시에 해야 해',
  },
  수분중독형: {
    teen:     '10대는 수분 레이어링 습관만 잡아도 피부가 달라져',
    twenties: '20대 수분 중독형은 수분 잠금 마지막 단계가 핵심이야',
    thirties: '30대는 수분 잠금에 콜라겐까지 더해줄 때야',
    forties:  '40대는 수분이랑 유분을 같이 채워줘야 촉촉함이 유지돼',
  },
  탄력저하형: {
    teen:     '10대에 탄력 케어라니, 나중에 진짜 감사하게 될 거야',
    twenties: '20대부터 탄력 관리 시작하면 30대가 완전히 달라져',
    thirties: '30대는 지금이 탄력 케어 골든타임이야, 지금 시작해',
    forties:  '40대는 집중 리프팅 케어가 필요한 시점이야',
  },
};

export const KEY_INGREDIENTS: Record<ResultTypeKey, Record<AgeGroup, string[]>> = {
  속건조유목민: {
    teen:     ['히알루론산', '세라마이드', '알로에베라'],
    twenties: ['히알루론산', '판테놀', '글리세린'],
    thirties: ['히알루론산', '펩타이드', '나이아신아마이드'],
    forties:  ['히알루론산', '콜라겐', '스쿠알란'],
  },
  번들폭주형: {
    teen:     ['살리실산', '티트리', '나이아신아마이드'],
    twenties: ['BHA', 'AHA', '나이아신아마이드'],
    thirties: ['나이아신아마이드', '레티놀', 'AHA'],
    forties:  ['나이아신아마이드', '레티놀', '펩타이드'],
  },
  민감폭발형: {
    teen:     ['센텔라', '판테놀', '알로에베라'],
    twenties: ['센텔라', '마데카소사이드', '베타글루칸'],
    thirties: ['센텔라', '펩타이드', '아줄렌'],
    forties:  ['센텔라', '세라마이드', '스쿠알란'],
  },
  장벽붕괴형: {
    teen:     ['세라마이드', '판테놀', '마데카소사이드'],
    twenties: ['세라마이드', '콜레스테롤', '베타글루칸'],
    thirties: ['세라마이드', '펩타이드', '나이아신아마이드'],
    forties:  ['세라마이드', '레티놀', '스쿠알란'],
  },
  수분중독형: {
    teen:     ['히알루론산', '글리세린', '알란토인'],
    twenties: ['히알루론산', '판테놀', '폴리글루타민산'],
    thirties: ['히알루론산', '펩타이드', '마린콜라겐'],
    forties:  ['히알루론산', '콜라겐', '스쿠알란'],
  },
  탄력저하형: {
    teen:     ['나이아신아마이드', '비타민C', '펩타이드'],
    twenties: ['레티놀', '비타민C', '펩타이드'],
    thirties: ['레티놀', '콜라겐', 'EGF'],
    forties:  ['레티놀', '콜라겐', '엘라스틴'],
  },
};

// ── Result mapping ────────────────────────────────────────────

export type ScoreKey = '속건조' | '유분' | '민감' | '탄력';
export const SCORE_KEYS: ScoreKey[] = ['속건조', '유분', '민감', '탄력'];

export function getResultType(scores: Record<string, number>): ResultTypeKey {
  const dry = scores['속건조'] || 0;
  const oily = scores['유분'] || 0;
  const sensitive = scores['민감'] || 0;
  const elastic = scores['탄력'] || 0;

  // Exception combinations take priority over highest-score
  if (dry >= 6 && sensitive >= 6) return '장벽붕괴형';
  if (dry >= 9) return '수분중독형';

  // Highest score wins, with sensitive > oily > elastic > dry tiebreaker
  const max = Math.max(dry, oily, sensitive, elastic);
  if (max === 0) return '속건조유목민';
  if (sensitive === max) return '민감폭발형';
  if (oily === max) return '번들폭주형';
  if (elastic === max) return '탄력저하형';
  return '속건조유목민';
}

// ── Result copy ───────────────────────────────────────────────

export const RESULT_COPY: Record<ResultTypeKey, ResultCopy> = {
  속건조유목민: {
    emoji: '💧',
    name: '속건조 유목민',
    badge: '💧 속건조 유목민',
    headline: '당신 피부, 지금 목말라요',
    copy: [
      '피부가 보내는 SOS 신호',
      '당기고, 뜨고, 각질 일어나고',
      '근데 사실 이거 다 같은 이유야',
      '피부 속이 바짝 말라있는 거거든',
      '수분을 채우면 각질도 사라지고 메이크업도 훨씬 잘 먹혀',
    ],
    good: ['속까지 채워주는 세럼', '보습막 크림', '저자극 토너'],
    bad: ['알코올 토너', '강한 스크럽'],
    star: { male: '정해인', female: '아이브 레이' },
    productGradient: 'linear-gradient(135deg, #eff6ff, #cffafe)',
    videoGradient: 'linear-gradient(135deg, #dbeafe, #bfdbfe)',
    products: [
      { brand: 'COSRX', name: '어드밴스드 달팽이 96 뮤신 파워 에센스', emoji: '🐌', discount: '18%', price: '$22', original: '$27' },
      { brand: 'ROUND LAB', name: '독도 토너', emoji: '💧', discount: '15%', price: '$18', original: '$21' },
      { brand: 'ILLIYOON', name: '세라마이드 아토 크림', emoji: '🌿', discount: '22%', price: '$14', original: '$18' },
    ],
    videos: [
      { influencer: '@ploy.beauty', country: '🇹🇭 태국', caption: '건성 피부 아침 루틴 5분', duration: '0:52' },
      { influencer: '@aisha.kr', country: '🇰🇿 카자흐스탄', caption: '수분 폭발 K-뷰티 루틴', duration: '1:04' },
      { influencer: '@linh.korea', country: '🇻🇳 베트남', caption: '달팽이 에센스 실사용 후기', duration: '0:47' },
    ],
  },

  번들폭주형: {
    emoji: '✨',
    name: '번들 폭주형',
    badge: '✨ 번들 폭주형',
    headline: '낮 12시만 되면 얼굴이 반들반들하죠?',
    copy: [
      '아침에 세수하고 나왔는데 점심엔 이미 기름밭',
      '파우더 덧바르는 것도 한계가 있고',
      '근데 피지를 억지로 없애려 하면 피부가 더 기름을 만들어내거든',
      '오히려 수분을 채워주면 피지 분비가 줄어들기 시작해',
      '기름기 잡는 게 목표가 아니라 밸런스 잡는 게 목표야',
    ],
    good: ['가벼운 수분 세럼', '모공 토너', '약산성 폼클렌저'],
    bad: ['오일리치 크림', '과도한 세안'],
    star: { male: 'BTS 뷔', female: '수지' },
    productGradient: 'linear-gradient(135deg, #fefce8, #fef3c7)',
    videoGradient: 'linear-gradient(135deg, #fef3c7, #fde68a)',
    products: [
      { brand: 'SOME BY MI', name: 'AHA BHA PHA 30데이 토너', emoji: '✨', discount: '25%', price: '$15', original: '$20' },
      { brand: 'INNISFREE', name: '블랙티 유스 인핸싱 앰플', emoji: '🫖', discount: '18%', price: '$28', original: '$34' },
      { brand: 'COSRX', name: 'BHA 블랙헤드 파워 리퀴드', emoji: '🕳', discount: '20%', price: '$21', original: '$26' },
    ],
    videos: [
      { influencer: '@mint.kbeauty', country: '🇹🇭 태국', caption: '지성 피부 피지 케어 루틴', duration: '0:58' },
      { influencer: '@sora.kz', country: '🇰🇿 카자흐스탄', caption: '모공 관리 K-뷰티 루틴', duration: '1:12' },
      { influencer: '@hana.jpn', country: '🇯🇵 일본', caption: '번들거림 없애는 아침 루틴', duration: '0:44' },
    ],
  },

  민감폭발형: {
    emoji: '🌿',
    name: '민감 폭발형',
    badge: '🌿 민감 폭발형',
    headline: '피부가 마음에 안 들면 바로 티 내죠?',
    copy: [
      '새 제품 쓸 때마다 긴장되고',
      '조금만 자극 받아도 빨개지고',
      '트러블은 왜 항상 중요한 날에 올라오는 건지',
      '근데 이거 피부가 나쁜 게 아니야',
      '장벽만 잘 채워줘도 완전히 달라져',
    ],
    good: ['시카 성분', '무향 무색소', '약산성 클렌저'],
    bad: ['향 강한 제품', '물리적 스크럽'],
    star: { male: '하성운', female: '김성은' },
    productGradient: 'linear-gradient(135deg, #f0fdf4, #d1fae5)',
    videoGradient: 'linear-gradient(135deg, #dcfce7, #a7f3d0)',
    products: [
      { brand: 'SKIN1004', name: '마다가스카르 센텔라 앰플', emoji: '🌱', discount: '20%', price: '$12', original: '$15' },
      { brand: 'ANUA', name: '어성초 77 수분진정 토너', emoji: '🍃', discount: '15%', price: '$16', original: '$19' },
      { brand: 'PURITO', name: '센텔라 언센티드 선크림', emoji: '☀️', discount: '10%', price: '$19', original: '$21' },
    ],
    videos: [
      { influencer: '@ploy.beauty', country: '🇹🇭 태국', caption: '민감 피부 진정 루틴 60초', duration: '1:02' },
      { influencer: '@yuki.kr', country: '🇯🇵 일본', caption: '센텔라 루틴 솔직 후기', duration: '0:55' },
      { influencer: '@linh.korea', country: '🇻🇳 베트남', caption: '트러블 진정 K-뷰티 루틴', duration: '0:48' },
    ],
  },

  장벽붕괴형: {
    emoji: '🛡',
    name: '장벽 붕괴형',
    badge: '🛡 장벽 붕괴형',
    headline: '피부 장벽이 SOS를 보내고 있어요',
    copy: [
      '당기는데 트러블도 나고',
      '건성인지 민감성인지 구분도 안 가고',
      '뭘 발라도 뭔가 하나씩 이상한 느낌',
      '이건 피부 장벽이 많이 약해진 거야',
      '지금 당장 자극 줄이고 장벽 회복에만 집중하면 돼',
    ],
    good: ['세라마이드 크림', '무자극 클렌저', '시카 앰플'],
    bad: ['레티놀 고농도', '스크럽 제품'],
    star: { male: '하성운', female: '김성은' },
    productGradient: 'linear-gradient(135deg, #f0fdfa, #cffafe)',
    videoGradient: 'linear-gradient(135deg, #ccfbf1, #a5f3fc)',
    products: [
      { brand: 'ILLIYOON', name: '세라마이드 아토 크림', emoji: '🌿', discount: '22%', price: '$14', original: '$18' },
      { brand: 'SKIN1004', name: '마다가스카르 센텔라 앰플', emoji: '🌱', discount: '20%', price: '$12', original: '$15' },
      { brand: 'ROUND LAB', name: '독도 클렌저', emoji: '🫧', discount: '15%', price: '$16', original: '$19' },
    ],
    videos: [
      { influencer: '@aisha.kr', country: '🇰🇿 카자흐스탄', caption: '장벽 회복 미니멀 루틴', duration: '0:51' },
      { influencer: '@ploy.beauty', country: '🇹🇭 태국', caption: '피부 진정 3단계 루틴', duration: '0:44' },
      { influencer: '@yuki.kr', country: '🇯🇵 일본', caption: '민감 건성 K-뷰티 루틴', duration: '1:08' },
    ],
  },

  수분중독형: {
    emoji: '💦',
    name: '수분 중독형',
    badge: '💦 수분 중독형',
    headline: '촉촉함 없이는 못 사는 타입이죠?',
    copy: [
      '수분이 없으면 하루가 시작이 안 돼',
      '텍스처 하나에도 예민한 편이야',
      '보습 제품이 화장대에 제일 많은 타입',
      '근데 수분만 넣으면 금방 날아가는 게 문제야',
      '수분을 가두는 잠금 단계가 지금 네 루틴에 없는 거야',
    ],
    good: ['오일 밸런싱 세럼', '보습 잠금 크림', '수분 미스트'],
    bad: ['수분만 주는 제품', '오일 완전 배제'],
    star: { male: '정해인', female: '아이브 레이' },
    productGradient: 'linear-gradient(135deg, #f0f9ff, #dbeafe)',
    videoGradient: 'linear-gradient(135deg, #e0f2fe, #bfdbfe)',
    products: [
      { brand: 'LANEIGE', name: '워터뱅크 블루 히알루로닉 크림', emoji: '💦', discount: '20%', price: '$35', original: '$44' },
      { brand: 'TONYMOLY', name: '더 촉촉 히알루론산 앰플', emoji: '💧', discount: '18%', price: '$19', original: '$23' },
      { brand: 'KLAIRS', name: '자두 완두 미스트', emoji: '🌸', discount: '15%', price: '$16', original: '$19' },
    ],
    videos: [
      { influencer: '@mint.kbeauty', country: '🇹🇭 태국', caption: '수분 가득 K-뷰티 루틴', duration: '0:58' },
      { influencer: '@linh.korea', country: '🇻🇳 베트남', caption: '촉촉 유리 피부 루틴', duration: '1:01' },
      { influencer: '@hana.jpn', country: '🇯🇵 일본', caption: '보습 잠금 핵심 루틴', duration: '0:46' },
    ],
  },

  탄력저하형: {
    emoji: '💪',
    name: '탄력 저하형',
    badge: '💪 탄력 저하형',
    headline: '예전이랑 뭔가 다른 것 같은 느낌, 알죠?',
    copy: [
      '분명 예전엔 이런 라인 아니었는데',
      '아침에 일어나도 얼굴이 잘 안 돌아오고',
      '피부가 뭔가 무거워진 느낌',
      '탄력은 한 번 무너지면 되돌리는 게 오래 걸려',
      '근데 지금 시작하면 달라져, 진짜로',
    ],
    good: ['콜라겐 앰플', '리프팅 크림', '레티놀 세럼'],
    bad: ['묽은 수분제품만', '선크림 안 바르기'],
    star: { male: '이정재', female: '고현정' },
    productGradient: 'linear-gradient(135deg, #fff1f2, #fce7f3)',
    videoGradient: 'linear-gradient(135deg, #ffe4e6, #fbcfe8)',
    products: [
      { brand: 'MEDI-PEEL', name: '레티놀 콜라겐 앰플', emoji: '💪', discount: '28%', price: '$35', original: '$49' },
      { brand: 'SHANGPREE', name: '골드 프리미엄 마스크', emoji: '✨', discount: '22%', price: '$45', original: '$58' },
      { brand: 'SULWHASOO', name: '퍼스트 케어 액티베이팅 세럼', emoji: '🌸', discount: '15%', price: '$68', original: '$80' },
    ],
    videos: [
      { influencer: '@aisha.kr', country: '🇰🇿 카자흐스탄', caption: '안티에이징 K-뷰티 루틴', duration: '1:08' },
      { influencer: '@hana.jpn', country: '🇯🇵 일본', caption: '탄력 케어 아침 루틴', duration: '0:55' },
      { influencer: '@mint.kbeauty', country: '🇹🇭 태국', caption: '콜라겐 제품 실사용 후기', duration: '0:49' },
    ],
  },
};

// ── Crosssell copy ────────────────────────────────────────────

export const CROSSSELL_COPY: Record<string, CrosssellCopyItem> = {
  dry_scalp: { emoji: '🌵', title: '두피도 건조하다고 하셨죠?', sub: '두피 수분 케어 제품 추천해요' },
  oily_scalp: { emoji: '🛢', title: '두피 기름이 고민이라고 하셨죠?', sub: '지성 두피 전용 제품이에요' },
  damaged_hair: { emoji: '🌾', title: '머릿결 손상이 고민이라고 하셨죠?', sub: '손상모 집중 케어 추천이에요' },
  body_basic: { emoji: '🧴', title: '바디 케어 시작해보실래요?', sub: '매일 1분으로 달라지는 루틴이에요' },
};

export const CROSSSELL_PRODUCTS: Record<string, { brand: string; name: string; emoji: string; price: string }[]> = {
  dry_scalp: [
    { brand: 'LADOR', name: '두피 히알루론 미스트', emoji: '💧', price: '$15' },
    { brand: 'AROMATICA', name: '로즈마리 두피 토닉', emoji: '🌿', price: '$18' },
  ],
  oily_scalp: [
    { brand: 'LADOR', name: '티트리 두피 스케일러', emoji: '🌱', price: '$14' },
    { brand: 'AROMATICA', name: '티트리 샴푸', emoji: '🫧', price: '$16' },
  ],
  damaged_hair: [
    { brand: 'LADOR', name: '단백질 헤어 트리트먼트', emoji: '✨', price: '$12' },
    { brand: 'MISE EN SCENE', name: '퍼펙트 세럼', emoji: '💛', price: '$10' },
  ],
  body_basic: [
    { brand: 'ILLIYOON', name: '세라마이드 바디 로션', emoji: '🧴', price: '$14' },
    { brand: 'ROUND LAB', name: '독도 바디워시', emoji: '🫧', price: '$12' },
  ],
};
