'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X, Check } from 'lucide-react';
import { useT, SKIN_TYPE_NAME, CONCERN_LABEL, type Translatable } from '@/lib/i18n';
import { useAppStore } from '@/store/useAppStore';

type SkinKey = '건성' | '지성' | '복합성' | '민감성';
type ConcernKey = 'hydration' | 'brightening' | 'soothing' | 'anti-aging';

type SkinCard = { key: SkinKey; emoji: string; hint: Translatable };
type ConcernCard = { key: ConcernKey; emoji: string; hint: Translatable };

const SKIN_OPTIONS: SkinCard[] = [
  { key: '건성', emoji: '💧', hint: { ko: '당김이 자주 느껴져요', en: 'Often feels tight' } },
  { key: '지성', emoji: '☀️', hint: { ko: '오후에 번들거려요', en: 'Gets shiny by afternoon' } },
  { key: '복합성', emoji: '🌤', hint: { ko: 'T존만 번들거려요', en: 'Shines in the T-zone only' } },
  { key: '민감성', emoji: '🌸', hint: { ko: '쉽게 붉어져요', en: 'Turns red easily' } },
];

const CONCERN_OPTIONS: ConcernCard[] = [
  { key: 'hydration', emoji: '💦', hint: { ko: '속까지 촉촉하게', en: 'Deep hydration' } },
  { key: 'brightening', emoji: '✨', hint: { ko: '톤을 맑게', en: 'Clearer, even tone' } },
  { key: 'soothing', emoji: '🌿', hint: { ko: '붉은기 진정', en: 'Calm redness' } },
  { key: 'anti-aging', emoji: '💪', hint: { ko: '탄력·주름 케어', en: 'Firmness & lines' } },
];

export default function QuickMatchSheet({
  open,
  onClose,
  onComplete,
}: {
  open: boolean;
  onClose: () => void;
  onComplete?: (result: { skinType: SkinKey; concern: ConcernKey }) => void;
}) {
  const t = useT();
  const country = useAppStore((s) => s.country);
  const setOnboarding = useAppStore((s) => s.setOnboarding);

  const [step, setStep] = useState<0 | 1>(0);
  const [skin, setSkin] = useState<SkinKey | null>(null);
  const [concern, setConcern] = useState<ConcernKey | null>(null);

  useEffect(() => {
    if (!open) {
      const timer = setTimeout(() => {
        setStep(0);
        setSkin(null);
        setConcern(null);
      }, 280);
      return () => clearTimeout(timer);
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const canAdvance = step === 0 ? skin !== null : concern !== null;

  const handleNext = () => {
    if (step === 0 && skin) {
      setStep(1);
      return;
    }
    if (step === 1 && skin && concern) {
      setOnboarding({ country: country ?? 'KR', skinType: skin, concern });
      onComplete?.({ skinType: skin, concern });
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="quick-match"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex items-end justify-center"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />

          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[480px] bg-white rounded-t-[28px] shadow-[0_-16px_48px_rgba(0,0,0,0.18)] flex flex-col"
            style={{ maxHeight: '82vh' }}
          >
            {/* Grip + header */}
            <div className="pt-3 pb-1 flex justify-center">
              <span className="w-10 h-1.5 rounded-full bg-black/12" />
            </div>

            <div className="px-5 pt-2 pb-3 flex items-center justify-between">
              <div className="flex-1 pr-3">
                <div className="flex items-center gap-1.5 mb-2">
                  {[0, 1].map((i) => (
                    <span
                      key={i}
                      className="h-1 flex-1 rounded-full transition-colors"
                      style={{ background: step >= i ? '#7C3AED' : '#EFEAF7' }}
                    />
                  ))}
                </div>
                <p className="text-[11px] font-extrabold tracking-[0.14em] text-brand-mintInk uppercase">
                  {t({ ko: '빠른 매칭', en: 'Quick match', th: 'แมตช์ด่วน' })}
                </p>
                <h2 className="text-[18px] font-extrabold text-text-black tracking-tight mt-0.5">
                  {step === 0
                    ? t({
                        ko: '피부 타입이 어떠세요?',
                        en: "What's your skin like?",
                        th: 'ผิวคุณเป็นแบบไหน?',
                      })
                    : t({
                        ko: '요즘 가장 신경 쓰는 건?',
                        en: "What's on your mind most?",
                        th: 'กังวลเรื่องไหนมากที่สุด?',
                      })}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t({ ko: '닫기', en: 'Close', th: 'ปิด' })}
                className="w-9 h-9 rounded-full bg-surface-gray flex items-center justify-center text-text-black shrink-0"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto no-scrollbar px-5 pt-2 pb-6">
              {step === 0 ? (
                <div className="grid grid-cols-2 gap-3">
                  {SKIN_OPTIONS.map((opt) => {
                    const active = skin === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => setSkin(opt.key)}
                        className="relative rounded-2xl p-4 text-left transition-all"
                        style={{
                          background: active ? '#F3EEFF' : '#FFFFFF',
                          border: active ? '2px solid #7C3AED' : '1.5px solid #EFEAF7',
                        }}
                      >
                        <span className="text-[26px] leading-none">{opt.emoji}</span>
                        <p className="text-[14px] font-extrabold text-text-black mt-2">
                          {t(SKIN_TYPE_NAME[opt.key])}
                        </p>
                        <p className="text-[11.5px] text-text-gray mt-0.5 leading-snug">
                          {t(opt.hint)}
                        </p>
                        {active && (
                          <span className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-[#7C3AED] flex items-center justify-center">
                            <Check size={11} strokeWidth={3.2} className="text-white" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {CONCERN_OPTIONS.map((opt) => {
                    const active = concern === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => setConcern(opt.key)}
                        className="relative rounded-2xl p-4 text-left transition-all"
                        style={{
                          background: active ? '#F3EEFF' : '#FFFFFF',
                          border: active ? '2px solid #7C3AED' : '1.5px solid #EFEAF7',
                        }}
                      >
                        <span className="text-[26px] leading-none">{opt.emoji}</span>
                        <p className="text-[14px] font-extrabold text-text-black mt-2">
                          {t(CONCERN_LABEL[opt.key])}
                        </p>
                        <p className="text-[11.5px] text-text-gray mt-0.5 leading-snug">
                          {t(opt.hint)}
                        </p>
                        {active && (
                          <span className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-[#7C3AED] flex items-center justify-center">
                            <Check size={11} strokeWidth={3.2} className="text-white" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer CTA */}
            <div className="px-5 pt-3 pb-6 border-t border-surface-line">
              <button
                type="button"
                onClick={handleNext}
                disabled={!canAdvance}
                className={`w-full h-[54px] rounded-full text-[15px] font-extrabold flex items-center justify-center gap-2 transition-colors ${
                  canAdvance
                    ? 'bg-[#7C3AED] text-white shadow-[0_10px_24px_rgba(124,58,237,0.22)]'
                    : 'bg-surface-gray text-text-light cursor-not-allowed'
                }`}
              >
                {step === 0
                  ? t({ ko: '다음', en: 'Next', th: 'ถัดไป' })
                  : t({ ko: '내 루틴 찾기', en: 'Find my routine', th: 'หารูทีนของฉัน' })}
                {canAdvance && <ArrowRight size={17} strokeWidth={2.6} />}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
