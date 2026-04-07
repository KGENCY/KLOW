'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export type Choice = {
  id: string;
  label: string;
  emoji: string;
  desc?: string;
};

export default function TestQuestion({
  question,
  choices,
  selected,
  onSelect,
}: {
  question: string;
  choices: Choice[];
  selected: string | null;
  onSelect: (id: string) => void;
}) {
  return (
    <div>
      <h2 className="text-[24px] font-bold tracking-tight text-text-black leading-snug">
        {question}
      </h2>
      <p className="text-[14px] text-text-gray mt-2">
        가장 가까운 답을 골라주세요
      </p>

      <div className="mt-8 space-y-3">
        {choices.map((c, i) => {
          const active = selected === c.id;
          return (
            <motion.button
              key={c.id}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              onClick={() => onSelect(c.id)}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all ${
                active
                  ? 'border-brand-mint bg-brand-mintBg'
                  : 'border-surface-line bg-white'
              }`}
            >
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center text-[28px] ${
                  active ? 'bg-white' : 'bg-surface-gray'
                }`}
              >
                {c.emoji}
              </div>
              <div className="flex-1">
                <p className="text-[16px] font-bold text-text-black">
                  {c.label}
                </p>
                {c.desc && (
                  <p className="text-[12px] text-text-gray mt-0.5">{c.desc}</p>
                )}
              </div>
              {active && (
                <div className="w-6 h-6 rounded-full bg-brand-mint flex items-center justify-center">
                  <Check size={14} className="text-white" strokeWidth={3} />
                </div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
