'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, Search, MapPin, Sparkles, X } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import {
  COUNTRIES,
  CONTINENTS,
  type Country,
} from '@/data/countries';
import { products as MOCK_PRODUCTS, creators as MOCK_CREATORS } from '@/data/mock';

// ─────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────
type CardOption = {
  id: string;
  title: string;
  sub: string;
  chips: string[];
  bg: string;
  accent: string;
  icon: React.ReactNode;
};

const ICON = (children: React.ReactNode) => (
  <svg
    viewBox="0 0 48 48"
    width="48"
    height="48"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

const SKIN: CardOption[] = [
  {
    id: '건성',
    title: '건성 피부',
    sub: '세안 후 당김이 느껴져요',
    chips: ['#수분부족', '#당김', '#각질'],
    bg: 'bg-[#EAF7FF]',
    accent: 'text-[#5BB8E8]',
    icon: ICON(
      <>
        <path d="M24 6c-7 8-12 14-12 21a12 12 0 0 0 24 0c0-7-5-13-12-21z" />
        <path d="M22 26c-2 2-2 5 0 7" />
      </>,
    ),
  },
  {
    id: '지성',
    title: '지성 피부',
    sub: 'T존 번들거림이 고민이에요',
    chips: ['#피지', '#모공', '#번들거림'],
    bg: 'bg-[#FFF6E5]',
    accent: 'text-[#E8A85B]',
    icon: ICON(
      <>
        <circle cx="24" cy="24" r="9" />
        <path d="M24 6v4M24 38v4M6 24h4M38 24h4M11 11l3 3M34 34l3 3M11 37l3-3M34 14l3-3" />
      </>,
    ),
  },
  {
    id: '복합성',
    title: '복합성 피부',
    sub: 'T존은 유분, U존은 건조',
    chips: ['#밸런스', '#존별케어'],
    bg: 'bg-[#FFE9F0]',
    accent: 'text-[#E87BA0]',
    icon: ICON(
      <>
        <circle cx="24" cy="24" r="14" />
        <path d="M24 10v28" />
        <path d="M16 18c2 2 2 5 0 7M32 24c2 2 2 5 0 7" />
      </>,
    ),
  },
  {
    id: '수부지',
    title: '수부지',
    sub: '겉은 번들, 속은 사막',
    chips: ['#속건조', '#겉번들', '#장벽케어'],
    bg: 'bg-brand-mintBg',
    accent: 'text-brand-mint',
    icon: ICON(
      <>
        <path d="M24 8c-6 8-10 13-10 19a10 10 0 0 0 20 0c0-6-4-11-10-19z" />
        <path d="M18 28c2 3 6 4 10 2" />
      </>,
    ),
  },
];

const CONCERN: CardOption[] = [
  {
    id: 'hydration',
    title: '깊은 수분 충전',
    sub: '속부터 채우는 보습 루틴',
    chips: ['#히알루론', '#속보습', '#광채'],
    bg: 'bg-[#EAF7FF]',
    accent: 'text-[#5BB8E8]',
    icon: ICON(
      <path d="M24 6c-7 8-12 14-12 21a12 12 0 0 0 24 0c0-7-5-13-12-21z" />,
    ),
  },
  {
    id: 'soothing',
    title: '진정 · 민감 케어',
    sub: '붉은기와 트러블을 가라앉혀요',
    chips: ['#시카', '#저자극', '#장벽'],
    bg: 'bg-brand-mintBg',
    accent: 'text-brand-mint',
    icon: ICON(
      <>
        <path d="M14 26c0-8 4-14 10-18 6 4 10 10 10 18s-4 14-10 14-10-6-10-14z" />
        <path d="M24 18v14M18 24h12" />
      </>,
    ),
  },
  {
    id: 'brightening',
    title: '브라이트닝 · 톤업',
    sub: '맑고 균일한 피부톤',
    chips: ['#비타민C', '#잡티', '#광채'],
    bg: 'bg-[#FFFAE5]',
    accent: 'text-[#E0B82E]',
    icon: ICON(
      <>
        <circle cx="24" cy="24" r="8" />
        <path d="M24 8v3M24 37v3M8 24h3M37 24h3M13 13l2 2M33 33l2 2M13 35l2-2M33 15l2-2" />
      </>,
    ),
  },
  {
    id: 'anti-aging',
    title: '탄력 · 안티에이징',
    sub: '늘어짐과 잔주름 케어',
    chips: ['#콜라겐', '#리프팅', '#레티놀'],
    bg: 'bg-[#FFE9F0]',
    accent: 'text-[#E87BA0]',
    icon: ICON(
      <>
        <path d="M10 30c4-10 10-16 28-20" />
        <path d="M10 30l6 4M10 30l-2-6" />
        <circle cx="34" cy="14" r="2.5" />
      </>,
    ),
  },
  {
    id: 'pore',
    title: '모공 · 피지 컨트롤',
    sub: '매끈한 결과 깨끗한 모공',
    chips: ['#BHA', '#클레이', '#모공'],
    bg: 'bg-[#F1ECFF]',
    accent: 'text-[#9F87E8]',
    icon: ICON(
      <>
        <circle cx="24" cy="24" r="14" />
        <circle cx="18" cy="20" r="1.5" />
        <circle cx="28" cy="22" r="1.5" />
        <circle cx="22" cy="29" r="1.5" />
        <circle cx="30" cy="29" r="1.5" />
      </>,
    ),
  },
];

// ─────────────────────────────────────────────────────────
// Modal
// ─────────────────────────────────────────────────────────
export default function OnboardingModal({ onClose }: { onClose: () => void }) {
  const setOnboarding = useAppStore((s) => s.setOnboarding);

  const [stepIdx, setStepIdx] = useState(0);
  const [country, setCountry] = useState<string | null>(null);
  const [skin, setSkin] = useState<string | null>(null);
  const [concern, setConcern] = useState<string | null>(null);
  const [committing, setCommitting] = useState(false);

  // ── browser-locale auto-detect (꿀팁) ──
  const detectedCountry = useMemo<string | null>(() => {
    if (typeof navigator === 'undefined') return null;
    const lang = navigator.language || (navigator.languages && navigator.languages[0]);
    if (!lang) return null;
    const region = lang.split('-')[1]?.toUpperCase();
    if (!region) return null;
    return COUNTRIES.find((c) => c.code === region)?.code ?? null;
  }, []);

  // Pre-select detected country (only once)
  useEffect(() => {
    if (detectedCountry && !country) setCountry(detectedCountry);
  }, [detectedCountry]); // eslint-disable-line

  // Lock body scroll while open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const canNext =
    (stepIdx === 0 && !!country) ||
    (stepIdx === 1 && !!skin) ||
    (stepIdx === 2 && !!concern);

  const next = () => {
    if (!canNext) return;
    if (stepIdx < 2) {
      setStepIdx(stepIdx + 1);
    } else {
      setCommitting(true);
      setOnboarding({
        country: country!,
        skinType: skin!,
        concern: concern!,
      });
      setTimeout(() => {
        setCommitting(false);
        onClose();
      }, 1100);
    }
  };

  const ctaLabel =
    stepIdx === 0
      ? '이 지역으로 시작하기'
      : stepIdx === 1
        ? '이 피부에 맞는 제품 보기'
        : '이 조건으로 추천 받기';

  const stepHint = ['맞춤 추천을 시작하기 전에', '내 피부, 가장 가까운 건', '마지막 한 가지만'][stepIdx];
  const stepQuestion = [
    '어디에서 받아보세요?',
    '내 피부 타입은 어떤가요?',
    '어떤 케어가 필요하세요?',
  ][stepIdx];

  return (
    <AnimatePresence>
      <motion.div
        key="onboarding-modal"
        className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center"
      >
        {/* Backdrop — page barely visible behind */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-text-black/55 backdrop-blur-[3px]"
          onClick={onClose}
        />

        {/* Sheet */}
        <motion.div
          initial={{ y: 40, opacity: 0, scale: 0.985 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 30, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          className="relative w-full max-w-[440px] mx-auto bg-white rounded-t-[28px] sm:rounded-[28px] max-h-[90vh] flex flex-col overflow-hidden shadow-[0_24px_60px_-12px_rgba(0,0,0,0.35)]"
        >
          {/* Drag indicator (mobile sheet feel) */}
          <div className="pt-2.5 pb-1 flex justify-center sm:hidden">
            <div className="w-10 h-1 rounded-full bg-surface-line" />
          </div>

          {/* Header */}
          <div className="px-5 pt-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className={`h-[3px] rounded-full transition-all ${
                      i <= stepIdx
                        ? 'w-7 bg-text-black'
                        : 'w-3.5 bg-surface-line'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={onClose}
                aria-label="닫기"
                className="w-8 h-8 -mr-1.5 flex items-center justify-center rounded-full hover:bg-surface-gray"
              >
                <X size={16} className="text-text-light" />
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`title-${stepIdx}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="mt-5"
              >
                <p className="text-[11px] font-extrabold tracking-[0.18em] text-brand-mint">
                  STEP {stepIdx + 1} / 3
                </p>
                <p className="text-[12.5px] text-text-light font-semibold mt-1.5">
                  {stepHint}
                </p>
                <h1 className="text-[22px] font-extrabold text-text-black tracking-tight leading-[1.25] mt-0.5">
                  {stepQuestion}
                </h1>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto no-scrollbar mt-5">
            <AnimatePresence mode="wait">
              {stepIdx === 0 && (
                <motion.div
                  key="step-country"
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.25 }}
                >
                  <CountryStep
                    selected={country}
                    onSelect={setCountry}
                    detected={detectedCountry}
                  />
                </motion.div>
              )}

              {stepIdx === 1 && (
                <motion.div
                  key="step-skin"
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.25 }}
                >
                  <CardCarousel
                    options={SKIN}
                    selected={skin}
                    onSelect={setSkin}
                  />
                </motion.div>
              )}

              {stepIdx === 2 && (
                <motion.div
                  key="step-concern"
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.25 }}
                >
                  <CardCarousel
                    options={CONCERN}
                    selected={concern}
                    onSelect={setConcern}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer CTAs */}
          <div className="px-5 pt-3 pb-5 bg-white border-t border-surface-line/60">
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={next}
              disabled={!canNext}
              className={`w-full h-[54px] rounded-2xl font-extrabold text-[14.5px] flex items-center justify-center gap-2 transition-colors ${
                canNext
                  ? 'bg-text-black text-white'
                  : 'bg-surface-gray text-text-light'
              }`}
            >
              {ctaLabel}
              <ArrowRight size={17} strokeWidth={2.6} />
            </motion.button>
            <button
              onClick={onClose}
              className="w-full text-center text-[12px] text-text-light font-semibold pt-3"
            >
              나중에 할게요
            </button>
          </div>

          {/* Committing overlay */}
          <AnimatePresence>
            {committing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-white/96 backdrop-blur-sm flex flex-col items-center justify-center z-40"
              >
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className="w-14 h-14 rounded-full bg-brand-mint flex items-center justify-center"
                >
                  <Sparkles size={24} className="text-white" />
                </motion.div>
                <p className="mt-4 text-[15px] font-extrabold text-text-black">
                  당신만을 위한 K-뷰티
                </p>
                <p className="mt-1 text-[12px] text-text-gray">
                  지금 매칭 중이에요...
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─────────────────────────────────────────────────────────
// Country step — search + continent + grid (auto-detected)
// ─────────────────────────────────────────────────────────
function CountryStep({
  selected,
  onSelect,
  detected,
}: {
  selected: string | null;
  onSelect: (code: string) => void;
  detected: string | null;
}) {
  const [query, setQuery] = useState('');
  const [continent, setContinent] = useState<string>('all');

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COUNTRIES.filter((c) => {
      if (continent !== 'all' && c.continent !== continent) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.en.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q)
      );
    });
  }, [query, continent]);

  const detectedCountry = detected
    ? COUNTRIES.find((c) => c.code === detected)
    : null;

  return (
    <div className="px-5 pb-3">
      {/* Search */}
      <div className="relative">
        <Search
          size={15}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-light"
        />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="국가 검색 (예: Japan, 한국)"
          className="w-full bg-surface-gray rounded-full pl-9 pr-4 py-2.5 text-[13px] font-medium text-text-black placeholder:text-text-light outline-none focus:bg-brand-mintBg transition-colors"
        />
      </div>

      {/* Auto-detect chip */}
      {detectedCountry && (
        <button
          onClick={() => onSelect(detectedCountry.code)}
          className={`mt-3 w-full rounded-2xl px-3.5 py-3 flex items-center gap-2.5 border transition-colors ${
            selected === detectedCountry.code
              ? 'bg-brand-mintBg border-brand-mint'
              : 'bg-surface-gray border-transparent'
          }`}
        >
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[18px]">
            {detectedCountry.flag}
          </div>
          <div className="flex-1 text-left min-w-0">
            <div className="flex items-center gap-1">
              <MapPin size={10} className="text-brand-mint" />
              <p className="text-[10px] font-extrabold tracking-wider text-brand-mint">
                AUTO DETECTED
              </p>
            </div>
            <p className="text-[13px] font-extrabold text-text-black mt-0.5">
              {detectedCountry.name}
            </p>
          </div>
          {selected === detectedCountry.code && (
            <div className="w-5 h-5 rounded-full bg-text-black flex items-center justify-center">
              <Check size={11} strokeWidth={3.5} className="text-white" />
            </div>
          )}
        </button>
      )}

      {/* Continent pills */}
      <div className="mt-4 -mx-5 px-5 overflow-x-auto no-scrollbar">
        <div className="flex gap-1.5 w-max">
          {CONTINENTS.map((c) => {
            const active = continent === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setContinent(c.id)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-[11.5px] font-extrabold transition-colors ${
                  active
                    ? 'bg-text-black text-white'
                    : 'bg-surface-gray text-text-gray'
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid */}
      <div className="mt-3 grid grid-cols-2 gap-2 pb-2">
        {list.map((c) => {
          const isSelected = selected === c.code;
          return (
            <button
              key={c.code}
              onClick={() => onSelect(c.code)}
              className={`relative rounded-2xl px-3 py-2.5 flex items-center gap-2.5 border transition-all ${
                isSelected
                  ? 'bg-brand-mintBg border-brand-mint'
                  : 'bg-surface-gray border-transparent hover:bg-brand-mintBg/50'
              }`}
            >
              <span className="text-[20px] leading-none">{c.flag}</span>
              <span className="text-[12.5px] font-extrabold text-text-black truncate">
                {c.name}
              </span>
              {isSelected && (
                <div className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-text-black flex items-center justify-center">
                  <Check size={9} strokeWidth={3.5} className="text-white" />
                </div>
              )}
            </button>
          );
        })}
        {list.length === 0 && (
          <div className="col-span-2 text-center py-8 text-[12px] text-text-light">
            검색 결과가 없어요
          </div>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// Card carousel (skin / concern steps)
// ─────────────────────────────────────────────────────────
function CardCarousel({
  options,
  selected,
  onSelect,
}: {
  options: CardOption[];
  selected: string | null;
  onSelect: (id: string) => void;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const onScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const cardW = el.firstElementChild
      ? (el.firstElementChild as HTMLElement).offsetWidth + 12
      : 1;
    const idx = Math.round(el.scrollLeft / cardW);
    if (idx !== activeIdx) setActiveIdx(idx);
  };

  // Auto-select the centered card
  useEffect(() => {
    if (options[activeIdx]) onSelect(options[activeIdx].id);
  }, [activeIdx]); // eslint-disable-line

  const peekProducts = useMemo(() => MOCK_PRODUCTS.slice(0, 3), []);
  const peekCreator = MOCK_CREATORS[0];

  return (
    <div>
      <div
        ref={scrollerRef}
        onScroll={onScroll}
        className="flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar pl-5 pr-[22%] pb-3"
      >
        {options.map((opt, i) => {
          const isActive = i === activeIdx;
          const isSelected = selected === opt.id;
          return (
            <motion.button
              key={opt.id}
              onClick={() => {
                if (isActive) {
                  onSelect(opt.id);
                } else {
                  scrollerRef.current?.scrollTo({
                    left:
                      ((scrollerRef.current.firstElementChild as HTMLElement)
                        .offsetWidth +
                        12) *
                      i,
                    behavior: 'smooth',
                  });
                }
              }}
              animate={{
                scale: isActive ? 1 : 0.94,
                opacity: isActive ? 1 : 0.5,
              }}
              transition={{ type: 'spring', stiffness: 240, damping: 24 }}
              className="snap-center shrink-0 w-[74%] text-left"
            >
              <CardView
                opt={opt}
                selected={isSelected}
                peekProducts={peekProducts}
                peekCreator={peekCreator}
              />
            </motion.button>
          );
        })}
      </div>

      <div className="mt-2 flex items-center justify-center gap-1.5">
        {options.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all ${
              i === activeIdx ? 'w-5 bg-text-black' : 'w-1.5 bg-surface-line'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// Card visual
// ─────────────────────────────────────────────────────────
function CardView({
  opt,
  selected,
  peekProducts,
  peekCreator,
}: {
  opt: CardOption;
  selected: boolean;
  peekProducts: typeof MOCK_PRODUCTS;
  peekCreator: typeof MOCK_CREATORS[number];
}) {
  return (
    <div
      className={`relative rounded-[24px] overflow-hidden bg-white border transition-all ${
        selected
          ? 'border-text-black shadow-[0_14px_30px_-14px_rgba(0,0,0,0.18)]'
          : 'border-surface-line'
      }`}
    >
      {/* Top color block */}
      <div className={`relative ${opt.bg} h-[160px] px-4 pt-4`}>
        {selected && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute top-3 right-3 w-6 h-6 rounded-full bg-text-black text-white flex items-center justify-center"
          >
            <Check size={12} strokeWidth={3} />
          </motion.div>
        )}

        <div className={opt.accent}>{opt.icon}</div>

        {/* Recommendation hint */}
        <div className="absolute left-4 right-4 bottom-3.5 flex items-center gap-1.5">
          {peekProducts.map((p, i) => (
            <div
              key={p.id}
              className="relative w-7 h-7 rounded-lg overflow-hidden border border-white bg-white"
              style={{ filter: selected ? 'none' : 'blur(1px)' }}
            >
              <Image src={p.image} alt="" fill sizes="28px" className="object-cover" />
            </div>
          ))}
          <div className="relative w-7 h-7 rounded-lg overflow-hidden border-2 border-white bg-white">
            <Image
              src={peekCreator.profileImage}
              alt=""
              fill
              sizes="28px"
              className="object-cover"
            />
          </div>
          <span className="ml-0.5 text-[9.5px] font-extrabold text-text-black/65 tracking-wide">
            추천 대기중
          </span>
        </div>
      </div>

      {/* Bottom */}
      <div className="px-4 pt-4 pb-5 bg-white">
        <h3 className="text-[18px] font-extrabold text-text-black tracking-tight">
          {opt.title}
        </h3>
        <p className="text-[12px] text-text-gray mt-0.5">{opt.sub}</p>
        <div className="mt-2.5 flex flex-wrap gap-1">
          {opt.chips.map((c) => (
            <span
              key={c}
              className="text-[10.5px] font-bold text-text-black/70 bg-surface-gray rounded-full px-2 py-0.5"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// Re-export type for convenience
export type { Country };
