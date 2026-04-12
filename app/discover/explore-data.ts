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
      { emoji: '����', text: { ko: '그냥 보통, 별 느낌 없어', en: 'Pretty normal, nothing special' }, score: {} },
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
];

// ── Result theme (unified muted purple) ───────────────────────

export interface TypeTheme {
  bg: string;
  border: string;
  accent: string;
  light: string;
  softGradient: string;
}

// All result types share one theme for now. When individual
// type themes are needed, swap this for a per-key record.
export const RESULT_THEME: TypeTheme = {
  bg: '#FAF8FF',
  border: '#E8DEF8',
  accent: '#7C3AED',
  light: '#F3EEFF',
  softGradient: 'linear-gradient(160deg, #F3EEFF 0%, #E8DEF8 100%)',
};

// ── Result mapping ────────────────────────────────────────────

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
