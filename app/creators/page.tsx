'use client';

import { useRouter } from 'next/navigation';
import { ChevronLeft, Sparkles } from 'lucide-react';
import MobileFrame from '@/components/layout/MobileFrame';
import CreatorCard from '@/components/creator/CreatorCard';
import { creators } from '@/data/mock';
import { useAppStore } from '@/store/useAppStore';
import { useT, SKIN_TYPE_NAME } from '@/lib/i18n';

export default function CreatorsPage() {
  const router = useRouter();
  const skinType = useAppStore((s) => s.skinType) ?? '수부지';
  const t = useT();
  const skinTypeLabel = SKIN_TYPE_NAME[skinType]
    ? t(SKIN_TYPE_NAME[skinType])
    : skinType;

  return (
    <MobileFrame className="pb-10">
      <header className="flex items-center justify-between px-5 pt-5">
        <button
          onClick={() => router.back()}
          className="w-10 h-10 -ml-2 flex items-center justify-center"
        >
          <ChevronLeft size={24} />
        </button>
        <span className="text-[14px] font-semibold text-text-black">
          {t({ ko: '매칭 결과', en: 'Match results', th: 'ผลการจับคู่' })}
        </span>
        <div className="w-10" />
      </header>

      <section className="px-5 pt-4">
        <div className="inline-flex items-center gap-1 bg-brand-mintBg text-brand-mint text-[11px] font-extrabold px-2.5 py-1 rounded-full">
          <Sparkles size={11} />{' '}
          {t({
            ko: 'AI 매칭 완료',
            en: 'AI match complete',
            th: 'AI จับคู่เสร็จแล้ว',
          })}
        </div>
        <h1 className="text-[26px] font-extrabold tracking-tight text-text-black mt-3 leading-[1.25]">
          {t({
            ko: `${skinTypeLabel}인 당신과`,
            en: 'Creators just like',
            th: `ครีเอเตอร์ที่ผิว${skinTypeLabel}`,
          })}
          <br />
          {t({
            ko: '닮은 크리에이터',
            en: `your ${skinTypeLabel.toLowerCase()} skin`,
            th: 'เหมือนคุณ',
          })}
        </h1>
        <p className="text-[13px] text-text-gray mt-2">
          {t({
            ko: '매칭률이 높은 순서로 보여드려요',
            en: 'Sorted by best match',
            th: 'เรียงตามความตรงกันสูงสุด',
          })}
        </p>
      </section>

      <section className="px-5 pt-6 space-y-4">
        {creators.map((c, i) => (
          <CreatorCard key={c.id} creator={c} index={i} />
        ))}
      </section>

      <div className="px-5 pt-8 pb-4">
        <p className="text-[11px] text-text-light text-center">
          {t({
            ko: '더 많은 크리에이터가 곧 추가됩니다 ✨',
            en: 'More creators coming soon ✨',
            th: 'เร็วๆ นี้จะมีครีเอเตอร์เพิ่ม ✨',
          })}
        </p>
      </div>
    </MobileFrame>
  );
}
