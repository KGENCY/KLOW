'use client';

import { useState } from 'react';
import MobileFrame from '@/components/layout/MobileFrame';
import ConciergeBanner from '@/components/shop/ConciergeBanner';
import MySkinPicks from '@/components/shop/MySkinPicks';
import SearchLauncherSheet from '@/components/shop/SearchLauncherSheet';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronRight, Search } from 'lucide-react';
import { creators, products, brands } from '@/data/mock';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { useT, type Translatable, SKIN_TYPE_NAME, CONCERN_LABEL } from '@/lib/i18n';
import { useAppStore } from '@/store/useAppStore';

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

const CATEGORIES: { key: string; label: Translatable; icon: ReactNode }[] = [
  {
    key: 'cleanser',
    label: { ko: '클렌저', en: 'Cleanser', th: 'คลีนเซอร์' },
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
    label: { ko: '토너', en: 'Toner', th: 'โทเนอร์' },
    icon: (
      <CategoryIcon>
        <rect x="9" y="3" width="6" height="3" rx="0.6" />
        <path d="M8.5 6.5h7L17 9v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9l1.5-2.5z" />
      </CategoryIcon>
    ),
  },
  {
    key: 'serum',
    label: { ko: '세럼', en: 'Serum', th: 'เซรั่ม' },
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
    label: { ko: '크림', en: 'Cream', th: 'ครีม' },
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
    label: { ko: '미스트', en: 'Mist', th: 'มิสต์' },
    icon: (
      <CategoryIcon>
        <path d="M10 3h4v3l1.5 2v11a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2V8L10 6V3z" />
        <path d="M16.5 5h2M16.5 7.5h3M16.5 10h2" />
      </CategoryIcon>
    ),
  },
  {
    key: 'suncream',
    label: { ko: '선크림', en: 'Sunscreen', th: 'กันแดด' },
    icon: (
      <CategoryIcon>
        <circle cx="12" cy="12" r="3.5" />
        <path d="M12 4v2M12 18v2M4 12h2M18 12h2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4" />
      </CategoryIcon>
    ),
  },
  {
    key: 'mask',
    label: { ko: '마스크', en: 'Mask', th: 'มาสก์' },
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
    key: 'etc',
    label: { ko: '기타', en: 'More', th: 'อื่นๆ' },
    icon: (
      <CategoryIcon>
        <circle cx="6" cy="12" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="18" cy="12" r="1.4" fill="currentColor" stroke="none" />
      </CategoryIcon>
    ),
  },
];

