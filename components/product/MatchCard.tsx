'use client';

import { useRouter } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { useT, SKIN_TYPE_NAME, CONCERN_LABEL } from '@/lib/i18n';
import { useAppStore } from '@/store/useAppStore';

type Props = {
  recommendedFor?: string[];
  rating: number;
};

export default function MatchCard({ recommendedFor, rating }: Props) {
  const t = useT();
  const router = useRouter();
  const skinType = useAppStore((s) => s.skinType);
  const concern = useAppStore((s) => s.concern);
  const concernLabel =
    concern && CONCERN_LABEL[concern] ? t(CONCERN_LABEL[concern]) : null;

  if (!skinType) {
    return (
      <div className="rounded-2xl bg-white border border-black/[0.08] p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-[10px] text-brand-mintInk font-semibold tracking-[0.22em] uppercase">
              Skin Match
            </p>
            <p className="text-[16px] font-extrabold text-brand-mintInk mt-1 tracking-tight">
              {t({
                ko: '내 피부에 맞을까?',
                en: 'Right for my skin?',
                th: 'เหมาะกับผิวไหม?',
              })}
            </p>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <span className="text-[22px] font-black text-brand-mintInk/40 leading-none tracking-tight">
              ?/5
            </span>
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full bg-brand-mintInk/15"
                />
              ))}
            </div>
          </div>
        </div>

        <p className="text-[14px] text-text-gray font-medium leading-snug mb-4">
          {t({
            ko: '피부 진단을 받으면 이 제품과의 매칭 점수를 확인할 수 있어요',
            en: 'Take a skin quiz to see how well this product matches your skin',
            th: 'ทำแบบทดสอบผิวเพื่อดูคะแนนความเข้ากัน',
          })}
        </p>
        <button
          onClick={() => router.push('/test')}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full klow-gradient text-white text-[13px] font-bold"
        >
          {t({ ko: '피부 진단 받기', en: 'Take the quiz', th: 'ทำแบบทดสอบ' })}
          <ChevronRight size={15} />
        </button>
      </div>
    );
  }

  const skinName = SKIN_TYPE_NAME[skinType]
    ? t(SKIN_TYPE_NAME[skinType])
    : skinType;
  const isMatch = !!recommendedFor?.includes(skinType);
  const isMismatch = !!recommendedFor && !isMatch;

  let score = 3;
  if (isMatch) score += 1;
  if (rating >= 4.7) score += 1;
  score = Math.min(5, score);

  const accentColor = isMismatch ? 'text-brand-coral' : 'text-brand-mintInk';
  const dotOn = isMismatch ? 'bg-brand-coral' : 'bg-brand-mintInk';

  return (
    <div className="rounded-2xl p-5 border border-black/[0.08] bg-white">
      <div className="flex items-center justify-between">
        <div className="min-w-0">
          <p className="text-[10px] text-brand-mintInk font-semibold tracking-[0.22em] uppercase">
            Skin Match
          </p>
          <p className="text-[16px] font-extrabold text-brand-mintInk mt-1 tracking-tight">
            {t({
              ko: `${skinName} 피부`,
              en: `${skinName} Skin`,
              th: `ผิว${skinName}`,
            })}
            {concernLabel && <> · {concernLabel}</>}
          </p>
          <button
            type="button"
            onClick={() => router.push('/test')}
            className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-brand-mintInk bg-brand-mintInk/[0.08] rounded-full px-2.5 py-0.5"
          >
            {t({ ko: '다시 진단', en: 'Retake quiz', th: 'ทำใหม่' })}
            <ChevronRight size={11} />
          </button>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <span className={`text-[22px] font-black ${accentColor} leading-none tracking-tight`}>
            {score}/5
          </span>
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full ${i < score ? dotOn : 'bg-brand-mintInk/15'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
