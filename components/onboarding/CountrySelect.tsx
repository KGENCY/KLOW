'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Search } from 'lucide-react';

// ─────────────────────────────────────────────────────────
// CountrySelect — Step 1 / 3
//
// Self-contained full-page step. Renders the entire viewport,
// not a modal. Caller wires it via the `onNext` callback:
//
//   <CountrySelect onNext={({ country, language }) => ...} />
//
// Design rules (locked by spec):
//   • No country codes anywhere — flag + Korean name only.
//   • No region tabs, no "나중에 할게요", no badges, no shadows.
//   • 4 featured cards (태국·카자흐스탄·일본·베트남) — that's it.
//     Everything else lives behind the search bar.
//   • CTA stays disabled until a country is picked, then pulses
//     once and reads back the selected country name.
// ─────────────────────────────────────────────────────────

interface CountrySelectProps {
  onNext: (data: { country: string; language: string }) => void;
}

type Country = {
  flag: string;
  name: string;
  language: string;
};

// Featured = the 4 highest-conversion markets. Order matters: this
// is the exact 2×2 layout the user sees first, top-left → bottom-right.
const FEATURED: Country[] = [
  { flag: '🇹🇭', name: '태국', language: 'th' },
  { flag: '🇰🇿', name: '카자흐스탄', language: 'ru' },
  { flag: '🇯🇵', name: '일본', language: 'ja' },
  { flag: '🇻🇳', name: '베트남', language: 'vi' },
];

// Full searchable set. Keep featured at the top so a user who
// types one of those names still sees a deterministic order.
const ALL_COUNTRIES: Country[] = [
  ...FEATURED,
  { flag: '🇰🇷', name: '대한민국', language: 'ko' },
  { flag: '🇨🇳', name: '중국', language: 'zh' },
  { flag: '🇹🇼', name: '대만', language: 'en' },
  { flag: '🇭🇰', name: '홍콩', language: 'en' },
  { flag: '🇺🇿', name: '우즈베키스탄', language: 'en' },
  { flag: '🇲🇳', name: '몽골', language: 'en' },
  { flag: '🇸🇬', name: '싱가포르', language: 'en' },
  { flag: '🇮🇩', name: '인도네시아', language: 'en' },
  { flag: '🇲🇾', name: '말레이시아', language: 'en' },
  { flag: '🇺🇸', name: '미국', language: 'en' },
  { flag: '🇨🇦', name: '캐나다', language: 'en' },
  { flag: '🇬🇧', name: '영국', language: 'en' },
  { flag: '🇩🇪', name: '독일', language: 'en' },
  { flag: '🇫🇷', name: '프랑스', language: 'en' },
  { flag: '🇧🇷', name: '브라질', language: 'en' },
  { flag: '🇲🇽', name: '멕시코', language: 'en' },
  { flag: '🇸🇦', name: '사우디아라비아', language: 'en' },
  { flag: '🇦🇪', name: '아랍에미리트', language: 'en' },
  { flag: '🇦🇲', name: '아르메니아', language: 'en' },
  { flag: '🇬🇪', name: '조지아', language: 'en' },
  { flag: '🇹🇲', name: '투르크메니스탄', language: 'en' },
  { flag: '🇹🇯', name: '타지키스탄', language: 'en' },
  { flag: '🇰🇬', name: '키르기스스탄', language: 'en' },
  { flag: '🇦🇿', name: '아제르바이잔', language: 'en' },
];

