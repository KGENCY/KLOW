'use client';

import { useRouter } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { useT, SKIN_TYPE_NAME } from '@/lib/i18n';
import { useAppStore } from '@/store/useAppStore';
import type {
  KeyIngredient,
  SkinTypeMatchEntry,
  PurposeBreakdown,
} from '@/data/mock';

const CONCERN_NAME: Record<string, { ko: string; en: string; th: string }> = {
  hydration: { ko: '수분 케어', en: 'Hydration', th: 'เติมความชุ่มชื้น' },
  soothing: { ko: '진정 케어', en: 'Soothing', th: 'ปลอบประโลม' },
  brightening: { ko: '브라이트닝', en: 'Brightening', th: 'ผิวกระจ่างใส' },
  'anti-aging': { ko: '탄력 케어', en: 'Firming', th: 'ยกกระชับ' },
  pore: { ko: '모공 케어', en: 'Pore care', th: 'ดูแลรูขุมขน' },
};

type Props = {
  recommendedFor?: string[];
  skinTypeMatch?: SkinTypeMatchEntry[];
  keyIngredients?: KeyIngredient[];
  purposeBreakdown?: PurposeBreakdown[];
  rating: number;
};

export default function MatchCard({
  recommendedFor,
  skinTypeMatch,
  keyIngredients,
  purposeBreakdown,
  rating,
}: Props) {
  const t = useT();
  const router = useRouter();
  const skinType = useAppStore((s) => s.skinType);
  const concern = useAppStore((s) => s.concern);
  const concernLabel = concern && CONCERN_NAME[concern] ? t(CONCERN_NAME[concern]) : null;

  // ── No diagnosis → 진단 유도 (통일된 박스) ──
  if (!skinType) {
    return (
      <div className="rounded-2xl bg-gradient-to-br from-[#FBF7FF] via-[#FDFBFF] to-[#FBF7FF] border border-brand-purple/25 p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-[11px] text-brand-purple/75 font-extrabold tracking-[0.14em] uppercase">
              {t({
                ko: '내 피부 매칭',
                en: 'Skin Match',
                th: 'ความเข้ากันกับผิว',
              })}
            </p>
            <p className="text-[16px] font-extrabold text-text-black mt-0.5">
              {t({
                ko: '내 피부에 맞을까?',
                en: 'Right for my skin?',
                th: 'เหมาะกับผิวไหม?',
              })}
            </p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="text-[22px] font-black text-brand-purple/30 leading-none">
              ?/5
            </span>
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="w-2.5 h-2.5 rounded-full bg-brand-purple/15"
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

  // ── Compute match ──
  const skinName = SKIN_TYPE_NAME[skinType]
    ? t(SKIN_TYPE_NAME[skinType])
    : skinType;
  const isMatch = !!recommendedFor?.includes(skinType);
  const isMismatch = !!recommendedFor && !recommendedFor.includes(skinType);

  let score = 3;
  if (isMatch) score += 1;
  if (rating >= 4.7) score += 1;
  score = Math.min(5, score);

  const userMatch = skinTypeMatch?.find((m) => m.skinType === skinType);
  const goodCount = userMatch?.good ?? 0;
  const badCount = userMatch?.bad ?? 0;

  const relevantIngredients =
    keyIngredients?.filter((ing) => ing.forSkinTypes.includes(skinType)) ?? [];

  // Build pros/cons
  const pros: { ko: string; en: string; th: string }[] = [];
  const cautions: { ko: string; en: string; th: string }[] = [];

  relevantIngredients.slice(0, 3).forEach((ing) => {
    pros.push({
      ko: ing.effect.ko,
      en: ing.effect.en ?? ing.effect.ko,
      th: ing.effect.th ?? ing.effect.ko,
    });
  });

  if (pros.length === 0 && goodCount > 0) {
    pros.push({
      ko: `${skinName} 피부에 좋은 성분 ${goodCount}개`,
      en: `${goodCount} ingredients good for ${skinName.toLowerCase()} skin`,
      th: `ส่วนผสม ${goodCount} ชนิดที่ดีสำหรับผิว${skinName}`,
    });
  }

  if (pros.length === 0) {
    pros.push({
      ko: `${skinName} 피부도 사용 가능한 제품이에요`,
      en: `Suitable for ${skinName.toLowerCase()} skin`,
      th: `ใช้ได้กับผิว${skinName}`,
    });
  }

  if (badCount > 0) {
    cautions.push({
      ko: `주의 성분 ${badCount}개 — 패치 테스트 추천`,
      en: `${badCount} ingredient${badCount > 1 ? 's' : ''} to watch — patch test recommended`,
      th: `ส่วนผสม ${badCount} ชนิดที่ควรระวัง — แนะนำทดสอบก่อนใช้`,
    });
  }

  const bgClass = isMismatch
    ? 'bg-gradient-to-br from-[#FDFBFF] via-[#FBF7FF]/70 to-[#FDFBFF]'
    : 'bg-gradient-to-br from-[#FBF7FF] via-[#FDFBFF] to-[#FBF7FF]';
  const accentColor = isMismatch ? 'text-brand-coral' : 'text-brand-purple';
  const dotOn = isMismatch ? 'bg-brand-coral' : 'bg-brand-purple';

  return (
    <div
      className={`rounded-2xl p-5 border border-brand-purple/25 ${bgClass}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-[11px] text-brand-purple/75 font-extrabold tracking-[0.14em] uppercase">
            {t({
              ko: '내 피부 매칭',
              en: 'Skin Match',
              th: 'ความเข้ากันกับผิว',
            })}
          </p>
          <p className="text-[16px] font-extrabold text-text-black mt-0.5">
            {t({
              ko: `${skinName} 피부`,
              en: `${skinName} Skin`,
              th: `ผิว${skinName}`,
            })}
          </p>
          <button
            type="button"
            onClick={() => router.push('/test')}
            className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-brand-purple bg-white/80 border border-brand-purple/25 rounded-full px-2.5 py-0.5"
          >
            {concernLabel ?? t({ ko: '케어 선택', en: 'Choose care', th: 'เลือกการดูแล' })}
            <ChevronRight size={11} />
          </button>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className={`text-[22px] font-black ${accentColor} leading-none`}>
            {score}/5
          </span>
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className={`w-2.5 h-2.5 rounded-full ${i < score ? dotOn : 'bg-brand-purple/15'}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Pros */}
      <ul className="space-y-2.5 mb-3">
        {pros.map((pro, i) => (
          <li
            key={i}
            className="flex items-start gap-2.5 text-[14px] text-text-black"
          >
            <span className="text-brand-purple mt-0.5 flex-shrink-0 text-[14px] font-bold">✓</span>
            <span className="font-medium leading-snug">{t(pro)}</span>
          </li>
        ))}
      </ul>

      {/* Cautions */}
      {cautions.length > 0 && (
        <ul className="space-y-2.5">
          {cautions.map((c, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 text-[14px] text-text-gray"
            >
              <span className="text-brand-coral mt-0.5 flex-shrink-0 text-[14px] font-bold">△</span>
              <span className="font-medium leading-snug">{t(c)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
