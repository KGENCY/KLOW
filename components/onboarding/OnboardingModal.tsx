'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Search, Sparkles, X } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { useT, countryToLocale } from '@/lib/i18n';
import {
  COUNTRIES,
  type Country,
} from '@/data/countries';
import {
  products as MOCK_PRODUCTS,
  creators as MOCK_CREATORS,
  FEED_THEMES,
} from '@/data/mock';

// ─────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────
type CardOption = {
  id: string;
  title: string;
  titleEn?: string;
  titleTh?: string;
  sub: string;
  subEn?: string;
  subTh?: string;
  chips: string[];
  chipsEn?: string[];
  chipsTh?: string[];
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
    titleEn: 'Dry skin',
    titleTh: 'ผิวแห้ง',
    sub: '세안 후 당김이 느껴져요',
    subEn: 'Tight feeling after washing',
    subTh: 'รู้สึกตึงหลังล้างหน้า',
    chips: ['#수분부족', '#당김', '#각질'],
    chipsEn: ['#dehydrated', '#tight', '#flaky'],
    chipsTh: ['#ขาดน้ำ', '#ตึง', '#ลอก'],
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
    titleEn: 'Oily skin',
    titleTh: 'ผิวมัน',
    sub: 'T존 번들거림이 고민이에요',
    subEn: 'T-zone gets shiny',
    subTh: 'T-zone มันเป็นเงา',
    chips: ['#피지', '#모공', '#번들거림'],
    chipsEn: ['#sebum', '#pores', '#shine'],
    chipsTh: ['#ความมัน', '#รูขุมขน', '#เป็นเงา'],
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
    titleEn: 'Combination skin',
    titleTh: 'ผิวผสม',
    sub: 'T존은 유분, U존·속은 건조해요',
    subEn: 'Oily T-zone, dry cheeks',
    subTh: 'T-zone มัน แก้มแห้ง',
    chips: ['#밸런스', '#존별케어', '#속건조'],
    chipsEn: ['#balance', '#zone-care', '#dehydrated'],
    chipsTh: ['#สมดุล', '#ดูแลแยกโซน', '#ขาดน้ำใน'],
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
    id: '민감성',
    title: '민감성 피부',
    titleEn: 'Sensitive skin',
    titleTh: 'ผิวบอบบาง',
    sub: '쉽게 붉어지고 따가워요',
    subEn: 'Easily red and stinging',
    subTh: 'แดงและแสบง่าย',
    chips: ['#저자극', '#진정', '#장벽케어'],
    chipsEn: ['#gentle', '#calming', '#barrier-care'],
    chipsTh: ['#อ่อนโยน', '#ปลอบประโลม', '#ฟื้นฟูเกราะผิว'],
    bg: 'bg-brand-mintBg',
    accent: 'text-brand-mint',
    icon: ICON(
      <>
        <path d="M24 7c7 6 12 12 12 20a12 12 0 0 1-24 0c0-8 5-14 12-20z" />
        <path d="M18 26h12M20 30c1.5 1.5 6.5 1.5 8 0" />
      </>,
    ),
  },
  {
    id: '여드름',
    title: '여드름 피부',
    titleEn: 'Pimple Acne Skin',
    titleTh: 'ผิวเป็นสิวง่าย',
    sub: '자주 뾰루지가 올라와요',
    subEn: 'Frequent breakouts',
    subTh: 'มีสิวขึ้นบ่อย',
    chips: ['#트러블', '#BHA', '#피지'],
    chipsEn: ['#breakouts', '#bha', '#sebum'],
    chipsTh: ['#สิว', '#BHA', '#ความมัน'],
    bg: 'bg-[#FFECEC]',
    accent: 'text-[#E85B5B]',
    icon: ICON(
      <>
        <circle cx="24" cy="24" r="14" />
        <circle cx="18" cy="20" r="1.8" />
        <circle cx="30" cy="22" r="1.8" />
        <circle cx="22" cy="30" r="1.8" />
      </>,
    ),
  },
];

