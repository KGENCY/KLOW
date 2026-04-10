'use client';

import { useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

import {
  useAppStore,
  type RoutineSlot,
  type TraySlotItem,
} from '@/store/useAppStore';
import { products, type Product } from '@/data/mock';
import { summarizeBundle } from '@/lib/bundleDiscount';
import { useT, SKIN_TYPE_NAME, type Translatable } from '@/lib/i18n';

import MatchGauge from './MatchGauge';
import AddToTrayButton from './AddToTrayButton';
import PriceTag from '@/components/common/PriceTag';

// Layer 2 — Today's Prescription
//
// 3슬롯의 큰 카드 (Cleanse · Serum · Protect). 사진 우선, 텍스트 보조.
// 슬롯별 매치 Top 1 + 인라인 Add 버튼 + 하단 풀세트 묶음 CTA(15% off).
//
// 데이터 출처는 정적 mock + 사용자 skinType/concern. 모두 결정적이어서 동일 사용자에게는 동일 결과.

const SLOT_PLAN: { slot: RoutineSlot; index: number; categoryKeys: string[]; label: Translatable }[] = [
  {
    slot: 'cleanse',
    index: 1,
    categoryKeys: ['cleanser'],
    label: { ko: '클렌저', en: 'Cleanse', th: 'คลีนเซอร์' },
  },
  {
    slot: 'serum',
    index: 2,
    categoryKeys: ['serum', 'mist'],
    label: { ko: '집중 케어', en: 'Treat', th: 'บำรุงเข้มข้น' },
  },
  {
    slot: 'spf',
    index: 3,
    categoryKeys: ['suncream'],
    label: { ko: '선크림', en: 'Protect', th: 'กันแดด' },
  },
];

const concernExpansion: Record<string, string[]> = {
  hydration: ['hydration', 'soothing'],
  soothing: ['soothing', 'acne'],
  brightening: ['whitening', 'hydration'],
  'anti-aging': ['wrinkle', 'elasticity'],
  pore: ['pore', 'dead_skin', 'acne'],
};

function scoreFor(p: Product, skinType: string | null, concernTags: string[]): number {
  let s = 40;
  if (skinType && p.recommendedFor?.includes(skinType)) s += 32;
  const overlap = (p.concerns ?? []).filter((c) => concernTags.includes(c)).length;
  s += overlap * 14;
  s += Math.min(8, Math.floor((p.totalSold ?? 0) / 1500));
  return Math.max(55, Math.min(99, s));
}

function pickForSlot(
  categoryKeys: string[],
  skinType: string | null,
  concernTags: string[],
): (Product & { _score: number }) | null {
  const candidates = products.filter(
    (p) => p.categoryKey && categoryKeys.includes(p.categoryKey),
  );
  if (candidates.length === 0) return null;
  const scored = candidates
    .map((p) => ({ ...p, _score: scoreFor(p, skinType, concernTags) }))
    .sort((a, b) => b._score - a._score);
  return scored[0];
}

export default function TodayPrescription() {
  const skinType = useAppStore((s) => s.skinType);
  const concern = useAppStore((s) => s.concern);
  const setTrayBundle = useAppStore((s) => s.setTrayBundle);
  const t = useT();

  const concernTags = useMemo(() => {
    if (!concern) return [];
    return concernExpansion[concern] ?? [concern];
  }, [concern]);

  const slots = useMemo(() => {
    return SLOT_PLAN.map((plan) => ({
      ...plan,
      product: pickForSlot(plan.categoryKeys, skinType, concernTags),
    })).filter((s) => s.product);
  }, [skinType, concernTags]);

  const bundleSummary = useMemo(
    () =>
      summarizeBundle(
        slots
          .map((s) => s.product?.salePrice ?? 0)
          .filter((p) => p > 0),
      ),
    [slots],
  );

  // 미온보딩 시: 디폴트 톤으로 이름 호명 없이 작동
  const skinTypeLabel = skinType
    ? SKIN_TYPE_NAME[skinType]
      ? t(SKIN_TYPE_NAME[skinType])
      : skinType
    : null;

  const today = useMemo(() => {
    const d = new Date();
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }, []);

  const handleBagSet = () => {
    const tray: TraySlotItem[] = slots
      .filter((s) => s.product)
      .map((s) => ({ slot: s.slot, productId: s.product!.id }));
    setTrayBundle(tray);
  };

  if (slots.length === 0) return null;

  return (
    <section className="px-5">
      {/* 섹션 헤더 */}
      <div className="mb-4">
        <h2 className="text-[22px] font-extrabold text-text-black tracking-tight">
          {t({ ko: '오늘의 처방', en: "Today's prescription", th: 'ใบสั่งวันนี้' })}
        </h2>
        <p className="text-[12px] font-semibold text-text-light mt-1">
          {today}
          {skinTypeLabel && (
            <>
              {' · '}
              {t({
                ko: `${skinTypeLabel} 피부를 위한 큐레이션`,
                en: `curated for ${skinTypeLabel.toLowerCase()} skin`,
                th: `คัดสรรสำหรับผิว${skinTypeLabel}`,
              })}
            </>
          )}
        </p>
      </div>

      {/* 3슬롯 카드 */}
      <div className="grid grid-cols-3 gap-2.5">
        {slots.map((s, i) => {
          const p = s.product!;
          return (
            <motion.div
              key={s.slot}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + i * 0.06, duration: 0.4 }}
              className="flex flex-col"
            >
              <Link href={`/product/${p.id}`} className="block">
                <div className="relative aspect-square rounded-2xl bg-white border border-surface-line overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="140px"
                    className="object-contain p-3"
                  />
                </div>
              </Link>

              <p className="text-[9.5px] font-extrabold text-text-light tracking-[0.12em] uppercase mt-2.5">
                {String(s.index).padStart(2, '0')} {t(s.label)}
              </p>
              <p className="text-[10px] text-text-light line-clamp-1 mt-1">
                {p.brand}
              </p>
              <p className="text-[12px] font-bold text-text-black line-clamp-2 leading-snug mt-0.5 min-h-[32px]">
                {p.name}
              </p>

              <div className="mt-2">
                <MatchGauge score={p._score} />
              </div>

              <div className="mt-2 mb-2">
                <PriceTag
                  price={p.price}
                  salePrice={p.salePrice}
                  discount={p.discount}
                  size="xs"
                />
              </div>

              <AddToTrayButton slot={s.slot} productId={p.id} size="md" />
            </motion.div>
          );
        })}
      </div>

      {/* 큰 풀세트 CTA */}
      {slots.length === 3 && (
        <button
          onClick={handleBagSet}
          className="w-full mt-5 rounded-2xl bg-text-black text-white px-5 py-4 flex items-center justify-between active:scale-[0.98] transition"
        >
          <div className="text-left leading-tight">
            <p className="text-[13px] font-extrabold tracking-tight">
              {t({
                ko: '오늘의 처방 풀세트 담기',
                en: "Bag today's full set",
                th: 'เพิ่มเซ็ตวันนี้ทั้งหมด',
              })}
              {'  '}
              <span className="text-white">${bundleSummary.total}</span>
            </p>
            <p className="text-[11px] font-semibold text-white/65 mt-0.5">
              {bundleSummary.discountPercent > 0 ? (
                <>
                  {t({ ko: '절약', en: 'Save', th: 'ประหยัด' })} $
                  {bundleSummary.savings} · {bundleSummary.discountPercent}%{' '}
                  {t({ ko: '할인', en: 'off', th: 'ลด' })}
                </>
              ) : (
                <>
                  {t({ ko: '한 번에 담기', en: 'All in one bag', th: 'ใส่ในถุงเดียว' })}
                </>
              )}
            </p>
          </div>
          <ArrowRight size={18} className="text-white shrink-0 ml-3" />
        </button>
      )}
    </section>
  );
}
