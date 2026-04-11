'use client';

import { useState } from 'react';
import { QUESTIONS } from '../explore-data';
import { useT } from '@/lib/i18n';
import { Icon, iconForEmoji } from './Icon';

const QUIZ_LENGTH = QUESTIONS.length;

type Props = {
  currentQ: number;
  selected: number | null;
  slideDir: 'next' | 'prev';
  qKey: number;
  onSelect: (idx: number) => void;
  onBack: () => void;
  onNext: () => void;
  onSubmit: () => void;
};

export default function QuizStage({
  currentQ,
  selected,
  slideDir,
  qKey,
  onSelect,
  onBack,
  onNext,
  onSubmit,
}: Props) {
  const t = useT();
  const q = QUESTIONS[currentQ];
  const isLast = currentQ === QUIZ_LENGTH - 1;

  // Local "just tapped" state so we can show the selection bounce
  // for a beat before auto-advancing (Toss-style).
  const [lockedPick, setLockedPick] = useState<number | null>(null);

  const handlePick = (idx: number) => {
    if (lockedPick !== null) return;
    setLockedPick(idx);
    onSelect(idx);
    setTimeout(() => {
      setLockedPick(null);
      if (isLast) onSubmit();
      else onNext();
    }, 220);
  };

  return (
    <div style={{ paddingBottom: 120, background: '#FFFFFF', minHeight: '100vh' }}>
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 10,
          height: 56,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 20px',
          background: '#FFFFFF',
          borderBottom: '1px solid #F1ECFA',
        }}
      >
        <button
          onClick={onBack}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
          aria-label="Back"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="#1a1a1a"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M13 4l-6 6 6 6" />
          </svg>
        </button>
        <div
          style={{
            width: 200,
            height: 3,
            background: '#F1ECFA',
            borderRadius: 9999,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${((currentQ + 1) / QUIZ_LENGTH) * 100}%`,
              height: '100%',
              background: '#7C3AED',
              borderRadius: 9999,
              transition: 'width 400ms ease',
            }}
          />
        </div>
        <span style={{ fontSize: 12, color: '#8A80A5', fontWeight: 600 }}>
          {currentQ + 1} / {QUIZ_LENGTH}
        </span>
      </div>

      <div
        key={`q-${qKey}`}
        style={{
          padding: '40px 24px 0',
          animation: `${slideDir === 'next' ? 'slideInRight' : 'slideInLeft'} 220ms ease-out`,
        }}
      >
        <div
          style={{
            fontSize: 11,
            color: '#7C3AED',
            fontWeight: 800,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            marginBottom: 10,
          }}
        >
          {t(q.label)}
        </div>
        <div
          style={{
            fontSize: 22,
            fontWeight: 800,
            color: '#1A1A1A',
            lineHeight: 1.35,
            letterSpacing: '-0.015em',
            marginBottom: 32,
          }}
        >
          {t(q.question)}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {q.options.map((opt, i) => {
            const isSel = selected === i || lockedPick === i;
            return (
              <button
                key={`${currentQ}-${i}`}
                onClick={() => handlePick(i)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  padding: '18px 20px',
                  background: isSel ? '#F3EEFF' : '#FFFFFF',
                  border: isSel ? '2px solid #7C3AED' : '1.5px solid #EFEAF7',
                  borderRadius: 18,
                  cursor: 'pointer',
                  position: 'relative',
                  transition: 'all 150ms ease',
                  textAlign: 'left',
                  width: '100%',
                  animation: isSel ? 'selectBounce 250ms ease' : 'none',
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    background: isSel ? '#E8DEF8' : '#F7F4FC',
                    borderRadius: 14,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'background 150ms',
                    flexShrink: 0,
                  }}
                >
                  <Icon
                    name={iconForEmoji(opt.emoji)}
                    size={24}
                    color={isSel ? '#7C3AED' : '#8A80A5'}
                    strokeWidth={1.9}
                  />
                </div>
                <span
                  style={{
                    fontSize: 15,
                    fontWeight: 500,
                    color: '#1a1a1a',
                    lineHeight: 1.45,
                    flex: 1,
                  }}
                >
                  {t(opt.text)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
