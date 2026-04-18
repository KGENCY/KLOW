'use client';

import { useMemo, useState } from 'react';
import MobileFrame from '@/components/layout/MobileFrame';
import ConciergeBanner from '@/components/shop/ConciergeBanner';
import MySkinPicks from '@/components/shop/MySkinPicks';
import SearchLauncherSheet from '@/components/shop/SearchLauncherSheet';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Droplet, Sparkles, CircleDot, Sun, AlertCircle, Search } from 'lucide-react';
import { products, brands, type ProductCategoryKey } from '@/data/mock';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { useT, type Translatable } from '@/lib/i18n';

// ─── Concern chips (compact: small icon left + text right) ──────
type ConcernFilterKey = 'hydration' | 'antiaging' | 'pore' | 'acne' | 'glow';
const CONCERN_TAGS: Record<ConcernFilterKey, string[]> = {
  hydration: ['hydration'],
  antiaging: ['anti-aging', 'elasticity'],
  pore: ['pore'],
  acne: ['acne'],
  glow: ['brightening', 'dead_skin'],
};
const CONCERN_CHIPS: {
  key: ConcernFilterKey;
  label: Translatable;
  icon: ReactNode;
}[] = [
  {
    key: 'hydration',
    label: { ko: '수분', en: 'Hydration', th: 'ชุ่มชื้น' },
    icon: <Droplet size={13} strokeWidth={2.2} />,
  },
  {
    key: 'antiaging',
    label: { ko: '안티에이징', en: 'Antiaging', th: 'ลดริ้วรอย' },
    icon: <Sparkles size={13} strokeWidth={2.2} />,
  },
  {
    key: 'pore',
    label: { ko: '모공', en: 'Pore', th: 'รูขุมขน' },
    icon: <CircleDot size={13} strokeWidth={2.2} />,
  },
  {
    key: 'acne',
    label: { ko: '트러블', en: 'Acne', th: 'สิว' },
    icon: <AlertCircle size={13} strokeWidth={2.2} />,
  },
  {
    key: 'glow',
    label: { ko: '광채', en: 'Glow', th: 'ผิวกระจ่าง' },
    icon: <Sun size={13} strokeWidth={2.2} />,
  },
];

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

const CATEGORIES: { key: ProductCategoryKey; label: Translatable; icon: ReactNode }[] = [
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
    key: 'mist',
    label: { ko: '미스트', en: 'Mist', th: 'มิสต์' },
    icon: (
      <CategoryIcon>
        <path d="M10 3h4v3l1.5 2v11a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2V8L10 6V3z" />
        <path d="M16.5 5h2M16.5 7.5h3M16.5 10h2" />
      </CategoryIcon>
    ),
  },
];