export default function ShopHome() {
  const t = useT();
  const skinType = useAppStore((s) => s.skinType);
  const concern = useAppStore((s) => s.concern);
  const [searchOpen, setSearchOpen] = useState(false);

  const skinTypeT = skinType ? SKIN_TYPE_NAME[skinType] : undefined;
  const skinTypeLabel = skinTypeT ? t(skinTypeT) : '';
  const concernT = concern ? CONCERN_LABEL[concern] : undefined;
  const concernLabel = concernT ? t(concernT) : '';
  return (
    <MobileFrame className="pb-24">
      {/* Top bar */}
      <header className="relative flex items-center justify-center px-5 pt-5 pb-2">
        <Image
          src="/KLOW 텍스트로고.png"
          alt="KLOW"
          width={110}
          height={38}
          priority
          className="h-[38px] w-auto object-contain"
        />
      </header>

      {/* Hero — KLOW 컨시어지 배너 */}
      <section className="px-5 pt-3">
        <ConciergeBanner />

        {/* Category grid */}
        <div className="mt-6">
          <div className="flex items-end justify-between mb-3">
            <h3 className="text-[15px] font-extrabold text-text-black tracking-tight">
              {t({ ko: '카테고리', en: 'Categories', th: 'หมวดหมู่' })}
            </h3>
            <Link
              href="/discover"
              className="text-[12px] text-text-light font-semibold"
            >
              {t({ ko: '전체보기', en: 'See all', th: 'ดูทั้งหมด' })}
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
                  href={`/shop/category/${c.key}`}
                  className="flex flex-col items-center gap-2 group w-full"
                >
                  <div className="w-[58px] h-[58px] rounded-2xl flex items-center justify-center transition-all bg-surface-gray text-text-black group-hover:bg-[#F3EEFF] group-hover:text-[#6B46E5]">
                    {c.icon}
                  </div>
                  <span className="text-[11.5px] font-semibold text-text-black">
                    {t(c.label)}
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* K-SKINCARE PICK — 내 피부 맞춤 섹션 (미온보딩 시 null) */}
      <MySkinPicks />

      {/* Trending routines */}
      <section className="px-5 pt-9">
        <div className="flex items-end justify-between mb-4">
          <div>
            <h3 className="text-[20px] font-extrabold tracking-tight text-text-black">
              {skinTypeLabel && concernLabel
                ? t({
                    ko: `${skinTypeLabel} ${concernLabel}`,
                    en: `${skinTypeLabel} ${concernLabel}`,
                    th: `${skinTypeLabel} ${concernLabel}`,
                  })
                : t({
                    ko: '지금 뜨는 루틴',
                    en: 'Trending routines',
                    th: 'รูทีนยอดฮิต',
                  })}
            </h3>
            <p className="text-[15px] font-extrabold tracking-tight text-text-black mt-0.5">
              K-BEAUTY CREATOR&apos;S PICK
            </p>
          </div>
          <Link
            href="/creators"
            className="text-[12px] text-text-gray font-semibold flex items-center gap-0.5"
          >
            {t({ ko: '전체보기', en: 'See all', th: 'ดูทั้งหมด' })} <ArrowRight size={12} />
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

      {/* 크리에이터 루틴 — (피부타입)(케어) 루틴 */}
      <section className="pt-9">
        <div className="flex items-center justify-between px-5 mb-4">
          <h3 className="text-[20px] font-extrabold tracking-tight text-text-black">
            {skinTypeLabel && concernLabel
              ? t({
                  ko: `${skinTypeLabel} ${concernLabel} 루틴`,
                  en: `${skinTypeLabel} ${concernLabel} Routine`,
                  th: `รูทีน ${skinTypeLabel} ${concernLabel}`,
                })
              : t({
                  ko: '추천 루틴',
                  en: 'Recommended Routines',
                  th: 'รูทีนแนะนำ',
                })}
          </h3>
          <Link
            href="/creators"
            className="text-[12px] text-text-gray font-semibold flex items-center gap-0.5"
          >
            {t({ ko: '전체보기', en: 'See all', th: 'ดูทั้งหมด' })}
            <ChevronRight size={14} />
          </Link>
        </div>
        <div className="overflow-x-auto no-scrollbar">
          <div className="flex gap-3 px-5">
            {creators.flatMap((c) =>
              c.routines.slice(0, 1).map((r) => {
                const routineProducts = r.products
                  .map((pid) => products.find((p) => p.id === pid))
                  .filter((p): p is typeof products[number] => !!p);
                return (
                  <Link
                    key={r.id}
                    href={`/creator/${c.id}?routine=${r.id}`}
                    className="shrink-0 w-[220px]"
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-2xl bg-surface-gray p-4"
                    >
                      {/* 크리에이터 프로필 */}
                      <div className="flex items-center gap-2 mb-3">
                        <div className="relative w-8 h-8 rounded-full overflow-hidden bg-white">
                          <Image
                            src={c.profileImage}
                            alt={c.name}
                            fill
                            className="object-cover"
                            sizes="32px"
                          />
                        </div>
                        <div>
                          <p className="text-[12px] font-bold text-text-black">{c.name}</p>
                          <p className="text-[10px] text-text-gray">{c.handle}</p>
                        </div>
                      </div>
                      {/* 루틴 제목 */}
                      <p className="text-[13px] font-bold text-text-black mb-3 line-clamp-2 leading-snug">
                        {r.title}
                      </p>
                      {/* 제품 썸네일 */}
                      <div className="flex gap-1.5 mb-3">
                        {routineProducts.slice(0, 4).map((p) => (
                          <div
                            key={p.id}
                            className="w-11 h-11 rounded-lg bg-white flex items-center justify-center overflow-hidden"
                          >
                            <Image
                              src={p.image}
                              alt={p.name}
                              width={36}
                              height={36}
                              className="object-contain"
                            />
                          </div>
                        ))}
                        {routineProducts.length > 4 && (
                          <div className="w-11 h-11 rounded-lg bg-white flex items-center justify-center text-[10px] font-bold text-text-gray">
                            +{routineProducts.length - 4}
                          </div>
                        )}
                      </div>
                      {/* 가격 */}
                      <span className="text-[11px] text-[#9CA3AF] line-through">
                        ${r.originalTotal}
                      </span>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-[12px] font-extrabold text-brand-saleRed">
                          -{r.savedPercent}%
                        </span>
                        <span className="text-[14px] font-extrabold text-[#111827]">
                          ${r.bundlePrice}
                        </span>
                      </div>
                    </motion.div>
                  </Link>
                );
              }),
            )}
          </div>
        </div>
      </section>

      {/* 브랜드 — 옮겨온 섹션 */}
      <section className="pt-9 pb-2">
        <div className="flex items-center justify-between px-5 mb-4">
          <h3 className="text-[20px] font-extrabold tracking-tight text-text-black">
            {t({ ko: '브랜드', en: 'Brands', th: 'แบรนด์' })}
          </h3>
        </div>
        <div className="overflow-x-auto no-scrollbar">
          <div className="flex gap-3 px-5">
            {brands.map((b) => (
              <div
                key={b.id}
                className="shrink-0 w-[200px] rounded-2xl bg-surface-gray p-5"
              >
                <div className="w-12 h-12 rounded-full bg-white mb-3 flex items-center justify-center text-[11px] font-bold text-text-black">
                  {b.initial}
                </div>
                <h4 className="text-sm font-bold text-text-black mb-1">
                  {b.name}
                </h4>
                <p className="text-xs text-text-gray">{b.tagline}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Floating search button — opens launcher sheet */}
      <button
        type="button"
        onClick={() => setSearchOpen(true)}
        aria-label={t({
          ko: '검색 열기',
          en: 'Open search',
          th: 'เปิดค้นหา',
        })}
        className="fixed bottom-28 z-30"
        style={{
          right: 'max(1.75rem, calc(50% - 240px + 1.75rem))',
        }}
      >
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, type: 'spring', stiffness: 260, damping: 20 }}
          whileTap={{ scale: 0.92 }}
          className="relative inline-flex w-[68px] h-[68px] rounded-full items-center justify-center text-white"
          style={{
            background:
              'linear-gradient(135deg, #A78BFA 0%, #7C3AED 55%, #5B21B6 100%)',
            boxShadow:
              '0 18px 36px -10px rgba(124,58,237,0.55), 0 6px 14px -6px rgba(91,33,182,0.45)',
          }}
        >
          {/* Soft halo */}
          <span
            className="absolute inset-0 rounded-full"
            style={{ boxShadow: '0 0 0 8px rgba(167,139,250,0.18)' }}
          />
          {/* Pulsing ring */}
          <motion.span
            className="absolute inset-0 rounded-full border-2 border-white/45"
            animate={{ scale: [1, 1.22, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <Search size={28} strokeWidth={2.6} />
        </motion.span>
      </button>

      <SearchLauncherSheet open={searchOpen} onClose={() => setSearchOpen(false)} />
    </MobileFrame>
  );
}

