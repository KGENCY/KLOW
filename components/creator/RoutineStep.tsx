'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Product } from '@/data/mock';
import { Sparkles } from 'lucide-react';

export default function RoutineStep({
  product,
  index,
  isLast,
}: {
  product: Product;
  index: number;
  isLast: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.1, duration: 0.45 }}
      className="relative"
    >
      {/* Connector */}
      {!isLast && (
        <div className="absolute left-[31px] top-[72px] bottom-[-24px] w-px border-l-2 border-dashed border-surface-line" />
      )}

      <div className="flex gap-4">
        {/* Step number */}
        <div className="flex-shrink-0 w-16 flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-brand-mintBg flex items-center justify-center">
            <span className="text-brand-mint text-[20px] font-extrabold">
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
            <div className="flex gap-3 p-3">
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

            {/* Tip bubble */}
            <div className="mx-3 mb-3 relative">
              <div className="bg-brand-mintBg rounded-2xl p-3 relative">
                <div className="absolute -top-1.5 left-6 w-3 h-3 bg-brand-mintBg rotate-45" />
                <p className="text-[12.5px] text-text-black leading-relaxed relative">
                  <span className="font-bold text-brand-mint">TIP. </span>
                  {product.tip}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
