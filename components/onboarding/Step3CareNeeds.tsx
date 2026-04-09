'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

// Step 3 — Care needs. Multi-select up to 2.
//
// Auto-advance rules:
//   • 2 picks  → advance after 320ms (let the chip pulse settle)
//   • 1 pick   → advance after 1300ms of idle (gives time to add a 2nd)
//   • 0 picks  → never advances (user must tap or Skip)

const MAX = 2;

const NEEDS: { id: string; label: string; emoji: string }[] = [
  { id: 'hydration', label: '수분', emoji: '💧' },
  { id: 'soothing', label: '진정', emoji: '🌿' },
  { id: 'brightening', label: '브라이트닝', emoji: '✨' },
  { id: 'pore', label: '모공', emoji: '🫧' },
  { id: 'anti-aging', label: '탄력', emoji: '🌸' },
  { id: 'acne', label: '트러블', emoji: '🩹' },
];

export default function Step3CareNeeds({
  selected,
  onChange,
  onComplete,
}: {
  selected: string[];
  onChange: (ids: string[]) => void;
  onComplete: (ids: string[]) => void;
}) {
  const idleTimer = useRef<number | null>(null);

  const clearIdle = () => {
    if (idleTimer.current) {
      window.clearTimeout(idleTimer.current);
      idleTimer.current = null;
    }
  };

  // Auto-advance scheduling
  useEffect(() => {
    clearIdle();
    if (selected.length === MAX) {
      idleTimer.current = window.setTimeout(() => onComplete(selected), 320);
    } else if (selected.length === 1) {
      idleTimer.current = window.setTimeout(() => onComplete(selected), 1300);
    }
    return clearIdle;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected]);

  const toggle = (id: string) => {
    if (selected.includes(id)) {
      onChange(selected.filter((x) => x !== id));
    } else if (selected.length < MAX) {
      onChange([...selected, id]);
    } else {
      // Replace the oldest pick when at cap (keeps interaction lossless)
      onChange([selected[1], id]);
    }
  };

  return (
    <div className="absolute inset-0 flex flex-col px-6 pt-[72px] pb-8">
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05, duration: 0.35 }}
      >
        <h1 className="text-[24px] font-extrabold tracking-tight text-text-black leading-tight">
          뭐가 제일 필요해?
        </h1>
        <p className="text-[13px] text-text-gray mt-1.5">최대 2개까지</p>
      </motion.div>

      <div className="flex-1 flex items-center">
        <div className="w-full grid grid-cols-2 gap-2.5">
          {NEEDS.map((n, i) => {
            const isOn = selected.includes(n.id);
            return (
              <motion.button
                key={n.id}
                onClick={() => toggle(n.id)}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 12 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: isOn ? 1.02 : 1,
                }}
                transition={{
                  delay: 0.06 + i * 0.04,
                  duration: 0.32,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative h-[68px] rounded-2xl flex items-center gap-2.5 px-4 transition-colors ${
                  isOn
                    ? 'bg-text-black text-white shadow-[0_10px_22px_-10px_rgba(0,0,0,0.45)]'
                    : 'bg-surface-gray text-text-black'
                }`}
              >
                <span className="text-[22px] leading-none">{n.emoji}</span>
                <span className="text-[14px] font-extrabold tracking-tight">
                  {n.label}
                </span>
                {isOn && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="ml-auto w-5 h-5 rounded-full bg-white text-text-black flex items-center justify-center"
                  >
                    <Check size={11} strokeWidth={3.2} />
                  </motion.div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Quiet status — no CTA, just a hint of what's happening */}
      <div className="text-center text-[11.5px] text-text-light font-semibold h-4">
        {selected.length === 0
          ? '하나만 골라도 돼'
          : selected.length === 1
            ? '잠깐 기다리면 자동으로 시작돼요'
            : '시작할게요…'}
      </div>
    </div>
  );
}
