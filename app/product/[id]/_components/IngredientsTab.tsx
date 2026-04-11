'use client';

import KeyEffectInsight from '@/components/product/KeyEffectInsight';
import type { Product } from '@/data/mock';

export default function IngredientsTab({ product }: { product: Product }) {
  return (
    <div className="space-y-5">
      {product.purposeBreakdown && product.keyIngredients && (
        <KeyEffectInsight
          purposeBreakdown={product.purposeBreakdown}
          keyIngredients={product.keyIngredients}
        />
      )}
    </div>
  );
}
