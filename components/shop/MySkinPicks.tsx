'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { products } from '@/data/mock';
import { useAppStore } from '@/store/useAppStore';
import { useT, SKIN_TYPE_NAME, CONCERN_LABEL } from '@/lib/i18n';

// ─────────────────────────────────────────────────────────
// MySkinPicks — "{skinType} 피부 K-SKINCARE PICK"
// 지금 뜨는 루틴 카드 UI와 동일한 톤, 단 영상 자동재생 + 제품명만
// ─────────────────────────────────────────────────────────
export default function MySkinPicks() {
  const skinType = useAppStore((s) => s.skinType);
  const concern = useAppStore((s) => s.concern);
  const onboardedAt = useAppStore((s) => s.onboardedAt);
  const t = useT();

  if (!skinType || !onboardedAt) return null;

  // 추천 로직: recommendedFor 매칭 → videoClipUrl 우선 → 상위 5개
  const matched = products.filter((p) =>
    p.recommendedFor?.includes(skinType),
  );
  const pool = matched.length >= 3 ? matched : products;
  const picks = [...pool]
    .sort((a, b) => {
      const av = a.videoClipUrl ? 1 : 0;
      const bv = b.videoClipUrl ? 1 : 0;
      return bv - av;
    })
    .slice(0, 5);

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
            {t({
              ko: `${skinTypeLabel} 피부 K-SKINCARE PICK`,
              en: `K-skincare picks for ${skinTypeLabel} skin`,
              th: `K-skincare สำหรับ${skinTypeLabel}`,
            })}
          </h3>
          <p className="text-[12px] text-text-gray mt-0.5">
            {concernLabel
              ? t({
                  ko: `${concernLabel}에 집중한 오늘의 셀렉션`,
                  en: `Today's selection focused on ${concernLabel.toLowerCase()}`,
                  th: `เซ็ตวันนี้เน้น${concernLabel}`,
                })
              : t({
                  ko: '내 피부에 딱 맞춘 오늘의 셀렉션',
                  en: "Today's selection picked for your skin",
                  th: 'เซ็ตวันนี้เลือกมาเพื่อผิวคุณ',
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
              <div className="relative w-[180px] h-[230px] rounded-2xl overflow-hidden bg-surface-gray">
                {p.videoClipUrl ? (
                  <video
                    src={p.videoClipUrl}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="180px"
                    className="object-cover"
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

                {/* "딱 맞아요" chip */}
                <div className="absolute top-3 left-3 inline-flex items-center gap-1 bg-brand-mint text-white text-[10px] font-extrabold px-2 py-[3px] rounded-full shadow-[0_4px_10px_rgba(62,226,176,0.35)]">
                  <Check size={10} strokeWidth={3.2} />
                  {t({ ko: '딱 맞아요', en: 'Perfect match', th: 'เหมาะมาก' })}
                </div>

                {/* brand label on image */}
                <div className="absolute bottom-3 inset-x-3 text-white">
                  <p className="text-[11px] opacity-80 line-clamp-1">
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
