'use client';

import { useMemo, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import {
  useAppStore,
  ROUTINE_SLOTS,
  type RoutineSlot,
} from '@/store/useAppStore';
import { getProductById } from '@/data/mock';
import { summarizeBundle } from '@/lib/bundleDiscount';
import { useT } from '@/lib/i18n';

import RoutineTraySheet from './RoutineTraySheet';

// 페이지 하단(탭바 위) 영구 트레이.
// 5개 슬롯 도트 + 누적/합계 + VIEW. 어느 섹션에서 무엇을 골라도 시각적으로 누적되어
// 결제로 수렴하는 핵심 장치.

export default function StickyRoutineTray() {
  const tray = useAppStore((s) => s.routineTray);
  const t = useT();
  const [open, setOpen] = useState(false);

  const summary = useMemo(() => {
    const prices = tray
      .map((it) => getProductById(it.productId)?.salePrice ?? 0)
      .filter((p) => p > 0);
    return summarizeBundle(prices);
  }, [tray]);

  const isFull = summary.count >= 5;
  const isEmpty = summary.count === 0;

  return (
    <>
      {/* 탭바(64px) 바로 위에 64px 고정 도크 */}
      <motion.div
        initial={false}
        animate={isFull ? { y: [0, -2, 0] } : {}}
        transition={isFull ? { repeat: Infinity, duration: 2, ease: 'easeInOut' } : {}}
        className="fixed bottom-[64px] inset-x-0 z-30 max-w-[480px] mx-auto px-4 pb-2 pointer-events-none"
      >
        <button
          type="button"
          onClick={() => setOpen(true)}
          disabled={isEmpty}
          className={`pointer-events-auto w-full h-[60px] rounded-2xl flex items-center px-4 transition shadow-[0_18px_40px_-22px_rgba(20,30,40,0.45)] ${
            isEmpty
              ? 'bg-white border border-surface-line'
              : isFull
                ? 'bg-text-black text-white'
                : 'bg-white border border-text-black'
          }`}
        >
          {/* 5 슬롯 도트 */}
          <div className="flex items-center gap-1.5 mr-3">
            {ROUTINE_SLOTS.map((slot) => {
              const filled = tray.some((it) => it.slot === slot);
              return (
                <span
                  key={slot}
                  className={`w-2 h-2 rounded-full transition ${
                    filled
                      ? isFull
                        ? 'bg-brand-mint'
                        : 'bg-text-black'
                      : isFull
                        ? 'bg-white/30'
                        : 'bg-surface-line'
                  }`}
                />
              );
            })}
          </div>

          {/* 라벨 + 합계 */}
          <div className="flex-1 text-left leading-tight">
            {isEmpty ? (
              <p
                className={`text-[12px] font-semibold ${
                  isEmpty ? 'text-text-light' : ''
                }`}
              >
                {t({
                  ko: '루틴이 비어있어요',
                  en: 'Your routine is empty',
                  th: 'รูทีนของคุณว่างอยู่',
                })}
              </p>
            ) : (
              <>
                <p
                  className={`text-[11px] font-bold tracking-wide ${
                    isFull ? 'text-white/70' : 'text-text-light'
                  }`}
                >
                  {summary.count} of 5
                  {summary.discountPercent > 0 && (
                    <>
                      {' · '}
                      <span className={isFull ? 'text-brand-mint' : 'text-text-black'}>
                        −{summary.discountPercent}%
                      </span>
                    </>
                  )}
                </p>
                <p
                  className={`text-[14px] font-extrabold ${
                    isFull ? 'text-white' : 'text-text-black'
                  }`}
                >
                  ${summary.total.toLocaleString()}
                  {summary.savings > 0 && (
                    <span
                      className={`ml-1.5 text-[11px] line-through font-semibold ${
                        isFull ? 'text-white/50' : 'text-text-light'
                      }`}
                    >
                      ${summary.subtotal.toLocaleString()}
                    </span>
                  )}
                </p>
              </>
            )}
          </div>

          {/* VIEW */}
          {!isEmpty && (
            <span
              className={`flex items-center gap-0.5 text-[12px] font-extrabold tracking-wide ${
                isFull ? 'text-white' : 'text-text-black'
              }`}
            >
              {t({ ko: '보기', en: 'View', th: 'ดู' })}
              <ChevronRight size={14} />
            </span>
          )}
        </button>

        {/* 풀세트 완성 캡션 */}
        <AnimatePresence>
          {isFull && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center text-[10px] font-bold text-brand-mintInk mt-1.5"
            >
              {t({
                ko: '풀 루틴 완성 · 25% 할인 적용',
                en: 'Full routine · 25% off applied',
                th: 'รูทีนเต็ม · ลด 25%',
              })}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>

      <RoutineTraySheet open={open} onClose={() => setOpen(false)} />
    </>
  );
}
