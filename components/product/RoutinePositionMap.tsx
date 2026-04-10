'use client';

import { useT } from '@/lib/i18n';
import type { ProductCategoryKey } from '@/data/mock';

type Props = {
  currentStep: number;
  categoryKey?: ProductCategoryKey;
  categoryName: string;
};

type RoutineStep = {
  key: ProductCategoryKey;
  label: { ko: string; en: string; th: string };
};

const K_BEAUTY_ROUTINE: RoutineStep[] = [
  { key: 'cleanser', label: { ko: '클렌저', en: 'Cleanser', th: 'คลีนเซอร์' } },
  { key: 'toner', label: { ko: '토너', en: 'Toner', th: 'โทนเนอร์' } },
  { key: 'serum', label: { ko: '세럼 / 에센스', en: 'Serum / Essence', th: 'เซรั่ม / เอสเซนส์' } },
  { key: 'mist', label: { ko: '미스트', en: 'Mist', th: 'มิสท์' } },
  { key: 'cream', label: { ko: '크림 / 모이스처라이저', en: 'Moisturizer', th: 'มอยส์เจอไรเซอร์' } },
  { key: 'suncream', label: { ko: '선크림', en: 'Sunscreen', th: 'กันแดด' } },
];

export default function RoutinePositionMap({
  currentStep,
  categoryKey,
  categoryName,
}: Props) {
  const t = useT();

  // Find the index of this product's category in the routine
  const activeIdx = categoryKey
    ? K_BEAUTY_ROUTINE.findIndex((s) => s.key === categoryKey)
    : currentStep - 1;
  const safeIdx = activeIdx >= 0 ? activeIdx : currentStep - 1;

  // Build context tip
  const prevStep = safeIdx > 0 ? K_BEAUTY_ROUTINE[safeIdx - 1] : null;
  const nextStep =
    safeIdx < K_BEAUTY_ROUTINE.length - 1
      ? K_BEAUTY_ROUTINE[safeIdx + 1]
      : null;

  return (
    <div className="rounded-2xl bg-surface-gray p-4">
      <h4 className="text-[13px] font-semibold text-text-black mb-3">
        {t({
          ko: 'K-Beauty 루틴 가이드',
          en: 'K-Beauty Routine Guide',
          th: 'ไกด์รูทีน K-Beauty',
        })}
      </h4>

      <div className="space-y-0">
        {K_BEAUTY_ROUTINE.map((step, i) => {
          const isActive = i === safeIdx;
          return (
            <div key={step.key} className="flex items-center gap-3">
              {/* Timeline dot + line */}
              <div className="flex flex-col items-center w-5">
                {i > 0 && (
                  <div
                    className={`w-[2px] h-3 ${i <= safeIdx ? 'bg-brand-mint' : 'bg-text-light/20'}`}
                  />
                )}
                <div
                  className={`w-3 h-3 rounded-full flex-shrink-0 ${
                    isActive
                      ? 'bg-brand-mint ring-4 ring-brand-mint/20'
                      : i < safeIdx
                        ? 'bg-brand-mint/40'
                        : 'bg-text-light/20'
                  }`}
                />
                {i < K_BEAUTY_ROUTINE.length - 1 && (
                  <div
                    className={`w-[2px] h-3 ${i < safeIdx ? 'bg-brand-mint' : 'bg-text-light/20'}`}
                  />
                )}
              </div>

              {/* Label */}
              <div
                className={`flex-1 py-1.5 ${isActive ? '' : ''}`}
              >
                {isActive ? (
                  <div className="bg-brand-mint/10 rounded-lg px-3 py-1.5 -mx-1">
                    <p className="text-[12px] font-bold text-brand-mint">
                      {categoryName}
                    </p>
                    <p className="text-[10px] text-brand-mint/60 mt-0.5">
                      {t({
                        ko: '지금 보고 있는 제품',
                        en: 'This product',
                        th: 'สินค้านี้',
                      })}
                    </p>
                  </div>
                ) : (
                  <p
                    className={`text-[12px] px-2 ${
                      i < safeIdx
                        ? 'text-text-gray font-medium'
                        : 'text-text-light font-medium'
                    }`}
                  >
                    {t(step.label)}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Context tip */}
      {(prevStep || nextStep) && (
        <div className="mt-3 pt-3 border-t border-black/5">
          <p className="text-[11px] text-text-gray">
            💡{' '}
            {prevStep && nextStep
              ? t({
                  ko: `${t(prevStep.label)} 다음, ${t(nextStep.label)} 전에 사용하세요`,
                  en: `Use after ${t(prevStep.label)}, before ${t(nextStep.label)}`,
                  th: `ใช้หลัง${t(prevStep.label)} ก่อน${t(nextStep.label)}`,
                })
              : prevStep
                ? t({
                    ko: `${t(prevStep.label)} 다음에 사용하세요`,
                    en: `Use after ${t(prevStep.label)}`,
                    th: `ใช้หลัง${t(prevStep.label)}`,
                  })
                : t({
                    ko: '루틴의 첫 단계에요',
                    en: 'The first step in your routine',
                    th: 'ขั้นตอนแรกในรูทีนของคุณ',
                  })}
          </p>
        </div>
      )}
    </div>
  );
}
