'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// 1.2s loader. Three rotating lines + a KLOW wordmark shimmer.
// We never show a circular spinner — that screams "web form".

const LINES = [
  '너한테 딱 맞는 K-뷰티 찾는 중…',
  '영상 매칭 중…',
  '거의 다 됐어',
];

export default function MatchingLoader() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t1 = window.setTimeout(() => setIdx(1), 380);
    const t2 = window.setTimeout(() => setIdx(2), 820);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  return (
    <div className="absolute inset-0 bg-white flex flex-col items-center justify-center">
      {/* Wordmark with gradient shimmer */}
      <div className="relative">
        <h1 className="text-[44px] font-black tracking-tighter text-text-black/15">
          KLOW
        </h1>
        <motion.h1
          aria-hidden
          initial={{ backgroundPositionX: '-150%' }}
          animate={{ backgroundPositionX: '250%' }}
          transition={{ duration: 1.2, ease: 'linear' }}
          className="absolute inset-0 text-[44px] font-black tracking-tighter text-transparent bg-clip-text"
          style={{
            backgroundImage:
              'linear-gradient(90deg, transparent 0%, #1A1A1A 45%, #A78BFA 55%, transparent 100%)',
            backgroundSize: '200% 100%',
          }}
        >
          KLOW
        </motion.h1>
      </div>

      <div className="mt-5 h-5 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.p
            key={idx}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="text-[13px] font-semibold text-text-gray"
          >
            {LINES[idx]}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
