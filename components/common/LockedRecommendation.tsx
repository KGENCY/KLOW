'use client';

import Link from 'next/link';
import { Lock, Sparkles } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import type { ReactNode } from 'react';

/**
 * Wraps a personalized section. When the user has not taken the skin test,
 * the children are blurred and overlaid with a CTA. Once diagnosed, children
 * render normally.
 */
export default function LockedRecommendation({
  children,
  title = '진단하고 잠금 해제',
  subtitle = '내 피부에 진짜 맞는 영상·상품만 보여드릴게요',
}: {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}) {
  const skinType = useAppStore((s) => s.skinType);

  if (skinType) return <>{children}</>;

  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none select-none filter blur-[6px] opacity-60"
      >
        {children}
      </div>
      <div className="absolute inset-0 flex items-center justify-center px-5">
        <div className="bg-white/95 backdrop-blur-sm border border-surface-line rounded-2xl px-5 py-5 text-center shadow-[0_10px_30px_rgba(0,0,0,0.06)] max-w-[280px]">
          <div className="w-11 h-11 rounded-full bg-brand-mintBg mx-auto flex items-center justify-center mb-3">
            <Lock size={16} className="text-brand-mint" />
          </div>
          <p className="text-[14px] font-extrabold text-text-black tracking-tight">
            {title}
          </p>
          <p className="text-[12px] text-text-gray mt-1 leading-snug">
            {subtitle}
          </p>
          <Link
            href="/test"
            className="mt-4 inline-flex items-center gap-1.5 bg-text-black text-white rounded-full px-4 py-2.5 text-[12px] font-extrabold"
          >
            <Sparkles size={13} className="text-brand-mint" />
            30초 진단 시작
          </Link>
        </div>
      </div>
    </div>
  );
}
