'use client';

import { motion } from 'framer-motion';

export default function FloatingCTA({
  label,
  onClick,
  subLabel,
}: {
  label: string;
  onClick: () => void;
  subLabel?: string;
}) {
  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] px-5 pb-5 pt-4 bg-gradient-to-t from-white via-white to-white/0 z-30">
      <motion.button
        whileTap={{ scale: 0.96 }}
        animate={{ y: [0, -2, 0] }}
        transition={{ y: { duration: 2, repeat: Infinity, ease: 'easeInOut' } }}
        onClick={onClick}
        className="w-full bg-brand-mint text-white rounded-full py-4 font-bold text-[16px] shadow-[0_8px_24px_rgba(62,226,176,0.35)]"
      >
        {label}
        {subLabel && (
          <span className="block text-[12px] font-medium opacity-90 mt-0.5">
            {subLabel}
          </span>
        )}
      </motion.button>
    </div>
  );
}
