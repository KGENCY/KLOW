// ── Types ─────────────────────────────────────────────────────

import type { AgeGroup } from '../../lib/klowUserState';
import type { Translatable } from '../../lib/i18n';
export type { AgeGroup };

export interface QuizOption {
  emoji: string;
  text: Translatable;
  score?: Record<string, number>;
  crosssell?: string | null;
}

export interface QuizQuestion {
  label: Translatable;
  question: Translatable;
  type?: 'CROSSSELL_DATA' | 'AGE_DATA';
  options: QuizOption[];
}

export const AGE_GROUP_BY_INDEX: AgeGroup[] = ['teen', 'twenties', 'thirties', 'forties'];

export interface ResultProduct {
  id: string;
  brand: string;
  name: Translatable;
  emoji: string;
  discount: string;
  price: string;
  original: string;
}

export interface ResultVideo {
  influencer: string;
  country: Translatable;
  caption: Translatable;
  duration: string;
}

export interface ResultCopy {
  emoji: string;
  name: Translatable;
  headline: Translatable;
  copy: Translatable[];
  good: Translatable[];
  bad: Translatable[];
  star: { male: string; female: string };
  products: ResultProduct[];
  videos: ResultVideo[];
}

export interface CrosssellProduct {
  id: string;
  brand: string;
  name: Translatable;
  emoji: string;
  price: string;
}

