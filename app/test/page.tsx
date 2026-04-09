'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import MobileFrame from '@/components/layout/MobileFrame';
import TestQuestion, { Choice } from '@/components/test/TestQuestion';
import { useAppStore } from '@/store/useAppStore';
import { useT, type Translatable } from '@/lib/i18n';

type TQuestion = {
  q: Translatable;
  choices: (Omit<Choice, 'label' | 'desc'> & {
    label: Translatable;
    desc: Translatable;
  })[];
};

const QUESTIONS: TQuestion[] = [
  {
    q: {
      ko: '세안 후 10분, 피부가 어때요?',
      en: '10 minutes after washing, how does your skin feel?',
      th: 'หลังล้างหน้า 10 นาที ผิวคุณเป็นอย่างไร?',
    },
    choices: [
      {
        id: 'dry',
        label: { ko: '당겨요', en: 'Tight', th: 'ตึง' },
        emoji: '🌵',
        desc: { ko: '속까지 건조한 느낌', en: 'Dry deep down', th: 'รู้สึกแห้งลึก' },
      },
      {
        id: 'oily',
        label: { ko: '번들거려요', en: 'Shiny', th: 'มันเป็นเงา' },
        emoji: '✨',
        desc: { ko: 'T존부터 유분이', en: 'Oil on the T-zone', th: 'มันที่ T-zone' },
      },
      {
        id: 'combo',
        label: { ko: '괜찮아요', en: 'Just fine', th: 'ปกติดี' },
        emoji: '🧖‍♀️',
        desc: { ko: '편안하고 매끈해요', en: 'Calm and smooth', th: 'สบายและเรียบเนียน' },
      },
    ],
  },
  {
    q: {
      ko: '요즘 가장 신경 쓰이는 건?',
      en: "What's bothering you most lately?",
      th: 'ช่วงนี้กังวลเรื่องอะไรมากที่สุด?',
    },
    choices: [
      {
        id: 'trouble',
        label: { ko: '트러블', en: 'Breakouts', th: 'สิว' },
        emoji: '🩹',
        desc: { ko: '여드름·붉은기', en: 'Acne and redness', th: 'สิวและรอยแดง' },
      },
      {
        id: 'pore',
        label: { ko: '모공·피지', en: 'Pores & sebum', th: 'รูขุมขนและความมัน' },
        emoji: '🫧',
        desc: { ko: '확장된 모공', en: 'Enlarged pores', th: 'รูขุมขนกว้าง' },
      },
      {
        id: 'dull',
        label: { ko: '건조·칙칙함', en: 'Dry & dull', th: 'แห้งและหมองคล้ำ' },
        emoji: '🌫️',
        desc: {
          ko: '광이 사라진 피부',
          en: 'Skin that lost its glow',
          th: 'ผิวที่หมดประกาย',
        },
      },
    ],
  },
  {
    q: {
      ko: '원하는 마무리감은?',
      en: 'What finish do you prefer?',
      th: 'ชอบสัมผัสจบแบบไหน?',
    },
    choices: [
      {
        id: 'glow',
        label: { ko: '촉촉 광채', en: 'Dewy glow', th: 'โกลว์ฉ่ำ' },
        emoji: '💧',
        desc: {
          ko: '윤기가 도는 피부',
          en: 'Skin that catches light',
          th: 'ผิวที่สะท้อนแสง',
        },
      },
      {
        id: 'matte',
        label: { ko: '보송 세미매트', en: 'Soft semi-matte', th: 'เซมิเมตต์นวล' },
        emoji: '🌸',
        desc: { ko: '뽀송한 마무리', en: 'Powdery finish', th: 'สัมผัสแป้ง' },
      },
    ],
  },
];

export default function TestPage() {
  const router = useRouter();
  const { setSkinType, setAnswers } = useAppStore();
  const [step, setStep] = useState(0);
  const [answers, setLocalAnswers] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const t = useT();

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
                {t({
                  ko: '당신의 피부를 분석 중이에요',
                  en: 'Analyzing your skin',
                  th: 'กำลังวิเคราะห์ผิวของคุณ',
                })}
              </p>
              <p className="text-[13px] text-text-gray mt-2">
                {t({
                  ko: '가장 닮은 크리에이터를 찾고 있어요...',
                  en: 'Finding creators that match you…',
                  th: 'กำลังหาครีเอเตอร์ที่ใกล้เคียงคุณที่สุด...',
                })}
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
                question={t(QUESTIONS[step].q)}
                choices={QUESTIONS[step].choices.map((c) => ({
                  id: c.id,
                  emoji: c.emoji,
                  label: t(c.label),
                  desc: t(c.desc),
                }))}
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
