'use client';

import { QUESTIONS } from '../explore-data';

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
  const q = QUESTIONS[currentQ];
  const isLast = currentQ === QUIZ_LENGTH - 1;

  return (
    <div style={{ paddingBottom: 180 }}>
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
          borderBottom: '1px solid #EEEEEE',
        }}
      >
        <button
          onClick={onBack}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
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
            background: '#EEEEEE',
            borderRadius: 9999,
            position: 'relative',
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
        <span style={{ fontSize: 12, color: '#999999', fontWeight: 500 }}>
          Q{currentQ + 1} / {QUIZ_LENGTH}
        </span>
      </div>

      <div
        key={`q-${qKey}`}
        style={{
          padding: '36px 24px 0',
          animation: `${slideDir === 'next' ? 'slideInRight' : 'slideInLeft'} 220ms ease-out`,
        }}
      >
        <div
          style={{
            fontSize: 11,
            color: '#999999',
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: 8,
          }}
        >
          {q.label}
        </div>
        <div
          style={{
            fontSize: 20,
            fontWeight: 800,
            color: '#1A1A1A',
            lineHeight: 1.35,
            letterSpacing: '-0.01em',
            marginBottom: 32,
          }}
        >
          {q.question}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {q.options.map((opt, i) => {
            const isSel = selected === i;
            return (
              <button
                key={`${currentQ}-${i}-${isSel}`}
                onClick={() => onSelect(i)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  padding: '16px 20px',
                  background: isSel ? '#F3EEFF' : 'white',
                  border: isSel ? '2px solid #7C3AED' : '1.5px solid #EEEEEE',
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
                    background: isSel ? '#EDE0FF' : '#F8F9FA',
                    borderRadius: 14,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 24,
                    transition: 'background 150ms',
                    flexShrink: 0,
                  }}
                >
                  {opt.emoji}
                </div>
                <span
                  style={{
                    fontSize: 15,
                    fontWeight: 500,
                    color: '#1a1a1a',
                    lineHeight: 1.4,
                    flex: 1,
                  }}
                >
                  {opt.text}
                </span>
                {isSel && (
                  <div
                    style={{
                      width: 22,
                      height: 22,
                      background: '#7C3AED',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: 11,
                      position: 'absolute',
                      right: 16,
                    }}
                  >
                    ✓
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          margin: '0 auto',
          maxWidth: 480,
          background: '#FFFFFF',
          padding: '16px 24px 100px',
          borderTop: '1px solid #EEEEEE',
          zIndex: 20,
        }}
      >
        <button
          disabled={selected === null}
          onClick={isLast ? onSubmit : onNext}
          style={{
            width: '100%',
            height: 54,
            borderRadius: 9999,
            background: selected !== null ? '#1a1a1a' : '#EEEEEE',
            color: selected !== null ? 'white' : '#999999',
            fontSize: 16,
            fontWeight: selected !== null ? 700 : 600,
            border: 'none',
            cursor: selected !== null ? 'pointer' : 'default',
            pointerEvents: selected === null ? 'none' : 'auto',
          }}
        >
          {selected === null ? '선택해주세요' : isLast ? '결과 분석하기 →' : '다음 →'}
        </button>
      </div>
    </div>
  );
}
