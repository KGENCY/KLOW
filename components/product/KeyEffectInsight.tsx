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

/** Shared gauge orb used for both primary and supporting effects */
function EffectOrb({
  purpose,
  pct,
  size,
  showGlyph = true,
}: {
  purpose: string;
  pct: number;
  size: number;
  showGlyph?: boolean;
}) {
  const center = size / 2;
  const R = size * 0.46;
  const CIRC = 2 * Math.PI * R;
  const ARC = (pct / 100) * CIRC;
  const strokeW = size >= 120 ? 4.5 : 3;
  const trackW = size >= 120 ? 3 : 2;
  const orbR = size * 0.338;
  const numSize = size >= 120 ? 28 : Math.round(size * 0.24);
  const unitSize = size >= 120 ? 13 : Math.round(size * 0.12);
  const glyphSize = size >= 120 ? 30 : Math.round(size * 0.22);

  return (
    <div
      className="relative flex-shrink-0"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="absolute inset-0"
      >
        <circle
          cx={center}
          cy={center}
          r={R}
          stroke="#EFEAF7"
          strokeWidth={trackW}
          fill="none"
        />
        <motion.circle
          cx={center}
          cy={center}
          r={R}
          stroke="url(#klow-arc-grad)"
          strokeWidth={strokeW}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={`${ARC} ${CIRC}`}
          transform={`rotate(-90 ${center} ${center})`}
          initial={{ strokeDashoffset: CIRC }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        />
        <circle
          cx={center}
          cy={center}
          r={orbR}
          fill="url(#klow-orb-grad)"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
        {showGlyph && (
          <PurposeGlyph
            purpose={purpose}
            size={glyphSize}
            className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.15)]"
          />
        )}
        <p
          className={`tracking-tight ${showGlyph ? 'mt-1' : ''}`}
          style={{ lineHeight: 1 }}
        >
          <span className="font-extrabold" style={{ fontSize: numSize }}>
            {pct}
          </span>
          <span className="font-extrabold" style={{ fontSize: unitSize }}>
            %
          </span>
        </p>
      </div>
    </div>
  );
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
  const rest = sorted.slice(1, 5);
  const primaryPct = Math.round((primary.count / total) * 100);

  const primaryIngredients = keyIngredients.filter(
    (i) => i.purpose === primary.purpose,
  );

  return (
    <div className="rounded-2xl border border-brand-purple/25 bg-gradient-to-br from-brand-mintSoft via-brand-mintBg to-brand-mintSoft p-5">
      {/* Shared SVG gradient defs — used by every EffectOrb */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient
            id="klow-arc-grad"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#C9B8F6" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
          <radialGradient id="klow-orb-grad" cx="32%" cy="28%" r="85%">
            <stop offset="0%" stopColor="#B9A5ED" />
            <stop offset="60%" stopColor="#8B6BE0" />
            <stop offset="100%" stopColor="#6423C9" />
          </radialGradient>
        </defs>
      </svg>

      <div>
        <p className="text-[10px] font-extrabold tracking-[0.16em] text-brand-purple/80">
          {t({
            ko: '이 제품의 핵심 효과',
            en: 'CORE EFFECT',
            th: 'ผลลัพธ์หลัก',
          })}
        </p>

        {/* ── PRIMARY (big orb) ── */}
        <div className="mt-4 flex items-center gap-4">
          <EffectOrb purpose={primary.purpose} pct={primaryPct} size={148} />
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-extrabold text-brand-purple tracking-[0.14em]">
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

        {/* Primary contributing ingredient chips */}
        {primaryIngredients.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {primaryIngredients.map((ing) => (
              <span
                key={ing.nameEn}
                className="text-[10.5px] font-bold text-brand-purple bg-white/85 backdrop-blur border border-brand-purple/25 rounded-full px-2.5 py-1"
              >
                {ing.nameEn}
              </span>
            ))}
          </div>
        )}

        {/* ── SUPPORTING EFFECTS — same orb UI, smaller ── */}
        {rest.length > 0 && (
          <div className="mt-5 pt-5 border-t border-brand-purple/20">
            <p className="text-[10px] font-extrabold tracking-[0.16em] text-brand-purple/75 mb-3">
              {t({
                ko: '함께 작용하는 효과',
                en: 'SUPPORTING EFFECTS',
                th: 'ผลลัพธ์เสริม',
              })}
            </p>
            <div className="space-y-2.5">
              {rest.map((p) => {
                const pct = Math.round((p.count / total) * 100);
                const supportIngs = keyIngredients.filter(
                  (i) => i.purpose === p.purpose,
                );
                return (
                  <div
                    key={p.purpose}
                    className="flex items-center gap-3.5 bg-white/80 backdrop-blur border border-brand-purple/20 rounded-2xl px-3.5 py-3"
                  >
                    <EffectOrb
                      purpose={p.purpose}
                      pct={pct}
                      size={68}
                      showGlyph={false}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-extrabold text-brand-purple tracking-[0.12em]">
                        {p.purposeEn.toUpperCase()}
                      </p>
                      <p className="text-[14px] font-extrabold text-text-black leading-tight tracking-tight mt-0.5 truncate">
                        {p.purpose}
                      </p>
                      {supportIngs.length > 0 && (
                        <p className="text-[10.5px] text-text-gray font-medium mt-1 truncate">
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
    </div>
  );
}

export { PurposeGlyph };
