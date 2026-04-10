'use client';

import { Droplets, Shield, Sparkles, Leaf, Zap } from 'lucide-react';
import { useT, SKIN_TYPE_NAME } from '@/lib/i18n';
import type { KeyIngredient } from '@/data/mock';

type Props = {
  data: KeyIngredient[];
};

const PURPOSE_ICON: Record<string, typeof Droplets> = {
  '피부 보습': Droplets,
  '피부 보호': Shield,
  '수렴 진정': Leaf,
  '각질 제거': Sparkles,
  '탄력 개선': Zap,
};

export default function KeyIngredientCards({ data }: Props) {
  const t = useT();

  return (
    <div>
      <h4 className="text-[13px] font-extrabold text-text-black mb-3">
        {t({
          ko: '주요 성분',
          en: 'Key Ingredients',
          th: 'ส่วนผสมหลัก',
        })}
      </h4>
      <div className="space-y-2.5">
        {data.slice(0, 5).map((ing) => {
          const Icon = PURPOSE_ICON[ing.purpose] || Droplets;
          return (
            <div
              key={ing.name}
              className="bg-surface-gray rounded-2xl p-3.5 flex gap-3"
            >
              <div className="w-9 h-9 rounded-xl bg-brand-mintBg flex items-center justify-center flex-shrink-0">
                <Icon size={16} className="text-brand-mint" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[13px] font-bold text-text-black">
                    {ing.name}
                  </span>
                  <span className="text-[10px] text-text-light">
                    {ing.nameEn}
                  </span>
                </div>
                <p className="text-[12px] text-text-gray mt-0.5 leading-relaxed">
                  {t(ing.effect)}
                </p>
                <div className="flex flex-wrap gap-1 mt-1.5">
                  {ing.forSkinTypes.map((st) => {
                    const skinName = SKIN_TYPE_NAME[st]
                      ? t(SKIN_TYPE_NAME[st])
                      : st;
                    return (
                      <span
                        key={st}
                        className="text-[10px] font-semibold text-brand-mint bg-brand-mintBg rounded-full px-2 py-0.5"
                      >
                        {skinName}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
