'use client';

import { ChevronRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useT, SKIN_TYPE_NAME } from '@/lib/i18n';
import { useAppStore } from '@/store/useAppStore';
import type { SkinTypeMatchEntry } from '@/data/mock';

type Props = {
  data: SkinTypeMatchEntry[];
};

export default function SkinTypeMatchChart({ data }: Props) {
  const t = useT();
  const router = useRouter();
  const skinType = useAppStore((s) => s.skinType);

  const maxVal = Math.max(...data.map((d) => d.good + d.bad), 1);

  const userMatch = skinType
    ? data.find((d) => d.skinType === skinType)
    : undefined;

  const matchMessage = userMatch && skinType
    ? userMatch.good > userMatch.bad
      ? t({
          ko: `${skinType} 피부에 좋은 성분이 ${userMatch.good}개 들어있어요!`,
          en: `Contains ${userMatch.good} ingredients great for ${skinType} skin!`,
          th: `มีส่วนผสมที่ดีสำหรับผิว${skinType} ${userMatch.good} ชนิด!`,
        })
      : userMatch.bad > userMatch.good
        ? t({
            ko: `${skinType} 피부에는 주의가 필요한 성분이 있어요`,
            en: `Contains some ingredients to watch for ${skinType} skin`,
            th: `มีส่วนผสมที่ควรระวังสำหรับผิว${skinType}`,
          })
        : t({
            ko: `${skinType} 피부에 무난하게 사용할 수 있어요`,
            en: `Generally safe for ${skinType} skin`,
            th: `ใช้ได้ทั่วไปสำหรับผิว${skinType}`,
          })
    : null;

  return (
    <div className="bg-surface-gray rounded-2xl p-4">
      <h4 className="text-[13px] font-extrabold text-text-black mb-3">
        {t({
          ko: '피부 타입별 성분',
          en: 'Ingredients by Skin Type',
          th: 'ส่วนผสมตามประเภทผิว',
        })}
      </h4>

      <div className="flex items-center gap-4 mb-3">
        <span className="flex items-center gap-1 text-[11px] text-text-gray">
          <span className="w-2 h-2 rounded-full bg-brand-mint" />
          {t({ ko: '좋아요', en: 'Good', th: 'ดี' })}
        </span>
        <span className="flex items-center gap-1 text-[11px] text-text-gray">
          <span className="w-2 h-2 rounded-full bg-brand-coral" />
          {t({ ko: '아쉬워요', en: 'Caution', th: 'ระวัง' })}
        </span>
      </div>

      <div className="space-y-2.5">
        {data.map((item) => {
          const isUser = skinType === item.skinType;
          const skinName = SKIN_TYPE_NAME[item.skinType]
            ? t(SKIN_TYPE_NAME[item.skinType])
            : item.skinType;

          return (
            <div
              key={item.skinType}
              className={`flex items-center gap-2 ${
                isUser ? 'bg-brand-mintBg rounded-lg px-2 py-1.5 -mx-2' : ''
              }`}
            >
              <span
                className={`text-[11px] w-[56px] text-right flex-shrink-0 truncate ${
                  isUser
                    ? 'font-extrabold text-brand-mint'
                    : 'text-text-gray'
                }`}
              >
                {skinName}
              </span>
              <div className="flex-1 flex items-center gap-1">
                {item.good > 0 && (
                  <div
                    className="h-[12px] bg-brand-mint/50 rounded-full"
                    style={{
                      width: `${(item.good / maxVal) * 100}%`,
                      minWidth: 8,
                    }}
                  />
                )}
                {item.bad > 0 && (
                  <div
                    className="h-[12px] bg-brand-coral/40 rounded-full"
                    style={{
                      width: `${(item.bad / maxVal) * 100}%`,
                      minWidth: 8,
                    }}
                  />
                )}
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                {item.good > 0 && (
                  <span className="text-[11px] font-bold text-brand-mint">
                    👍 {item.good}
                  </span>
                )}
                {item.bad > 0 && (
                  <span className="text-[11px] font-bold text-brand-coral">
                    👎 {item.bad}
                  </span>
                )}
                {item.good === 0 && item.bad === 0 && (
                  <span className="text-[10px] text-text-light">-</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {skinType && matchMessage && (
        <div
          className={`mt-3 rounded-xl px-3 py-2.5 text-[12px] font-bold ${
            userMatch && userMatch.good > userMatch.bad
              ? 'bg-brand-mintBg text-brand-mint'
              : userMatch && userMatch.bad > userMatch.good
                ? 'bg-brand-coral/10 text-brand-coral'
                : 'bg-white text-text-black'
          }`}
        >
          {userMatch && userMatch.good > userMatch.bad ? '✅ ' : userMatch && userMatch.bad > userMatch.good ? '⚠️ ' : 'ℹ️ '}
          {matchMessage}
        </div>
      )}

      {!skinType && (
        <button
          onClick={() => router.push('/test')}
          className="mt-3 w-full rounded-xl bg-brand-mintBg px-3 py-2.5 flex items-center justify-between"
        >
          <span className="text-[12px] font-bold text-brand-mint">
            {t({
              ko: '피부 진단하고 나에게 맞는지 확인하기',
              en: 'Take the quiz to check your match',
              th: 'ทดสอบผิวเพื่อดูความเข้ากัน',
            })}
          </span>
          <ChevronRight size={14} className="text-brand-mint" />
        </button>
      )}
    </div>
  );
}
