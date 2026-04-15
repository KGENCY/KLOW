'use client';

import ProblemSolutionCard from '@/components/product/ProblemSolutionCard';
import { PROBLEM_SOLUTION_COPY } from '@/components/product/problemSolutionCopy';
import type { Product } from '@/data/mock';

export default function EmpathyTab({ product }: { product: Product }) {
  const breakdown = product.purposeBreakdown ?? [];
  const ingredients = product.keyIngredients ?? [];

  const top = [...breakdown]
    .filter((p) => p.count > 0 && PROBLEM_SOLUTION_COPY[p.purpose])
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);

  if (top.length === 0) return null;

  return (
    <div className="rounded-2xl border border-black/[0.08] bg-white px-5 pt-2 pb-2 divide-y divide-black/[0.06]">
      {top.map((p) => {
        const names = ingredients
          .filter((i) => i.purpose === p.purpose)
          .map((i) => i.nameEn);
        return (
          <ProblemSolutionCard
            key={p.purpose}
            purpose={p.purpose}
            ingredientNames={names}
          />
        );
      })}
    </div>
  );
}
