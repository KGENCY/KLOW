'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { products, type ProductCategoryKey } from '@/data/mock';
import { useAppStore } from '@/store/useAppStore';
import { useT, SKIN_TYPE_NAME, CONCERN_LABEL, type Translatable } from '@/lib/i18n';

const CATEGORY_LABELS: Record<ProductCategoryKey, Translatable> = {
  cleanser: { ko: '클렌저', en: 'Cleanser', th: 'คลีนเซอร์' },
  toner: { ko: '토너', en: 'Toner', th: 'โทเนอร์' },
  serum: { ko: '세럼', en: 'Serum', th: 'เซรั่ม' },
  cream: { ko: '크림', en: 'Cream', th: 'ครีม' },
  mist: { ko: '미스트', en: 'Mist', th: 'มิสต์' },
  suncream: { ko: '선크림', en: 'Sunscreen', th: 'กันแดด' },
  mask: { ko: '마스크', en: 'Mask', th: 'มาสก์' },
  etc: { ko: '기타', en: 'Other', th: 'อื่นๆ' },
};

type Props = {
  categoryFilter?: ProductCategoryKey | null;
};

// ─────────────────────────────────────────────────────────
// MySkinPicks — "PICK FOR DRY · HYDRATION SKIN"
// 2행(two-row) 가로 스크롤, 카드에 원가(strikethrough) / 할인률 / 판매가
// 를 노출하고 스크롤 아래 "See all" 버튼으로 전체 보기를 제공한다.
// ─────────────────────────────────────────────────────────
export default function MySkinPicks({ categoryFilter = null }: Props) {
  const skinType = useAppStore((s) => s.skinType);
  const concern = useAppStore((s) => s.concern);
  const onboardedAt = useAppStore((s) => s.onboardedAt);
  const t = useT();

  if (!skinType || !onboardedAt) return null;

  const isDOL = (p: (typeof products)[number]) => p.brand === 'Dr. OASIS LAB';
  const pool = categoryFilter
    ? products.filter((p) => p.categoryKey === categoryFilter)
    : products;
  const dolPicks = pool.filter(isDOL);
  const matched = pool.filter(
    (p) => !isDOL(p) && p.recommendedFor?.includes(skinType),
  );
  const fallback = pool.filter(
    (p) => !isDOL(p) && !matched.includes(p),
  );
  const picks = [...dolPicks, ...matched, ...fallback].slice(0, 12);
  if (!picks.length) return null;

  const skinTypeT = SKIN_TYPE_NAME[skinType];
  const skinTypeLabel = skinTypeT ? t(skinTypeT) : skinType;
  const concernT = concern ? CONCERN_LABEL[concern] : undefined;
  const concernLabel = concernT ? t(concernT) : null;

  return (
    <section className="pt-9">
      <div className="flex items-end justify-between mb-4 px-5">
        <h3 className="text-[19px] font-extrabold tracking-tight text-text-black">
          {concernLabel
            ? t({
                ko: `${skinTypeLabel} · ${concernLabel} SKIN PICK`,
                en: `PICK FOR ${skinTypeLabel.toUpperCase()} · ${concernLabel.toUpperCase()} SKIN`,
                th: `PICK สำหรับผิว${skinTypeLabel} · ${concernLabel}`,
              })
            : t({
                ko: `${skinTypeLabel} SKIN PICK`,
                en: `PICK FOR ${skinTypeLabel.toUpperCase()} SKIN`,
                th: `PICK สำหรับผิว${skinTypeLabel}`,
              })}
        </h3>
      </div>

      {/* 1-row horizontal scroll with price info */}
      <div className="overflow-x-auto no-scrollbar">
        <div className="flex gap-3 px-5">
          {picks.map((p, i) => {
            const hasDiscount = p.discount > 0 && p.salePrice < p.price;
            return (
              <Link
                key={p.id}
                href={`/product/${p.id}`}
                className="block"
              >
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
                    <div className="absolute top-2 left-2 inline-flex items-center gap-1 klow-gradient text-white text-[9px] font-extrabold px-1.5 py-[2px] rounded-full shadow-[0_4px_10px_rgba(167,139,250,0.35)]">
                      <Check size={9} strokeWidth={3.2} />
                      {t({ ko: '딱 맞아요', en: 'Perfect match', th: 'เหมาะมาก' })}
                    </div>
                  </div>

                  <p className="text-[10.5px] font-semibold text-text-light mt-2 truncate">
                    {p.brand}
                  </p>
                  <p className="text-[12px] text-text-black font-semibold leading-snug truncate">
                    {p.name}
                  </p>

                  <div className="flex items-baseline gap-1 mt-1">
                    {hasDiscount && (
                      <span className="text-[12px] font-extrabold text-brand-saleRed">
                        {p.discount}%
                      </span>
                    )}
                    <span className="text-[13px] font-extrabold text-text-black">
                      ${p.salePrice.toFixed(2)}
                    </span>
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* See all — prominent full-width card below the scroll */}
      {(() => {
        const categoryLabel = categoryFilter ? t(CATEGORY_LABELS[categoryFilter]) : '';
        const buttonText = categoryFilter
          ? t({
              ko: `${categoryLabel} 전체 보기`,
              en: `See all ${categoryLabel}`,
              th: `ดู${categoryLabel}ทั้งหมด`,
            })
          : t({ ko: '전체 보기', en: 'See all', th: 'ดูทั้งหมด' });
        return (
          <div className="px-5 mt-5">
            <Link
              href={`/shop/category/${categoryFilter ?? 'cleanser'}`}
              className="flex items-center justify-center gap-2 w-full h-10 px-5 rounded-2xl bg-[#F5F2F9] border border-[#EAE4F7] text-[13px] font-bold text-text-black hover:border-[#C8BCF0] transition-all"
            >
              <span>{buttonText}</span>
              <ArrowRight size={14} strokeWidth={2.6} className="text-text-black" />
            </Link>
          </div>
        );
      })()}
    </section>
  );
}
