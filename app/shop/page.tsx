'use client';

import MobileFrame from '@/components/layout/MobileFrame';
import SkinCard from '@/components/common/SkinCard';
import Image from 'next/image';
import Link from 'next/link';
import { Search, ArrowRight, ArrowUpRight, Check, X, Sparkles } from 'lucide-react';
import { creators, products } from '@/data/mock';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { useUiStore } from '@/store/useUiStore';
import { getSkinProfile } from '@/data/skinTypes';
import { getCountryByCode } from '@/data/countries';

// ─────────────────────────────────────────────────────────
// Custom category icons (clean line SVGs — no emoji)
// ─────────────────────────────────────────────────────────
const CategoryIcon = ({ children }: { children: ReactNode }) => (
  <svg
    viewBox="0 0 24 24"
    width="26"
    height="26"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

const CATEGORIES: { key: string; label: string; icon: ReactNode }[] = [
  {
    key: 'cleanser',
    label: '클렌저',
    icon: (
      <CategoryIcon>
        <path d="M10 3h4v2h1.5L17 7v1H7V7l1.5-2H10V3z" />
        <rect x="7" y="8" width="10" height="13" rx="2.5" />
        <path d="M10 13h4" />
      </CategoryIcon>
    ),
  },
  {
    key: 'toner',
    label: '토너',
    icon: (
      <CategoryIcon>
        <rect x="9" y="3" width="6" height="3" rx="0.6" />
        <path d="M8.5 6.5h7L17 9v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9l1.5-2.5z" />
      </CategoryIcon>
    ),
  },
  {
    key: 'serum',
    label: '세럼',
    icon: (
      <CategoryIcon>
        <rect x="9.5" y="2.5" width="5" height="3" rx="0.5" />
        <path d="M11 5.5v2M13 5.5v2" />
        <path d="M8 8h8v9.5a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3V8z" />
        <path d="M10 13h4" />
      </CategoryIcon>
    ),
  },
  {
    key: 'cream',
    label: '크림',
    icon: (
      <CategoryIcon>
        <ellipse cx="12" cy="7" rx="6" ry="2" />
        <path d="M6 7v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7" />
        <path d="M9 13h6" />
      </CategoryIcon>
    ),
  },
  {
    key: 'mist',
    label: '미스트',
    icon: (
      <CategoryIcon>
        <path d="M10 3h4v3l1.5 2v11a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2V8L10 6V3z" />
        <path d="M16.5 5h2M16.5 7.5h3M16.5 10h2" />
      </CategoryIcon>
    ),
  },
  {
    key: 'suncream',
    label: '선크림',
    icon: (
      <CategoryIcon>
        <circle cx="12" cy="12" r="3.5" />
        <path d="M12 4v2M12 18v2M4 12h2M18 12h2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4" />
      </CategoryIcon>
    ),
  },
  {
    key: 'mask',
    label: '마스크',
    icon: (
      <CategoryIcon>
        <path d="M12 3c-4 0-7 3-7 8 0 6 4 10 7 10s7-4 7-10c0-5-3-8-7-8z" />
        <circle cx="9.7" cy="11" r="0.6" fill="currentColor" />
        <circle cx="14.3" cy="11" r="0.6" fill="currentColor" />
        <path d="M10 15.5h4" />
      </CategoryIcon>
    ),
  },
  {
    key: 'all',
    label: '전체',
    icon: (
      <CategoryIcon>
        <rect x="4" y="4" width="7" height="7" rx="1.5" />
        <rect x="13" y="4" width="7" height="7" rx="1.5" />
        <rect x="4" y="13" width="7" height="7" rx="1.5" />
        <rect x="13" y="13" width="7" height="7" rx="1.5" />
      </CategoryIcon>
    ),
  },
];

export default function ShopHome() {
  const router = useRouter();
  const skinType = useAppStore((s) => s.skinType);
  const country = useAppStore((s) => s.country);
  const onboardedAt = useAppStore((s) => s.onboardedAt);
  const openOnboarding = useUiStore((s) => s.openOnboarding);
  const isPersonalized = !!skinType && !!onboardedAt;
  const profile = getSkinProfile(skinType);

  return (
    <MobileFrame className="pb-24">
      {/* Top bar */}
      <header className="flex items-center justify-between px-5 pt-5 pb-2">
        <h1 className="text-text-black text-[22px] font-extrabold tracking-tight">
          KLOW
        </h1>
        <div className="flex items-center gap-2">
          <button
            aria-label="search"
            className="w-10 h-10 rounded-full bg-surface-gray flex items-center justify-center"
          >
            <Search size={18} className="text-text-black" />
          </button>
          <SkinCard variant="light" />
        </div>
      </header>

      {/* Hero — personalized when onboarded, fallback to skin test entry */}
      <section className="px-5 pt-3">
        {isPersonalized ? (
          <PersonalizedHero
            skinType={skinType!}
            countryCode={country}
            profile={profile}
            onClick={() => router.push('/my')}
          />
        ) : (
          <motion.button
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => openOnboarding()}
            className="relative w-full overflow-hidden rounded-[24px] bg-text-black text-left p-5 pr-4"
          >
            <div className="absolute -right-10 -top-10 w-44 h-44 rounded-full bg-brand-mint/15 blur-2xl" />
            <div className="absolute right-4 bottom-4 w-24 h-24 rounded-full border border-white/10" />
            <div className="absolute right-8 bottom-8 w-16 h-16 rounded-full border border-white/10" />

            <div className="relative flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-brand-mint">
                  SKIN TYPE TEST · 60s
                </p>
                <h2 className="mt-2 text-white text-[22px] font-extrabold leading-[1.25] tracking-tight">
                  내 피부와 가장 닮은
                  <br />
                  루틴 찾기
                </h2>
                <div className="mt-3 inline-flex items-center gap-1.5 text-[12px] text-white/70">
                  <span className="w-1 h-1 rounded-full bg-white/60" />
                  3단계 · 30초
                  <span className="w-1 h-1 rounded-full bg-white/60 ml-1" />
                  무료
                </div>
              </div>
              <div className="shrink-0 w-11 h-11 rounded-full bg-white text-text-black flex items-center justify-center">
                <ArrowUpRight size={20} strokeWidth={2.4} />
              </div>
            </div>
          </motion.button>
        )}

        {/* Category grid */}
        <div className="mt-6">
          <div className="flex items-end justify-between mb-3">
            <h3 className="text-[15px] font-extrabold text-text-black tracking-tight">
              카테고리
            </h3>
            <Link
              href="/discover"
              className="text-[12px] text-text-light font-semibold"
            >
              전체보기
            </Link>
          </div>

          <div className="grid grid-cols-4 gap-x-2 gap-y-4">
            {CATEGORIES.map((c, i) => (
              <motion.div
                key={c.key}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + i * 0.04, duration: 0.35 }}
              >
                <Link
                  href={
                    c.key === 'all' ? '/discover' : `/discover?cat=${c.key}`
                  }
                  className="flex flex-col items-center gap-2 group"
                >
                  <div className="w-[58px] h-[58px] rounded-2xl bg-surface-gray flex items-center justify-center text-text-black transition-colors group-hover:bg-brand-mintBg">
                    {c.icon}
                  </div>
                  <span className="text-[11.5px] font-semibold text-text-black">
                    {c.label}
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending routines */}
      <section className="px-5 pt-9">
        <div className="flex items-end justify-between mb-4">
          <div>
            <h3 className="text-[20px] font-extrabold tracking-tight text-text-black">
              지금 뜨는 루틴
            </h3>
            <p className="text-[12px] text-text-gray mt-0.5">
              이번 주 가장 많이 따라산 루틴
            </p>
          </div>
          <Link
            href="/creators"
            className="text-[12px] text-text-gray font-semibold flex items-center gap-0.5"
          >
            전체보기 <ArrowRight size={12} />
          </Link>
        </div>

        <div className="flex gap-3 overflow-x-auto -mx-5 px-5 no-scrollbar">
          {creators.map((c, i) => (
            <Link key={c.id} href={`/creator/${c.id}`} className="flex-shrink-0">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.08 }}
                className="w-[180px]"
              >
                <div className="relative w-[180px] h-[230px] rounded-2xl overflow-hidden bg-surface-gray">
                  <Image
                    src={c.heroImage}
                    alt={c.name}
                    fill
                    className="object-cover"
                    sizes="180px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute top-3 left-3 bg-brand-mint text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                    {c.match}% MATCH
                  </div>
                  <div className="absolute bottom-3 inset-x-3 text-white">
                    <p className="text-[11px] opacity-80">{c.handle}</p>
                    <p className="text-[15px] font-bold">{c.name}</p>
                  </div>
                </div>
                <p className="text-[13px] text-text-black font-semibold mt-2 leading-snug line-clamp-2">
                  {c.routineTitle}
                </p>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {/* Story strip */}
      <section className="px-5 pt-10">
        <div className="bg-surface-gray rounded-3xl p-6">
          <p className="text-[12px] text-brand-mint font-extrabold tracking-wider">
            WHY KLOW?
          </p>
          <h4 className="text-[18px] font-bold text-text-black mt-1 leading-snug">
            제품이 아닌 사람을 따라사세요.
          </h4>
          <p className="text-[13px] text-text-gray mt-2 leading-relaxed">
            광고가 아닌, 진짜 쓰는 사람의 루틴.
            <br />
            나와 비슷한 피부의 크리에이터가 검증한 K-뷰티만.
          </p>
        </div>
      </section>
    </MobileFrame>
  );
}

// ─────────────────────────────────────────────────────────
// Personalized hero — replaces the "내 피부와 가장 닮은 루틴 찾기"
// box once the user has completed onboarding.
// ─────────────────────────────────────────────────────────
function PersonalizedHero({
  skinType,
  countryCode,
  profile,
  onClick,
}: {
  skinType: string;
  countryCode: string | null;
  profile: ReturnType<typeof getSkinProfile>;
  onClick: () => void;
}) {
  const peek = products.slice(0, 3);
  const fits = profile.goodCategories.slice(0, 2);
  const avoid = profile.avoidCategories.slice(0, 1);
  const country = getCountryByCode(countryCode);

  // Pseudo match score — stable per skinType
  const match =
    skinType === '건성' ? 94 : skinType === '지성' ? 91 : skinType === '복합성' ? 89 : 92;

  return (
    <motion.button
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
      className="relative w-full text-left rounded-[26px] bg-brand-mintBg p-4"
    >
      {/* ── Top label row ───────────────────────────────── */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-1.5">
          <Sparkles size={11} className="text-brand-mint" />
          <p className="text-[10px] font-extrabold tracking-[0.18em] text-brand-mint">
            FOR YOU
          </p>
          {country && (
            <>
              <span className="text-text-light/60 text-[9px]">·</span>
              <span className="text-[10px] font-extrabold text-text-gray">
                {country.flag} {country.name}
              </span>
            </>
          )}
        </div>
        <span className="text-[10px] font-extrabold text-text-light">
          내 루틴 →
        </span>
      </div>

      {/* ── Inner white card ────────────────────────────── */}
      <div className="mt-2 bg-white rounded-[20px] p-4">
        {/* Title row */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-bold text-text-light">
              {profile.title}
            </p>
            <h2 className="mt-1 text-text-black text-[22px] font-extrabold leading-[1.2] tracking-tight">
              {skinType}을 위한
              <br />
              오늘의 루틴
            </h2>
          </div>

          {/* Soft match pill */}
          <div className="shrink-0 flex flex-col items-center justify-center w-[58px] h-[58px] rounded-full bg-brand-mintBg">
            <span className="text-text-black text-[18px] font-extrabold leading-none">
              {match}
              <span className="text-[9px] align-top">%</span>
            </span>
            <span className="text-[8px] font-extrabold tracking-wider text-brand-mint mt-0.5">
              MATCH
            </span>
          </div>
        </div>

        {/* Divider */}
        <div className="my-3.5 h-px bg-surface-line" />

        {/* Fits / avoids row */}
        <div className="flex items-start gap-3">
          {/* Fits */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1">
              <div className="w-3.5 h-3.5 rounded-full bg-brand-mint flex items-center justify-center">
                <Check size={9} strokeWidth={3.5} className="text-white" />
              </div>
              <span className="text-[9.5px] font-extrabold text-text-gray tracking-wider">
                딱 맞아요
              </span>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {fits.map((f) => (
                <span
                  key={f.id}
                  className="text-[10.5px] font-bold text-text-black bg-brand-mintBg rounded-full px-2 py-[3px]"
                >
                  {f.label}
                </span>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="w-px self-stretch bg-surface-line" />

          {/* Avoid */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1">
              <div className="w-3.5 h-3.5 rounded-full bg-surface-gray flex items-center justify-center">
                <X size={9} strokeWidth={3.5} className="text-text-light" />
              </div>
              <span className="text-[9.5px] font-extrabold text-text-light tracking-wider">
                피하세요
              </span>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {avoid.map((f) => (
                <span
                  key={f.id}
                  className="text-[10.5px] font-bold text-text-light bg-surface-gray rounded-full px-2 py-[3px]"
                >
                  {f.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer: peek + CTA */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center -space-x-2">
            {peek.map((p) => (
              <div
                key={p.id}
                className="relative w-7 h-7 rounded-full overflow-hidden border-2 border-white bg-surface-gray ring-1 ring-surface-line"
              >
                <Image src={p.image} alt="" fill sizes="28px" className="object-cover" />
              </div>
            ))}
            <div className="relative w-7 h-7 rounded-full overflow-hidden border-2 border-white bg-surface-gray ring-1 ring-surface-line">
              <Image
                src={creators[0].profileImage}
                alt=""
                fill
                sizes="28px"
                className="object-cover"
              />
            </div>
            <span className="pl-2.5 text-[10.5px] font-bold text-text-gray">
              맞춤 추천 12개
            </span>
          </div>

          <div className="flex items-center gap-1 rounded-full bg-text-black text-white px-3 py-1.5">
            <span className="text-[11px] font-extrabold">보러가기</span>
            <ArrowUpRight size={12} strokeWidth={2.8} />
          </div>
        </div>
      </div>
    </motion.button>
  );
}
