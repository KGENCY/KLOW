'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { useUiStore } from '@/store/useUiStore';
import { FEED_THEMES } from '@/data/mock';

import Step1Language from './Step1Language';
import Step2SkinType from './Step2SkinType';
import Step3CareNeeds from './Step3CareNeeds';
import MatchingLoader from './MatchingLoader';

type StepKey = 'language' | 'skin' | 'care' | 'loader';

const STEP_ORDER: StepKey[] = ['language', 'skin', 'care'];

// Defaults used when the user taps Skip — keeps onboarding
// completely optional. Skin defaults to 수부지 (the most balanced
// fallback in the SKIN_TYPES table) and care defaults to hydration.
const DEFAULTS = {
  country: 'KR',
  skin: '수부지',
  care: 'hydration',
} as const;

export default function NewOnboarding() {
  const router = useRouter();
  const setOnboarding = useAppStore((s) => s.setOnboarding);
  const dismiss = useUiStore((s) => s.dismissOnboarding);

  const [step, setStep] = useState<StepKey>('language');
  const [country, setCountry] = useState<string | null>(null);
  const [skin, setSkin] = useState<string | null>(null);
  const [care, setCare] = useState<string[]>([]);

  // Lock body scroll while open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const handleSkip = () => {
    setOnboarding({
      country: country ?? DEFAULTS.country,
      skinType: skin ?? DEFAULTS.skin,
      concern: care[0] ?? DEFAULTS.care,
    });
    dismiss();
  };

  const finish = (finalCare: string[]) => {
    setStep('loader');
    setOnboarding({
      country: country ?? DEFAULTS.country,
      skinType: skin ?? DEFAULTS.skin,
      concern: finalCare[0] ?? DEFAULTS.care,
    });
    // Loader plays its own ~1.2s shimmer then we close + route.
    window.setTimeout(() => {
      const matched = FEED_THEMES.find(
        (t) => t.concernId === (finalCare[0] ?? DEFAULTS.care),
      );
      const query = matched ? `?theme=${matched.id}` : '';
      dismiss();
      router.push(`/${query}`);
    }, 1200);
  };

  const stepIndex = STEP_ORDER.indexOf(step as Exclude<StepKey, 'loader'>);

  return (
    <div className="fixed inset-0 z-[60] bg-white">
      {/* Top chrome — progress dots + Skip. Hidden during loader. */}
      {step !== 'loader' && (
        <div className="absolute top-0 inset-x-0 z-30 px-5 pt-5 flex items-center justify-between">
          <ProgressDots index={stepIndex} />
          <button
            onClick={handleSkip}
            className="text-[12px] font-extrabold text-text-light tracking-tight px-2 py-1"
          >
            Skip
          </button>
        </div>
      )}

      <AnimatePresence mode="wait">
        {step === 'language' && (
          <StepWrap key="language">
            <Step1Language
              selected={country}
              onSelect={(code) => {
                setCountry(code);
                window.setTimeout(() => setStep('skin'), 220);
              }}
            />
          </StepWrap>
        )}

        {step === 'skin' && (
          <StepWrap key="skin">
            <Step2SkinType
              selected={skin}
              onSelect={(id) => {
                setSkin(id);
                window.setTimeout(() => setStep('care'), 260);
              }}
            />
          </StepWrap>
        )}

        {step === 'care' && (
          <StepWrap key="care">
            <Step3CareNeeds
              selected={care}
              onChange={setCare}
              onComplete={(picks) => finish(picks)}
            />
          </StepWrap>
        )}

        {step === 'loader' && (
          <StepWrap key="loader">
            <MatchingLoader />
          </StepWrap>
        )}
      </AnimatePresence>
    </div>
  );
}

function StepWrap({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -24 }}
      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0"
    >
      {children}
    </motion.div>
  );
}

function ProgressDots({ index }: { index: number }) {
  return (
    <div className="flex items-center gap-1.5">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className={`h-[2px] rounded-full transition-all duration-300 ${
            i === index
              ? 'w-4 bg-text-black'
              : i < index
                ? 'w-2 bg-text-black/70'
                : 'w-2 bg-surface-line'
          }`}
        />
      ))}
    </div>
  );
}
