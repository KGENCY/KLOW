'use client';

import { useT } from '@/lib/i18n';

type Props = {
  tip: string;
  reviewCount: number;
};

export default function KBeautyTipCard({ tip, reviewCount }: Props) {
  const t = useT();

  if (!tip) return null;

  return (
    <div className="rounded-2xl bg-[#FFF9F2] p-4">
      <p className="text-[11px] font-semibold text-[#C4943A] mb-1.5">
        {t({
          ko: 'K-Beauty 인사이더 팁',
          en: 'K-Beauty Insider Tip',
          th: 'เคล็ดลับ K-Beauty',
        })}
      </p>
      <p className="text-[13px] text-text-black leading-relaxed">
        &ldquo;{tip}&rdquo;
      </p>
      <p className="text-[11px] text-text-light mt-2">
        {t({
          ko: `${reviewCount.toLocaleString()}명의 유저가 이 팁을 활용 중`,
          en: `${reviewCount.toLocaleString()} users follow this tip`,
          th: `ผู้ใช้ ${reviewCount.toLocaleString()} คนใช้เคล็ดลับนี้`,
        })}
      </p>
    </div>
  );
}
