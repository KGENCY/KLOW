'use client';

import Lottie from 'lottie-react';
import faceScanAnimation from '../../../public/animations/face-scan.json';

const MESSAGES = ['피부 상태 분석 중…', '패턴 확인하는 중…', '거의 다 왔어요 ✨'];

export default function AnalyzingStage() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        paddingBottom: 100,
      }}
    >
      <div style={{ width: 180, height: 180, position: 'relative' }}>
        <Lottie
          animationData={faceScanAnimation}
          loop
          autoplay
          style={{ width: '100%', height: '100%', filter: 'hue-rotate(220deg) saturate(0.85)' }}
        />
      </div>

      <div style={{ position: 'relative', marginTop: 40, height: 28, width: 280 }}>
        {MESSAGES.map((msg, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: '100%',
              textAlign: 'center',
              fontSize: 16,
              color: '#7C3AED',
              fontWeight: 600,
              opacity: 0,
              animation: `analyzeText 4.5s ease infinite ${i * 1.5}s`,
            }}
          >
            {msg}
          </div>
        ))}
      </div>
    </div>
  );
}
