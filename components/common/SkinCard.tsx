'use client';

import Link from 'next/link';
import { useAppStore } from '@/store/useAppStore';
import { Sparkles } from 'lucide-react';
import { useT, SKIN_TYPE_NAME } from '@/lib/i18n';

/**
 * Persistent "내 피부 카드" — top-right floating profile.
 * Shows skin type if diagnosed, otherwise nudges user into the test.
 *
 * Variant:
 *   - 'dark'  : for use over dark backgrounds (e.g. video feed)
 *   - 'light' : for use over white backgrounds
 */
export default function SkinCard({
  variant = 'dark',
}: {
  variant?: 'dark' | 'light';
}) {
  const skinType = useAppStore((s) => s.skinType);
  const t = useT();

  if (!skinType) {
    return (
      <Link
        href="/test"
        className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 backdrop-blur ${
          variant === 'dark'
            ? 'bg-brand-mint/95 text-white'
            : 'bg-text-black text-white'
        }`}
      >
        <Sparkles size={12} />
        <span className="text-[11px] font-extrabold">
          {t({ ko: '내 피부 찾기', en: 'Find my skin', th: 'ค้นหาผิวฉัน' })}
        </span>
      </Link>
    );
  }

  const base =
    variant === 'dark'
      ? 'bg-white/15 backdrop-blur border border-white/20 text-white'
      : 'bg-surface-gray text-text-black';

  const skinTypeLabel = SKIN_TYPE_NAME[skinType]
    ? t(SKIN_TYPE_NAME[skinType])
    : skinType;

  return (
    <Link
      href="/my"
      className={`flex items-center gap-2 rounded-full pl-1 pr-3 py-1 ${base}`}
      aria-label={t({ ko: '내 피부 카드', en: 'My skin card', th: 'การ์ดผิวของฉัน' })}
    >
      <div
        className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-extrabold ${
          variant === 'dark' ? 'bg-white text-text-black' : 'bg-brand-mint text-white'
        }`}
      >
        ME
      </div>
      <div className="leading-tight">
        <p
          className={`text-[9px] font-bold tracking-wide ${
            variant === 'dark' ? 'text-white/70' : 'text-text-light'
          }`}
        >
          MY SKIN
        </p>
        <p className="text-[11px] font-extrabold -mt-0.5">{skinTypeLabel}</p>
      </div>
    </Link>
  );
}