export interface CrosssellCopyItem {
  emoji: string;
  title: Translatable;
  sub: Translatable;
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
    label: { ko: '기본 정보', en: 'Basic info' },
    question: { ko: '몇 살대예요?', en: "What's your age group?" },
    type: 'AGE_DATA',
    options: [
      { emoji: '🌱', text: { ko: '10대', en: 'Teens' }, score: {} },
      { emoji: '✨', text: { ko: '20대', en: '20s' }, score: {} },
      { emoji: '🌿', text: { ko: '30대', en: '30s' }, score: {} },
      { emoji: '💪', text: { ko: '40대 이상', en: '40s and up' }, score: {} },
    ],
  },
  {
    label: { ko: '아침 첫 느낌', en: 'First morning feel' },
    question: { ko: '아침에 눈 떴을 때 피부 첫 느낌은?', en: 'How does your skin feel the moment you wake up?' },
    options: [
      { emoji: '😣', text: { ko: '뭔가 당기고 불편해, 빨리 뭐라도 발라야 할 것 같아', en: 'Tight and uncomfortable — I need to put something on, fast' }, score: { 속건조: 3 } },
      { emoji: '😅', text: { ko: '얼굴이 이미 번들거리는 느낌', en: 'My face is already shining' }, score: { 유분: 3 } },
      { emoji: '😌', text: { ko: '그냥 괜찮은 것 같아', en: 'Seems fine, nothing unusual' }, score: {} },
      { emoji: '😰', text: { ko: '뭔가 올라온 것 같아, 손이 먼저 가', en: 'Something is breaking out — my hand goes straight to it' }, score: { 민감: 3 } },
    ],
  },
  {
    label: { ko: '세안 후 첫 느낌', en: 'After cleansing' },
    question: { ko: '세수하고 타월로 물기 닦는 순간 느낌은?', en: 'Right after you towel-dry your face?' },
    options: [
      { emoji: '😣', text: { ko: '닦자마자 당기기 시작해', en: 'It tightens the second I dry it' }, score: { 속건조: 3 } },
      { emoji: '😅', text: { ko: '닦았는데 금방 또 번들거려', en: 'Dried off and already oily again' }, score: { 유분: 3 } },
      { emoji: '😌', text: { ko: '그냥 보통, 별 느낌 없어', en: 'Pretty normal, nothing special' }, score: {} },
      { emoji: '🌡', text: { ko: '뭔가 빨개지거나 따가워', en: 'It turns red or stings' }, score: { 민감: 3 } },
    ],
  },
  {
    label: { ko: '운명의 순간', en: 'The moment of truth' },
    question: { ko: '마음에 드는 사람 앞에서 갑자기 조명 밝아졌을 때', en: 'The lights suddenly brighten in front of someone you like…' },
    options: [
      { emoji: '🏜', text: { ko: '각질이랑 푸석함이 다 보일 것 같아', en: 'My flakiness and dullness would show' }, score: { 속건조: 3 } },
      { emoji: '🕳', text: { ko: '모공이랑 피지가 제일 먼저 눈에 띌 것 같아', en: 'Pores and oil would stand out first' }, score: { 유분: 3 } },
      { emoji: '🌋', text: { ko: '하필 이날 트러블 올라온 게 보일 것 같아', en: 'Of course a breakout shows up today' }, score: { 민감: 3 } },
      { emoji: '📉', text: { ko: '윤곽이 처져 보이거나 칙칙해 보일 것 같아', en: 'My jawline would look saggy or dull' }, score: { 탄력: 3 } },
    ],
  },
  {
    label: { ko: '제품 반응', en: 'After skincare' },
    question: { ko: '스킨케어 다 바르고 30분 뒤 피부 상태는?', en: '30 minutes after finishing your skincare, your skin is…' },
    options: [
      { emoji: '💨', text: { ko: '이미 당기기 시작해, 수분이 다 날아간 느낌', en: 'Already tight — all the moisture is gone' }, score: { 속건조: 3 } },
      { emoji: '🛢', text: { ko: '번들거려서 기름종이 찾게 돼', en: 'Oily enough I reach for blotting paper' }, score: { 유분: 3 } },
      { emoji: '✅', text: { ko: '그냥 평범하게 촉촉해', en: 'Just comfortably dewy' }, score: {} },
      { emoji: '🌡', text: { ko: '뭔가 올라오거나 붉어지기 시작해', en: 'Something bumps up or gets red' }, score: { 민감: 3 } },
    ],
  },
  {
    label: { ko: '두피 상태', en: 'Scalp check' },
    question: { ko: '요즘 머리 감고 다음날 아침은?', en: 'Morning after you shampoo?' },
    type: 'CROSSSELL_DATA',
    options: [
      { emoji: '🌵', text: { ko: '두피가 건조하고 가려워', en: 'Scalp feels dry and itchy' }, crosssell: 'dry_scalp' },
      { emoji: '🛢', text: { ko: '기름이 올라와서 또 감아야 할 것 같아', en: 'So oily I need to wash again' }, crosssell: 'oily_scalp' },
      { emoji: '🌾', text: { ko: '머릿결이 푸석하고 끊어지는 것 같아', en: 'Hair feels dry and breaks' }, crosssell: 'damaged_hair' },
      { emoji: '👍', text: { ko: '딱히 불편한 거 없어', en: 'Nothing uncomfortable' }, crosssell: null },
    ],
  },
  {
    label: { ko: '바디 케어', en: 'Body care' },
    question: { ko: '샤워하고 바디로션 안 바르면?', en: 'If you skip body lotion after a shower?' },
    type: 'CROSSSELL_DATA',
    options: [
      { emoji: '😖', text: { ko: '금방 당기고 가려워서 꼭 발라야 해', en: 'Gets tight and itchy fast — I have to apply it' }, crosssell: 'body_basic' },
      { emoji: '🙆', text: { ko: '가끔 까먹어도 별로 불편하지 않아', en: 'If I forget sometimes, no big deal' }, crosssell: 'body_basic' },
      { emoji: '💅', text: { ko: '바디 케어는 꼼꼼하게 챙기는 편이야', en: 'I stay on top of body care' }, crosssell: null },
    ],
  },
  {
    label: { ko: '피부 스트레스', en: 'Skin stress' },
    question: { ko: '피부 때문에 가장 스트레스받는 순간은?', en: 'When does your skin stress you out most?' },
    options: [
      { emoji: '☀️', text: { ko: '오후 되면 얼굴이 번들거리고 무너질 때', en: 'When my face breaks down and shines by afternoon' }, score: { 유분: 2 } },
      { emoji: '🎉', text: { ko: '중요한 날 갑자기 트러블 올라올 때', en: 'When a breakout shows up on an important day' }, score: { 민감: 2 } },
      { emoji: '🪞', text: { ko: '거울 볼 때마다 탄력이 없어 보일 때', en: 'When the mirror shows me no firmness' }, score: { 탄력: 3 } },
      { emoji: '❄️', text: { ko: '히터 켜면 피부가 바짝 마를 때', en: 'When the heater dries me right out' }, score: { 속건조: 2 } },
      { emoji: '🤷', text: { ko: '딱히 없는데 그냥 관리하고 싶어', en: 'Nothing specific — I just want to take care of it' }, score: {} },
    ],
  },
];

// ── Result theme (unified muted purple) ───────────────────────

export interface TypeTheme {
  bg: string;
  border: string;
  accent: string;
  light: string;
  softGradient: string;
}

const PURPLE_THEME: TypeTheme = {
  bg: '#FAF8FF',
  border: '#E8DEF8',
  accent: '#7C3AED',
  light: '#F3EEFF',
  softGradient: 'linear-gradient(160deg, #F3EEFF 0%, #E8DEF8 100%)',
};

export const TYPE_THEMES: Record<ResultTypeKey, TypeTheme> = {
  속건조유목민: PURPLE_THEME,
  번들폭주형: PURPLE_THEME,
  민감폭발형: PURPLE_THEME,
  장벽붕괴형: PURPLE_THEME,
  수분중독형: PURPLE_THEME,
  탄력저하형: PURPLE_THEME,
};

export const AGE_GROUP_LABEL: Record<AgeGroup, Translatable> = {
  teen: { ko: '10대', en: 'Teens' },
  twenties: { ko: '20대', en: '20s' },
  thirties: { ko: '30대', en: '30s' },
  forties: { ko: '40대 이상', en: '40s+' },
};

