'use client';

import { useEffect, useMemo } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ChevronRight } from 'lucide-react';

import {
  useAppStore,
  ROUTINE_SLOTS,
  type RoutineSlot,
  type TraySlotItem,
} from '@/store/useAppStore';
import { getProductById } from '@/data/mock';
import { summarizeBundle } from '@/lib/bundleDiscount';
import { useT, type Translatable } from '@/lib/i18n';
import PriceTag from '@/components/common/PriceTag';

const SLOT_LABELS: Record<RoutineSlot, Translatable> = {
  cleanse: { ko: '클렌저', en: 'Cleanse', th: 'คลีนเซอร์' },
  toner: { ko: '토너', en: 'Toner', th: 'โทเนอร์' },
  serum: { ko: '세럼', en: 'Serum', th: 'เซรั่ม' },
  cream: { ko: '크림', en: 'Cream', th: 'ครีม' },
  spf: { ko: '선크림', en: 'Sunscreen', th: 'กันแดด' },
};

export default function RoutineTraySheet({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const tray = useAppStore((s) => s.routineTray);
  const removeTraySlot = useAppStore((s) => s.removeTraySlot);
  const addToCart = useAppStore((s) => s.addToCart);
  const t = useT();
  const router = useRouter();

  // 슬롯 순서대로 정렬
  const ordered: TraySlotItem[] = useMemo(() => {
    const map = new Map(tray.map((it) => [it.slot, it]));
    return ROUTINE_SLOTS.flatMap((slot) => {
      const it = map.get(slot);
      return it ? [it] : [];
    });
  }, [tray]);

  const summary = useMemo(() => {
    const prices = ordered
      .map((it) => getProductById(it.productId)?.salePrice ?? 0)
      .filter((p) => p > 0);
    return summarizeBundle(prices);
  }, [ordered]);

  // body scroll lock
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const handleCheckout = () => {
    if (ordered.length === 0) return;
    addToCart(ordered.map((it) => it.productId));
    onClose();
    router.push('/bag');
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/50 max-w-[480px] mx-auto"
          />

          {/* sheet */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 36 }}
            className="fixed bottom-0 inset-x-0 z-50 max-w-[480px] mx-auto bg-white rounded-t-3xl overflow-hidden"
            style={{ maxHeight: '85vh' }}
          >
            {/* handle */}
            <div className="flex justify-center pt-2">
              <div className="w-10 h-1 rounded-full bg-surface-line" />
            </div>

            {/* header */}
            <div className="flex items-center justify-between px-5 pt-3 pb-2">
              <div>
                <h2 className="text-[18px] font-extrabold text-text-black tracking-tight">
                  {t({ ko: '내 루틴', en: 'My routine', th: 'รูทีนของฉัน' })}
                </h2>
                <p className="text-[11px] font-semibold text-text-light mt-0.5">
                  {summary.count} of 5
                  {summary.discountPercent > 0 && (
                    <>
                      {' · '}
                      <span className="text-brand-mintInk">
                        −{summary.discountPercent}%
                      </span>
                    </>
                  )}
                </p>
              </div>
              <button
                onClick={onClose}
                aria-label="Close"
                className="w-9 h-9 rounded-full bg-surface-gray flex items-center justify-center"
              >
                <X size={16} className="text-text-black" />
              </button>
            </div>

            {/* slot list */}
            <div className="max-h-[55vh] overflow-y-auto px-5 py-2">
              {ROUTINE_SLOTS.map((slot) => {
                const item = ordered.find((it) => it.slot === slot);
                const product = item ? getProductById(item.productId) : null;
                return (
                  <div
                    key={slot}
                    className="flex items-center gap-3 py-3 border-b border-surface-line last:border-b-0"
                  >
                    {/* slot index + label */}
                    <div className="w-14 shrink-0">
                      <p className="text-[10px] font-bold text-text-light tracking-wider uppercase">
                        {String(ROUTINE_SLOTS.indexOf(slot) + 1).padStart(2, '0')}
                      </p>
                      <p className="text-[12px] font-extrabold text-text-black mt-0.5">
                        {t(SLOT_LABELS[slot])}
                      </p>
                    </div>

                    {product ? (
                      <>
                        <div className="relative w-14 h-14 rounded-xl bg-surface-cream overflow-hidden shrink-0">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            sizes="56px"
                            className="object-contain p-1"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[10.5px] text-text-light line-clamp-1">
                            {product.brand}
                          </p>
                          <p className="text-[12.5px] font-semibold text-text-black line-clamp-1 leading-snug">
                            {product.name}
                          </p>
                          <div className="mt-0.5">
                            <PriceTag
                              price={product.price}
                              salePrice={product.salePrice}
                              discount={product.discount}
                              size="xs"
                            />
                          </div>
                        </div>
                        <button
                          aria-label="Remove"
                          onClick={() => removeTraySlot(slot)}
                          className="w-8 h-8 rounded-full flex items-center justify-center text-text-light active:bg-surface-gray"
                        >
                          <Trash2 size={14} />
                        </button>
                      </>
                    ) : (
                      <div className="flex-1 h-14 rounded-xl border border-dashed border-surface-line flex items-center justify-center">
                        <p className="text-[11px] font-semibold text-text-light">
                          {t({ ko: '비어있음', en: 'Empty', th: 'ว่าง' })}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* footer */}
            <div className="px-5 pt-3 pb-5 border-t border-surface-line">
              {summary.savings > 0 && (
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-[11px] font-bold text-text-light">
                    {t({ ko: '묶음 할인', en: 'Bundle discount', th: 'ส่วนลดเซ็ต' })}
                  </span>
                  <span className="text-[12px] font-extrabold text-brand-mintInk">
                    −${summary.savings.toLocaleString()}
                  </span>
                </div>
              )}
              <div className="flex items-baseline justify-between mb-3">
                <span className="text-[13px] font-extrabold text-text-black">
                  {t({ ko: '합계', en: 'Total', th: 'รวม' })}
                </span>
                <div className="flex items-baseline gap-2">
                  {summary.savings > 0 && (
                    <span className="text-[11px] line-through text-text-light">
                      ${summary.subtotal.toLocaleString()}
                    </span>
                  )}
                  <span className="text-[18px] font-extrabold text-text-black">
                    ${summary.total.toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                disabled={ordered.length === 0}
                className="w-full h-[52px] rounded-full bg-text-black text-white text-[14px] font-extrabold flex items-center justify-center gap-1 disabled:opacity-40 active:scale-[0.98] transition"
              >
                {t({ ko: '결제하기', en: 'Checkout', th: 'ชำระเงิน' })}
                <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
