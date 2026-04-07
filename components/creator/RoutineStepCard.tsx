'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sparkles, Heart, ShoppingBag } from 'lucide-react';
import { Product } from '@/data/mock';
import StockBadge from '@/components/product/StockBadge';
import { useAppStore } from '@/store/useAppStore';

export default function RoutineStepCard({
  product,
  index,
  isLast,
}: {
  product: Product;
  index: number;
  isLast: boolean;
}) {
  const router = useRouter();
  const addToCart = useAppStore((s) => s.addToCart);
  const toggleWishlist = useAppStore((s) => s.toggleWishlist);
  const wishlist = useAppStore((s) => s.wishlist);
  const isWished = wishlist.includes(product.id);

  const goPdp = () => router.push(`/product/${product.id}`);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className="relative"
    >
      {!isLast && (
        <div className="absolute left-[31px] top-[72px] bottom-[-24px] w-px border-l-2 border-dashed border-surface-line" />
      )}

      <div className="flex gap-4">
        {/* Step number */}
        <div className="flex-shrink-0 w-16 flex flex-col items-center">
          <div className="w-16 h-16 rounded-full flex items-center justify-center bg-brand-mintBg">
            <span className="text-[20px] font-extrabold text-brand-mint">
              0{product.step}
            </span>
          </div>
        </div>

        {/* Card */}
        <div className="flex-1 min-w-0 pb-2">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[12px] font-bold text-text-gray">
              STEP {product.step} · {product.category}
            </span>
            {product.isHero && (
              <span className="inline-flex items-center gap-0.5 text-[10px] font-extrabold bg-gradient-to-r from-brand-mint to-emerald-400 text-white px-2 py-0.5 rounded-full">
                <Sparkles size={10} /> HERO
              </span>
            )}
            {product.isLoss && (
              <span className="text-[10px] font-extrabold bg-brand-coral text-white px-2 py-0.5 rounded-full">
                $0.99 특가
              </span>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-surface-line overflow-hidden">
            <div
              onClick={goPdp}
              className="flex gap-3 p-3 cursor-pointer"
            >
              <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-surface-gray flex-shrink-0">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </div>
              <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                <div>
                  <p className="text-[11px] text-text-light font-bold uppercase tracking-wide">
                    {product.brand}
                  </p>
                  <p className="text-[13px] text-text-black font-semibold leading-snug line-clamp-2 mt-0.5">
                    {product.name}
                  </p>
                  <div className="mt-1.5">
                    <StockBadge stockLeft={product.stockLeft} />
                  </div>
                </div>
                <div className="flex items-baseline gap-1.5 mt-1">
                  {product.discount > 0 && (
                    <>
                      <span className="text-brand-coral text-[14px] font-extrabold">
                        {product.discount}%
                      </span>
                      <span className="text-text-light text-[11px] line-through">
                        ${product.price.toLocaleString()}
                      </span>
                    </>
                  )}
                  <span className="text-text-black text-[15px] font-extrabold">
                    ${product.salePrice.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Action row: 하트 | 담기 | 개별 구매 (large) */}
            <div className="px-3 pb-3 flex items-center gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleWishlist(product.id);
                }}
                aria-label="찜"
                className="w-10 h-10 rounded-xl border border-surface-line flex items-center justify-center flex-shrink-0"
              >
                <Heart
                  size={16}
                  className={isWished ? 'text-brand-coral' : 'text-text-black'}
                  fill={isWished ? 'currentColor' : 'none'}
                />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart([product.id]);
                }}
                aria-label="장바구니 담기"
                className="h-10 px-3 rounded-xl border border-surface-line flex items-center justify-center gap-1 flex-shrink-0"
              >
                <ShoppingBag size={14} className="text-text-black" />
                <span className="text-[11px] font-extrabold text-text-black">
                  담기
                </span>
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart([product.id]);
                  router.push('/cart');
                }}
                className="flex-1 h-10 rounded-xl bg-brand-mint text-white text-[12.5px] font-extrabold"
              >
                개별 구매
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
