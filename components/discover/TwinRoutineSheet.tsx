'use client';

import { useEffect, useMemo } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';

import {
  useAppStore,
  categoryKeyToSlot,
  type TraySlotItem,
} from '@/store/useAppStore';
import { getProductById, type Creator } from '@/data/mock';
import { summarizeBundle } from '@/lib/bundleDiscount';
import { useT } from '@/lib/i18n';

// Twin Routine Sheet — IdentityHero에서 트윈 CTA 탭하면 나오는 풀업 시트
//
// 트윈의 routine[] (3~5개 제품)을 그리드로 보여주고,
// "내 루틴에 풀세트 담기" CTA가 슬롯별로 자동 매핑해서 트레이에 push.

export default function TwinRoutineSheet({
  open,
  onClose,
  creator,
}: {
  open: boolean;
  onClose: () => void;
  creator: Creator;
}) {
  const setTrayBundle = useAppStore((s) => s.setTrayBundle);
  const t = useT();

  // 트윈 루틴 제품 + 슬롯 매핑
  const items = useMemo(() => {
    return creator.routine
      .map((id) => getProductById(id))
      .filter((p): p is NonNullable<ReturnType<typeof getProductById>> => !!p)
      .map((p) => ({
        product: p,
        slot: categoryKeyToSlot(p.categoryKey),
      }))
      .filter((x): x is { product: typeof x.product; slot: NonNullable<typeof x.slot> } => !!x.slot);
  }, [creator]);

  const summary = useMemo(
    () => summarizeBundle(items.map((i) => i.product.salePrice)),
    [items],
  );

  // body scroll lock
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const handleAddBundle = () => {
    const tray: TraySlotItem[] = items.map((i) => ({
      slot: i.slot,
      productId: i.product.id,
    }));
    setTrayBundle(tray);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/55 max-w-[480px] mx-auto"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 36 }}
            className="fixed bottom-0 inset-x-0 z-50 max-w-[480px] mx-auto bg-white rounded-t-3xl overflow-hidden"
            style={{ maxHeight: '88vh' }}
          >
            {/* handle */}
            <div className="flex justify-center pt-2">
              <div className="w-10 h-1 rounded-full bg-surface-line" />
            </div>

            {/* hero */}
            <div className="relative h-[180px] mx-5 mt-3 rounded-2xl overflow-hidden bg-text-black">
              <Image
                src={creator.heroImage}
                alt={creator.name}
                fill
                sizes="(max-width: 480px) 100vw, 480px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              <button
                onClick={onClose}
                aria-label="Close"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/45 backdrop-blur flex items-center justify-center"
              >
                <X size={16} className="text-white" />
              </button>
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <p className="text-[10px] font-bold tracking-wider text-white/70 uppercase">
                  {t({ ko: '내 피부 트윈', en: 'Your skin twin', th: 'ทวินของคุณ' })}
                </p>
                <p className="text-[18px] font-extrabold leading-tight mt-0.5">
                  {creator.name}
                  <span className="ml-2 text-[11px] font-semibold text-white/70">
                    {creator.handle}
                  </span>
                </p>
                <p className="text-[12px] text-white/85 mt-1 line-clamp-2 max-w-[280px]">
                  {creator.routineTitle}
                </p>
              </div>
            </div>

            {/* product grid */}
            <div className="px-5 pt-5 pb-3">
              <h3 className="text-[12px] font-bold tracking-wider text-text-light uppercase mb-3">
                {t({ ko: '루틴', en: 'The routine', th: 'รูทีน' })}
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {items.map(({ product, slot }, i) => (
                  <div key={product.id}>
                    <div className="relative aspect-square rounded-xl bg-surface-cream overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="120px"
                        className="object-contain p-2"
                      />
                      <div className="absolute top-1.5 left-1.5 text-[8.5px] font-extrabold text-text-light tracking-wider">
                        {String(i + 1).padStart(2, '0')}
                      </div>
                    </div>
                    <p className="text-[10px] font-bold text-text-muted mt-1.5 uppercase tracking-wide">
                      {slot}
                    </p>
                    <p className="text-[11px] font-semibold text-text-black line-clamp-2 leading-snug mt-0.5">
                      {product.name}
                    </p>
                    <p className="text-[11px] font-extrabold text-text-black mt-0.5">
                      ${product.salePrice}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* footer CTA */}
            <div className="px-5 pt-3 pb-5 border-t border-surface-line">
              <div className="flex items-baseline justify-between mb-3">
                <div>
                  <p className="text-[11px] font-bold text-text-light tracking-wide">
                    {items.length} of 5
                    {summary.discountPercent > 0 && (
                      <>
                        {' · '}
                        <span className="text-brand-mintInk">
                          {t({ ko: '묶음 할인', en: 'Bundle off', th: 'ลดเซ็ต' })} −
                          {summary.discountPercent}%
                        </span>
                      </>
                    )}
                  </p>
                  <p className="text-[20px] font-extrabold text-text-black mt-0.5">
                    ${summary.total.toLocaleString()}
                    {summary.savings > 0 && (
                      <span className="ml-2 text-[12px] font-semibold text-text-light line-through">
                        ${summary.subtotal.toLocaleString()}
                      </span>
                    )}
                  </p>
                </div>
              </div>
              <button
                onClick={handleAddBundle}
                className="w-full h-[52px] rounded-full bg-text-black text-white text-[14px] font-extrabold flex items-center justify-center gap-1.5 active:scale-[0.98] transition"
              >
                {t({
                  ko: '내 루틴에 풀세트 담기',
                  en: 'Add full routine to bag',
                  th: 'เพิ่มรูทีนทั้งหมดลงถุง',
                })}
                <ArrowRight size={15} />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
