'use client';

// 4px 두께 매치 점수 막대 + 우측 숫자
// %칩을 대체. 사진을 가리지 않는 절제된 시각 신호.
//
// variant:
//   'light' (default) — 흰 카드 위 — track gray, fill mint, label dark
//   'dark'  — 어두운/사진 위 — track white/15, fill mint, label white

export default function MatchGauge({
  score,
  variant = 'light',
  className = '',
  showNumber = true,
}: {
  score: number; // 0~99
  variant?: 'light' | 'dark';
  className?: string;
  showNumber?: boolean;
}) {
  const clamped = Math.max(0, Math.min(99, Math.round(score)));
  const pct = clamped; // score 자체가 0~99 범위라 그대로 % 매핑

  const trackCls =
    variant === 'dark' ? 'bg-white/15' : 'bg-surface-line';
  const labelCls =
    variant === 'dark' ? 'text-white/90' : 'text-text-black';

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div
        className={`relative h-1 flex-1 rounded-full overflow-hidden ${trackCls}`}
      >
        <div
          className="absolute inset-y-0 left-0 bg-brand-mint rounded-full transition-[width] duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      {showNumber && (
        <span
          className={`text-[11px] font-extrabold tabular-nums ${labelCls}`}
        >
          {clamped}
        </span>
      )}
    </div>
  );
}
