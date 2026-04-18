'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { products } from '@/data/mock';
import { useAppStore } from '@/store/useAppStore';
import { useT, SKIN_TYPE_NAME, CONCERN_LABEL } from '@/lib/i18n';

// ─────────────────────────────────────────────────────────
// MySkinPicks — "{concern}에 집중한 TODAY'S PICK"
// 닥터오아시스랩 제품을 항상 상단에 노출하고, 카드는 영상이 아닌
// 정지 이미지를 사용해 제품 사진이 또렷하게 보이도록 한다.
// ─────────────────────────────────────────────────────────
export default function MySkinPicks() {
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
  const dolPicks = products.filter(isDOL);
  const matched = products.filter(
    (p) => !isDOL(p) && p.recommendedFor?.includes(skinType),
  );
  const fallback = products.filter(
    (p) => !isDOL(p) && !matched.includes(p),
  );
  const picks = [...dolPicks, ...matched, ...fallback].slice(0, 5);

  // Translate skin type name + concern label using shared lookup
  const skinTypeT = SKIN_TYPE_NAME[skinType];
  const skinTypeLabel = skinTypeT ? t(skinTypeT) : skinType;
  const concernT = concern ? CONCERN_LABEL[concern] : undefined;
  const concernLabel = concernT ? t(concernT) : null;

  return (
    <section className="px-5 pt-9">
      <div className="flex items-end justify-between mb-4">
        <div>
          <h3 className="text-[20px] font-extrabold tracking-tight text-text-black">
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
          <p className="text-[12px] text-text-gray mt-0.5">
            {t({
              ko: `${skinTypeLabel} 피부에 맞춘 오늘의 셀렉션`,
              en: `Today's selection for ${skinTypeLabel.toLowerCase()} skin`,
              th: `เซ็ตวันนี้สำหรับผิว${skinTypeLabel}`,
            })}
          </p>
        </div>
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
              transition={{ delay: 0.15 + i * 0.07 }}
              className="w-[180px]"
            >
              <div className="relative w-[180px] h-[230px] rounded-2xl overflow-hidden bg-white">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="180px"
                  className="object-contain p-4"
                />

                {/* "딱 맞아요" chip */}
                <div className="absolute top-3 left-3 inline-flex items-center gap-1 klow-gradient text-white text-[10px] font-extrabold px-2 py-[3px] rounded-full shadow-[0_4px_10px_rgba(167,139,250,0.35)]">
                  <Check size={10} strokeWidth={3.2} />
                  {t({ ko: '딱 맞아요', en: 'Perfect match', th: 'เหมาะมาก' })}
                </div>

                {/* brand label on image */}
                <div className="absolute bottom-3 inset-x-3">
                  <p className="text-[11px] font-semibold text-text-gray line-clamp-1">
                    {p.brand}
                  </p>
                </div>
              </div>

              {/* product name only — no price */}
              <p className="text-[13px] text-text-black font-semibold mt-2 leading-snug line-clamp-2">
                {p.name}
              </p>
            </motion.div>
          </Link>
        ))}
      </div>
    </section>
  );
}
