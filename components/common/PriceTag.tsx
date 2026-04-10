'use client';

import { motion } from 'framer-motion';

type PriceTagSize = 'xs' | 'sm' | 'md' | 'lg';
type PriceTagLabel = 'KLOW DEAL' | 'CREATOR PICK' | 'BEST PRICE' | 'LIMITED';

interface PriceTagProps {
  price: number;
  salePrice: number;
  discount: number;
  size?: PriceTagSize;
  label?: PriceTagLabel;
  animate?: boolean;
}

const SIZE = {
  xs: {
    discount: 'text-[10px]',
    sale: 'text-[12px]',
    original: 'text-[9px]',
    badge: 'text-[8px] px-1.5 py-[1px]',
    tag: 'text-[8px] px-1.5 py-[1px]',
    gap: 'gap-1',
  },
  sm: {
    discount: 'text-[11px]',
    sale: 'text-[13px]',
    original: 'text-[10px]',
    badge: 'text-[9px] px-2 py-[2px]',
    tag: 'text-[9px] px-2 py-[2px]',
    gap: 'gap-1',
  },
  md: {
    discount: 'text-[13px]',
    sale: 'text-[15px]',
    original: 'text-[11px]',
    badge: 'text-[10px] px-2 py-0.5',
    tag: 'text-[10px] px-2 py-0.5',
    gap: 'gap-1.5',
  },
  lg: {
    discount: 'text-[16px]',
    sale: 'text-[22px]',
    original: 'text-[13px]',
    badge: 'text-[11px] px-2.5 py-0.5',
    tag: 'text-[11px] px-2.5 py-0.5',
    gap: 'gap-2',
  },
} as const;

export default function PriceTag({
  price,
  salePrice,
  discount,
  size = 'sm',
  label,
  animate = false,
}: PriceTagProps) {
  const s = SIZE[size];
  const hasDiscount = discount > 0 && salePrice < price;
  const saved = price - salePrice;

  const content = (
    <div>
      {hasDiscount && (
        <span className={`${s.original} text-[#9CA3AF] line-through`}>
          ${price.toFixed(2)}
        </span>
      )}
      <div className={`flex items-baseline ${s.gap}`}>
        {hasDiscount && (
          <span className={`${s.discount} font-extrabold text-brand-saleRed`}>
            -{discount}%
          </span>
        )}
        <span className={`${s.sale} font-extrabold text-[#111827]`}>
          ${salePrice.toFixed(2)}
        </span>
      </div>
      {label && (
        <span
          className={`inline-block ${s.tag} font-bold rounded-full mt-1 ${
            label === 'KLOW DEAL'
              ? 'bg-brand-mintBg text-brand-mintInk'
              : label === 'CREATOR PICK'
                ? 'bg-brand-coralBg text-brand-coralInk'
                : label === 'BEST PRICE'
                  ? 'bg-[#EEF2FF] text-[#4338CA]'
                  : 'bg-surface-gray text-text-gray'
          }`}
        >
          {label}
        </span>
      )}
    </div>
  );

  if (!animate) return content;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {content}
    </motion.div>
  );
}

/** Discount badge overlay for product images (top-left) */
export function DiscountBadge({
  discount,
  size = 'sm',
  animate = false,
}: {
  discount: number;
  size?: PriceTagSize;
  animate?: boolean;
}) {
  if (discount <= 0) return null;
  const s = SIZE[size];

  const badge = (
    <div
      className={`absolute top-2 left-2 bg-brand-saleRed text-white ${s.badge} font-extrabold rounded-full`}
    >
      -{discount}%
    </div>
  );

  if (!animate) return badge;

  return (
    <motion.div
      className="absolute top-2 left-2"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, ease: 'easeOut', delay: 0.1 }}
    >
      <div
        className={`bg-brand-saleRed text-white ${s.badge} font-extrabold rounded-full`}
      >
        -{discount}%
      </div>
    </motion.div>
  );
}
