'use client';

import { useState, useRef, useEffect } from 'react';
import { useT } from '@/lib/i18n';
import { Icon } from './Icon';

type Props = {
  onSubmit: (text: string) => void;
  onSkip: () => void;
  onBack: () => void;
};

export default function FreeTextStage({ onSubmit, onSkip, onBack }: Props) {
  const t = useT();
  const [text, setText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    // Small delay so the fade-in animation finishes before focusing
    const timer = setTimeout(() => textareaRef.current?.focus(), 400);
    return () => clearTimeout(timer);
  }, []);

  const hasText = text.trim().length > 0;

  return (
    <div style={{ paddingBottom: 120, background: '#FFFFFF', minHeight: '100vh' }}>
      {/* ── Header (same as QuizStage) ── */}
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
        <div style={{ width: 20 }} />
      </div>

      {/* ── Content ── */}
      <div
        style={{
          padding: '28px 24px 0',
          animation: 'slideInRight 220ms ease-out',
        }}
      >
        {/* Progress bar — full */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 28 }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: 6,
                borderRadius: 9999,
                background: '#7C3AED',
              }}
            />
          ))}
        </div>

        {/* Label */}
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
          {t({ ko: '자유 응답', en: 'Open answer' })}
        </div>

        {/* Question */}
        <div
          style={{
            fontSize: 22,
            fontWeight: 800,
            color: '#1A1A1A',
            lineHeight: 1.35,
            letterSpacing: '-0.015em',
            marginBottom: 12,
          }}
        >
          {t({
            ko: '마지막으로, 너의 피부에 대해\n하고 싶은 말 있어?',
            en: 'Lastly, anything else you want\nto share about your skin?',
          })}
        </div>

        {/* Sub-hint */}
        <div
          style={{
            fontSize: 14,
            fontWeight: 400,
            color: '#8A80A5',
            lineHeight: 1.5,
            marginBottom: 24,
          }}
        >
          {t({
            ko: '고민, 습관, 피부 히스토리 뭐든 좋아',
            en: 'Concerns, habits, skin history — anything goes',
          })}
        </div>

        {/* Textarea card */}
        <div
          style={{
            position: 'relative',
            background: '#FAF8FF',
            border: `1.5px solid ${hasText ? '#7C3AED' : '#EFEAF7'}`,
            borderRadius: 18,
            padding: '18px 20px',
            transition: 'border-color 200ms ease',
          }}
        >
          <textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={300}
            rows={4}
            placeholder={t({
              ko: '예: 환절기만 되면 턱 라인에 트러블이 올라와...',
              en: 'e.g. Every time the seasons change, my jawline breaks out...',
            })}
            style={{
              width: '100%',
              background: 'transparent',
              border: 'none',
              outline: 'none',
              resize: 'none',
              fontSize: 15,
              fontWeight: 500,
              color: '#1A1A1A',
              lineHeight: 1.55,
              letterSpacing: '-0.01em',
              fontFamily: 'inherit',
            }}
          />
          {/* Character count */}
          <div
            style={{
              textAlign: 'right',
              fontSize: 12,
              color: '#B8ADCC',
              fontWeight: 500,
              marginTop: 4,
            }}
          >
            {text.length}/300
          </div>
        </div>

        {/* ── Buttons ── */}
        <div
          style={{
            marginTop: 32,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 16,
          }}
        >
          {/* Primary: only visible when text is entered */}
          {hasText && (
            <button
              onClick={() => onSubmit(text.trim())}
              style={{
                width: '100%',
                height: 56,
                borderRadius: 9999,
                background: '#7C3AED',
                color: '#FFFFFF',
                fontSize: 16,
                fontWeight: 700,
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 10px 24px rgba(124,58,237,0.22)',
                animation: 'fadeUp8 300ms ease both',
              }}
            >
              {t({ ko: '다음', en: 'Next' })}
            </button>
          )}

          {/* Skip button */}
          <button
            onClick={onSkip}
            style={{
              width: '100%',
              height: 52,
              borderRadius: 9999,
              background: hasText ? 'transparent' : '#F3EEFF',
              border: hasText ? '1.5px solid #E8DEF8' : '1.5px solid transparent',
              cursor: 'pointer',
              fontSize: 15,
              fontWeight: 600,
              color: '#7C3AED',
              letterSpacing: '-0.01em',
              transition: 'all 200ms ease',
            }}
          >
            {t({
              ko: hasText ? '아니야, 그냥 넘어갈게' : '괜찮아, 바로 분석해줘',
              en: hasText ? 'Never mind, skip this' : "I'm good, just analyze",
            })}
          </button>
        </div>
      </div>
    </div>
  );
}
