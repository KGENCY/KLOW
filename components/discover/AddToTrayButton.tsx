'use client';

import { Plus, Check, RefreshCw } from 'lucide-react';
import { useAppStore, type RoutineSlot } from '@/store/useAppStore';
import { useT } from '@/lib/i18n';

// Routine Tray의 한 슬롯에 제품을 넣는 버튼.
// 상태 자동 전환:
//   비어있음   → "+ Add"
//   같은 제품   → "✓ Added" (toggle off)
//   다른 제품   → "↻ Replace"
//
// size:
//   'sm' — 작은 그리드용 (32px h, 아이콘 only)
//   'md' — 카드 하단 풀폭 (40px h, 아이콘 + 라벨)

export default function AddToTrayButton({
  slot,
  productId,
  size = 'md',
  className = '',
}: {
  slot: RoutineSlot;
  productId: string;
  size?: 'sm' | 'md';
  className?: string;
}) {
  const tray = useAppStore((s) => s.routineTray);
  const setTraySlot = useAppStore((s) => s.setTraySlot);
  const removeTraySlot = useAppStore((s) => s.removeTraySlot);
  const t = useT();

  const occupant = tray.find((it) => it.slot === slot);
  const state: 'empty' | 'mine' | 'other' =
    !occupant
      ? 'empty'
      : occupant.productId === productId
        ? 'mine'
        : 'other';

  const onClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (state === 'mine') removeTraySlot(slot);
    else setTraySlot(slot, productId);
  };

  const baseSm = 'w-8 h-8 rounded-full flex items-center justify-center';
  const baseMd =
    'h-10 w-full rounded-full flex items-center justify-center gap-1.5 px-4 text-[12px] font-extrabold tracking-wide';

  if (state === 'empty') {
    const cls =
      size === 'sm'
        ? `${baseSm} bg-text-black text-white active:scale-95 transition`
        : `${baseMd} bg-surface-gray text-text-black active:scale-[0.98] transition`;
    return (
      <button onClick={onClick} className={`${cls} ${className}`} aria-label="Add to routine">
        <Plus size={size === 'sm' ? 16 : 14} strokeWidth={2.6} />
        {size === 'md' && <span>{t({ ko: '담기', en: 'Add', th: 'เพิ่ม' })}</span>}
      </button>
    );
  }
  if (state === 'mine') {
    const cls =
      size === 'sm'
        ? `${baseSm} klow-gradient text-white active:scale-95 transition`
        : `${baseMd} klow-gradient text-white active:scale-[0.98] transition`;
    return (
      <button onClick={onClick} className={`${cls} ${className}`} aria-label="In routine">
        <Check size={size === 'sm' ? 16 : 14} strokeWidth={2.8} />
        {size === 'md' && <span>{t({ ko: '담음', en: 'Added', th: 'เพิ่มแล้ว' })}</span>}
      </button>
    );
  }
  // other
  const cls =
    size === 'sm'
      ? `${baseSm} bg-white border border-text-black text-text-black active:scale-95 transition`
      : `${baseMd} bg-white border border-text-black text-text-black active:scale-[0.98] transition`;
  return (
    <button onClick={onClick} className={`${cls} ${className}`} aria-label="Replace in routine">
      <RefreshCw size={size === 'sm' ? 14 : 13} strokeWidth={2.6} />
      {size === 'md' && <span>{t({ ko: '교체', en: 'Replace', th: 'เปลี่ยน' })}</span>}
    </button>
  );
}
