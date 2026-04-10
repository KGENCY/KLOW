'use client';

import { useT } from '@/lib/i18n';
import type { PurposeBreakdown } from '@/data/mock';

type Props = {
  data: PurposeBreakdown[];
};

export default function PurposeBreakdownChart({ data }: Props) {
  const t = useT();
  const sorted = [...data].sort((a, b) => b.count - a.count);
  const max = Math.max(...sorted.map((d) => d.count), 1);
  const topPurposes = sorted.filter((d) => d.count > 0).slice(0, 3);

  return (
    <div className="bg-surface-gray rounded-2xl p-4">
      <h4 className="text-[13px] font-extrabold text-text-black mb-1">
        {t({
          ko: '목적별 성분',
          en: 'Ingredients by Purpose',
          th: 'ส่วนผสมตามวัตถุประสงค์',
        })}
      </h4>
      {topPurposes.length > 0 && (
        <p className="text-[12px] text-brand-mint font-bold mb-3">
          {topPurposes.map((p) => p.purpose).join(', ')}{' '}
          <span className="text-text-gray font-normal">
            {t({
              ko: '등 도움을 주는 성분이 있어요',
              en: 'and more beneficial ingredients',
              th: 'มีส่วนผสมที่เป็นประโยชน์',
            })}
          </span>
        </p>
      )}

      <div className="space-y-2">
        {sorted.map((item) => (
          <div key={item.purpose} className="flex items-center gap-2">
            <span className="text-[11px] text-text-gray w-[72px] text-right flex-shrink-0 truncate">
              {t({ ko: item.purpose, en: item.purposeEn })}
            </span>
            <div className="flex-1 h-[14px] bg-white rounded-full overflow-hidden">
              {item.count > 0 && (
                <div
                  className="h-full bg-brand-mint/60 rounded-full transition-all"
                  style={{ width: `${(item.count / max) * 100}%` }}
                />
              )}
            </div>
            <span
              className={`text-[11px] font-bold w-6 text-right ${
                item.count > 0 ? 'text-text-black' : 'text-text-light'
              }`}
            >
              {item.count}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-3 text-[10px] text-text-light leading-relaxed">
        {t({
          ko: '목적별 성분 정보는 포함된 성분의 배합목적에 관한 정보로서, 완제품인 화장품의 기능성 효능·효과에 관한 정보가 아니며, 해당 성분의 포함 사실만으로 관련 기능이 보장되지 않습니다.',
          en: 'Ingredient purpose information reflects the intended function of individual ingredients, not guaranteed effects of the finished product.',
          th: 'ข้อมูลวัตถุประสงค์ของส่วนผสมสะท้อนถึงหน้าที่ของส่วนผสมแต่ละชนิด ไม่ใช่ผลลัพธ์ที่รับประกันของผลิตภัณฑ์สำเร็จรูป',
        })}
      </p>
    </div>
  );
}