export default function CountrySelect({ onNext }: CountrySelectProps) {
  const [selected, setSelected] = useState<Country | null>(null);
  const [query, setQuery] = useState('');

  const isSearching = query.trim().length > 0;

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return ALL_COUNTRIES.filter((c) => c.name.toLowerCase().includes(q));
  }, [query]);

  const handleNext = () => {
    if (!selected) return;
    onNext({ country: selected.name, language: selected.language });
  };

  return (
    <div className="min-h-screen w-full bg-[#f9f9f7] relative">
      <div className="max-w-[390px] mx-auto pt-14 px-6 pb-[140px]">
        {/* ── Top bar ───────────────────────────────────── */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1a1a1a]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#e8e4de]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#e8e4de]" />
          </div>
          <span className="text-[12px] text-[#9a9a9a]">1 / 3</span>
        </div>

        {/* ── Title ─────────────────────────────────────── */}
        <div className="mt-8">
          <p className="text-[12px] text-[#9a9a9a] uppercase tracking-wide font-medium">
            WHERE ARE YOU FROM?
          </p>
          <h1
            className="text-[32px] font-bold text-[#1a1a1a] leading-tight mt-2"
            style={{
              fontFamily:
                "'Playfair Display', 'Pretendard Variable', Pretendard, serif",
            }}
          >
            어디서
            <br />
            받아볼 거예요?
          </h1>
          <p className="text-[13px] text-[#9a9a9a] mt-3 leading-relaxed">
            선택하면 언어와 추천 제품이 자동으로 바뀌어요
          </p>
        </div>

        {/* ── Featured 2×2 ──────────────────────────────── */}
        <div className="mt-8">
          <p className="text-[11px] text-[#9a9a9a] uppercase tracking-[0.18em] font-medium mb-3">
            POPULAR
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            {FEATURED.map((c) => (
              <FeaturedCard
                key={c.name}
                country={c}
                selected={selected?.name === c.name}
                onSelect={() => setSelected(c)}
              />
            ))}
          </div>
        </div>

        {/* ── Divider ───────────────────────────────────── */}
        <div className="mt-6 relative flex items-center">
          <div className="flex-1 h-px bg-[#e8e4de]" />
          <span className="px-3 text-[12px] text-[#9a9a9a] bg-[#f9f9f7]">
            또는 직접 검색
          </span>
          <div className="flex-1 h-px bg-[#e8e4de]" />
        </div>

        {/* ── Search ────────────────────────────────────── */}
        <div className="mt-4 relative">
          <Search
            size={16}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9a9a9a] pointer-events-none"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="국가 검색..."
            className="w-full h-12 bg-white border-[1.5px] border-[#e8e4de] rounded-[14px] pl-11 pr-4 text-[15px] text-[#1a1a1a] placeholder:text-[#9a9a9a] outline-none focus:border-[#3d7a5f] focus:shadow-[0_0_0_3px_rgba(61,122,95,0.1)] transition-all"
          />
        </div>

        {/* ── Search results (only while typing) ────────── */}
        {isSearching && (
          <div className="mt-3 bg-white rounded-[14px] border border-[#e8e4de] overflow-hidden">
            {results.length === 0 ? (
              <div className="text-center py-8 text-[13px] text-[#9a9a9a]">
                검색 결과가 없어요
              </div>
            ) : (
              results.map((c, i) => {
                const isOn = selected?.name === c.name;
                const isLast = i === results.length - 1;
                return (
                  <button
                    key={c.name}
                    onClick={() => setSelected(c)}
                    className={`w-full h-12 px-4 flex items-center gap-3 transition-colors ${
                      isOn ? 'bg-[#f0f7f3]' : 'bg-white'
                    } ${!isLast ? 'border-b border-[#e8e4de]' : ''}`}
                  >
                    <span className="text-[20px] leading-none">{c.flag}</span>
                    <span
                      className={`text-[15px] flex-1 text-left truncate ${
                        isOn
                          ? 'text-[#3d7a5f] font-medium'
                          : 'text-[#1a1a1a]'
                      }`}
                    >
                      {c.name}
                    </span>
                    {isOn && (
                      <Check
                        size={16}
                        strokeWidth={3}
                        className="text-[#3d7a5f] flex-shrink-0"
                      />
                    )}
                  </button>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* ── Fixed bottom CTA ────────────────────────────── */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] px-6 pb-8 pt-4 bg-gradient-to-t from-[#f9f9f7] via-[#f9f9f7] to-transparent">
        <motion.button
          // Re-key on selection so the active state runs a soft pulse
          // 1 → 1.02 → 1, signalling "you're ready to continue".
          key={selected ? `cta-${selected.name}` : 'cta-disabled'}
          initial={{ scale: 1 }}
          animate={selected ? { scale: [1, 1.02, 1] } : { scale: 1 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          whileTap={selected ? { scale: 0.98 } : undefined}
          onClick={handleNext}
          disabled={!selected}
          className={`w-full h-14 rounded-full font-semibold text-[16px] flex items-center justify-center gap-2 transition-colors duration-200 ${
            selected
              ? 'bg-[#1a1a1a] text-white hover:bg-[#2d2d2d]'
              : 'bg-[#e8e4de] text-[#9a9a9a] cursor-not-allowed pointer-events-none'
          }`}
        >
          {selected ? `${selected.name}으로 시작하기` : '국가를 선택해주세요'}
          {selected && <ArrowRight size={17} strokeWidth={2.6} />}
        </motion.button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// Featured card — 80px tall, flag + name + (arrow|check)
// ─────────────────────────────────────────────────────────
function FeaturedCard({
  country,
  selected,
  onSelect,
}: {
  country: Country;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.15 }}
      onClick={onSelect}
      className={`h-20 rounded-2xl flex items-center gap-3 px-[18px] transition-colors duration-150 ${
        selected
          ? 'bg-[#f0f7f3] border-2 border-[#3d7a5f]'
          : 'bg-white border-[1.5px] border-[#e8e4de]'
      }`}
    >
      <span className="text-[28px] leading-none">{country.flag}</span>
      <span
        className={`text-[16px] font-semibold flex-1 text-left truncate ${
          selected ? 'text-[#3d7a5f]' : 'text-[#1a1a1a]'
        }`}
      >
        {country.name}
      </span>
      {selected ? (
        <Check
          size={14}
          strokeWidth={3.5}
          className="text-[#3d7a5f] flex-shrink-0"
        />
      ) : (
        <ArrowRight
          size={14}
          strokeWidth={2}
          className="text-[#9a9a9a] flex-shrink-0"
        />
      )}
    </motion.button>
  );
}
