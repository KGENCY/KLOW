'use client';

import { useT } from '@/lib/i18n';
import type { KeyIngredient, PurposeBreakdown } from '@/data/mock';

/** Custom hand-drawn SVG glyph per purpose — no icon library */
function PurposeGlyph({
  purpose,
  size = 36,
  className = '',
}: {
  purpose: string;
  size?: number;
  className?: string;
}) {
  const p = {
    width: size,
    height: size,
    viewBox: '0 0 40 40',
    fill: 'none',
    className,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  switch (purpose) {
    case '피부 보습':
      return (
        <svg {...p}>
          <path
            d="M20 5 C13 14 9 20 9 26 a11 11 0 0 0 22 0 C31 20 27 14 20 5 Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M15 24 q2 4 6 4"
            stroke="currentColor"
            strokeWidth="1.6"
            opacity="0.75"
          />
          <circle cx="24" cy="20" r="1.4" fill="currentColor" opacity="0.8" />
        </svg>
      );
    case '피부 보호':
      return (
        <svg {...p}>
          <path
            d="M20 5 L32 10 L31 22 C31 28 26 33 20 35 C14 33 9 28 9 22 L8 10 Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M14 20 l4 4 l8-9"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      );
    case '수렴 진정':
      return (
        <svg {...p}>
          <path
            d="M6 27 C8 14 16 7 28 8 C30 20 22 32 10 33 C7 33 6 30 6 27 Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M12 27 q6-10 16-14"
            stroke="currentColor"
            strokeWidth="1.6"
            opacity="0.75"
          />
        </svg>
      );
    case '각질 제거':
      return (
        <svg {...p}>
          <circle cx="20" cy="20" r="3.4" fill="currentColor" />
          <g stroke="currentColor" strokeWidth="1.8">
            <path d="M20 5 v5" />
            <path d="M20 30 v5" />
            <path d="M5 20 h5" />
            <path d="M30 20 h5" />
            <path d="M9 9 l3.5 3.5" />
            <path d="M27.5 27.5 l3.5 3.5" />
            <path d="M31 9 l-3.5 3.5" />
            <path d="M9 31 l3.5-3.5" />
          </g>
        </svg>
      );
    case '수분 증발 차단':
      return (
        <svg {...p}>
          <circle cx="20" cy="22" r="13" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M20 10 C16 16 14 19 14 22 a6 6 0 0 0 12 0 C26 19 24 16 20 10 Z"
            stroke="currentColor"
            strokeWidth="1.8"
            fill="currentColor"
            fillOpacity="0.18"
          />
        </svg>
      );
    case '탄력 개선':
      return (
        <svg {...p}>
          <path
            d="M6 30 C12 14 22 8 34 10"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path d="M27 6 l7 4 l-4 7" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    default:
      return (
        <svg {...p}>
          <circle cx="20" cy="20" r="12" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="20" cy="20" r="5" fill="currentColor" opacity="0.6" />
        </svg>
      );
  }
}

/** Minimal orb — icon only, no percentage */
function EffectOrb({ purpose, size }: { purpose: string; size: number }) {
  const glyphSize = Math.round(size * 0.46);
  return (
    <div
      className="relative flex-shrink-0 rounded-full flex items-center justify-center text-white shadow-[0_8px_20px_-8px_rgba(124,58,237,0.55)]"
      style={{
        width: size,
        height: size,
        background:
          'radial-gradient(circle at 32% 28%, #B9A5ED 0%, #8B6BE0 58%, #6423C9 100%)',
      }}
    >
      <PurposeGlyph
        purpose={purpose}
        size={glyphSize}
        className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.18)]"
      />
    </div>
  );
}

const PURPOSE_BLURB: Record<
  string,
  { ko: string; en: string; th: string }
> = {
  '피부 보습': {
    ko: '수분을 채우고 가둬 촉촉함을 오래 유지해요',
    en: 'Pulls in moisture and locks it in for lasting softness',
    th: 'เติมและกักเก็บความชุ่มชื้นให้ผิวนุ่มยาวนาน',
  },
  '피부 보호': {
    ko: '외부 자극으로부터 피부 장벽을 지켜줘요',
    en: 'Shields the skin barrier from external stressors',
    th: 'ปกป้องเกราะผิวจากสิ่งกระตุ้นภายนอก',
  },
  '수렴 진정': {
    ko: '붉어지고 예민해진 피부를 차분하게 가라앉혀요',
    en: 'Calms redness and soothes irritated skin',
    th: 'ลดรอยแดงและปลอบประโลมผิวที่ระคายเคือง',
  },
  '각질 제거': {
    ko: '묵은 각질을 부드럽게 정돈해 결을 매끄럽게 해요',
    en: 'Gently sweeps away dead cells for smoother texture',
    th: 'ขจัดเซลล์ผิวเก่าอย่างอ่อนโยนเพื่อผิวเรียบเนียน',
  },
  '수분 증발 차단': {
    ko: '수분이 날아가지 않게 매끈한 보호막을 만들어요',
    en: 'Forms a seal that keeps moisture from escaping',
    th: 'สร้างเกราะกันการสูญเสียความชุ่มชื้น',
  },
  '탄력 개선': {
    ko: '피부를 단단하고 탄력 있게 가꿔줘요',
    en: 'Helps firm and bounce up tired skin',
    th: 'ช่วยให้ผิวกระชับและยืดหยุ่น',
  },
};

export default function KeyEffectInsight({
  purposeBreakdown,
  keyIngredients,
}: {
  purposeBreakdown: PurposeBreakdown[];
  keyIngredients: KeyIngredient[];
}) {
  const t = useT();
  const sorted = [...purposeBreakdown]
    .filter((p) => p.count > 0)
    .sort((a, b) => b.count - a.count);

  if (sorted.length === 0) return null;

  const top = sorted.slice(0, 3);

  return (
    <div className="rounded-2xl border border-black/[0.08] bg-white px-5 pt-5 pb-2">
      <p className="text-[10px] font-semibold tracking-[0.22em] text-text-gray uppercase">
        Ingredients
      </p>

      <div className="mt-3 divide-y divide-black/[0.06]">
        {top.map((p) => {
          const ings = keyIngredients.filter((i) => i.purpose === p.purpose);
          const blurb = PURPOSE_BLURB[p.purpose];
          return (
            <div key={p.purpose} className="flex items-start gap-3.5 py-3.5">
              <EffectOrb purpose={p.purpose} size={56} />
              <div className="flex-1 min-w-0 pt-1">
                {blurb && (
                  <p className="text-[14px] font-semibold text-text-black leading-snug tracking-tight">
                    {t(blurb)}
                  </p>
                )}
                {ings.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1">
                    {ings.map((ing) => (
                      <span
                        key={ing.nameEn}
                        className="text-[10px] font-semibold text-text-gray bg-black/[0.03] rounded-full px-2 py-0.5"
                      >
                        {ing.nameEn}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export { PurposeGlyph };
