'use client';

import { useT } from '@/lib/i18n';
import type { Product } from '@/data/mock';

const SKIN_MAP: Record<string, string> = {
  건성: 'dry',
  지성: 'oily',
  복합성: 'combo',
  민감성: 'sensitive',
  수부지: 'dehydrated',
};

export default function HowToTab({ product }: { product: Product }) {
  const t = useT();
  const steps = product.howToUse
    .split('. ')
    .map((s) => s.replace(/\.$/, '').trim())
    .filter(Boolean);

  return (
    <div className="space-y-4">
      {steps.map((step, i) => (
        <div key={i} className="flex gap-3.5">
          <div className="flex flex-col items-center">
            <div className="w-7 h-7 rounded-full bg-brand-mint flex items-center justify-center flex-shrink-0">
              <span className="text-[12px] font-extrabold text-white">{i + 1}</span>
            </div>
            {i < steps.length - 1 && (
              <div className="w-[1.5px] flex-1 bg-brand-mint/20 mt-1.5" />
            )}
          </div>
          <div className="flex-1 pb-4">
            <p className="text-[13px] font-medium text-text-black leading-relaxed pt-0.5">
              {step}.
            </p>
          </div>
        </div>
      ))}

      {product.step && (
        <div className="rounded-2xl bg-gradient-to-br from-brand-pink/10 to-brand-purple/10 border border-brand-purple/20 px-4 py-3.5 mt-2">
          <p className="text-[12px] font-extrabold klow-gradient-text mb-1">
            {t({ ko: '💡 KLOW Tip', en: '💡 KLOW Tip', th: '💡 KLOW Tip' })}
          </p>
          <p className="text-[12px] text-text-gray leading-relaxed">
            {t({
              ko: `${product.category} 단계에서 사용하면 가장 효과적이에요.${
                product.recommendedFor
                  ? ` ${product.recommendedFor.join(', ')} 피부에 특히 추천!`
                  : ''
              }`,
              en: `Best used during the ${product.category} step.${
                product.recommendedFor
                  ? ` Especially recommended for ${product.recommendedFor
                      .map((s) => SKIN_MAP[s] ?? s)
                      .join(', ')} skin!`
                  : ''
              }`,
              th: `ใช้ในขั้นตอน ${product.category} จะได้ผลดีที่สุด`,
            })}
          </p>
        </div>
      )}
    </div>
  );
}
