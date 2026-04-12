'use client';

import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { useT } from '@/lib/i18n';

type Props = {
  onAdd: () => void;
  onBuyNow: () => void;
};

export default function ProductActionBar({
  onAdd,
  onBuyNow,
}: Props) {
  const t = useT();

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-white border-t border-surface-line z-30 px-5 py-3.5 flex items-center gap-2">
      <button
        onClick={onAdd}
        aria-label={t({ ko: '장바구니 담기', en: 'Add to cart', th: 'เพิ่มลงตะกร้า' })}
        className="flex-1 h-12 rounded-xl border border-surface-line flex items-center justify-center gap-1.5"
      >
        <ShoppingBag size={16} className="text-text-black" />
        <span className="text-[13px] font-extrabold text-text-black">
          {t({ ko: '담기', en: 'Add', th: 'เพิ่ม' })}
        </span>
      </button>
      <motion.button
        whileTap={{ scale: 0.96 }}
        onClick={onBuyNow}
        className="flex-[1.5] h-12 bg-[#7C3AED] text-white rounded-xl font-extrabold text-[15px]"
      >
        {t({ ko: '바로 구매', en: 'Buy now', th: 'ซื้อเลย' })}
      </motion.button>
    </div>
  );
}
