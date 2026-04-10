'use client';

import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

function getRemaining() {
  const now = new Date();
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);
  const diff = Math.max(0, end.getTime() - now.getTime());
  const h = Math.floor(diff / 3_600_000);
  const m = Math.floor((diff % 3_600_000) / 60_000);
  const s = Math.floor((diff % 60_000) / 1_000);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(
    s,
  ).padStart(2, '0')}`;
}

export default function CountdownBar({ label }: { label?: string }) {
  const [time, setTime] = useState('--:--:--');

  useEffect(() => {
    setTime(getRemaining());
    const t = setInterval(() => setTime(getRemaining()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="bg-brand-pink/10 text-brand-purple px-5 py-2 flex items-center justify-center gap-1.5">
      <Clock size={13} />
      <p className="text-[12px] font-bold">
        {label ?? '이 루틴 오늘까지 특별 구성'} ·{' '}
        <span className="tabular-nums">{time}</span> 남음
      </p>
    </div>
  );
}
