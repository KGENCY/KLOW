'use client';

import { useState, useEffect } from 'react';
import Lottie from 'lottie-react';
import { useT, type Translatable } from '@/lib/i18n';
import faceScanAnimation from '../../../public/animations/face-scan.json';

const MESSAGES: Translatable[] = [
  { ko: '피부 상태 분석 중…', en: 'Analyzing your skin…' },
  { ko: '패턴 확인하는 중…', en: 'Finding your pattern…' },
  { ko: '거의 다 왔어요', en: 'Almost there' },
];

const DONE_MESSAGE: Translatable = {
  ko: '분석이 완료되었어요!',
  en: 'Analysis complete!',
};

type Props = {
  onConfirm: () => void;
};

export default function AnalyzingStage({ onConfirm }: Props) {
  const t = useT();
  const [agreed, setAgreed] = useState(true);
  const [msgIndex, setMsgIndex] = useState(0);
  const [done, setDone] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    // 0s → msg0, 1.5s → msg1, 3s → msg2, 4.5s → done message, 5s → show confirm
    const timers: ReturnType<typeof setTimeout>[] = [];
    MESSAGES.forEach((_, i) => {
      if (i > 0) {
        timers.push(setTimeout(() => setMsgIndex(i), i * 1500));
      }
    });
    timers.push(setTimeout(() => setDone(true), 4500));
    timers.push(setTimeout(() => setShowConfirm(true), 5000));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        minHeight: '100vh',
        paddingBottom: 90,
        background: '#FAF8FF',
      }}
    >
      <div style={{ height: 56 }} />

      <div style={{ width: 300, height: 300, position: 'relative', margin: '40px auto 0' }}>
        <Lottie
          animationData={faceScanAnimation}
          loop
          autoplay
          style={{ width: '100%', height: '100%', filter: 'hue-rotate(240deg) saturate(0.7)' }}
        />
      </div>

      <div style={{ position: 'relative', marginTop: 32, height: 28, width: 300 }}>
        {!done &&
          MESSAGES.map((msg, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                width: '100%',
                textAlign: 'center',
                fontSize: 16,
                color: '#7C3AED',
                fontWeight: 700,
                letterSpacing: '-0.01em',
                opacity: msgIndex === i ? 1 : 0,
                transition: 'opacity 400ms ease',
              }}
            >
              {t(msg)}
            </div>
          ))}
        {done && (
          <div
            style={{
              position: 'absolute',
              width: '100%',
              textAlign: 'center',
              fontSize: 16,
              color: '#7C3AED',
              fontWeight: 700,
              letterSpacing: '-0.01em',
              animation: 'fadeIn 500ms ease forwards',
            }}
          >
            {t(DONE_MESSAGE)}
          </div>
        )}
      </div>

      <div style={{ flex: 1 }} />

      <div
        style={{
          width: '100%',
          maxWidth: 390,
          padding: '0 24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          gap: 14,
          opacity: showConfirm ? 1 : 0,
          transform: showConfirm ? 'translateY(0)' : 'translateY(16px)',
          transition: 'opacity 600ms ease, transform 600ms ease',
          pointerEvents: showConfirm ? 'auto' : 'none',
        }}
      >
        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            fontSize: 11,
            color: '#8A80A5',
            lineHeight: 1.5,
            cursor: 'pointer',
            userSelect: 'none',
          }}
          onClick={(e) => {
            e.preventDefault();
            setAgreed((v) => !v);
          }}
        >
          <span
            style={{
              width: 16,
              height: 16,
              borderRadius: 9999,
              background: agreed ? '#7C3AED' : '#FFFFFF',
              border: agreed ? '1.5px solid #7C3AED' : '1.5px solid #D7CFE8',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              transition: 'all 150ms ease',
            }}
          >
            {agreed && (
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l5 5L20 7" />
              </svg>
            )}
          </span>
          <span>
            {t({
              ko: '개인정보 수집·이용 및 서비스 이용약관에 동의합니다',
              en: 'I agree to the privacy policy and terms of service',
            })}
          </span>
        </label>

        <button
          onClick={onConfirm}
          disabled={!agreed}
          style={{
            width: '100%',
            height: 54,
            borderRadius: 9999,
            background: agreed ? '#7C3AED' : '#E2DCF0',
            color: 'white',
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: '-0.01em',
            border: 'none',
            cursor: agreed ? 'pointer' : 'not-allowed',
            boxShadow: agreed ? '0 10px 24px rgba(124,58,237,0.28)' : 'none',
            transition: 'all 200ms ease',
          }}
        >
          {t({ ko: '결과 확인하기', en: 'See my result' })}
        </button>
      </div>
    </div>
  );
}
