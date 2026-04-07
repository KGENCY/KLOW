'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import MobileFrame from '@/components/layout/MobileFrame';

export default function DonePage() {
  const router = useRouter();

  return (
    <MobileFrame>
      <div className="flex flex-col items-center justify-center min-h-screen px-8 text-center">
        <motion.div
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 14 }}
          className="w-24 h-24 rounded-full bg-brand-mint flex items-center justify-center shadow-[0_20px_40px_rgba(62,226,176,0.4)]"
        >
          <Check size={48} className="text-white" strokeWidth={3} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-[24px] font-extrabold tracking-tight mt-8"
        >
          루틴이 당신에게
          <br />
          가고 있어요 ✨
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="text-[14px] text-text-gray mt-3 leading-relaxed"
        >
          오늘 밤부터 따라해볼 수 있도록
          <br />
          빠르게 준비할게요.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-10 w-full bg-surface-gray rounded-2xl p-5"
        >
          <p className="text-[11px] text-text-light font-bold tracking-wider">
            ORDER NUMBER
          </p>
          <p className="text-[16px] font-extrabold text-text-black mt-1">
            #KLOW-{Math.floor(100000 + Math.random() * 900000)}
          </p>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => router.push('/')}
          className="mt-10 w-full bg-text-black text-white rounded-full py-4 font-bold text-[15px]"
        >
          홈으로
        </motion.button>
      </div>
    </MobileFrame>
  );
}
