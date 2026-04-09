'use client';

import { useAppStore } from '@/store/useAppStore';

// ─────────────────────────────────────────────────────────
// Tiny inline i18n
//
// Why inline (object literal at the call site) instead of
// keyed dictionaries?
//   • The strings live next to the JSX they belong to, so
//     translators / reviewers can read them in context.
//   • Adding a new locale = add one optional field to the
//     Translatable type and pass it where it makes sense.
//   • No "missing key" runtime errors — TS sees the literal.
//
// Coverage today:
//   • ko (default — every string MUST have it)
//   • en (United States)
//   • th (Thailand)
//
// Falls back to ko if a translation hasn't been written yet,
// so partial coverage never breaks the UI.
// ─────────────────────────────────────────────────────────

export type Locale = 'ko' | 'en' | 'th';

export type Translatable = {
  ko: string;
  en?: string;
  th?: string;
};

// Country code → locale. Only the explicitly supported markets
// flip the language; everything else stays Korean for now.
const COUNTRY_TO_LOCALE: Record<string, Locale> = {
  KR: 'ko',
  US: 'en',
  TH: 'th',
};

export function countryToLocale(code: string | null | undefined): Locale {
  if (!code) return 'ko';
  return COUNTRY_TO_LOCALE[code] ?? 'ko';
}

export function useLocale(): Locale {
  return useAppStore((s) => s.locale);
}

/**
 * The single translation primitive.
 *
 * Usage:
 *   const t = useT();
 *   <h1>{t({ ko: '안녕', en: 'Hello', th: 'สวัสดี' })}</h1>
 *
 * Missing translations silently fall back to Korean.
 */
export function useT() {
  const locale = useLocale();
  return (s: Translatable): string => s[locale] ?? s.ko;
}

/**
 * Non-hook variant for use inside event handlers / module
 * scope where calling a hook is illegal. Reads the current
 * locale directly from the store.
 */
export function tNow(s: Translatable): string {
  const locale = useAppStore.getState().locale;
  return s[locale] ?? s.ko;
}

// ─────────────────────────────────────────────────────────
// Shared lookup tables
//
// Some Korean strings come from data files (skin type ids,
// concern ids) and need a translation table because the
// originals can't carry sibling fields without restructuring
// the data model. Add new entries here as more pages get
// translated.
// ─────────────────────────────────────────────────────────

// Korean skin type name → translations
export const SKIN_TYPE_NAME: Record<string, Translatable> = {
  건성: { ko: '건성', en: 'Dry' },
  지성: { ko: '지성', en: 'Oily' },
  복합성: { ko: '복합성', en: 'Combination' },
  민감성: { ko: '민감성', en: 'Sensitive' },
  수부지: { ko: '수부지', en: 'Dehydrated' },
};

// Concern id → translations (matches onboarding's CONCERN ids)
export const CONCERN_LABEL: Record<string, Translatable> = {
  hydration: { ko: '수분 케어', en: 'Hydration' },
  soothing: { ko: '진정 케어', en: 'Soothing' },
  brightening: { ko: '브라이트닝', en: 'Brightening' },
  'anti-aging': { ko: '탄력·안티에이징', en: 'Firming & anti-aging' },
  pore: { ko: '모공 케어', en: 'Pore care' },
};

