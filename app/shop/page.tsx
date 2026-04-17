'use client';

import { useMemo, useState } from 'react';
import MobileFrame from '@/components/layout/MobileFrame';
import ConciergeBanner from '@/components/shop/ConciergeBanner';
import MySkinPicks from '@/components/shop/MySkinPicks';
import SearchLauncherSheet from '@/components/shop/SearchLauncherSheet';
import Image from 'next/image';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { products, brands } from '@/data/mock';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { useT, type Translatable, SKIN_TYPE_NAME } from '@/lib/i18n';
import { useAppStore } from '@/store/useAppStore';

// Concern card → product-tag mapping. "Dullness" is mapped to the
// exfoliation/texture tag since "brightening" isn't in the current
// mock data but dullness == rough/dead skin clears with that tag.
type ConcernFilterKey = 'hydration' | 'oil' | 'breakouts' | 'dullness';
const CONCERN_TAGS: Record<ConcernFilterKey, string[]> = {
  hydration: ['hydration'],
  oil: ['pore'],
  breakouts: ['acne'],
  dullness: ['dead_skin', 'elasticity'],
};
const CONCERN_CARDS: {
  key: ConcernFilterKey;
  title: Translatable;
  hint: Translatable;
  glyph: ReactNode;
}[] = [
  {
    key: 'hydration',
    title: { ko: '수분', en: 'Hydration', th: 'เพิ่มความชุ่มชื้น' },
    hint: { ko: '세안 후 당김이 있을 때', en: 'Feels tight after cleansing', th: 'รู้สึกแห้งตึงหลังล้างหน้า' },
    glyph: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3c-3 4.5-6 7.5-6 11a6 6 0 0 0 12 0c0-3.5-3-6.5-6-11z" />
      </svg>
    ),
  },
  {
    key: 'oil',
    title: { ko: '유분 케어', en: 'Oil control', th: 'คุมความมัน' },
    hint: { ko: '낮에 번들거림이 신경 쓰일 때', en: 'Gets shiny during the day', th: 'ผิวมันในช่วงกลางวัน' },
    glyph: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    key: 'breakouts',
    title: { ko: '트러블', en: 'Breakouts', th: 'สิว' },
    hint: { ko: '예기치 못한 트러블이 올라올 때', en: 'Unexpected breakouts', th: 'สิวขึ้นไม่คาดคิด' },
    glyph: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 18h18" />
        <path d="M7 18c0-4 3-7 5-7s5 3 5 7" />
        <circle cx="12" cy="9" r="1.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    key: 'dullness',
    title: { ko: '칙칙함', en: 'Dullness', th: 'ผิวหมองคล้ำ' },
    hint: { ko: '피부가 지쳐 보이거나 고르지 않을 때', en: 'Skin looks tired or uneven', th: 'ผิวดูเหนื่อยหรือไม่สม่ำเสมอ' },
    glyph: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.2 5.2l1.4 1.4M17.3 17.3l1.4 1.4M5.2 18.8l1.4-1.4M17.3 6.7l1.4-1.4" />
      </svg>
    ),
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
  const onboardedAt = useAppStore((s) => s.onboardedAt);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeConcern, setActiveConcern] = useState<ConcernFilterKey | null>(null);

  // MOST CHOSEN — reacts to the tapped concern card. When none is
  // selected, show the first popular picks; otherwise filter by tag.
  const mostChosen = useMemo(() => {
    if (!activeConcern) return products.slice(0, 8);
    const tags = CONCERN_TAGS[activeConcern];
    const matched = products.filter((p) =>
      p.concerns?.some((c) => tags.includes(c)),
    );
    return (matched.length ? matched : products).slice(0, 8);
  }, [activeConcern]);

  const trustMsgKey = skinType || activeConcern || onboardedAt;
  const trustMsg = trustMsgKey
    ? t({
        ko: '답변과 피부 패턴을 참고한 결과예요',
        en: 'Based on your answers and skin patterns',
        th: 'อ้างอิงจากคำตอบและลักษณะผิว',
      })
    : t({
        ko: '비슷한 피부 타입이 많이 고른 제품이에요',
        en: 'Popular among similar skin types',
        th: 'ยอดนิยมในกลุ่มผิวที่คล้ายกัน',
      });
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

      {/* ─── SHOP BY YOUR CONCERN ──────────────────────────── */}
      <section className="pt-9">
        <div className="px-5 mb-3">
          <p className="text-[11px] font-extrabold tracking-[0.16em] text-brand-mintInk uppercase">
            {t({ ko: '고민별로 둘러보기', en: 'Shop by your concern', th: 'เลือกตามปัญหาผิว' })}
          </p>
          <h3 className="text-[20px] font-extrabold tracking-tight text-text-black mt-0.5">
            {t({
              ko: '비슷한 느낌이 드는 쪽을 골라보세요',
              en: 'Pick what feels closest to you',
              th: 'เลือกสิ่งที่ใกล้เคียงกับผิวคุณ',
            })}
          </h3>
        </div>
        <div className="overflow-x-auto no-scrollbar">
          <div className="flex gap-3 px-5">
            {CONCERN_CARDS.map((c) => {
              const active = activeConcern === c.key;
              return (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => setActiveConcern(active ? null : c.key)}
                  className="shrink-0 w-[160px] text-left rounded-2xl p-4 transition-colors"
                  style={{
                    background: active ? '#F3EEFF' : '#F6F3FA',
                    border: active ? '1.5px solid #7C3AED' : '1.5px solid transparent',
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-3"
                    style={{
                      background: active ? '#FFFFFF' : '#FFFFFF',
                      color: active ? '#7C3AED' : '#1A1A1A',
                    }}
                  >
                    {c.glyph}
                  </div>
                  <p className="text-[14px] font-extrabold text-text-black leading-tight">
                    {t(c.title)}
                  </p>
                  <p className="text-[11.5px] text-text-gray mt-1 leading-snug">
                    {t(c.hint)}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── MOST CHOSEN ───────────────────────────────────── */}
      <section className="px-5 pt-9">
        <div className="flex items-end justify-between mb-2">
          <div>
            <p className="text-[11px] font-extrabold tracking-[0.16em] text-brand-mintInk uppercase">
              {t({ ko: '가장 많이 고른', en: 'Most chosen', th: 'ที่เลือกมากที่สุด' })}
            </p>
            <h3 className="text-[20px] font-extrabold tracking-tight text-text-black mt-0.5">
              {t({
                ko: '비슷한 피부를 가진 분들이 많이 구매해요',
                en: 'Products users like you are buying',
                th: 'สินค้าที่ผู้ใช้แบบเดียวกับคุณเลือก',
              })}
            </h3>
          </div>
        </div>
        <p className="text-[11.5px] text-text-light mb-3">
          {activeConcern
            ? t({
                ko: `‘${t(CONCERN_CARDS.find((c) => c.key === activeConcern)!.title)}’ 고민에 맞춘 결과`,
                en: `Filtered by ‘${t(CONCERN_CARDS.find((c) => c.key === activeConcern)!.title)}’`,
                th: `กรองจาก ‘${t(CONCERN_CARDS.find((c) => c.key === activeConcern)!.title)}’`,
              })
            : trustMsg}
        </p>

        <div className="grid grid-cols-2 gap-3">
          {mostChosen.map((p, i) => (
            <Link
              key={p.id}
              href={`/product/${p.id}`}
              className="block"
            >
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 * i, duration: 0.3 }}
                className="relative"
              >
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-white border border-surface-line">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(max-width: 480px) 50vw, 240px"
                    className="object-contain p-4"
                  />
                  {i < 3 && (
                    <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 bg-[#1A1A1A] text-white text-[10px] font-extrabold px-2 py-[3px] rounded-full">
                      {t({ ko: '인기', en: 'Popular', th: 'ยอดนิยม' })}
                    </span>
                  )}
                </div>
                <p className="text-[10.5px] font-semibold text-text-light mt-2 line-clamp-1">
                  {p.brand}
                </p>
                <p className="text-[12.5px] font-semibold text-text-black leading-snug line-clamp-2">
                  {p.name}
                </p>
              </motion.div>
            </Link>
          ))}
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

