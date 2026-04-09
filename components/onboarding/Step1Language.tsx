'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Search } from 'lucide-react';
import { COUNTRIES, getCountryByCode } from '@/data/countries';

// Step 1 — "Language hint", NOT "Country selection".
//
// 80% of users get auto-detected → 1 tap to confirm.
// 20% can tap "다른 나라" to open a search list.
//
// CTA philosophy: the entire detected card IS the CTA.
// No big "Continue" button. Tap the card → advance.
const COPY = {
  title: '너의 언어로 보여줄게',
  sub: '맞으면 카드를 눌러줘',
  change: '다른 나라',
  searchPlaceholder: '국가 검색',
};

const COUNTRY_LANG: Record<string, { lang: string; currency: string }> = {
  KR: { lang: '한국어', currency: '₩ KRW' },
  US: { lang: 'English', currency: '$ USD' },
  JP: { lang: '日本語', currency: '¥ JPY' },
  CN: { lang: '中文', currency: '¥ CNY' },
  TW: { lang: '繁體中文', currency: 'NT$ TWD' },
  HK: { lang: '繁體中文', currency: 'HK$ HKD' },
  GB: { lang: 'English', currency: '£ GBP' },
  FR: { lang: 'Français', currency: '€ EUR' },
  DE: { lang: 'Deutsch', currency: '€ EUR' },
  IT: { lang: 'Italiano', currency: '€ EUR' },
  ES: { lang: 'Español', currency: '€ EUR' },
  VN: { lang: 'Tiếng Việt', currency: '₫ VND' },
  TH: { lang: 'ไทย', currency: '฿ THB' },
  ID: { lang: 'Bahasa', currency: 'Rp IDR' },
  MY: { lang: 'Bahasa', currency: 'RM MYR' },
  PH: { lang: 'Filipino', currency: '₱ PHP' },
  SG: { lang: 'English', currency: 'S$ SGD' },
  AU: { lang: 'English', currency: 'A$ AUD' },
  NZ: { lang: 'English', currency: 'NZ$ NZD' },
  CA: { lang: 'English', currency: 'C$ CAD' },
  KZ: { lang: 'Қазақша', currency: '₸ KZT' },
  UZ: { lang: 'Oʻzbekcha', currency: 'soʻm UZS' },
  AE: { lang: 'العربية', currency: 'AED' },
  SA: { lang: 'العربية', currency: 'SAR' },
  BR: { lang: 'Português', currency: 'R$ BRL' },
  MX: { lang: 'Español', currency: 'MX$ MXN' },
};

const fallbackLang = (code: string) =>
  COUNTRY_LANG[code] ?? { lang: 'English', currency: '$ USD' };

export default function Step1Language({
  selected,
  onSelect,
}: {
  selected: string | null;
  onSelect: (code: string) => void;
}) {
  // Auto-detect once
  const detected = useMemo<string>(() => {
    if (typeof navigator === 'undefined') return 'KR';
    const lang =
      navigator.language || (navigator.languages && navigator.languages[0]);
    if (!lang) return 'KR';
    const region = lang.split('-')[1]?.toUpperCase();
    if (region && getCountryByCode(region)) return region;
    return 'KR';
  }, []);

  const [picker, setPicker] = useState(false);
  const [query, setQuery] = useState('');
  const activeCode = selected ?? detected;
  const country = getCountryByCode(activeCode) ?? getCountryByCode('KR')!;
  const meta = fallbackLang(activeCode);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COUNTRIES.slice(0, 60);
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.en.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q),
    );
  }, [query]);

  const handleConfirm = () => onSelect(activeCode);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center px-7">
      {/* Title block */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        className="text-center"
      >
        <h1 className="text-[24px] font-extrabold tracking-tight text-text-black leading-tight">
          {COPY.title}
        </h1>
        <p className="text-[13px] text-text-gray mt-2">{COPY.sub}</p>
      </motion.div>

      {/* Detected card — entire card is the CTA */}
      <motion.button
        onClick={handleConfirm}
        whileTap={{ scale: 0.97 }}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18, duration: 0.45 }}
        className="mt-8 w-full max-w-[320px] rounded-[28px] bg-white border border-surface-line p-6 shadow-[0_18px_44px_-18px_rgba(0,0,0,0.18)] flex flex-col items-center"
      >
        <div className="text-[64px] leading-none">{country.flag}</div>
        <p className="mt-4 text-[18px] font-extrabold text-text-black tracking-tight">
          {country.name}
        </p>
        <p className="mt-1 text-[12.5px] text-text-gray font-semibold">
          {meta.lang} · {meta.currency}
        </p>
        <div className="mt-5 w-full h-[44px] rounded-2xl bg-text-black text-white flex items-center justify-center gap-1.5 text-[13.5px] font-extrabold">
          <Check size={15} strokeWidth={3} />
          좋아요
        </div>
      </motion.button>

      {/* Quietly let power users change it */}
      <button
        onClick={() => setPicker(true)}
        className="mt-5 text-[12.5px] font-bold text-text-light underline-offset-2 hover:underline"
      >
        {COPY.change}
      </button>

      {/* Country picker — bottom sheet that slides over the card */}
      <AnimatePresence>
        {picker && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPicker(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="absolute bottom-0 inset-x-0 max-w-[480px] mx-auto bg-white rounded-t-[28px] pb-6 max-h-[78vh] flex flex-col"
            >
              <div className="pt-2.5 pb-1 flex justify-center">
                <div className="w-10 h-1 rounded-full bg-surface-line" />
              </div>
              <div className="px-5 pt-2">
                <div className="relative">
                  <Search
                    size={14}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-light"
                  />
                  <input
                    autoFocus
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={COPY.searchPlaceholder}
                    className="w-full bg-surface-gray rounded-full pl-9 pr-4 py-3 text-[13px] font-semibold text-text-black placeholder:text-text-light outline-none focus:bg-brand-mintBg transition-colors"
                  />
                </div>
              </div>
              <div className="mt-3 px-3 overflow-y-auto no-scrollbar grid grid-cols-2 gap-1.5 pb-3">
                {list.map((c) => {
                  const isOn = c.code === activeCode;
                  return (
                    <button
                      key={`${c.code}-${c.continent}`}
                      onClick={() => {
                        onSelect(c.code);
                        setPicker(false);
                      }}
                      className={`rounded-xl px-2.5 py-2.5 flex items-center gap-2 border transition-all ${
                        isOn
                          ? 'bg-brand-mintBg border-brand-mint'
                          : 'bg-surface-gray border-transparent'
                      }`}
                    >
                      <span className="text-[16px] leading-none">{c.flag}</span>
                      <span className="text-[12px] font-extrabold text-text-black truncate flex-1 text-left">
                        {c.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