export const AGE_COPY: Record<ResultTypeKey, Record<AgeGroup, Translatable>> = {
  속건조유목민: {
    teen: { ko: '10대 피부는 수분 공급만 잘 해줘도 확 달라져', en: 'In your teens, consistent hydration alone changes everything' },
    twenties: { ko: '20대 속건조는 지금 잡아야 나이 들어서 편해', en: 'Fixing inner dryness in your 20s pays off forever' },
    thirties: { ko: '30대부터는 수분이랑 영양을 같이 챙겨야 해', en: 'From your 30s, pair hydration with nourishment' },
    forties: { ko: '40대 이상은 수분 잠금이 핵심이야, 오일까지 함께', en: 'In your 40s+, locking moisture in — with oil — is key' },
  },
  번들폭주형: {
    teen: { ko: '10대 지성은 과도한 세안이 오히려 피지를 늘려', en: 'Teen oily skin: over-washing makes it worse' },
    twenties: { ko: '20대 번들거림은 수분 부족이 원인인 경우가 많아', en: '20s shine is often a sign of dehydration' },
    thirties: { ko: '30대는 피지 잡으면서 노화도 같이 신경 써야 해', en: 'In your 30s, control oil while easing into anti-aging' },
    forties: { ko: '40대는 피지보다 모공 케어에 더 집중해야 할 때야', en: 'In your 40s, pore care matters more than sebum control' },
  },
  민감폭발형: {
    teen: { ko: '10대 민감성은 최대한 단순하게, 자극 없이가 답이야', en: 'Teen sensitive skin needs the simplest, gentlest routine' },
    twenties: { ko: '20대 민감성은 장벽 강화가 근본적인 해결책이야', en: '20s sensitivity: strengthening the barrier is the real fix' },
    thirties: { ko: '30대는 진정하면서 초기 노화도 같이 잡아야 해', en: 'In your 30s, soothe while catching early aging signs' },
    forties: { ko: '40대는 얇아진 피부 장벽부터 다시 채워야 해', en: 'In your 40s, rebuild the thinning barrier first' },
  },
  장벽붕괴형: {
    teen: { ko: '10대 장벽 붕괴는 잘못된 세안 습관이 원인일 수 있어', en: 'Teen barrier damage often traces back to wrong cleansing habits' },
    twenties: { ko: '20대는 지금 장벽 회복에만 집중하면 금방 나아져', en: 'In your 20s, focus only on barrier repair — it bounces back fast' },
    thirties: { ko: '30대 장벽 붕괴는 회복하면서 영양도 같이 줘야 해', en: 'In your 30s, repair the barrier and nourish at once' },
    forties: { ko: '40대는 장벽 회복과 탄력 케어를 동시에 해야 해', en: 'In your 40s, repair and firming have to happen together' },
  },
  수분중독형: {
    teen: { ko: '10대는 수분 레이어링 습관만 잡아도 피부가 달라져', en: 'Just learning to layer hydration changes teen skin fast' },
    twenties: { ko: '20대 수분 중독형은 수분 잠금 마지막 단계가 핵심이야', en: 'A proper lock-in step is the secret for 20s moisture junkies' },
    thirties: { ko: '30대는 수분 잠금에 콜라겐까지 더해줄 때야', en: 'In your 30s, add collagen on top of the moisture lock' },
    forties: { ko: '40대는 수분이랑 유분을 같이 채워줘야 촉촉함이 유지돼', en: 'In your 40s, moisture and oils together keep dewiness lasting' },
  },
  탄력저하형: {
    teen: { ko: '10대에 탄력 케어라니, 나중에 진짜 감사하게 될 거야', en: 'Firming care as a teen — your future self will thank you' },
    twenties: { ko: '20대부터 탄력 관리 시작하면 30대가 완전히 달라져', en: 'Starting in your 20s completely changes your 30s' },
    thirties: { ko: '30대는 지금이 탄력 케어 골든타임이야, 지금 시작해', en: "Your 30s are firming's golden hour — start now" },
    forties: { ko: '40대는 집중 리프팅 케어가 필요한 시점이야', en: 'Your 40s call for focused lifting care' },
  },
};

