'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, ShoppingBag, ChevronRight } from 'lucide-react';
import { Product, getRelatedProducts } from '@/data/mock';
import { useAppStore } from '@/store/useAppStore';
import { useT } from '@/lib/i18n';

type Props = {
  product: Product;
  open: boolean;
  onClose: () => void;
};

export default function CartAddedModal({ product, open, onClose }: Props) {
  const t = useT();
  const router = useRouter();
  const addToCart = useAppStore((s) => s.addToCart);
  const related = getRelatedProducts(product.id, 4);

  // close on Escape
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
            className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-white rounded-t-3xl z-50 max-h-[70vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 bg-white rounded-t-3xl px-5 pt-5 pb-3 flex items-center justify-between border-b border-surface-line z-10">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-brand-mint flex items-center justify-center">
                  <Check size={14} className="text-white" strokeWidth={3} />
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
                className="w-8 h-8 rounded-full hover:bg-surface-gray flex items-center justify-center"
              >
                <X size={18} className="text-text-gray" />
              </button>
            </div>

            {/* Added product summary */}
            <div className="px-5 py-4 flex items-center gap-3">
              <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-surface-gray flex-shrink-0">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="56px"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[11px] text-text-light font-bold uppercase">
                  {product.brand}
                </p>
                <p className="text-[13px] text-text-black font-semibold leading-snug line-clamp-1">
                  {product.name}
                </p>
                <p className="text-[13px] font-extrabold text-text-black mt-0.5">
                  ${product.salePrice.toFixed(2)}
                </p>
              </div>
            </div>

            {/* Recommended products */}
            {related.length > 0 && (
              <div className="px-5 pb-5">
                <p className="text-[12px] font-extrabold text-text-black mb-3">
                  {t({
                    ko: '이 제품과 같이 쓰면 좋아요',
                    en: 'Goes great with this',
                    th: 'ใช้คู่กันได้ดี',
                  })}
                </p>
                <div className="flex flex-col gap-2.5">
                  {related.map((rp) => (
                    <div
                      key={rp.id}
                      className="flex items-center gap-3 bg-surface-gray/50 rounded-xl p-2.5 cursor-pointer"
                      onClick={() => {
                        onClose();
                        router.push(`/product/${rp.id}`);
                      }}
                    >
                      <div className="relative w-11 h-11 rounded-lg overflow-hidden bg-surface-gray flex-shrink-0">
                        <Image
                          src={rp.image}
                          alt={rp.name}
                          fill
                          className="object-cover"
                          sizes="44px"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] text-text-light font-bold uppercase">
                          {rp.brand}
                        </p>
                        <p className="text-[12px] text-text-black font-semibold leading-snug line-clamp-1">
                          {rp.name}
                        </p>
                        <div className="flex items-baseline gap-1 mt-0.5">
                          {rp.discount > 0 && (
                            <span className="text-[10px] font-extrabold text-brand-saleRed">
                              -{rp.discount}%
                            </span>
                          )}
                          <span className="text-[11px] font-extrabold text-text-black">
                            ${rp.salePrice.toFixed(2)}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart([rp.id]);
                        }}
                        className="w-8 h-8 rounded-lg border border-surface-line flex items-center justify-center flex-shrink-0 hover:bg-surface-gray"
                      >
                        <ShoppingBag size={14} className="text-text-black" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Go to cart button */}
            <div className="sticky bottom-0 bg-white px-5 py-4 border-t border-surface-line">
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
