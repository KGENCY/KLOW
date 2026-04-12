'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, ShoppingBag, ChevronRight, Star } from 'lucide-react';
import { Product, getRelatedProducts } from '@/data/mock';
import { useAppStore } from '@/store/useAppStore';
import { useT, SKIN_TYPE_NAME, CONCERN_LABEL } from '@/lib/i18n';

type Props = {
  product: Product;
  open: boolean;
  onClose: () => void;
};

export default function CartAddedModal({ product, open, onClose }: Props) {
  const t = useT();
  const router = useRouter();
  const skinType = useAppStore((s) => s.skinType);
  const concern = useAppStore((s) => s.concern);
  const related = getRelatedProducts(product.id, skinType, 6);

  const skinLabel = skinType && SKIN_TYPE_NAME[skinType]
    ? t(SKIN_TYPE_NAME[skinType])
    : null;
  const concernLabel = concern && CONCERN_LABEL[concern]
    ? t(CONCERN_LABEL[concern])
    : null;

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/40 z-50"
            onClick={onClose}
          />

          {/* Bottom sheet */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="fixed bottom-0 inset-x-0 mx-auto w-full max-w-[480px] bg-white rounded-t-3xl z-50 flex flex-col"
          >
            {/* Header: product thumbnail + "Added to cart" + X */}
            <div className="px-5 pt-5 pb-4 flex items-center gap-3 border-b border-surface-line flex-shrink-0">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-surface-gray flex-shrink-0">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>
              <div className="flex items-center gap-1.5 flex-1 min-w-0">
                <div className="w-5 h-5 rounded-full bg-brand-mint flex items-center justify-center flex-shrink-0">
                  <Check size={12} className="text-white" strokeWidth={3} />
                </div>
                <span className="text-[14px] font-extrabold text-text-black">
                  {t({
                    ko: '장바구니에 담겼어요',
                    en: 'Added to cart',
                    th: 'เพิ่มลงตะกร้าแล้ว',
                  })}
                </span>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full hover:bg-surface-gray flex items-center justify-center flex-shrink-0"
              >
                <X size={18} className="text-text-gray" />
              </button>
            </div>

            {/* Recommended section */}
            {related.length > 0 && (
              <div className="pt-5 pb-2 flex-shrink-0">
                {/* Title + subtitle */}
                <div className="px-5 mb-4">
                  <p className="text-[17px] font-extrabold text-text-black leading-tight">
                    {t({
                      ko: '이 제품과 같이 쓰면 좋아요 ✨',
                      en: 'Goes great with this ✨',
                      th: 'ใช้คู่กันได้ดี ✨',
                    })}
                  </p>
                  {(skinLabel || concernLabel) && (
                    <p className="text-[13px] text-[#7C3AED] font-bold mt-1">
                      {skinLabel && concernLabel
                        ? t({
                            ko: `${skinLabel} · ${concernLabel}에 딱 맞는 추천`,
                            en: `Picked for ${skinLabel} · ${concernLabel}`,
                            th: `แนะนำสำหรับ ${skinLabel} · ${concernLabel}`,
                          })
                        : skinLabel
                          ? t({
                              ko: `${skinLabel} 피부에 딱 맞는 추천`,
                              en: `Picked for ${skinLabel} skin`,
                              th: `แนะนำสำหรับผิว${skinLabel}`,
                            })
                          : t({
                              ko: `${concernLabel}에 딱 맞는 추천`,
                              en: `Picked for ${concernLabel}`,
                              th: `แนะนำสำหรับ ${concernLabel}`,
                            })}
                    </p>
                  )}
                </div>

                {/* Horizontal scroll — 2 cards visible at a time */}
                <div className="overflow-x-auto hide-scrollbar">
                  <div className="flex gap-2.5 px-5" style={{ width: 'max-content' }}>
                    {related.map((rp) => (
                      <div
                        key={rp.id}
                        className="w-[140px] flex-shrink-0 bg-surface-gray/40 rounded-2xl p-2.5 cursor-pointer flex flex-col"
                        onClick={() => {
                          onClose();
                          router.push(`/product/${rp.id}`);
                        }}
                      >
                        <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-surface-gray mb-2">
                          <Image
                            src={rp.image}
                            alt={rp.name}
                            fill
                            className="object-cover"
                            sizes="140px"
                          />
                          {rp.discount > 0 && (
                            <div className="absolute top-1.5 left-1.5 bg-brand-saleRed text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded-full">
                              -{rp.discount}%
                            </div>
                          )}
                        </div>
                        <p className="text-[10px] text-text-light font-bold uppercase">
                          {rp.brand}
                        </p>
                        <p className="text-[11px] text-text-black font-semibold leading-snug line-clamp-2 mt-0.5 flex-1">
                          {rp.name}
                        </p>
                        {/* Price: original strikethrough → sale */}
                        <div className="mt-1.5">
                          {rp.discount > 0 && (
                            <span className="text-[10px] text-[#9CA3AF] line-through mr-1">
                              ${rp.price.toFixed(2)}
                            </span>
                          )}
                          <span className="text-[12px] font-extrabold text-text-black">
                            ${rp.salePrice.toFixed(2)}
                          </span>
                        </div>
                        {/* Rating */}
                        <div className="flex items-center gap-0.5 mt-1">
                          <Star size={10} className="text-amber-400" fill="currentColor" />
                          <span className="text-[10px] font-bold text-text-gray">
                            {rp.rating}
                          </span>
                          <span className="text-[9px] text-text-light">
                            ({rp.reviewCount.toLocaleString()})
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Go to cart button */}
            <div className="flex-shrink-0 bg-white px-5 py-4 border-t border-surface-line">
              <button
                onClick={() => {
                  onClose();
                  router.push('/bag');
                }}
                className="w-full h-12 rounded-xl bg-[#7C3AED] text-white font-extrabold text-[14px] flex items-center justify-center gap-1.5"
              >
                <ShoppingBag size={16} />
                {t({
                  ko: '장바구니 보기',
                  en: 'View cart',
                  th: 'ดูตะกร้า',
                })}
                <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