const CONCERN: CardOption[] = [
  {
    id: 'hydration',
    title: '깊은 수분 충전',
    titleEn: 'Deep hydration',
    titleTh: 'เติมความชุ่มชื้นล้ำลึก',
    sub: '속부터 채우는 보습 루틴',
    subEn: 'A routine that hydrates from within',
    subTh: 'รูทีนที่เติมความชุ่มชื้นจากภายใน',
    chips: ['#히알루론', '#속보습', '#광채'],
    chipsEn: ['#hyaluronic', '#deep-moisture', '#glow'],
    chipsTh: ['#ไฮยาลูรอน', '#ชุ่มชื้นลึก', '#เปล่งประกาย'],
    bg: 'bg-[#EAF7FF]',
    accent: 'text-[#5BB8E8]',
    icon: ICON(
      <path d="M24 6c-7 8-12 14-12 21a12 12 0 0 0 24 0c0-7-5-13-12-21z" />,
    ),
  },
  {
    id: 'soothing',
    title: '진정 · 민감 케어',
    titleEn: 'Calm & soothe',
    titleTh: 'ปลอบประโลมผิวบอบบาง',
    sub: '붉은기와 트러블을 가라앉혀요',
    subEn: 'Quiets redness and breakouts',
    subTh: 'ลดรอยแดงและสิว',
    chips: ['#시카', '#저자극', '#장벽'],
    chipsEn: ['#cica', '#gentle', '#barrier'],
    chipsTh: ['#ซิก้า', '#อ่อนโยน', '#เกราะผิว'],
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
    titleEn: 'Brightening',
    titleTh: 'ผิวกระจ่างใส',
    sub: '맑고 균일한 피부톤',
    subEn: 'Clear and even skin tone',
    subTh: 'สีผิวกระจ่างและสม่ำเสมอ',
    chips: ['#비타민C', '#잡티', '#광채'],
    chipsEn: ['#vitamin-c', '#dark-spots', '#glow'],
    chipsTh: ['#วิตามินซี', '#รอยดำ', '#เปล่งประกาย'],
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
    titleEn: 'Firming & anti-aging',
    titleTh: 'ยกกระชับและแอนตี้เอจ',
    sub: '늘어짐과 잔주름 케어',
    subEn: 'For sagging and fine lines',
    subTh: 'ดูแลผิวหย่อนคล้อยและริ้วรอย',
    chips: ['#콜라겐', '#리프팅', '#레티놀'],
    chipsEn: ['#collagen', '#lifting', '#retinol'],
    chipsTh: ['#คอลลาเจน', '#ยกกระชับ', '#เรตินอล'],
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
    titleEn: 'Pore & sebum control',
    titleTh: 'ควบคุมรูขุมขนและความมัน',
    sub: '매끈한 결과 깨끗한 모공',
    subEn: 'Smooth texture, clean pores',
    subTh: 'ผิวเรียบเนียน รูขุมขนสะอาด',
    chips: ['#BHA', '#클레이', '#모공'],
    chipsEn: ['#bha', '#clay', '#pores'],
    chipsTh: ['#BHA', '#เคลย์', '#รูขุมขน'],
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
  const setLocale = useAppStore((s) => s.setLocale);
  const locale = useAppStore((s) => s.locale);
  const t = useT();
  const router = useRouter();

  const [stepIdx, setStepIdx] = useState(0);
  const [country, setCountry] = useState<string | null>(null);
  const [skin, setSkin] = useState<string | null>(null);
  const [concern, setConcern] = useState<string | null>(null);
  const [committing, setCommitting] = useState(false);
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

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

  // Clean up advance timer on unmount
  useEffect(() => {
    return () => {
      if (advanceTimer.current) clearTimeout(advanceTimer.current);
    };
  }, []);

  // Toss-style: select → auto-advance after short delay
  const confirmCountry = (code: string) => {
    setCountry(code);
    setLocale(countryToLocale(code));
    if (advanceTimer.current) clearTimeout(advanceTimer.current);
    advanceTimer.current = setTimeout(() => setStepIdx(1), 400);
  };

  const confirmSkin = () => {
    if (!skin) return;
    setStepIdx(2);
  };

  const confirmConcern = () => {
    if (!concern) return;
    setCommitting(true);
    setOnboarding({
      country: country!,
      skinType: skin!,
      concern: concern!,
    });
    const matched = FEED_THEMES.find((ft) => ft.concernId === concern);
    const themeQuery = matched ? `?theme=${matched.id}` : '';
    setTimeout(() => {
      setCommitting(false);
      onClose();
      router.push(`/${themeQuery}`);
    }, 1100);
  };

  // Step 0 is always English (locale not yet determined).
  // Steps 1-2 use the user's locale.
  const stepHint = [
    "We'll become the perfect KLOW for you",
    t({
      ko: '내 피부, 가장 가까운 건',
      en: 'Pick the closest match',
      th: 'เลือกแบบที่ใกล้เคียงที่สุด',
    }),
    t({ ko: '마지막 한 가지만', en: 'One last thing', th: 'สุดท้ายอีกข้อหนึ่ง' }),
  ][stepIdx];
  const stepQuestion = [
    'Choose your country!',
    t({
      ko: '내 피부 타입은?',
      en: "What's your skin type?",
      th: 'ผิวคุณเป็นแบบไหน?',
    }),
    t({
      ko: '어떤 케어가 필요해요?',
      en: 'What does your skin need?',
      th: 'ผิวคุณต้องการอะไร?',
    }),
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

          {/* Header — compact */}
          <div className="px-5 pt-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className={`h-[3px] rounded-full transition-all ${
                      i <= stepIdx
                        ? 'w-6 bg-text-black'
                        : 'w-3 bg-surface-line'
                    }`}
                  />
                ))}
                <span className="ml-1.5 text-[10px] font-extrabold tracking-wider text-text-light">
                  {stepIdx + 1} / 3
                </span>
              </div>
              <button
                onClick={onClose}
                aria-label="닫기"
                className="w-7 h-7 -mr-1.5 flex items-center justify-center rounded-full hover:bg-surface-gray"
              >
                <X size={15} className="text-text-light" />
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`title-${stepIdx}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="mt-3"
              >
                {/* Locale switch notice — only on the very first
                    step *after* country selection (i.e. step 1 = skin
                    type) and only when we actually flipped to a
                    non-Korean locale. Pinned at the very top of the
                    title block so the user immediately sees that the
                    app is now speaking their language. */}
                {stepIdx === 1 && locale !== 'ko' && (
                  <motion.div
                    initial={{ opacity: 0, y: -4, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.45, delay: 0.12, ease: 'easeOut' }}
                    className="inline-flex items-center gap-1.5 mb-2.5 bg-brand-mintBg border border-brand-mint/40 rounded-full pl-2 pr-3 py-[5px] max-w-full"
                  >
                    <Sparkles size={11} className="text-brand-mint shrink-0" />
                    <span className="text-[11px] font-semibold text-brand-mint truncate">
                      {locale === 'en'
                        ? "From here, we'll guide you in English"
                        : 'จากนี้ เราจะแนะนำเป็นภาษาไทยให้คุณ'}
                    </span>
                  </motion.div>
                )}
                <p className="text-[11px] text-text-light font-semibold">
                  {stepHint}
                </p>
                <h1 className="text-[18px] font-extrabold text-text-black tracking-tight leading-[1.25] mt-0.5">
                  {stepQuestion}
                </h1>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto no-scrollbar mt-3">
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
                    onConfirm={confirmCountry}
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

          {/* Footer — CTA + skip */}
          <div className="px-5 pt-3 pb-5 bg-white">
            {stepIdx >= 1 && (
              <motion.button
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                whileTap={{ scale: 0.96 }}
                onClick={stepIdx === 1 ? confirmSkin : confirmConcern}
                disabled={stepIdx === 1 ? !skin : !concern}
                className={`w-full rounded-full py-3.5 text-[15px] font-extrabold transition-all ${
                  (stepIdx === 1 ? skin : concern)
                    ? 'bg-text-black text-white shadow-[0_8px_20px_-6px_rgba(0,0,0,0.3)]'
                    : 'bg-surface-gray text-text-light'
                }`}
              >
                {stepIdx === 1
                  ? t({ ko: '내 루틴 찾으러 가기', en: 'Find my routine', th: 'ค้นหารูทีนของฉัน' })
                  : t({ ko: '나만의 K-뷰티 시작하기', en: 'Start my K-beauty', th: 'เริ่ม K-beauty ของฉัน' })}
              </motion.button>
            )}
            <button
              onClick={onClose}
              className="w-full text-center text-[12px] text-text-light font-semibold py-2 mt-1"
            >
              {stepIdx === 0
                ? 'Maybe later'
                : t({
                    ko: '나중에 할게요',
                    en: 'Maybe later',
                    th: 'ไว้ทีหลัง',
                  })}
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
                  {t({
                    ko: '당신만을 위한 K-뷰티',
                    en: 'K-beauty, just for you',
                    th: 'K-beauty สำหรับคุณโดยเฉพาะ',
                  })}
                </p>
                <p className="mt-1 text-[12px] text-text-gray">
                  {t({
                    ko: '지금 매칭 중이에요...',
                    en: 'Matching now…',
                    th: 'กำลังจับคู่...',
                  })}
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
// Country step — Popular cards + search only (no table)
// ─────────────────────────────────────────────────────────
const POPULAR_CARDS = ['US', 'JP', 'CN', 'VN', 'TH', 'SG', 'ID', 'KZ'] as const;

function CountryStep({
  selected,
  onConfirm,
}: {
  selected: string | null;
  onConfirm: (code: string) => void;
}) {
  const [query, setQuery] = useState('');
  const isSearching = query.trim().length > 0;

  const popularCountries = useMemo(
    () =>
      POPULAR_CARDS.map((code) =>
        COUNTRIES.find((c) => c.code === code),
      ).filter((c): c is Country => Boolean(c)),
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

  return (
    <div className="px-5 pb-3">
      {/* ── Search bar ── */}
      <div className="relative">
        <Search
          size={16}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-text-light pointer-events-none"
        />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search your country"
          className="w-full h-[46px] bg-white border-[1.5px] border-text-black rounded-2xl pl-11 pr-4 text-[14px] font-semibold text-text-black placeholder:text-text-light outline-none focus:shadow-[0_2px_12px_-4px_rgba(0,0,0,0.08)] transition-all"
        />
      </div>

      <AnimatePresence mode="wait">
        {isSearching ? (
          /* ── Search results ── */
          <motion.div
            key="search"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="mt-3 max-h-[320px] overflow-y-auto no-scrollbar"
          >
            {searchResults.length === 0 ? (
              <div className="text-center py-12 text-[13px] text-text-light">
                No countries found
              </div>
            ) : (
              <div className="space-y-0.5">
                {searchResults.map((c, i) => (
                  <motion.button
                    key={c.code}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.15, delay: 0.025 * Math.min(i, 8) }}
                    onClick={() => {
                      setQuery('');
                      onConfirm(c.code);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                      selected === c.code ? 'bg-surface-gray' : 'hover:bg-surface-gray/60'
                    }`}
                  >
                    <span className="text-[22px] leading-none">{c.flag}</span>
                    <span className="text-[14px] font-bold text-text-black flex-1 text-left truncate">
                      {c.en}
                    </span>
                    {selected === c.code && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-5 h-5 rounded-full bg-text-black flex items-center justify-center"
                      >
                        <Check size={10} strokeWidth={3} className="text-white" />
                      </motion.div>
                    )}
                  </motion.button>
                ))}
              </div>
            )}
          </motion.div>
        ) : (
          /* ── Popular cards only ── */
          <motion.div
            key="browse"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <div className="mt-5">
              <p className="text-[12px] text-text-light font-bold uppercase tracking-[0.14em] mb-2.5">
                Popular
              </p>
              <div className="grid grid-cols-2 gap-2">
                {popularCountries.map((c, i) => {
                  const isOn = selected === c.code;
                  return (
                    <motion.button
                      key={c.code}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.04 * i }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => onConfirm(c.code)}
                      className={`relative h-[72px] rounded-2xl flex items-center gap-3 px-4 transition-all duration-200 ${
                        isOn
                          ? 'bg-text-black shadow-[0_4px_16px_-4px_rgba(0,0,0,0.3)]'
                          : 'bg-white border border-surface-line hover:border-text-light/30'
                      }`}
                    >
                      <span className="text-[28px] leading-none">{c.flag}</span>
                      <span
                        className={`text-[13px] font-extrabold flex-1 text-left truncate ${
                          isOn ? 'text-white' : 'text-text-black'
                        }`}
                      >
                        {c.en}
                      </span>
                      {isOn && (
                        <motion.div
                          initial={{ scale: 0, rotate: -90 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                          className="w-5 h-5 rounded-full bg-white flex items-center justify-center flex-shrink-0"
                        >
                          <Check size={11} strokeWidth={3} className="text-text-black" />
                        </motion.div>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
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
                if (!isActive) {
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
  const t = useT();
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
        </div>
      </div>

      {/* Bottom */}
      <div className="px-4 pt-4 pb-5 bg-white">
        <h3 className="text-[18px] font-extrabold text-text-black tracking-tight">
          {t({ ko: opt.title, en: opt.titleEn, th: opt.titleTh })}
        </h3>
        <p className="text-[12px] text-text-gray mt-0.5">
          {t({ ko: opt.sub, en: opt.subEn, th: opt.subTh })}
        </p>
        <div className="mt-2.5 flex flex-wrap gap-1">
          {opt.chips.map((c, i) => (
            <span
              key={c}
              className="text-[10.5px] font-bold text-text-black/70 bg-surface-gray rounded-full px-2 py-0.5"
            >
              {t({ ko: c, en: opt.chipsEn?.[i], th: opt.chipsTh?.[i] })}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

