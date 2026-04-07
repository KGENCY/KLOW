'use client';

import Link from 'next/link';
import { Sparkles, ArrowRight, RotateCcw } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

/**
 * Slim, persistent skin-type banner.
 * - Soft gate: nudges undiagnosed users to /test on every key screen.
 * - When diagnosed, shows the user's skin type chip with re-test affordance.
 */
export default function SkinTypeBanner({
  className = '',
}: {
  className?: string;
}) {
  const skinType = useAppStore((s) => s.skinType);

  if (!skinType) {
    return (
      <Link
        href="/test"
        className={`block ${className}`}
        aria-label="내 피부 찾기"
      >
        <div className="rounded-2xl bg-text-black text-white px-4 py-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-brand-mint/20 flex items-center justify-center flex-shrink-0">
            <Sparkles size={15} className="text-brand-mint" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[12px] font-extrabold leading-tight">
              내 피부 찾기 · 30초
            </p>
            <p className="text-[11px] text-white/60 leading-tight mt-0.5">
              진단해야 나에게 진짜 맞는 영상·상품이 보여요
            </p>
          </div>
          <ArrowRight size={16} className="text-brand-mint flex-shrink-0" />
        </div>
      </Link>
    );
  }

  return (
    <Link
      href="/test"
      className={`inline-flex items-center gap-1.5 rounded-full bg-brand-mintBg px-3 py-1.5 ${className}`}
    >
      <Sparkles size={12} className="text-brand-mint" />
      <span className="text-[11.5px] font-extrabold text-text-black">
        {skinType}
      </span>
      <span className="text-[10px] text-text-gray">·</span>
      <RotateCcw size={11} className="text-text-gray" />
      <span className="text-[10.5px] text-text-gray font-semibold">
        다시 진단
      </span>
    </Link>
  );
}
