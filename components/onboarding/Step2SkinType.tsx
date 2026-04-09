'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

// Step 2 — Skin type. 2x2 visual grid, one tap, auto-advance.
// Cards are intentionally chunky (64% of viewport width) so the
// thumb can hit them without precision and the screen feels app-y.

type Card = {
  id: string;
  title: string;
  sub: string;
  bg: string;
  ring: string;
  emoji: string;
};

const CARDS: Card[] = [
  {
    id: '건성',
    title: '건성',
    sub: '세안 후 당김',
    bg: 'bg-[#EAF7FF]',
    ring: 'ring-[#5BB8E8]',
    emoji: '💧',
  },
  {
    id: '지성',
    title: '지성',
    sub: 'T존 번들',
    bg: 'bg-[#FFF6E5]',
    ring: 'ring-[#E8A85B]',
    emoji: '✨',
  },
  {
    id: '복합성',
    title: '복합성',
    sub: 'T존·U존 다름',
    bg: 'bg-[#FFE9F0]',
    ring: 'ring-[#E87BA0]',
    emoji: '🌗',
  },
  {
    id: '수부지',
    title: '속건조',
    sub: '겉번들 속당김',
    bg: 'bg-brand-mintBg',
    ring: 'ring-brand-mint',
    emoji: '🫧',
  },
];

export default function Step2SkinType({
  selected,
  onSelect,
}: {
  selected: string | null;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="absolute inset-0 flex flex-col px-6 pt-[72px] pb-8">
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05, duration: 0.35 }}
      >
        <h1 className="text-[24px] font-extrabold tracking-tight text-text-black leading-tight">
          피부, 어느 쪽이야?
        </h1>
        <p className="text-[13px] text-text-gray mt-1.5">한 번만 골라줘</p>
      </motion.div>

      <div className="flex-1 flex items-center">
        <div className="w-full grid grid-cols-2 gap-3">
          {CARDS.map((c, i) => {
            const isOn = selected === c.id;
            return (
              <motion.button
                key={c.id}
                onClick={() => onSelect(c.id)}
                whileTap={{ scale: 0.94 }}
                initial={{ opacity: 0, y: 14 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: isOn ? 1.02 : 1,
                }}
                transition={{
                  delay: 0.08 + i * 0.05,
                  duration: 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative aspect-[3/4] rounded-3xl ${c.bg} flex flex-col items-center justify-center text-center shadow-[0_8px_24px_-12px_rgba(0,0,0,0.12)] ${
                  isOn ? `ring-2 ${c.ring}` : 'ring-0'
                }`}
              >
                {isOn && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                    className="absolute top-3 right-3 w-6 h-6 rounded-full bg-text-black text-white flex items-center justify-center"
                  >
                    <Check size={12} strokeWidth={3} />
                  </motion.div>
                )}
                <span className="text-[40px] leading-none">{c.emoji}</span>
                <p className="mt-3 text-[17px] font-extrabold text-text-black tracking-tight">
                  {c.title}
                </p>
                <p className="text-[11.5px] text-text-gray font-semibold mt-0.5">
                  {c.sub}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
