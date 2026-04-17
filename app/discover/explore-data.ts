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
  | '사막의공주'
  | '글로우천사'
  | '유리꽃장미'
  | '새벽이슬천사'
  | '오아시스공주'
  | '달빛요정';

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
      { emoji: '😣', text: { ko: '뭔가 당기고 불편해요', en: 'Tight and uncomfortable' }, score: { hydration: 2 } },
      { emoji: '😅', text: { ko: '이미 번들거리는 느낌이에요', en: 'Already feels shiny' }, score: { oil: 2 } },
      { emoji: '😌', text: { ko: '그냥 괜찮은 것 같아요', en: 'Seems fine, nothing unusual' }, score: { balanced: 1 } },
      { emoji: '😰', text: { ko: '뭔가 올라온 것 같아요', en: 'Something is breaking out' }, score: { sensitive: 2 } },
      { emoji: '🤷', text: { ko: '잘 모르겠어요', en: 'Not sure / Hard to tell' }, score: {} },
    ],
  },
  {
    label: { ko: '세안 후 첫 느낌', en: 'After cleansing' },
    question: { ko: '세수하고 타월로 물기 닦는 순간 느낌은?', en: 'Right after you towel-dry your face?' },
    options: [
      { emoji: '😣', text: { ko: '닦자마자 당기기 시작해요', en: 'It tightens the second I dry it' }, score: { hydration: 2 } },
      { emoji: '😅', text: { ko: '닦았는데 금방 또 번들거려요', en: 'Dried off and already oily again' }, score: { oil: 2 } },
      { emoji: '😌', text: { ko: '그냥 보통, 별 느낌 없어요', en: 'Pretty normal, nothing special' }, score: { balanced: 1 } },
      { emoji: '🌡', text: { ko: '뭔가 빨개지거나 따가워요', en: 'It turns red or stings' }, score: { sensitive: 2 } },
      { emoji: '🤷', text: { ko: '잘 모르겠어요', en: 'Not sure / Hard to tell' }, score: {} },
    ],
  },
  {
    label: { ko: '가장 눈에 띄는 순간', en: 'The moment you notice most' },
    question: { ko: '어떤 순간에 피부가 가장 신경 쓰이세요?', en: 'When do you notice your skin the most?' },
    options: [
      { emoji: '🪞', text: { ko: '점심쯤 거울 볼 때 너무 번들거려 보여요', en: 'When I look in the mirror midday, it feels too shiny' }, score: { oil: 2 } },
      { emoji: '🌋', text: { ko: '사람과 가까워질 때 트러블이 신경 쓰여요', en: 'When I get close to someone, I worry about breakouts' }, score: { sensitive: 2 } },
      { emoji: '☀️', text: { ko: '밝은 조명 아래서 보면 톤이 고르지 않거나 칙칙해 보여요', en: 'When I check my skin in bright light, it looks uneven or dull' }, score: { brightening: 2 } },
      { emoji: '📉', text: { ko: '사진이나 영상 속 피부가 탄력이 떨어져 보이거나 지쳐 보여요', en: 'When I look at photos or videos, my skin looks less firm or tired' }, score: { antiaging: 2 } },
      { emoji: '🤷', text: { ko: '잘 모르겠어요', en: 'Not sure / Hard to tell' }, score: {} },
    ],
  },
  {
    label: { ko: '제품 반응', en: 'After skincare' },
    question: { ko: '스킨케어 다 바르고 30분 뒤 피부 상태는?', en: '30 minutes after finishing your skincare, your skin is…' },
    options: [
      { emoji: '💨', text: { ko: '이미 당기기 시작해요', en: 'Already tight again' }, score: { hydration: 2 } },
      { emoji: '🛢', text: { ko: '다시 번들거려요', en: 'Oily all over again' }, score: { oil: 2 } },
      { emoji: '✅', text: { ko: '편안하게 촉촉해요', en: 'Comfortably dewy' }, score: { balanced: 2 } },
      { emoji: '🌡', text: { ko: '뭔가 올라오거나 붉어져요', en: 'Bumps or redness show up' }, score: { sensitive: 2 } },
      { emoji: '🤷', text: { ko: '잘 모르겠어요', en: 'Not sure / Hard to tell' }, score: {} },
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
//
// Scoring-based selection:
//  1. Highest summed score wins.
//  2. On tie, priority order picks the winner:
//     Balanced > Sensitive > Hydration > Oil > Brightening > Anti-aging.
//  3. If every score is zero (e.g. all "Not sure"), fall back to Balanced.

export type ScoreKey =
  | 'hydration'
  | 'oil'
  | 'sensitive'
  | 'brightening'
  | 'antiaging'
  | 'balanced';

const TIEBREAK_ORDER: ScoreKey[] = [
  'balanced',
  'sensitive',
  'hydration',
  'oil',
  'brightening',
  'antiaging',
];

const SCORE_TO_RESULT: Record<ScoreKey, ResultTypeKey> = {
  hydration: '사막의공주',
  oil: '글로우천사',
  sensitive: '유리꽃장미',
  brightening: '새벽이슬천사',
  antiaging: '달빛요정',
  balanced: '오아시스공주',
};

export function getResultType(scores: Record<string, number>): ResultTypeKey {
  let topScore = -1;
  let winner: ScoreKey = 'balanced';

  for (const key of TIEBREAK_ORDER) {
    const s = scores[key] || 0;
    if (s > topScore) {
      topScore = s;
      winner = key;
    }
  }

  return SCORE_TO_RESULT[winner];
}
