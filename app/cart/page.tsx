'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Minus, Plus, X, Flame, Gift } from 'lucide-react';
import MobileFrame from '@/components/layout/MobileFrame';
import { useAppStore } from '@/store/useAppStore';
import { getProductById, droasislabBundle } from '@/data/mock';
import { useT } from '@/lib/i18n';

const UPSELL = {
  brand: 'Dr. OASIS LAB',
  name: '데일리 톤업 선크림 SPF50+',
  image:
    'https://images.unsplash.com/photo-1556228720-da4e85bc6c63?w=800&q=80',
  price: 22,
  discountPrice: 20,
};

export default function CartPage() {
  const router = useRouter();
  const { cart, updateQuantity, removeFromCart, clearCart, addToCart } =
    useAppStore();
  const [showUpsell, setShowUpsell] = useState(false);
  const t = useT();

  const items = cart
    .map((c) => ({ ...c, product: getProductById(c.productId) }))
    .filter((c) => c.product);

  const isDrOasisRoutine = items.some((i) =>
    droasislabBundle.products.includes(i.productId),
  );
  const allDrOasis = droasislabBundle.products.every((id) =>
    items.find((i) => i.productId === id),
  );

  const total = items.reduce(
    (s, i) => s + (i.product?.salePrice ?? 0) * i.quantity,
    0,
  );
  const originalTotal = items.reduce(
    (s, i) => s + (i.product?.price ?? 0) * i.quantity,
    0,
  );
  const saved = originalTotal - total;

  const handleCheckout = () => {
    setShowUpsell(true);
  };

  const finalize = () => {
    setShowUpsell(false);
    setTimeout(() => {
      clearCart();
      router.push('/done');
    }, 200);
  };

  const acceptUpsell = () => {
    addToCart(['upsell-sun']);
    finalize();
  };

  if (items.length === 0) {
    return (
      <MobileFrame className="pb-10">
        <header className="flex items-center px-5 pt-5">
          <button
            onClick={() => router.back()}
            className="w-10 h-10 -ml-2 flex items-center justify-center"
          >
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-[16px] font-bold mx-auto pr-10">
            {t({ ko: '장바구니', en: 'Cart', th: 'ตะกร้า' })}
          </h1>
        </header>
        <div className="flex flex-col items-center justify-center pt-32 px-10 text-center">
          <div className="w-20 h-20 rounded-full bg-surface-gray flex items-center justify-center text-[36px]">
            🛍️
          </div>
          <p className="text-[15px] font-bold text-text-black mt-4">
            {t({
              ko: '장바구니가 비어있어요',
              en: 'Your cart is empty',
              th: 'ตะกร้าของคุณว่างเปล่า',
            })}
          </p>
          <p className="text-[13px] text-text-gray mt-1">
            {t({
              ko: '나와 닮은 크리에이터의 루틴을 담아보세요',
              en: 'Save a routine from a creator like you',
              th: 'บันทึกรูทีนจากครีเอเตอร์ที่คล้ายคุณ',
            })}
          </p>
          <button
            onClick={() => router.push('/creators')}
            className="mt-6 bg-brand-mint text-white rounded-full px-6 py-3 text-[14px] font-bold"
          >
            {t({
              ko: '크리에이터 보러가기',
              en: 'Browse creators',
              th: 'ดูครีเอเตอร์',
            })}
          </button>
        </div>
      </MobileFrame>
    );
  }

  return (
    <MobileFrame className="pb-32">
      <header className="flex items-center px-5 pt-5">
        <button
          onClick={() => router.back()}
          className="w-10 h-10 -ml-2 flex items-center justify-center"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-[16px] font-bold mx-auto pr-10">
          {t({ ko: '장바구니', en: 'Cart', th: 'ตะกร้า' })}
        </h1>
      </header>

      {/* Social proof */}
      <div className="mx-5 mt-3 bg-brand-mintBg rounded-2xl px-4 py-3 flex items-center gap-2">
        <Flame size={16} className="text-brand-coral" />
        <p className="text-[12px] text-text-black font-semibold">
          {(() => {
            const n = items
              .reduce((s, i) => s + (i.product?.viewersNow ?? 0), 0)
              .toLocaleString();
            return t({
              ko: `지금 ${n}명이 이 상품들을 보고 있어요`,
              en: `${n} people are viewing these right now`,
              th: `ขณะนี้มี ${n} คนกำลังดูสินค้าเหล่านี้`,
            });
          })()}
        </p>
      </div>

      {/* Bundle hint */}
      {allDrOasis && (
        <div className="mx-5 mt-3 bg-white border border-brand-mint rounded-2xl p-4">
          <div className="flex items-center gap-2">
            <Gift size={16} className="text-brand-mint" />
            <p className="text-[12px] font-extrabold text-brand-mint">
              {t({
                ko: '닥터오아시스랩 세트 적용 중',
                en: 'Dr. OASIS LAB set applied',
                th: 'ใช้เซ็ต Dr. OASIS LAB อยู่',
              })}
            </p>
          </div>
          <p className="text-[12px] text-text-gray mt-1.5">
            {t({
              ko: `슈퍼겐 트리플 자생 케어 3종 세트가 $${droasislabBundle.bundlePrice.toLocaleString()} ($${droasislabBundle.savedAmount} 절약)`,
              en: `Supergen Triple Regen 3-step set for $${droasislabBundle.bundlePrice.toLocaleString()} (save $${droasislabBundle.savedAmount})`,
              th: `เซ็ตฟื้นฟู Supergen Triple 3 ขั้นตอน $${droasislabBundle.bundlePrice.toLocaleString()} (ประหยัด $${droasislabBundle.savedAmount})`,
            })}
          </p>
        </div>
      )}

      <section className="px-5 pt-5 space-y-4">
        {items.map((item) => {
          const p = item.product!;
          return (
            <div
              key={item.productId}
              className="flex gap-3 pb-4 border-b border-surface-line last:border-0"
            >
              <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-surface-gray flex-shrink-0">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] text-text-light font-bold uppercase">
                      {p.brand}
                    </p>
                    <p className="text-[13px] text-text-black font-semibold leading-snug line-clamp-2">
                      {p.name}
                    </p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.productId)}
                    className="text-text-light p-1 -mt-1 -mr-1"
                  >
                    <X size={16} />
                  </button>
                </div>
                <div className="flex items-end justify-between mt-2">
                  <div className="flex items-center border border-surface-line rounded-full">
                    <button
                      onClick={() =>
                        updateQuantity(item.productId, item.quantity - 1)
                      }
                      className="w-7 h-7 flex items-center justify-center text-text-gray"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="text-[13px] font-bold w-6 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(item.productId, item.quantity + 1)
                      }
                      className="w-7 h-7 flex items-center justify-center text-text-gray"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                  <p className="text-[14px] font-extrabold text-text-black">
                    ${(p.salePrice * item.quantity).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Summary */}
      <section className="px-5 pt-2">
        <div className="bg-surface-gray rounded-2xl p-4 space-y-2">
          <div className="flex justify-between text-[13px] text-text-gray">
            <span>{t({ ko: '상품 금액', en: 'Subtotal', th: 'ยอดรวม' })}</span>
            <span>${originalTotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-[13px] text-brand-coral font-semibold">
            <span>{t({ ko: '할인', en: 'Discount', th: 'ส่วนลด' })}</span>
            <span>-${saved.toLocaleString()}</span>
          </div>
          <div className="border-t border-surface-line pt-2 flex justify-between items-baseline">
            <span className="text-[14px] font-bold">
              {t({ ko: '결제 예정', en: 'Total', th: 'รวมทั้งสิ้น' })}
            </span>
            <span className="text-[20px] font-extrabold tracking-tight">
              ${total.toLocaleString()}
            </span>
          </div>
        </div>
      </section>

      {/* Sticky checkout */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] px-5 pb-5 pt-4 bg-gradient-to-t from-white via-white to-white/0 z-30">
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={handleCheckout}
          className="w-full bg-brand-mint text-white rounded-full py-4 font-extrabold text-[16px] shadow-[0_10px_28px_rgba(62,226,176,0.4)]"
        >
          {t({
            ko: `$${total.toLocaleString()} 결제하기`,
            en: `Checkout · $${total.toLocaleString()}`,
            th: `ชำระเงิน · $${total.toLocaleString()}`,
          })}
        </motion.button>
      </div>

      {/* Upsell modal */}
      <AnimatePresence>
        {showUpsell && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowUpsell(false)}
              className="fixed inset-0 bg-black/50 z-40"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, x: '-50%', y: '-50%' }}
              animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
              exit={{ opacity: 0, scale: 0.92, x: '-50%', y: '-50%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed top-1/2 left-1/2 w-[calc(100%-40px)] max-w-[420px] bg-white rounded-3xl z-50 p-6 pb-7 shadow-[0_20px_60px_rgba(0,0,0,0.25)]"
            >
              <p className="text-[11px] text-brand-mint font-extrabold tracking-wider">
                {t({
                  ko: 'LAST STEP · 함께 쓰면 좋아요',
                  en: 'LAST STEP · Pairs perfectly',
                  th: 'ขั้นตอนสุดท้าย · เข้ากันดี',
                })}
              </p>
              <h3 className="text-[20px] font-extrabold tracking-tight text-text-black mt-1 leading-snug">
                {t({
                  ko: '지우가 함께 쓰는',
                  en: 'Add the sunscreen',
                  th: 'เพิ่มกันแดด',
                })}
                <br />
                {t({
                  ko: '선크림도 추가할까요?',
                  en: 'Jiwoo uses too?',
                  th: 'ที่จีอูใช้ด้วย?',
                })}
              </h3>

              <div className="mt-5 flex gap-3 items-center bg-surface-gray rounded-2xl p-3">
                <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-white flex-shrink-0">
                  <Image
                    src={UPSELL.image}
                    alt={UPSELL.name}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] text-text-light font-bold uppercase">
                    {UPSELL.brand}
                  </p>
                  <p className="text-[13px] font-semibold text-text-black leading-snug line-clamp-2">
                    {UPSELL.name}
                  </p>
                  <div className="flex items-baseline gap-1.5 mt-1">
                    <span className="text-text-light text-[11px] line-through">
                      ${UPSELL.price.toLocaleString()}
                    </span>
                    <span className="text-brand-coral text-[14px] font-extrabold">
                      {t({
                        ko: `+$${UPSELL.price - UPSELL.discountPrice} 추가 할인`,
                        en: `Save $${UPSELL.price - UPSELL.discountPrice} more`,
                        th: `ประหยัดเพิ่ม $${UPSELL.price - UPSELL.discountPrice}`,
                      })}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-5 gap-2">
                <button
                  onClick={finalize}
                  className="col-span-2 py-3.5 rounded-full bg-surface-gray text-text-gray font-bold text-[14px]"
                >
                  {t({ ko: '괜찮아요', en: 'No thanks', th: 'ไม่เป็นไร' })}
                </button>
                <button
                  onClick={acceptUpsell}
                  className="col-span-3 py-3.5 rounded-full bg-brand-mint text-white font-extrabold text-[14px] shadow-[0_8px_20px_rgba(62,226,176,0.35)]"
                >
                  {t({
                    ko: '함께 담고 결제하기',
                    en: 'Add and checkout',
                    th: 'เพิ่มและชำระเงิน',
                  })}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </MobileFrame>
  );
}
