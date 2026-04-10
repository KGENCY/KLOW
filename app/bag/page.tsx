'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  ShoppingBag,
  Minus,
  Plus,
  X,
  Flame,
  Gift,
  Trash2,
} from 'lucide-react';
import MobileFrame from '@/components/layout/MobileFrame';
import { useAppStore } from '@/store/useAppStore';
import { getProductById, droasislabBundle } from '@/data/mock';
import { useT } from '@/lib/i18n';
import PriceTag from '@/components/common/PriceTag';

type Tab = 'wishlist' | 'cart';

export default function BagPage() {
  const router = useRouter();
  const t = useT();
  const [activeTab, setActiveTab] = useState<Tab>('cart');

  const {
    cart,
    wishlist,
    updateQuantity,
    removeFromCart,
    clearCart,
    addToCart,
    toggleWishlist,
  } = useAppStore();

  // Cart items
  const cartItems = cart
    .map((c) => ({ ...c, product: getProductById(c.productId) }))
    .filter((c) => c.product);

  // Wishlist items
  const wishlistItems = wishlist
    .map((id) => getProductById(id))
    .filter(Boolean);

  const cartCount = cart.reduce((sum, c) => sum + c.quantity, 0);
  const wishlistCount = wishlist.length;

  // Cart calculations
  const isDrOasisRoutine = cartItems.some((i) =>
    droasislabBundle.products.includes(i.productId),
  );
  const allDrOasis = droasislabBundle.products.every((id) =>
    cartItems.find((i) => i.productId === id),
  );
  const total = cartItems.reduce(
    (s, i) => s + (i.product?.salePrice ?? 0) * i.quantity,
    0,
  );
  const originalTotal = cartItems.reduce(
    (s, i) => s + (i.product?.price ?? 0) * i.quantity,
    0,
  );
  const saved = originalTotal - total;

  const handleCheckout = () => {
    clearCart();
    router.push('/done');
  };

  return (
    <MobileFrame className="pb-24 bg-[#FAFAFA]">
      {/* Header */}
      <header className="px-5 pt-5 pb-1">
        <h1 className="text-text-black text-[22px] font-extrabold tracking-tight">
          {t({ ko: '장바구니', en: 'Cart', th: 'ตะกร้า' })}
        </h1>
      </header>

      {/* Tab switcher */}
      <div className="px-5 pt-3 pb-1">
        <div className="flex bg-surface-gray rounded-full p-1">
          <button
            onClick={() => setActiveTab('cart')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-full text-[13px] font-bold transition-all ${
              activeTab === 'cart'
                ? 'bg-white text-text-black shadow-sm'
                : 'text-text-light'
            }`}
          >
            <ShoppingBag size={15} />
            {t({ ko: '장바구니', en: 'Cart', th: 'ตะกร้า' })}
            {cartCount > 0 && (
              <span className="min-w-[18px] h-[18px] rounded-full bg-brand-coral text-white text-[10px] font-bold flex items-center justify-center px-1">
                {cartCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('wishlist')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-full text-[13px] font-bold transition-all ${
              activeTab === 'wishlist'
                ? 'bg-white text-text-black shadow-sm'
                : 'text-text-light'
            }`}
          >
            <Heart size={15} />
            {t({ ko: '찜 목록', en: 'Wishlist', th: 'รายการโปรด' })}
            {wishlistCount > 0 && (
              <span className="min-w-[18px] h-[18px] rounded-full bg-brand-coral text-white text-[10px] font-bold flex items-center justify-center px-1">
                {wishlistCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Cart Tab */}
      {activeTab === 'cart' && (
        <motion.div
          key="cart"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
        >
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center pt-20 px-10 text-center">
              <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
                <ShoppingBag size={36} className="text-text-light" />
              </div>
              <p className="text-[15px] font-bold text-text-black mt-5">
                {t({
                  ko: '장바구니가 비어있어요',
                  en: 'Your cart is empty',
                  th: 'ตะกร้าของคุณว่างเปล่า',
                })}
              </p>
              <p className="text-[13px] text-text-gray mt-1.5">
                {t({
                  ko: '마음에 드는 상품을 담아보세요',
                  en: 'Add products you love',
                  th: 'เพิ่มสินค้าที่คุณชอบ',
                })}
              </p>
              <button
                onClick={() => router.push('/shop')}
                className="mt-5 bg-brand-mint text-white rounded-full px-6 py-3 text-[14px] font-bold"
              >
                {t({
                  ko: '쇼핑하러 가기',
                  en: 'Go shopping',
                  th: 'ไปช็อปปิ้ง',
                })}
              </button>
            </div>
          ) : (
            <>
              {/* Social proof */}
              <div className="mx-5 mt-3 bg-brand-mintBg rounded-2xl px-4 py-3 flex items-center gap-2">
                <Flame size={16} className="text-brand-coral" />
                <p className="text-[12px] text-text-black font-semibold">
                  {(() => {
                    const n = cartItems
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
                </div>
              )}

              {/* Cart items */}
              <section className="px-5 pt-4 space-y-3">
                {cartItems.map((item) => {
                  const p = item.product!;
                  return (
                    <div
                      key={item.productId}
                      className="bg-white rounded-[18px] p-4 shadow-[0_2px_12px_rgba(0,0,0,0.04)]"
                    >
                      <div className="flex gap-3">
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
                            <div className="text-right">
                              <PriceTag
                                price={p.price * item.quantity}
                                salePrice={p.salePrice * item.quantity}
                                discount={p.discount}
                                size="sm"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </section>

              {/* Summary */}
              <section className="px-5 pt-4">
                <div className="bg-white rounded-[18px] p-4 space-y-2 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
                  <div className="flex justify-between text-[13px] text-text-gray">
                    <span>{t({ ko: '상품 금액', en: 'Subtotal', th: 'ยอดรวม' })}</span>
                    <span>${originalTotal.toLocaleString()}</span>
                  </div>
                  {saved > 0 && (
                    <div className="flex justify-between text-[13px] text-brand-coral font-semibold">
                      <span>{t({ ko: '할인', en: 'Discount', th: 'ส่วนลด' })}</span>
                      <span>-${saved.toLocaleString()}</span>
                    </div>
                  )}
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

              {/* Checkout button */}
              <div className="fixed bottom-[72px] left-1/2 -translate-x-1/2 w-full max-w-[480px] px-5 pb-3 pt-4 bg-gradient-to-t from-[#FAFAFA] via-[#FAFAFA] to-transparent z-30">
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
            </>
          )}
        </motion.div>
      )}

      {/* Wishlist Tab */}
      {activeTab === 'wishlist' && (
        <motion.div
          key="wishlist"
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
        >
          {wishlistItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center pt-20 px-10 text-center">
              <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
                <Heart size={36} className="text-text-light" />
              </div>
              <p className="text-[15px] font-bold text-text-black mt-5">
                {t({
                  ko: '찜한 상품이 없어요',
                  en: 'No wishlist items yet',
                  th: 'ยังไม่มีรายการโปรด',
                })}
              </p>
              <p className="text-[13px] text-text-gray mt-1.5">
                {t({
                  ko: '하트를 눌러 마음에 드는 상품을 저장하세요',
                  en: 'Tap the heart to save products you love',
                  th: 'แตะหัวใจเพื่อบันทึกสินค้าที่ชอบ',
                })}
              </p>
              <button
                onClick={() => router.push('/discover')}
                className="mt-5 bg-brand-mint text-white rounded-full px-6 py-3 text-[14px] font-bold"
              >
                {t({
                  ko: '상품 둘러보기',
                  en: 'Browse products',
                  th: 'ดูสินค้า',
                })}
              </button>
            </div>
          ) : (
            <section className="px-5 pt-4 space-y-3 pb-8">
              {wishlistItems.map((product) => {
                if (!product) return null;
                return (
                  <div
                    key={product.id}
                    className="bg-white rounded-[18px] p-4 shadow-[0_2px_12px_rgba(0,0,0,0.04)]"
                  >
                    <div className="flex gap-3">
                      <button
                        onClick={() => router.push(`/product/${product.id}`)}
                        className="relative w-20 h-20 rounded-2xl overflow-hidden bg-surface-gray flex-shrink-0"
                      >
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </button>
                      <div className="flex-1 min-w-0">
                        <button
                          onClick={() => router.push(`/product/${product.id}`)}
                          className="text-left w-full"
                        >
                          <p className="text-[10px] text-text-light font-bold uppercase">
                            {product.brand}
                          </p>
                          <p className="text-[13px] text-text-black font-semibold leading-snug line-clamp-2">
                            {product.name}
                          </p>
                        </button>
                        <div className="flex items-end justify-between mt-2">
                          <PriceTag
                            price={product.price}
                            salePrice={product.salePrice}
                            discount={product.discount}
                            size="sm"
                          />
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => addToCart([product.id])}
                              className="bg-brand-mint text-white rounded-full px-3 py-1.5 text-[11px] font-bold"
                            >
                              {t({ ko: '담기', en: 'Add', th: 'เพิ่ม' })}
                            </button>
                            <button
                              onClick={() => toggleWishlist(product.id)}
                              className="w-8 h-8 flex items-center justify-center rounded-full bg-red-50"
                            >
                              <Heart
                                size={16}
                                className="text-red-500 fill-red-500"
                              />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </section>
          )}
        </motion.div>
      )}
    </MobileFrame>
  );
}