// ─────────────────────────────────────────────────────────
// Flat Korean→English lookup
//
// For strings that come from data files (skinTypes.ts,
// mock.ts) and don't fit cleanly into the inline t({...})
// pattern. Adding new entries is just:
//    'some korean': 'some english',
//
// useTKo() returns a function that takes a Korean string and
// returns the localized version (English if mapped, Korean
// otherwise).
// ─────────────────────────────────────────────────────────
const KO_TO_EN: Record<string, string> = {
  // ── Skin profile titles (data/skinTypes.ts) ──
  '도자기 수분광 타입': 'Porcelain Glow type',
  '광 폭발 글로우 타입': 'Radiant Glow type',
  '밸런스 큐레이터 타입': 'Balance Curator type',
  '겉촉속건 글로우 타입': 'Surface-Glow Dehydrated type',
  '시카 진정러 타입': 'Cica Calm type',

  // ── Top need / cautions[0] ──
  '속당김·잔주름': 'Tightness & fine lines',
  '모공 확장': 'Enlarged pores',
  '부위별 컨디션 차이': 'Uneven across zones',
  '겉번들·속당김': 'Surface oil & inner tightness',
  '붉은기·따가움': 'Redness & stinging',

  // ── goodCategories labels ──
  미스트: 'Mist',
  '히알루론 세럼': 'Hyaluronic serum',
  '수분 크림': 'Moisture cream',
  '페이스 오일': 'Face oil',
  '약산성 클렌저': 'Low-pH cleanser',
  '모공 토너': 'Pore toner',
  '겔 크림': 'Gel cream',
  '클레이 마스크': 'Clay mask',
  '속수분 앰플': 'Deep-hydration ampoule',
  '시카·진정 크림': 'Cica calming cream',
  '존별 스팟 케어': 'Zone-targeted care',
  '약산성 토너': 'Low-pH toner',
  '장벽 앰플': 'Barrier ampoule',
  '겔 미스트': 'Gel mist',
  '리밸런싱 크림': 'Rebalancing cream',
  '니들·스피큘': 'Needle/spicule',
  '시카·판테놀': 'Cica & panthenol',
  '저자극 클렌저': 'Gentle cleanser',
  '무기자차 선크림': 'Mineral sunscreen',

  // ── avoidCategories labels ──
  '강한 매트 제품': 'Heavy matte products',
  '알코올 토너': 'Alcohol toner',
  '오일·리치 크림': 'Oil-rich creams',
  '왁스 함유 베이스': 'Wax-based products',
  '올인원 단일 제품': 'All-in-one single product',
  '강한 향 제품': 'Strongly fragranced',
  '강한 매트 베이스': 'Heavy matte base',
  '무거운 오일 크림': 'Heavy oil cream',
  '강한 향·에센셜오일': 'Strong fragrance & essential oils',
  '고농도 산·레티놀': 'High-strength acids & retinol',

  // ── FEED_THEMES labels (data/mock.ts) ──
  '깊은 수분 충전': 'Deep Hydration',
  '진정·민감 케어': 'Calm & Soothe',
  '브라이트닝·톤업': 'Brightening',
  '탄력·안티에이징': 'Firming & Anti-aging',
  '모공·피지 컨트롤': 'Pore & Sebum',

  // ── Trait labels (skinTypes.ts) ──
  '수분 갈증': 'Moisture craving',
  수분: 'Moisture',
  속수분: 'Inner moisture',
  유분: 'Sebum',
  겉유분: 'Surface oil',
  예민도: 'Sensitivity',
  탄력: 'Firmness',

  // ── Skin profile taglines ──
  '한 겹 두 겹, 레이어로 완성되는 촉촉 글로우':
    'A dewy glow built layer by layer',
  '유분은 무기, 컨트롤만 잡으면 진짜 광채':
    'Sebum is your weapon — control it and the glow follows',
  'T존은 번들, U존과 속은 건조 — 균형이 가장 어려운 큐레이터':
    'Oily T-zone, dry U-zone — the toughest balance to curate',
  '겉은 번들, 속은 사막 — 가장 까다로운 컨트롤 마스터':
    'Oily outside, parched inside — the trickiest type to master',
  '작은 자극에도 붉어지는 — 장벽이 1순위인 섬세 피부':
    'Reacts to the smallest trigger — barrier care comes first',

  // ── Strengths (data/skinTypes.ts) ──
  '결이 곱고 모공이 작음': 'Fine texture, small pores',
  '메이크업이 잘 먹힘': 'Makeup goes on smoothly',
  '유분기 없는 청량한 인상': 'Fresh, oil-free impression',
  '탄력 있는 베이스': 'Resilient base',
  '광 잘 잡힘': 'Catches light easily',
  '주름이 잘 안 생김': 'Resists wrinkles',
  '유연한 케어 가능': 'Flexible care possible',
  '계절 적응 빠름': 'Adapts quickly to seasons',
  '베이스 메이크업 호환성 좋음': 'Plays well with base makeup',
  '관리만 잡히면 결 좋음': 'Beautiful texture once managed',
  '광채 잠재력 큼': 'High glow potential',
  '메이크업 지속력': 'Long-lasting makeup',
  '결이 얇고 투명함': 'Thin, translucent texture',
  '은은한 혈색감': 'Natural rosy undertone',
  '미니멀 케어로도 충분': 'Minimal care is enough',

  // ── Cautions (data/skinTypes.ts) — note: cautions[0] entries
  // (속당김·잔주름, 모공 확장 etc.) already live in the "Top need"
  // section above so they're not duplicated here.
  '잦은 각질': 'Frequent flakiness',
  '겨울철 붉은기': 'Redness in winter',
  '유분 과다·블랙헤드': 'Excess sebum and blackheads',
  '메이크업 들뜸': 'Makeup creases',
  '계절 환절기 민감': 'Sensitive to seasonal changes',
  '장벽 손상': 'Compromised barrier',
  '제품 호불호 큼': 'Picky about products',
  '환절기 트러블': 'Seasonal breakouts',
};

export function useTKo() {
  const t = useT();
  return (ko: string): string => t({ ko, en: KO_TO_EN[ko] });
}
