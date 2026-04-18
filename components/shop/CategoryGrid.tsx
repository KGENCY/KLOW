'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

import {
  SHOP_CATEGORY_LABELS,
  type ShopCategoryKey,
} from '@/lib/shopCategories';

const CategoryIcon = ({ children }: { children: ReactNode }) => (
  <svg
    viewBox="0 0 24 24"
    width="26"
    height="26"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

const CATEGORIES: { key: ShopCategoryKey; icon: ReactNode }[] = [
  {
    key: 'cleanser',
    icon: (
      <CategoryIcon>
        <path d="M10 3h4v2h1.5L17 7v1H7V7l1.5-2H10V3z" />
        <rect x="7" y="8" width="10" height="13" rx="2.5" />
        <path d="M10 13h4" />
      </CategoryIcon>
    ),
  },
  {
    key: 'toner',
    icon: (
      <CategoryIcon>
        <rect x="9" y="3" width="6" height="3" rx="0.6" />
        <path d="M8.5 6.5h7L17 9v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9l1.5-2.5z" />
      </CategoryIcon>
    ),
  },
  {
    key: 'serum',
    icon: (
      <CategoryIcon>
        <rect x="9.5" y="2.5" width="5" height="3" rx="0.5" />
        <path d="M11 5.5v2M13 5.5v2" />
        <path d="M8 8h8v9.5a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3V8z" />
        <path d="M10 13h4" />
      </CategoryIcon>
    ),
  },
  {
    key: 'cream',
    icon: (
      <CategoryIcon>
        <ellipse cx="12" cy="7" rx="6" ry="2" />
        <path d="M6 7v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7" />
        <path d="M9 13h6" />
      </CategoryIcon>
    ),
  },
  {
    key: 'mist',
    icon: (
      <CategoryIcon>
        <path d="M10 3h4v3l1.5 2v11a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2V8L10 6V3z" />
        <path d="M16.5 5h2M16.5 7.5h3M16.5 10h2" />
      </CategoryIcon>
    ),
  },
  {
    key: 'suncream',
    icon: (
      <CategoryIcon>
        <circle cx="12" cy="12" r="3.5" />
        <path d="M12 4v2M12 18v2M4 12h2M18 12h2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4" />
      </CategoryIcon>
    ),
  },
  {
    key: 'mask',
    icon: (
      <CategoryIcon>
        <path d="M12 3c-4 0-7 3-7 8 0 6 4 10 7 10s7-4 7-10c0-5-3-8-7-8z" />
        <circle cx="9.7" cy="11" r="0.6" fill="currentColor" />
        <circle cx="14.3" cy="11" r="0.6" fill="currentColor" />
        <path d="M10 15.5h4" />
      </CategoryIcon>
    ),
  },
  {
    key: 'etc',
    icon: (
      <CategoryIcon>
        <circle cx="12" cy="12" r="1" fill="currentColor" />
        <circle cx="7" cy="12" r="1" fill="currentColor" />
        <circle cx="17" cy="12" r="1" fill="currentColor" />
      </CategoryIcon>
    ),
  },
];

export default function CategoryGrid() {
  const router = useRouter();

  return (
    <div className="mt-6">
      <div className="flex items-end justify-between mb-3">
        <h3 className="text-[20px] font-extrabold text-text-black tracking-tight">
          Categories
        </h3>
      </div>

      <div className="grid grid-cols-4 gap-x-2 gap-y-4">
        {CATEGORIES.map((c, i) => (
          <motion.div
            key={c.key}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 + i * 0.04, duration: 0.35 }}
          >
            <button
              type="button"
              onClick={() => router.push(`/shop/category/${c.key}`)}
              className="flex flex-col items-center gap-2 group w-full"
            >
              <div className="w-[58px] h-[58px] rounded-2xl flex items-center justify-center transition-all bg-surface-gray text-text-black group-hover:bg-brand-mintBg">
                {c.icon}
              </div>
              <span className="text-[11.5px] font-semibold text-text-black">
                {SHOP_CATEGORY_LABELS[c.key]}
              </span>
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
