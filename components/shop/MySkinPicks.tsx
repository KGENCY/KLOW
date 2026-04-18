'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { products, type ProductCategoryKey } from '@/data/mock';
import { useAppStore } from '@/store/useAppStore';
import { useT, SKIN_TYPE_NAME, CONCERN_LABEL } from '@/lib/i18n';

type Props = {
  categoryFilter?: ProductCategoryKey | null;
};

// ─────────────────────────────────────────────────────────
// MySkinPicks — "{concern}에 집중한 TODAY'S PICK"
// 닥터오아시스랩 제품을 항상 상단에 노출하고, 카드는 영상이 아닌
// 정지 이미지를 사용해 제품 사진이 또렷하게 보이도록 한다.
// ─────────────────────────────────────────────────────────
export default function MySkinPicks({ categoryFilter = null }: Props) {
  const skinType = useAppStore((s) => s.skinType);
  const concern = useAppStore((s) => s.concern);
  const onboardedAt = useAppStore((s) => s.onboardedAt);
  const t = useT();

  if (!skinType || !onboardedAt) return null;

  // 추천 로직:
  //  1) 닥터오아시스랩 제품을 무조건 상단에 노출 (광고 파트너)
  //  2) 그 다음으로 내 피부 타입에 추천된 제품
  //  3) 부족하면 나머지 제품으로 채움 — 총 5개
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
  const picks = [...dolPicks, ...matched, ...fallback].slice(0, 8);
  if (!picks.length) return null;

  // Translate skin type name + concern label using shared lookup
  const skinTypeT = SKIN_TYPE_NAME[skinType];
  const skinTypeLabel = skinTypeT ? t(skinTypeT) : skinType;
  const concernT = concern ? CONCERN_LABEL[concern] : undefined;
  const concernLabel = concernT ? t(concernT) : null;

  return (
    <section className="px-5 pt-9">
      <div className="flex items-end justify-between mb-4">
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
        <Link
          href="/discover"
          className="text-[12px] text-text-gray font-semibold flex items-center gap-0.5"
        >
          {t({ ko: '전체보기', en: 'See all', th: 'ดูทั้งหมด' })}{' '}
          <ArrowRight size={12} />
        </Link>
      </div>

      <div className="flex gap-3 overflow-x-auto -mx-5 px-5 no-scrollbar">
        {picks.map((p, i) => (
          <Link
            key={p.id}
            href={`/product/${p.id}`}
            className="flex-shrink-0"
          >
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.12 + i * 0.05 }}
              className="w-[138px]"
            >
              <div className="relative w-[138px] h-[170px] rounded-2xl overflow-hidden bg-white border border-surface-line">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="138px"
                  className="object-contain p-3"
                />

                {/* "딱 맞아요" chip */}
                <div className="absolute top-2 left-2 inline-flex items-center gap-1 klow-gradient text-white text-[9px] font-extrabold px-1.5 py-[2px] rounded-full shadow-[0_4px_10px_rgba(167,139,250,0.35)]">
                  <Check size={9} strokeWidth={3.2} />
                  {t({ ko: '딱 맞아요', en: 'Perfect match', th: 'เหมาะมาก' })}
                </div>
              </div>

              <p className="text-[10.5px] font-semibold text-text-light mt-2 line-clamp-1">
                {p.brand}
              </p>
              <p className="text-[12px] text-text-black font-semibold leading-snug line-clamp-2">
                {p.name}
              </p>
            </motion.div>
          </Link>
        ))}
      </div>
    </section>
  );
}
