'use client';

import { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, Search, Globe } from 'lucide-react';
import {
  COUNTRIES,
  CONTINENT_ORDER,
  CONTINENT_LABEL,
  type Country,
  type Continent,
} from '@/data/countries';

// ─────────────────────────────────────────────────────────
// CountrySelect — Full-screen "explore your country" step
//
// Design direction: TikTok / Airbnb onboarding feel.
// Card-based, icon-heavy, minimal text, scrollable.
// ─────────────────────────────────────────────────────────

interface CountrySelectProps {
  onNext: (data: { country: string; language: string }) => void;
}

// Popular countries — shown as large interactive cards
const POPULAR_CODES = ['US', 'JP', 'TH', 'VN', 'CN', 'KZ', 'UZ', 'SG'] as const;

// Map country code → locale for the onNext callback
const CODE_TO_LANG: Record<string, string> = {
  KR: 'ko',
  JP: 'ja',
  CN: 'zh',
  TW: 'zh',
  TH: 'th',
  VN: 'vi',
  UZ: 'ru',
  KZ: 'ru',
};

function codeLang(code: string) {
  return CODE_TO_LANG[code] ?? 'en';
}

export default function CountrySelect({ onNext }: CountrySelectProps) {
  const [selected, setSelected] = useState<Country | null>(null);
  const [query, setQuery] = useState('');
  const listRef = useRef<HTMLDivElement>(null);

  const isSearching = query.trim().length > 0;

  const popularCountries = useMemo(
    () =>
      POPULAR_CODES.map((code) => COUNTRIES.find((c) => c.code === code)).filter(
        (c): c is Country => Boolean(c),
      ),
    [],
  );

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.en.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q),
    );
  }, [query]);

  // Group all countries by continent for the browse list
  const grouped = useMemo(() => {
    const map = new Map<Continent, Country[]>();
    COUNTRIES.forEach((c) => {
      const list = map.get(c.continent) ?? [];
      list.push(c);
      map.set(c.continent, list);
    });
    return CONTINENT_ORDER.filter((cont) => map.has(cont)).map((cont) => ({
      continent: cont,
      label: CONTINENT_LABEL[cont],
      countries: map.get(cont)!,
    }));
  }, []);

  const handleSelect = (c: Country) => {
    setSelected(c);
    setQuery('');
  };

  const handleNext = () => {
    if (!selected) return;
    onNext({ country: selected.name, language: codeLang(selected.code) });
  };

  return (
    <div className="min-h-screen w-full bg-[#FAFAFA] relative flex flex-col">
      <div className="max-w-[430px] mx-auto w-full flex-1 flex flex-col">
        {/* ── Header ─────────────────────────────────────── */}
        <div className="px-6 pt-14 pb-2">
          {/* Progress dots */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-1 rounded-full bg-[#111]" />
            <div className="w-8 h-1 rounded-full bg-[#E5E5E5]" />
            <div className="w-8 h-1 rounded-full bg-[#E5E5E5]" />
          </div>

          {/* Title */}
          <div className="mt-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <p className="text-[13px] text-[#999] font-medium tracking-wide uppercase">
                Where are you from?
              </p>
              <h1 className="text-[34px] font-bold text-[#111] leading-[1.15] mt-2 tracking-tight">
                Choose your
                <br />
                country
              </h1>
            </motion.div>
          </div>

          {/* ── Search ─────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="mt-6 relative"
          >
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#999] pointer-events-none"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your country"
              className="w-full h-[52px] bg-white border border-[#E8E8E8] rounded-2xl pl-12 pr-4 text-[15px] text-[#111] placeholder:text-[#BBB] outline-none focus:border-[#111] focus:shadow-[0_0_0_3px_rgba(0,0,0,0.04)] transition-all"
            />
          </motion.div>
        </div>

        {/* ── Body ─────────────────────────────────────────── */}
        <div
          ref={listRef}
          className="flex-1 overflow-y-auto no-scrollbar pb-[160px]"
        >
          <AnimatePresence mode="wait">
            {isSearching ? (
              /* ── Search results ── */
              <motion.div
                key="search"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="px-6 pt-3"
              >
                {searchResults.length === 0 ? (
                  <div className="text-center py-16 text-[14px] text-[#999]">
                    No countries found
                  </div>
                ) : (
                  <div className="space-y-1">
                    {searchResults.map((c, i) => (
                      <SearchRow
                        key={c.code}
                        country={c}
                        selected={selected?.code === c.code}
                        onSelect={() => handleSelect(c)}
                        index={i}
                      />
                    ))}
                  </div>
                )}
              </motion.div>
            ) : (
              /* ── Default: Popular + Browse ── */
              <motion.div
                key="browse"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                {/* Popular section */}
                <div className="px-6 pt-4">
                  <p className="text-[11px] text-[#999] font-semibold uppercase tracking-[0.12em]">
                    Popular
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2.5">
                    {popularCountries.map((c, i) => (
                      <PopularCard
                        key={c.code}
                        country={c}
                        selected={selected?.code === c.code}
                        onSelect={() => handleSelect(c)}
                        index={i}
                      />
                    ))}
                  </div>
                </div>

                {/* All countries by region */}
                <div className="mt-8 px-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Globe size={14} className="text-[#BBB]" />
                    <p className="text-[11px] text-[#999] font-semibold uppercase tracking-[0.12em]">
                      All regions
                    </p>
                  </div>

                  {grouped.map((group) => (
                    <div key={group.continent} className="mb-5">
                      <p className="text-[12px] font-bold text-[#666] mb-2">
                        {group.label}
                      </p>
                      <div className="bg-white rounded-2xl border border-[#F0F0F0] overflow-hidden">
                        {group.countries.map((c, i) => {
                          const isOn = selected?.code === c.code;
                          const isLast = i === group.countries.length - 1;
                          return (
                            <button
                              key={c.code}
                              onClick={() => handleSelect(c)}
                              className={`w-full flex items-center gap-3.5 px-4 py-3 transition-colors ${
                                isOn
                                  ? 'bg-[#F5F5F5]'
                                  : 'hover:bg-[#FAFAFA]'
                              } ${!isLast ? 'border-b border-[#F5F5F5]' : ''}`}
                            >
                              <span className="text-[22px] leading-none">
                                {c.flag}
                              </span>
                              <div className="flex-1 text-left min-w-0">
                                <span className="text-[14px] font-semibold text-[#111] block truncate">
                                  {c.en}
                                </span>
                              </div>
                              {isOn && (
                                <motion.div
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  className="w-5 h-5 rounded-full bg-[#111] flex items-center justify-center flex-shrink-0"
                                >
                                  <Check
                                    size={11}
                                    strokeWidth={3}
                                    className="text-white"
                                  />
                                </motion.div>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ── Fixed bottom CTA ──────────────────────────────── */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-6 pb-10 pt-6 bg-gradient-to-t from-[#FAFAFA] via-[#FAFAFA] to-transparent pointer-events-none">
        <motion.button
          key={selected ? `cta-${selected.code}` : 'cta-disabled'}
          initial={{ scale: 1 }}
          animate={selected ? { scale: [1, 1.02, 1] } : { scale: 1 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          whileTap={selected ? { scale: 0.97 } : undefined}
          onClick={handleNext}
          disabled={!selected}
          className={`w-full h-[56px] rounded-full font-semibold text-[16px] flex items-center justify-center gap-2 transition-all duration-300 pointer-events-auto ${
            selected
              ? 'bg-[#111] text-white shadow-[0_8px_30px_-6px_rgba(0,0,0,0.35)]'
              : 'bg-[#E5E5E5] text-[#AAA] cursor-not-allowed'
          }`}
        >
          {selected ? (
            <>
              Continue
              <ArrowRight size={18} strokeWidth={2.2} />
            </>
          ) : (
            'Select a country'
          )}
        </motion.button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// Popular country card — large, visual, tap-friendly
// ─────────────────────────────────────────────────────────
function PopularCard({
  country,
  selected,
  onSelect,
  index,
}: {
  country: Country;
  selected: boolean;
  onSelect: () => void;
  index: number;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.06 * index, ease: 'easeOut' }}
      whileTap={{ scale: 0.96 }}
      onClick={onSelect}
      className={`relative h-[88px] rounded-2xl flex items-center gap-3 px-4 transition-all duration-200 overflow-hidden ${
        selected
          ? 'bg-[#111] shadow-[0_6px_20px_-4px_rgba(0,0,0,0.3)]'
          : 'bg-white border border-[#EBEBEB] hover:border-[#CCC]'
      }`}
    >
      <span className="text-[32px] leading-none">{country.flag}</span>
      <div className="flex-1 text-left min-w-0">
        <span
          className={`text-[15px] font-bold block truncate ${
            selected ? 'text-white' : 'text-[#111]'
          }`}
        >
          {country.en}
        </span>
      </div>
      {selected && (
        <motion.div
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          className="w-6 h-6 rounded-full bg-white flex items-center justify-center flex-shrink-0"
        >
          <Check size={13} strokeWidth={3} className="text-[#111]" />
        </motion.div>
      )}
    </motion.button>
  );
}

// ─────────────────────────────────────────────────────────
// Search result row
// ─────────────────────────────────────────────────────────
function SearchRow({
  country,
  selected,
  onSelect,
  index,
}: {
  country: Country;
  selected: boolean;
  onSelect: () => void;
  index: number;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.2, delay: 0.03 * Math.min(index, 8) }}
      onClick={onSelect}
      className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-xl transition-colors ${
        selected ? 'bg-[#F0F0F0]' : 'hover:bg-[#F5F5F5]'
      }`}
    >
      <span className="text-[24px] leading-none">{country.flag}</span>
      <div className="flex-1 text-left min-w-0">
        <span className="text-[15px] font-semibold text-[#111] block truncate">
          {country.en}
        </span>
        <span className="text-[12px] text-[#999] block truncate">
          {country.name}
        </span>
      </div>
      {selected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-5 h-5 rounded-full bg-[#111] flex items-center justify-center flex-shrink-0"
        >
          <Check size={11} strokeWidth={3} className="text-white" />
        </motion.div>
      )}
    </motion.button>
  );
}
