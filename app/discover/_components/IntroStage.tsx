'use client';

import Image from 'next/image';
import Lottie from 'lottie-react';
import { Sparkles } from 'lucide-react';
import { useT } from '@/lib/i18n';
import faceScanAnimation from '../../../public/animations/face-scan.json';

type Props = {
  onStart: () => void;
  onSkip: () => void;
};

export default function IntroStage({ onStart, onSkip }: Props) {
  const t = useT();

  return (
    <div
      style={{
        paddingBottom: 100,
        background:
          'radial-gradient(120% 70% at 50% 0%, #FCE8F3 0%, #F3EEFF 38%, #FFFFFF 78%)',
        minHeight: '100vh',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '18px 20px 0' }}>
        <Image
          src="/KLOW 텍스트로고.png"
          alt="KLOW"
          width={110}
          height={38}
          priority
          className="h-[38px] w-auto object-contain"
        />
      </div>

      <div style={{ width: 300, height: 300, position: 'relative', margin: '40px auto 0' }}>
        <Lottie
          animationData={faceScanAnimation}
          loop
          autoplay
          style={{ width: '100%', height: '100%', filter: 'hue-rotate(220deg) saturate(0.85)' }}
        />
      </div>

      <div style={{ marginTop: 44, textAlign: 'center', padding: '0 28px' }}>
        <div
          style={{
            fontSize: 11,
            color: '#7C3AED',
            fontWeight: 800,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            marginBottom: 10,
            opacity: 0,
            animation: 'fadeUp8 500ms ease-out 4s forwards',
          }}
        >
          {t({ ko: 'KLOW SKIN MATCH', en: 'KLOW SKIN MATCH', th: 'KLOW SKIN MATCH' })}
        </div>
        <div
          style={{
            fontSize: 23,
            fontWeight: 800,
            color: '#1A1A1A',
            lineHeight: 1.3,
            marginBottom: 10,
            letterSpacing: '-0.015em',
            opacity: 0,
            animation: 'fadeUp16 600ms ease-out 4.2s forwards',
          }}
        >
          {t({
            ko: '내 피부에 딱 맞는',
            en: 'Find the K-Beauty products',
            th: 'ค้นพบผลิตภัณฑ์ K-Beauty',
          })}
          <br />
          <span className="klow-gradient-text">
            {t({
              ko: 'K-Beauty 상품을 찾아드릴게요',
              en: 'made for your skin',
              th: 'ที่ใช่สำหรับผิวคุณ',
            })}
          </span>
        </div>
      </div>

      <div style={{ marginTop: 32, padding: '0 24px' }}>
        <button
          onClick={onStart}
          style={{
            width: '100%',
            height: 56,
            borderRadius: 9999,
            background: 'linear-gradient(135deg, #D89AC8 0%, #B49AE6 100%)',
            color: 'white',
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: '-0.01em',
            border: 'none',
            cursor: 'pointer',
            boxShadow:
              '0 9px 24px rgba(180,154,230,0.32), 0 3px 10px rgba(216,154,200,0.26)',
            opacity: 0,
            animation: 'fadeUp16 500ms ease-out 4.8s forwards',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          <Sparkles size={16} strokeWidth={2.6} />
          {t({ ko: '내 피부 알아보기', en: 'Discover my skin', th: 'วิเคราะห์ผิวของฉัน' })}
        </button>
      </div>

      <div
        style={{
          marginTop: 48,
          textAlign: 'center',
          opacity: 0,
          animation: 'fadeIn 400ms ease-out 5.2s forwards',
        }}
      >
        <button
          onClick={onSkip}
          style={{
            fontSize: 12,
            color: '#999999',
            textDecoration: 'underline',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          {t({ ko: '이미 분석했어요', en: 'Already done', th: 'วิเคราะห์แล้ว' })}
        </button>
      </div>
    </div>
  );
}
