'use client';

import KeyEffectInsight from '@/components/product/KeyEffectInsight';
import { useT } from '@/lib/i18n';
import type { Product } from '@/data/mock';

export default function IngredientsTab({ product }: { product: Product }) {
  const t = useT();

  return (
    <div className="space-y-5">
      {product.purposeBreakdown && product.keyIngredients && (
        <KeyEffectInsight
          purposeBreakdown={product.purposeBreakdown}
          keyIngredients={product.keyIngredients}
        />
      )}

      <details className="group mt-2">
        <summary className="text-[12px] text-text-light font-medium cursor-pointer py-2 flex items-center gap-1">
          {t({
            ko: '전 성분 보기',
            en: 'View all ingredients',
            th: 'ดูส่วนผสมทั้งหมด',
          })}
          <span className="text-[10px] transition-transform group-open:rotate-180">▼</span>
        </summary>
        <p className="text-[11px] text-text-light leading-relaxed pt-1">
          {product.ingredients}
        </p>
      </details>
    </div>
  );
}
