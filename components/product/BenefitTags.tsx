'use client';

import { useState } from 'react';
import { Droplets, Shield, Leaf, Sparkles, Zap } from 'lucide-react';
import { useT } from '@/lib/i18n';
import type { PurposeBreakdown } from '@/data/mock';

type Props = {
  data: PurposeBreakdown[];
};

const PURPOSE_ICON: Record<string, React.ReactNode> = {
  '피부 보습': <Droplets size={13} />,
  '피부 보호': <Shield size={13} />,
  '수렴 진정': <Leaf size={13} />,
  각질: <Sparkles size={13} />,
  차단: <Zap size={13} />,
};

const PURPOSE_EN_SHORT: Record<string, string> = {
  Hydration: 'Hydration',
  Protection: 'Protection',
  Soothing: 'Soothing',
  Exfoliation: 'Exfoliation',
  'UV Defense': 'UV Defense',
};

export default function BenefitTags({ data }: Props) {
  const t = useT();
  const [expanded, setExpanded] = useState<string | null>(null);

  const top3 = [...data]
    .filter((d) => d.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);

  if (top3.length === 0) return null;

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {top3.map((item) => {
          const isOpen = expanded === item.purpose;
          return (
            <button
              key={item.purpose}
              onClick={() => setExpanded(isOpen ? null : item.purpose)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold border transition-all ${
                isOpen
                  ? 'bg-brand-purple text-white border-brand-purple'
                  : 'bg-brand-mintBg text-brand-purple border-brand-purple/20'
              }`}
            >
              {PURPOSE_ICON[item.purpose] ?? <Sparkles size={13} />}
              <span>
                {t({
                  ko: item.purpose,
                  en: PURPOSE_EN_SHORT[item.purposeEn] ?? item.purposeEn,
                })}
              </span>
            </button>
          );
        })}
      </div>

      {expanded && (
        <p className="text-[11px] text-text-gray px-1">
          {(() => {
            const item = data.find((d) => d.purpose === expanded);
            if (!item) return null;
            return t({
              ko: `이 효과를 내는 성분 ${item.count}개 포함`,
              en: `Contains ${item.count} ingredients for this benefit`,
              th: `มีส่วนผสม ${item.count} ชนิดสำหรับสรรพคุณนี้`,
            });
          })()}
        </p>
      )}
    </div>
  );
}