export default function ShopHome() {
  const t = useT();
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeConcern, setActiveConcern] = useState<ConcernFilterKey>('hydration');
  const [activeCategory, setActiveCategory] = useState<ProductCategoryKey | null>(null);

  // Concern products — filtered by active concern tag
  const concernProducts = useMemo(() => {
    const tags = CONCERN_TAGS[activeConcern];
    const matched = products.filter((p) =>
      p.concerns?.some((c) => tags.includes(c)),
    );
    return (matched.length ? matched : products).slice(0, 12);
  }, [activeConcern]);

  // KLOW 할인제품 — 할인율 큰 순
  const discountPicks = useMemo(
    () =>
      products
        .filter((p) => p.discount && p.discount > 0)
        .sort((a, b) => (b.discount ?? 0) - (a.discount ?? 0))
        .slice(0, 10),
    [],
  );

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
      </section>

      {/* Category strip — horizontal drag, tap to filter MySkinPicks; See all → /shop/category/cleanser */}
      <section className="mt-5">
        <div className="flex items-end justify-between px-5 mb-2">
          <h3 className="text-[15px] font-extrabold tracking-tight text-text-black">
            {t({ ko: '카테고리', en: 'Categories', th: 'หมวดหมู่' })}
          </h3>
          <Link
            href="/shop/category/cleanser"
            className="inline-flex items-center gap-0.5 text-[12px] font-semibold text-text-gray"
          >
            {t({ ko: '전체보기', en: 'See all', th: 'ดูทั้งหมด' })}
            <ArrowRight size={12} />
          </Link>
        </div>
        <div className="overflow-x-auto no-scrollbar">
          <div className="flex gap-3 px-5">
            {CATEGORIES.map((c, i) => {
              const active = activeCategory === c.key;
              return (
                <motion.button
                  key={c.key}
                  type="button"
                  onClick={() =>
                    setActiveCategory(active ? null : c.key)
                  }
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.04, duration: 0.35 }}
                  className="shrink-0 flex flex-col items-center gap-2 w-[64px]"
                >
                  <div
                    className="w-[54px] h-[54px] rounded-2xl flex items-center justify-center transition-colors"
                    style={{
                      background: active ? '#F3EEFF' : '#F5F2F9',
                      color: active ? '#6B46E5' : '#1A1A1A',
                      border: active ? '1.5px solid #7C3AED' : '1.5px solid transparent',
                    }}
                  >
                    {c.icon}
                  </div>
                  <span
                    className="text-[11.5px] font-semibold"
                    style={{ color: active ? '#6B46E5' : '#1A1A1A' }}
                  >
                    {t(c.label)}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* K-SKINCARE PICK — 내 피부 맞춤 섹션 (미온보딩 시 null) */}
      <MySkinPicks categoryFilter={activeCategory} />

      {/* ─── SHOP BY YOUR CONCERN — compact chips + 2-row products + See all ──────────────── */}
      <section className="pt-9">
        <div className="px-5 mb-3">
          <p className="text-[11px] font-extrabold tracking-[0.16em] text-brand-mintInk uppercase">
            {t({ ko: '고민별로 둘러보기', en: 'Shop by your concern', th: 'เลือกตามปัญหาผิว' })}
          </p>
          <h3 className="text-[20px] font-extrabold tracking-tight text-text-black mt-0.5">
            {t({
              ko: '내 고민에 딱 맞는 제품',
              en: 'Products for your concern',
              th: 'สินค้าที่ตอบโจทย์ปัญหาผิวของคุณ',
            })}
          </h3>
        </div>

        {/* Compact keyword chips */}
        <div className="overflow-x-auto no-scrollbar">
          <div className="flex gap-1.5 px-5 whitespace-nowrap">
            {CONCERN_CHIPS.map((c) => {
              const active = activeConcern === c.key;
              return (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => setActiveConcern(c.key)}
                  className="shrink-0 inline-flex items-center gap-1 h-8 px-3 rounded-full text-[12px] font-bold transition-all"
                  style={{
                    background: active ? '#7C5CE5' : '#F3EEFF',
                    color: active ? '#FFFFFF' : '#7C5CE5',
                    border: active ? '1px solid #7C5CE5' : '1px solid transparent',
                  }}
                >
                  {c.icon}
                  {t(c.label)}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-row horizontal product grid */}
        <div className="overflow-x-auto no-scrollbar mt-4">
          <div className="grid grid-rows-2 grid-flow-col auto-cols-[148px] gap-x-3 gap-y-4 px-5">
            {concernProducts.map((p, i) => {
              const hasDiscount = p.discount > 0 && p.salePrice < p.price;
              return (
                <Link key={p.id} href={`/product/${p.id}`} className="block">
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.03 * i, duration: 0.28 }}
                    className="w-[148px]"
                  >
                    <div className="relative w-[148px] h-[148px] rounded-2xl overflow-hidden bg-white border border-surface-line">
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        sizes="148px"
                        className="object-contain p-3"
                      />
                      {hasDiscount && (
                        <span className="absolute top-2 left-2 inline-flex items-center gap-1 bg-brand-coral text-white text-[10px] font-extrabold px-1.5 py-[2px] rounded-full">
                          -{p.discount}%
                        </span>
                      )}
                    </div>
                    <p className="text-[10.5px] font-semibold text-text-light mt-2 line-clamp-1">
                      {p.brand}
                    </p>
                    <p className="text-[12px] text-text-black font-semibold leading-snug line-clamp-2 min-h-[30px]">
                      {p.name}
                    </p>
                    <div className="mt-1">
                      {hasDiscount && (
                        <p className="text-[10px] text-[#9CA3AF] line-through leading-none">
                          ${p.price.toFixed(2)}
                        </p>
                      )}
                      <div className="flex items-baseline gap-1 mt-0.5">
                        {hasDiscount && (
                          <span className="text-[12px] font-extrabold text-brand-saleRed">
                            {p.discount}%
                          </span>
                        )}
                        <span className="text-[13px] font-extrabold text-text-black">
                          ${p.salePrice.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* See all — pass current concern as query so category page can pre-filter */}
        <div className="px-5 mt-5">
          <Link
            href={`/shop/category/cleanser?concern=${activeConcern}`}
            className="flex items-center justify-center gap-1.5 w-full h-11 rounded-full border border-[#E5D9FF] bg-[#FAF7FF] text-[13px] font-bold text-[#6B46E5] hover:bg-[#F3EEFF] transition-colors"
          >
            {t({ ko: '전체보기', en: 'See all', th: 'ดูทั้งหมด' })}
            <ArrowRight size={14} strokeWidth={2.4} />
          </Link>
        </div>
      </section>

      {/* ─── KLOW 할인제품 ──────────────────────────────────── */}
      <section className="pt-9">
        <div className="px-5 mb-3 flex items-end justify-between">
          <div>
            <p className="text-[11px] font-extrabold tracking-[0.16em] uppercase text-[#E11D74]">
              {t({ ko: 'KLOW 할인', en: 'KLOW deals', th: 'KLOW ดีล' })}
            </p>
            <h3 className="text-[19px] font-extrabold tracking-tight text-text-black mt-0.5">
              {t({
                ko: '지금 가장 많이 할인중',
                en: 'Biggest discounts right now',
                th: 'ลดราคาหนักที่สุดตอนนี้',
              })}
            </h3>
          </div>
        </div>

        <div className="overflow-x-auto no-scrollbar">
          <div className="grid grid-rows-2 grid-flow-col auto-cols-[128px] gap-x-3 gap-y-4 px-5">
            {discountPicks.map((p, i) => (
              <Link key={p.id} href={`/product/${p.id}`} className="block">
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.03 * i, duration: 0.28 }}
                  className="relative w-[128px]"
                >
                  <div className="relative w-[128px] h-[128px] rounded-2xl overflow-hidden bg-white border border-surface-line">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes="128px"
                      className="object-contain p-3"
                    />
                    <span className="absolute top-2 left-2 inline-flex items-center gap-1 bg-[#E11D74] text-white text-[10px] font-extrabold px-1.5 py-[2px] rounded-full">
                      -{p.discount}%
                    </span>
                  </div>
                  <p className="text-[10px] font-semibold text-text-light mt-1.5 line-clamp-1">
                    {p.brand}
                  </p>
                  <p className="text-[11.5px] font-semibold text-text-black leading-snug line-clamp-2">
                    {p.name}
                  </p>
                </motion.div>
              </Link>
            ))}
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
