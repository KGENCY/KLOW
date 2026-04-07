'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import MobileFrame from '@/components/layout/MobileFrame';
import TestQuestion, { Choice } from '@/components/test/TestQuestion';
import { useAppStore } from '@/store/useAppStore';

const QUESTIONS: { q: string; choices: Choice[] }[] = [
  {
    q: '세안 후 10분, 피부가 어때요?',
    choices: [
      { id: 'dry', label: '당겨요', emoji: '🌵', desc: '속까지 건조한 느낌' },
      { id: 'oily', label: '번들거려요', emoji: '✨', desc: 'T존부터 유분이' },
      { id: 'combo', label: '괜찮아요', emoji: '🧖‍♀️', desc: '편안하고 매끈해요' },
    ],
  },
  {
    q: '요즘 가장 신경 쓰이는 건?',
    choices: [
      { id: 'trouble', label: '트러블', emoji: '🩹', desc: '여드름·붉은기' },
      { id: 'pore', label: '모공·피지', emoji: '🫧', desc: '확장된 모공' },
      { id: 'dull', label: '건조·칙칙함', emoji: '🌫️', desc: '광이 사라진 피부' },
    ],
  },
  {
    q: '원하는 마무리감은?',
    choices: [
      { id: 'glow', label: '촉촉 광채', emoji: '💧', desc: '윤기가 도는 피부' },
      { id: 'matte', label: '보송 세미매트', emoji: '🌸', desc: '뽀송한 마무리' },
    ],
  },
];

export default function TestPage() {
  const router = useRouter();
  const { setSkinType, setAnswers } = useAppStore();
  const [step, setStep] = useState(0);
  const [answers, setLocalAnswers] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const progress = ((step + (loading ? 1 : 0)) / QUESTIONS.length) * 100;

  const handleSelect = (id: string) => {
    const next = [...answers];
    next[step] = id;
    setLocalAnswers(next);

    setTimeout(() => {
      if (step < QUESTIONS.length - 1) {
        setStep(step + 1);
      } else {
        finish(next);
      }
    }, 250);
  };

  const finish = (finalAnswers: string[]) => {
    setLoading(true);
    // 간단 매핑
    let skin = '수부지';
    if (finalAnswers[0] === 'dry') skin = '건성';
    else if (finalAnswers[0] === 'oily' && finalAnswers[2] === 'matte')
      skin = '지성';
    else if (finalAnswers[0] === 'combo') skin = '복합성';
    else skin = '수부지';

    setAnswers(finalAnswers);
    setSkinType(skin);

    setTimeout(() => router.push('/result'), 1600);
  };

  return (
    <MobileFrame className="pb-10">
      {/* Top */}
      <header className="flex items-center gap-3 px-5 pt-5">
        <button
          onClick={() => (step > 0 ? setStep(step - 1) : router.back())}
          className="w-10 h-10 -ml-2 flex items-center justify-center"
        >
          <ChevronLeft size={24} />
        </button>
        <div className="flex-1 h-1.5 bg-surface-gray rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-brand-mint rounded-full"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
        <span className="text-[12px] text-text-gray font-semibold w-8 text-right">
          {step + 1}/{QUESTIONS.length}
        </span>
      </header>

      <div className="px-5 pt-10">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center pt-32"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
              >
                <Loader2 size={44} className="text-brand-mint" />
              </motion.div>
              <p className="text-[16px] font-bold text-text-black mt-6">
                당신의 피부를 분석 중이에요
              </p>
              <p className="text-[13px] text-text-gray mt-2">
                가장 닮은 크리에이터를 찾고 있어요...
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <TestQuestion
                question={QUESTIONS[step].q}
                choices={QUESTIONS[step].choices}
                selected={answers[step] ?? null}
                onSelect={handleSelect}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MobileFrame>
  );
}