export const KEY_INGREDIENTS: Record<ResultTypeKey, Record<AgeGroup, Translatable[]>> = {
  속건조유목민: {
    teen: [{ ko: '히알루론산', en: 'Hyaluronic Acid' }, { ko: '세라마이드', en: 'Ceramide' }, { ko: '알로에베라', en: 'Aloe Vera' }],
    twenties: [{ ko: '히알루론산', en: 'Hyaluronic Acid' }, { ko: '판테놀', en: 'Panthenol' }, { ko: '글리세린', en: 'Glycerin' }],
    thirties: [{ ko: '히알루론산', en: 'Hyaluronic Acid' }, { ko: '펩타이드', en: 'Peptide' }, { ko: '나이아신아마이드', en: 'Niacinamide' }],
    forties: [{ ko: '히알루론산', en: 'Hyaluronic Acid' }, { ko: '콜라겐', en: 'Collagen' }, { ko: '스쿠알란', en: 'Squalane' }],
  },
  번들폭주형: {
    teen: [{ ko: '살리실산', en: 'Salicylic Acid' }, { ko: '티트리', en: 'Tea Tree' }, { ko: '나이아신아마이드', en: 'Niacinamide' }],
    twenties: [{ ko: 'BHA', en: 'BHA' }, { ko: 'AHA', en: 'AHA' }, { ko: '나이아신아마이드', en: 'Niacinamide' }],
    thirties: [{ ko: '나이아신아마이드', en: 'Niacinamide' }, { ko: '레티놀', en: 'Retinol' }, { ko: 'AHA', en: 'AHA' }],
    forties: [{ ko: '나이아신아마이드', en: 'Niacinamide' }, { ko: '레티놀', en: 'Retinol' }, { ko: '펩타이드', en: 'Peptide' }],
  },
  민감폭발형: {
    teen: [{ ko: '센텔라', en: 'Centella' }, { ko: '판테놀', en: 'Panthenol' }, { ko: '알로에베라', en: 'Aloe Vera' }],
    twenties: [{ ko: '센텔라', en: 'Centella' }, { ko: '마데카소사이드', en: 'Madecassoside' }, { ko: '베타글루칸', en: 'Beta-glucan' }],
    thirties: [{ ko: '센텔라', en: 'Centella' }, { ko: '펩타이드', en: 'Peptide' }, { ko: '아줄렌', en: 'Azulene' }],
    forties: [{ ko: '센텔라', en: 'Centella' }, { ko: '세라마이드', en: 'Ceramide' }, { ko: '스쿠알란', en: 'Squalane' }],
  },
  장벽붕괴형: {
    teen: [{ ko: '세라마이드', en: 'Ceramide' }, { ko: '판테놀', en: 'Panthenol' }, { ko: '마데카소사이드', en: 'Madecassoside' }],
    twenties: [{ ko: '세라마이드', en: 'Ceramide' }, { ko: '콜레스테롤', en: 'Cholesterol' }, { ko: '베타글루칸', en: 'Beta-glucan' }],
    thirties: [{ ko: '세라마이드', en: 'Ceramide' }, { ko: '펩타이드', en: 'Peptide' }, { ko: '나이아신아마이드', en: 'Niacinamide' }],
    forties: [{ ko: '세라마이드', en: 'Ceramide' }, { ko: '레티놀', en: 'Retinol' }, { ko: '스쿠알란', en: 'Squalane' }],
  },
  수분중독형: {
    teen: [{ ko: '히알루론산', en: 'Hyaluronic Acid' }, { ko: '글리세린', en: 'Glycerin' }, { ko: '알란토인', en: 'Allantoin' }],
    twenties: [{ ko: '히알루론산', en: 'Hyaluronic Acid' }, { ko: '판테놀', en: 'Panthenol' }, { ko: '폴리글루타민산', en: 'Polyglutamic Acid' }],
    thirties: [{ ko: '히알루론산', en: 'Hyaluronic Acid' }, { ko: '펩타이드', en: 'Peptide' }, { ko: '마린콜라겐', en: 'Marine Collagen' }],
    forties: [{ ko: '히알루론산', en: 'Hyaluronic Acid' }, { ko: '콜라겐', en: 'Collagen' }, { ko: '스쿠알란', en: 'Squalane' }],
  },
  탄력저하형: {
    teen: [{ ko: '나이아신아마이드', en: 'Niacinamide' }, { ko: '비타민C', en: 'Vitamin C' }, { ko: '펩타이드', en: 'Peptide' }],
    twenties: [{ ko: '레티놀', en: 'Retinol' }, { ko: '비타민C', en: 'Vitamin C' }, { ko: '펩타이드', en: 'Peptide' }],
    thirties: [{ ko: '레티놀', en: 'Retinol' }, { ko: '콜라겐', en: 'Collagen' }, { ko: 'EGF', en: 'EGF' }],
    forties: [{ ko: '레티놀', en: 'Retinol' }, { ko: '콜라겐', en: 'Collagen' }, { ko: '엘라스틴', en: 'Elastin' }],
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

  if (dry >= 6 && sensitive >= 6) return '장벽붕괴형';
  if (dry >= 9) return '수분중독형';

  const max = Math.max(dry, oily, sensitive, elastic);
  if (max === 0) return '속건조유목민';
  if (sensitive === max) return '민감폭발형';
  if (oily === max) return '번들폭주형';
  if (elastic === max) return '탄력저하형';
  return '속건조유목민';
}

// ── Result copy ───────────────────────────────────────────────

const TH: Translatable = { ko: '태국', en: 'Thailand' };
const KZ: Translatable = { ko: '카자흐스탄', en: 'Kazakhstan' };
const VN: Translatable = { ko: '베트남', en: 'Vietnam' };
const JP: Translatable = { ko: '일본', en: 'Japan' };

export const RESULT_COPY: Record<ResultTypeKey, ResultCopy> = {
  속건조유목민: {
    emoji: '💧',
    name: { ko: '속건조 유목민', en: 'Inner-Dry Nomad' },
    headline: { ko: '당신 피부, 지금 목말라요', en: 'Your skin is thirsty right now' },
    copy: [
      { ko: '피부가 보내는 SOS 신호', en: "It's your skin sending an SOS" },
      { ko: '당기고, 뜨고, 각질 일어나고', en: 'Tight, flaky, patchy' },
      { ko: '근데 사실 이거 다 같은 이유야', en: 'All with one cause' },
      { ko: '피부 속이 바짝 말라있는 거거든', en: "You're bone dry underneath" },
      { ko: '수분을 채우면 각질도 사라지고 메이크업도 훨씬 잘 먹혀', en: 'Refill the water and flakiness — plus patchy makeup — disappears' },
    ],
    good: [
      { ko: '속까지 채워주는 세럼', en: 'Deep-hydration serum' },
      { ko: '보습막 크림', en: 'Moisture-seal cream' },
      { ko: '저자극 토너', en: 'Gentle toner' },
    ],
    bad: [
      { ko: '알코올 토너', en: 'Alcohol toner' },
      { ko: '강한 스크럽', en: 'Harsh scrubs' },
    ],
    star: { male: '정해인', female: '아이브 레이' },
    products: [
      { id: 'dsc-cosrx-snail', brand: 'COSRX', name: { ko: '어드밴스드 달팽이 96 뮤신 파워 에센스', en: 'Advanced Snail 96 Mucin Power Essence' }, emoji: '🐌', discount: '18%', price: '$22', original: '$27' },
      { id: 'dsc-roundlab-dokdo', brand: 'ROUND LAB', name: { ko: '독도 토너', en: '1025 Dokdo Toner' }, emoji: '💧', discount: '15%', price: '$18', original: '$21' },
      { id: 'dsc-illiyoon-cream', brand: 'ILLIYOON', name: { ko: '세라마이드 아토 크림', en: 'Ceramide Ato Cream' }, emoji: '🌿', discount: '22%', price: '$14', original: '$18' },
    ],
    videos: [
      { influencer: '@ploy.beauty', country: TH, caption: { ko: '건성 피부 아침 루틴 5분', en: 'Dry-skin 5-min morning routine' }, duration: '0:52' },
      { influencer: '@aisha.kr', country: KZ, caption: { ko: '수분 폭발 K-뷰티 루틴', en: 'Hydration-bomb K-beauty routine' }, duration: '1:04' },
      { influencer: '@linh.korea', country: VN, caption: { ko: '달팽이 에센스 실사용 후기', en: 'Snail essence real review' }, duration: '0:47' },
    ],
  },

  번들폭주형: {
    emoji: '✨',
    name: { ko: '번들 폭주형', en: 'Shine Overload' },
    headline: { ko: '낮 12시만 되면 얼굴이 반들반들하죠?', en: 'By noon your face is shining, right?' },
    copy: [
      { ko: '아침에 세수하고 나왔는데 점심엔 이미 기름밭', en: 'Washed up in the morning, slicked by lunch' },
      { ko: '파우더 덧바르는 것도 한계가 있고', en: "Setting powder can only do so much" },
      { ko: '근데 피지를 억지로 없애려 하면 피부가 더 기름을 만들어내거든', en: 'Strip sebum and your skin produces even more' },
      { ko: '오히려 수분을 채워주면 피지 분비가 줄어들기 시작해', en: 'Feed it water and oil production actually drops' },
      { ko: '기름기 잡는 게 목표가 아니라 밸런스 잡는 게 목표야', en: 'The goal is balance, not dryness' },
    ],
    good: [
      { ko: '가벼운 수분 세럼', en: 'Lightweight hydrating serum' },
      { ko: '모공 토너', en: 'Pore toner' },
      { ko: '약산성 폼클렌저', en: 'Low-pH foam cleanser' },
    ],
    bad: [
      { ko: '오일리치 크림', en: 'Oil-rich cream' },
      { ko: '과도한 세안', en: 'Over-washing' },
    ],
    star: { male: 'BTS V', female: 'Suzy' },
    products: [
      { id: 'dsc-somebymi-aha', brand: 'SOME BY MI', name: { ko: 'AHA BHA PHA 30데이 토너', en: 'AHA BHA PHA 30 Days Miracle Toner' }, emoji: '✨', discount: '25%', price: '$15', original: '$20' },
      { id: 'dsc-innisfree-blacktea', brand: 'INNISFREE', name: { ko: '블랙티 유스 인핸싱 앰플', en: 'Black Tea Youth Enhancing Ampoule' }, emoji: '🫖', discount: '18%', price: '$28', original: '$34' },
      { id: 'dsc-cosrx-bha', brand: 'COSRX', name: { ko: 'BHA 블랙헤드 파워 리퀴드', en: 'BHA Blackhead Power Liquid' }, emoji: '🕳', discount: '20%', price: '$21', original: '$26' },
    ],
    videos: [
      { influencer: '@mint.kbeauty', country: TH, caption: { ko: '지성 피부 피지 케어 루틴', en: 'Oily-skin sebum-control routine' }, duration: '0:58' },
      { influencer: '@sora.kz', country: KZ, caption: { ko: '모공 관리 K-뷰티 루틴', en: 'Pore-care K-beauty routine' }, duration: '1:12' },
      { influencer: '@hana.jpn', country: JP, caption: { ko: '번들거림 없애는 아침 루틴', en: 'No-shine morning routine' }, duration: '0:44' },
    ],
  },

  민감폭발형: {
    emoji: '🌿',
    name: { ko: '민감 폭발형', en: 'Sensitive Flare' },
    headline: { ko: '피부가 마음에 안 들면 바로 티 내죠?', en: 'Your skin tells on you the moment it is unhappy' },
    copy: [
      { ko: '새 제품 쓸 때마다 긴장되고', en: 'Every new product makes you nervous' },
      { ko: '조금만 자극 받아도 빨개지고', en: 'The tiniest trigger turns you red' },
      { ko: '트러블은 왜 항상 중요한 날에 올라오는 건지', en: 'And breakouts always pick the worst day' },
      { ko: '근데 이거 피부가 나쁜 게 아니야', en: "But this isn't bad skin" },
      { ko: '장벽만 잘 채워줘도 완전히 달라져', en: 'Rebuild the barrier and it completely changes' },
    ],
    good: [
      { ko: '시카 성분', en: 'Cica ingredients' },
      { ko: '무향 무색소', en: 'Fragrance-free, dye-free' },
      { ko: '약산성 클렌저', en: 'Low-pH cleanser' },
    ],
    bad: [
      { ko: '향 강한 제품', en: 'Heavily fragranced products' },
      { ko: '물리적 스크럽', en: 'Physical scrubs' },
    ],
    star: { male: '하성운', female: '김성은' },
    products: [
      { id: 'dsc-skin1004-centella', brand: 'SKIN1004', name: { ko: '마다가스카르 센텔라 앰플', en: 'Madagascar Centella Ampoule' }, emoji: '🌱', discount: '20%', price: '$12', original: '$15' },
      { id: 'dsc-anua-heartleaf', brand: 'ANUA', name: { ko: '어성초 77 수분진정 토너', en: 'Heartleaf 77 Soothing Toner' }, emoji: '🍃', discount: '15%', price: '$16', original: '$19' },
      { id: 'dsc-purito-suncream', brand: 'PURITO', name: { ko: '센텔라 언센티드 선크림', en: 'Centella Unscented Sunscreen' }, emoji: '☀️', discount: '10%', price: '$19', original: '$21' },
    ],
    videos: [
      { influencer: '@ploy.beauty', country: TH, caption: { ko: '민감 피부 진정 루틴 60초', en: '60-sec sensitive skin calming routine' }, duration: '1:02' },
      { influencer: '@yuki.kr', country: JP, caption: { ko: '센텔라 루틴 솔직 후기', en: 'Honest centella routine review' }, duration: '0:55' },
      { influencer: '@linh.korea', country: VN, caption: { ko: '트러블 진정 K-뷰티 루틴', en: 'Breakout-calming K-beauty routine' }, duration: '0:48' },
    ],
  },

  장벽붕괴형: {
    emoji: '🛡',
    name: { ko: '장벽 붕괴형', en: 'Broken Barrier' },
    headline: { ko: '피부 장벽이 SOS를 보내고 있어요', en: 'Your skin barrier is calling for help' },
    copy: [
      { ko: '당기는데 트러블도 나고', en: 'Tight, yet breaking out' },
      { ko: '건성인지 민감성인지 구분도 안 가고', en: "You can't tell if it's dry or sensitive" },
      { ko: '뭘 발라도 뭔가 하나씩 이상한 느낌', en: 'Everything you try feels slightly off' },
      { ko: '이건 피부 장벽이 많이 약해진 거야', en: 'Your barrier is seriously weakened' },
      { ko: '지금 당장 자극 줄이고 장벽 회복에만 집중하면 돼', en: 'Cut irritants now and focus on repair — nothing else' },
    ],
    good: [
      { ko: '세라마이드 크림', en: 'Ceramide cream' },
      { ko: '무자극 클렌저', en: 'Gentle cleanser' },
      { ko: '시카 앰플', en: 'Cica ampoule' },
    ],
    bad: [
      { ko: '레티놀 고농도', en: 'High-strength retinol' },
      { ko: '스크럽 제품', en: 'Scrub products' },
    ],
    star: { male: '하성운', female: '김성은' },
    products: [
      { id: 'dsc-illiyoon-cream', brand: 'ILLIYOON', name: { ko: '세라마이드 아토 크림', en: 'Ceramide Ato Cream' }, emoji: '🌿', discount: '22%', price: '$14', original: '$18' },
      { id: 'dsc-skin1004-centella', brand: 'SKIN1004', name: { ko: '마다가스카르 센텔라 앰플', en: 'Madagascar Centella Ampoule' }, emoji: '🌱', discount: '20%', price: '$12', original: '$15' },
      { id: 'dsc-roundlab-cleanser', brand: 'ROUND LAB', name: { ko: '독도 클렌저', en: '1025 Dokdo Cleanser' }, emoji: '🫧', discount: '15%', price: '$16', original: '$19' },
    ],
    videos: [
      { influencer: '@aisha.kr', country: KZ, caption: { ko: '장벽 회복 미니멀 루틴', en: 'Minimal barrier-repair routine' }, duration: '0:51' },
      { influencer: '@ploy.beauty', country: TH, caption: { ko: '피부 진정 3단계 루틴', en: '3-step skin-calming routine' }, duration: '0:44' },
      { influencer: '@yuki.kr', country: JP, caption: { ko: '민감 건성 K-뷰티 루틴', en: 'Sensitive-dry K-beauty routine' }, duration: '1:08' },
    ],
  },

  수분중독형: {
    emoji: '💦',
    name: { ko: '수분 중독형', en: 'Moisture Junkie' },
    headline: { ko: '촉촉함 없이는 못 사는 타입이죠?', en: 'You literally cannot live without dewy skin' },
    copy: [
      { ko: '수분이 없으면 하루가 시작이 안 돼', en: "The day doesn't start without hydration" },
      { ko: '텍스처 하나에도 예민한 편이야', en: "You're picky about textures" },
      { ko: '보습 제품이 화장대에 제일 많은 타입', en: 'Your shelf is mostly hydrators' },
      { ko: '근데 수분만 넣으면 금방 날아가는 게 문제야', en: 'But only adding water means it evaporates fast' },
      { ko: '수분을 가두는 잠금 단계가 지금 네 루틴에 없는 거야', en: 'Your routine is missing the lock-in step' },
    ],
    good: [
      { ko: '오일 밸런싱 세럼', en: 'Oil-balancing serum' },
      { ko: '보습 잠금 크림', en: 'Moisture-lock cream' },
      { ko: '수분 미스트', en: 'Hydrating mist' },
    ],
    bad: [
      { ko: '수분만 주는 제품', en: 'Water-only products' },
      { ko: '오일 완전 배제', en: 'Zero-oil routines' },
    ],
    star: { male: '정해인', female: '아이브 레이' },
    products: [
      { id: 'dsc-laneige-waterbank', brand: 'LANEIGE', name: { ko: '워터뱅크 블루 히알루로닉 크림', en: 'Water Bank Blue Hyaluronic Cream' }, emoji: '💦', discount: '20%', price: '$35', original: '$44' },
      { id: 'dsc-tonymoly-ha', brand: 'TONYMOLY', name: { ko: '더 촉촉 히알루론산 앰플', en: 'The Chok Chok Hyaluronic Ampoule' }, emoji: '💧', discount: '18%', price: '$19', original: '$23' },
      { id: 'dsc-klairs-mist', brand: 'KLAIRS', name: { ko: '자두 완두 미스트', en: 'Fundamental Water Gel Mist' }, emoji: '🌸', discount: '15%', price: '$16', original: '$19' },
    ],
    videos: [
      { influencer: '@mint.kbeauty', country: TH, caption: { ko: '수분 가득 K-뷰티 루틴', en: 'Hydration-packed K-beauty routine' }, duration: '0:58' },
      { influencer: '@linh.korea', country: VN, caption: { ko: '촉촉 유리 피부 루틴', en: 'Glass-skin dewy routine' }, duration: '1:01' },
      { influencer: '@hana.jpn', country: JP, caption: { ko: '보습 잠금 핵심 루틴', en: 'Moisture lock-in routine' }, duration: '0:46' },
    ],
  },

  탄력저하형: {
    emoji: '💪',
    name: { ko: '탄력 저하형', en: 'Fading Firmness' },
    headline: { ko: '예전이랑 뭔가 다른 것 같은 느낌, 알죠?', en: 'Something feels different lately, right?' },
    copy: [
      { ko: '분명 예전엔 이런 라인 아니었는데', en: 'This jawline used to be different' },
      { ko: '아침에 일어나도 얼굴이 잘 안 돌아오고', en: 'Your face just does not bounce back in the morning' },
      { ko: '피부가 뭔가 무거워진 느낌', en: 'The skin feels heavier somehow' },
      { ko: '탄력은 한 번 무너지면 되돌리는 게 오래 걸려', en: 'Once firmness fades, it takes ages to rebuild' },
      { ko: '근데 지금 시작하면 달라져, 진짜로', en: 'But start now and it really changes' },
    ],
    good: [
      { ko: '콜라겐 앰플', en: 'Collagen ampoule' },
      { ko: '리프팅 크림', en: 'Lifting cream' },
      { ko: '레티놀 세럼', en: 'Retinol serum' },
    ],
    bad: [
      { ko: '묽은 수분제품만', en: 'Only thin hydrators' },
      { ko: '선크림 안 바르기', en: 'Skipping sunscreen' },
    ],
    star: { male: 'Lee Jung-jae', female: 'Go Hyun-jung' },
    products: [
      { id: 'dsc-medipeel-retinol', brand: 'MEDI-PEEL', name: { ko: '레티놀 콜라겐 앰플', en: 'Retinol Collagen Ampoule' }, emoji: '💪', discount: '28%', price: '$35', original: '$49' },
      { id: 'dsc-shangpree-mask', brand: 'SHANGPREE', name: { ko: '골드 프리미엄 마스크', en: 'Gold Premium Mask' }, emoji: '✨', discount: '22%', price: '$45', original: '$58' },
      { id: 'dsc-sulwhasoo-serum', brand: 'SULWHASOO', name: { ko: '퍼스트 케어 액티베이팅 세럼', en: 'First Care Activating Serum' }, emoji: '🌸', discount: '15%', price: '$68', original: '$80' },
    ],
    videos: [
      { influencer: '@aisha.kr', country: KZ, caption: { ko: '안티에이징 K-뷰티 루틴', en: 'Anti-aging K-beauty routine' }, duration: '1:08' },
      { influencer: '@hana.jpn', country: JP, caption: { ko: '탄력 케어 아침 루틴', en: 'Firming morning routine' }, duration: '0:55' },
      { influencer: '@mint.kbeauty', country: TH, caption: { ko: '콜라겐 제품 실사용 후기', en: 'Collagen product honest review' }, duration: '0:49' },
    ],
  },
};

// ── Crosssell copy ────────────────────────────────────────────

export const CROSSSELL_COPY: Record<string, CrosssellCopyItem> = {
  dry_scalp: {
    emoji: '🌵',
    title: { ko: '두피도 건조하다고 하셨죠?', en: 'You said your scalp feels dry too?' },
    sub: { ko: '두피 수분 케어 제품 추천해요', en: 'Hydrating scalp care picks for you' },
  },
  oily_scalp: {
    emoji: '🛢',
    title: { ko: '두피 기름이 고민이라고 하셨죠?', en: 'You said oily scalp was a concern?' },
    sub: { ko: '지성 두피 전용 제품이에요', en: 'Built for oily scalps' },
  },
  damaged_hair: {
    emoji: '🌾',
    title: { ko: '머릿결 손상이 고민이라고 하셨죠?', en: 'You said damaged hair was a concern?' },
    sub: { ko: '손상모 집중 케어 추천이에요', en: 'Intensive repair for damaged hair' },
  },
  body_basic: {
    emoji: '🧴',
    title: { ko: '바디 케어 시작해보실래요?', en: 'Ready to start body care?' },
    sub: { ko: '매일 1분으로 달라지는 루틴이에요', en: 'A 1-minute daily routine that changes everything' },
  },
};

export const CROSSSELL_PRODUCTS: Record<string, CrosssellProduct[]> = {
  dry_scalp: [
    { id: 'dsc-lador-mist', brand: 'LADOR', name: { ko: '두피 히알루론 미스트', en: 'Scalp Hyaluronic Mist' }, emoji: '💧', price: '$15' },
    { id: 'dsc-aromatica-tonic', brand: 'AROMATICA', name: { ko: '로즈마리 두피 토닉', en: 'Rosemary Scalp Tonic' }, emoji: '🌿', price: '$18' },
  ],
  oily_scalp: [
    { id: 'dsc-lador-scaler', brand: 'LADOR', name: { ko: '티트리 두피 스케일러', en: 'Tea Tree Scalp Scaler' }, emoji: '🌱', price: '$14' },
    { id: 'dsc-aromatica-teatree', brand: 'AROMATICA', name: { ko: '티트리 샴푸', en: 'Tea Tree Shampoo' }, emoji: '🫧', price: '$16' },
  ],
  damaged_hair: [
    { id: 'dsc-lador-treatment', brand: 'LADOR', name: { ko: '단백질 헤어 트리트먼트', en: 'Protein Hair Treatment' }, emoji: '✨', price: '$12' },
    { id: 'dsc-miseenscene-serum', brand: 'MISE EN SCENE', name: { ko: '퍼펙트 세럼', en: 'Perfect Serum' }, emoji: '💛', price: '$10' },
  ],
  body_basic: [
    { id: 'dsc-illiyoon-body', brand: 'ILLIYOON', name: { ko: '세라마이드 바디 로션', en: 'Ceramide Body Lotion' }, emoji: '🧴', price: '$14' },
    { id: 'dsc-roundlab-body', brand: 'ROUND LAB', name: { ko: '독도 바디워시', en: '1025 Dokdo Body Wash' }, emoji: '🫧', price: '$12' },
  ],
};
