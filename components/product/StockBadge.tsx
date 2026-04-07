'use client';

export default function StockBadge({ stockLeft }: { stockLeft: number }) {
  if (stockLeft > 30) return null;
  const isUrgent = stockLeft <= 10;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-extrabold ${
        isUrgent
          ? 'bg-brand-coral text-white'
          : 'bg-brand-coral/10 text-brand-coral'
      }`}
    >
      {isUrgent ? '🔥 마감 임박! ' : '⚡ '}
      {stockLeft}개 남음
    </span>
  );
}
