'use client';

import Lottie from 'lottie-react';
import { useT, type Translatable } from '@/lib/i18n';
import faceScanAnimation from '../../../public/animations/face-scan.json';

const MESSAGES: Translatable[] = [
  { ko: '피부 상태 분석 중…', en: 'Analyzing your skin…' },
  { ko: '패턴 확인하는 중…', en: 'Finding your pattern…' },
  { ko: '거의 다 왔어요', en: 'Almost there' },
];

export default function AnalyzingStage() {
  const t = useT();

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        paddingBottom: 100,
        background: '#FAF8FF',
      }}
    >
      <div style={{ width: 180, height: 180, position: 'relative' }}>
        <Lottie
          animationData={faceScanAnimation}
          loop
          autoplay
          style={{ width: '100%', height: '100%', filter: 'hue-rotate(240deg) saturate(0.7)' }}
        />
      </div>

      <div style={{ position: 'relative', marginTop: 40, height: 28, width: 300 }}>
        {MESSAGES.map((msg, i) => (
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
              opacity: 0,
              animation: `analyzeText 4.5s ease infinite ${i * 1.5}s`,
            }}
          >
            {t(msg)}
          </div>
        ))}
      </div>
    </div>
  );
}
