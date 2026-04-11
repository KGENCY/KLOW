'use client';

import { motion } from 'framer-motion';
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

  const total = sorted.reduce((s, p) => s + p.count, 0);
  const primary = sorted[0];
  const secondary = sorted.slice(1, 4);
  const primaryPct = Math.round((primary.count / total) * 100);

  const primaryIngredients = keyIngredients.filter(
    (i) => i.purpose === primary.purpose,
  );

  const R = 68;
  const CIRC = 2 * Math.PI * R;
  const ARC = (primaryPct / 100) * CIRC;

  return (
    <div className="space-y-4">
      {/* ═══ HERO : CORE EFFECT GAUGE ═══ */}
      <div className="relative rounded-[28px] overflow-hidden border border-brand-purple/15 bg-gradient-to-br from-brand-pink/10 via-white to-brand-purple/10 px-5 py-6">
        {/* Ambient blobs for depth */}
        <div className="absolute -top-16 -right-10 w-44 h-44 rounded-full bg-brand-pink/25 blur-3xl" />
        <div className="absolute -bottom-14 -left-10 w-44 h-44 rounded-full bg-brand-purple/30 blur-3xl" />

        <div className="relative">
          <p className="text-[10px] font-extrabold tracking-[0.16em] text-text-gray/80">
            {t({
              ko: '이 제품의 핵심 효과',
              en: 'CORE EFFECT',
              th: 'ผลลัพธ์หลัก',
            })}
          </p>

          <div className="mt-4 flex items-center gap-4">
            {/* Gauge orb */}
            <div className="relative w-[148px] h-[148px] flex-shrink-0">
              <svg
                width="148"
                height="148"
                viewBox="0 0 148 148"
                className="absolute inset-0"
              >
                <defs>
                  <linearGradient
                    id="klow-arc-grad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#FBA5D5" />
                    <stop offset="100%" stopColor="#A78BFA" />
                  </linearGradient>
                  <radialGradient id="klow-orb-grad" cx="32%" cy="28%" r="80%">
                    <stop offset="0%" stopColor="#FFF0F8" />
                    <stop offset="45%" stopColor="#FBA5D5" />
                    <stop offset="100%" stopColor="#8B6BE8" />
                  </radialGradient>
                </defs>
                {/* Track */}
                <circle
                  cx="74"
                  cy="74"
                  r={R}
                  stroke="#EFEAF7"
                  strokeWidth="3"
                  fill="none"
                />
                {/* Progress arc */}
                <motion.circle
                  cx="74"
                  cy="74"
                  r={R}
                  stroke="url(#klow-arc-grad)"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={`${ARC} ${CIRC}`}
                  transform="rotate(-90 74 74)"
                  initial={{ strokeDashoffset: CIRC }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.1, ease: 'easeOut' }}
                />
                {/* Central gradient orb */}
                <circle cx="74" cy="74" r="50" fill="url(#klow-orb-grad)" />
                {/* Specular highlight */}
                <ellipse
                  cx="62"
                  cy="58"
                  rx="18"
                  ry="10"
                  fill="white"
                  fillOpacity="0.28"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <PurposeGlyph
                  purpose={primary.purpose}
                  size={30}
                  className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.15)]"
                />
                <p className="mt-1 leading-none tracking-tight">
                  <span className="text-[28px] font-extrabold">
                    {primaryPct}
                  </span>
                  <span className="text-[13px] font-extrabold">%</span>
                </p>
              </div>
            </div>

            {/* Label column */}
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-extrabold klow-gradient-text tracking-[0.14em]">
                {primary.purposeEn.toUpperCase()}
              </p>
              <h4 className="text-[21px] font-extrabold text-text-black leading-tight tracking-tight mt-0.5">
                {primary.purpose}
              </h4>
              <p className="text-[11.5px] text-text-gray leading-snug mt-2">
                {t({
                  ko: `${primaryIngredients.length}개의 핵심 성분이\n이 효과에 집중돼 있어요`,
                  en: `${primaryIngredients.length} key ingredients\nfocus on this effect`,
                  th: `ส่วนผสม ${primaryIngredients.length} ตัว\nเน้นผลลัพธ์นี้`,
                })}
              </p>
            </div>
          </div>

          {/* Contributing ingredient chips */}
          {primaryIngredients.length > 0 && (
            <div className="mt-4 pt-4 border-t border-brand-purple/15 flex flex-wrap gap-1.5">
              {primaryIngredients.map((ing) => (
                <span
                  key={ing.nameEn}
                  className="text-[10.5px] font-bold text-brand-purple bg-white/75 backdrop-blur border border-brand-purple/20 rounded-full px-2.5 py-1"
                >
                  {ing.nameEn}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ═══ SUPPORTING EFFECTS ═══ */}
      {secondary.length > 0 && (
        <div className="pt-1">
          <p className="text-[10px] font-extrabold tracking-[0.16em] text-text-gray/80 mb-2 px-1">
            {t({
              ko: '함께 작용하는 효과',
              en: 'SUPPORTING EFFECTS',
              th: 'ผลลัพธ์เสริม',
            })}
          </p>
          <div className="space-y-2">
            {secondary.map((p, idx) => {
              const pct = Math.round((p.count / total) * 100);
              const supportIngs = keyIngredients.filter(
                (i) => i.purpose === p.purpose,
              );
              return (
                <div
                  key={p.purpose}
                  className="flex items-center gap-3 bg-white border border-surface-line/80 rounded-2xl px-3.5 py-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-pink/15 to-brand-purple/20 flex items-center justify-center text-brand-purple flex-shrink-0">
                    <PurposeGlyph purpose={p.purpose} size={22} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-[13px] font-extrabold text-text-black">
                        {p.purpose}
                      </p>
                      <span className="text-[12px] font-extrabold text-brand-purple tabular-nums">
                        {pct}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-[5px] rounded-full bg-surface-gray overflow-hidden">
                      <motion.div
                        className="h-full klow-gradient rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${pct}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.8,
                          ease: 'easeOut',
                          delay: 0.1 + idx * 0.08,
                        }}
                      />
                    </div>
                    {supportIngs.length > 0 && (
                      <p className="text-[10px] text-text-light font-medium mt-1.5 truncate">
                        {supportIngs.map((i) => i.nameEn).join(' · ')}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export { PurposeGlyph };
