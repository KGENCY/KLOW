'use client';

import { useT } from '@/lib/i18n';
import { PurposeGlyph } from './KeyEffectInsight';
import { PROBLEM_SOLUTION_COPY } from './problemSolutionCopy';

export default function ProblemSolutionCard({
  purpose,
  ingredientNames,
}: {
  purpose: string;
  ingredientNames: string[];
}) {
  const t = useT();
  const copy = PROBLEM_SOLUTION_COPY[purpose];
  if (!copy) return null;

  const tags = ingredientNames.slice(0, 3);

  return (
    <article className="flex items-start gap-3.5 py-4">
      <div
        className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-white shadow-[0_8px_20px_-10px_rgba(124,58,237,0.55)]"
        style={{
          background:
            'radial-gradient(circle at 32% 28%, #B9A5ED 0%, #8B6BE0 58%, #6423C9 100%)',
        }}
      >
        <PurposeGlyph purpose={purpose} size={24} />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-[16.5px] font-extrabold text-text-black leading-snug tracking-tight">
          {t(copy.forWhom)}
        </p>
        <p className="mt-2 text-[14px] font-semibold text-text-gray leading-snug">
          {t(copy.solution)}
        </p>
        {tags.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1">
            {tags.map((name) => (
              <span
                key={name}
                className="text-[10.5px] font-bold text-text-black bg-black/[0.05] rounded-full px-2.5 py-1"
              >
                {name}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
