'use client';

import { motion } from 'framer-motion';
import { Routine, TimeOfDay } from '@/data/mock';

const LABELS: Record<TimeOfDay, string> = {
  morning: '☀️ 아침 루틴',
  evening: '🌙 저녁 루틴',
  weekend: '✨ 주말 스페셜',
};

export default function RoutineTabs({
  routines,
  activeId,
  onChange,
}: {
  routines: Routine[];
  activeId: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="flex gap-2 overflow-x-auto -mx-5 px-5 pb-1 no-scrollbar">
      {routines.map((r) => {
        const active = r.id === activeId;
        return (
          <motion.button
            key={r.id}
            whileTap={{ scale: 0.95 }}
            onClick={() => onChange(r.id)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-[13px] font-bold whitespace-nowrap transition-colors ${
              active
                ? 'bg-brand-mintBg text-brand-mint'
                : 'bg-surface-gray text-text-gray'
            }`}
          >
            {LABELS[r.timeOfDay]}
          </motion.button>
        );
      })}
    </div>
  );
}
