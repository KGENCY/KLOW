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
  건성: { ko: '건성', en: 'Dry', th: 'ผิวแห้ง' },
  지성: { ko: '지성', en: 'Oily', th: 'ผิวมัน' },
  복합성: { ko: '복합성', en: 'Combination', th: 'ผิวผสม' },
  민감성: { ko: '민감성', en: 'Sensitive', th: 'ผิวบอบบาง' },
  수부지: { ko: '수부지', en: 'Dehydrated', th: 'ผิวขาดน้ำ' },
};

// Concern id → translations (matches onboarding's CONCERN ids)
export const CONCERN_LABEL: Record<string, Translatable> = {
  hydration: { ko: '수분 케어', en: 'Hydration', th: 'เพิ่มความชุ่มชื้น' },
  soothing: { ko: '진정 케어', en: 'Soothing', th: 'ปลอบประโลมผิว' },
  brightening: { ko: '브라이트닝', en: 'Brightening', th: 'ผิวกระจ่างใส' },
  'anti-aging': { ko: '탄력·안티에이징', en: 'Firming & anti-aging', th: 'ลดเลือนริ้วรอย' },
  pore: { ko: '모공 케어', en: 'Pore care', th: 'ดูแลรูขุมขน' },
};

import KO_LOOKUP from '@/data/koLookup';

export function useTKo() {
  const t = useT();
  return (ko: string): string => {
    const entry = KO_LOOKUP[ko];
    return t({ ko, en: entry?.en, th: entry?.th });
  };
}
