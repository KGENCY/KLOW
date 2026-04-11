'use client';

type Theme = {
  accent: string;
  light: string;
};

type Props = {
  theme: Theme;
  onClose: () => void;
  onConfirm: () => void;
};

const BENEFITS = [
  { icon: '🎯', text: '내 피부 타입 기반 맞춤 제품만 보여줘요' },
  { icon: '📊', text: '구매 기록으로 루틴이 점점 정교해져요' },
  { icon: '🔔', text: '내 피부 타입에 새 제품 입고 시 알림 받아요' },
  { icon: '💰', text: '타입별 할인 쿠폰을 먼저 받을 수 있어요' },
];

export default function SaveSheet({ theme, onClose, onConfirm }: Props) {
  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.35)',
          zIndex: 90,
          animation: 'fadeIn 200ms ease-out forwards',
        }}
      />
      <div
        style={{
          position: 'fixed',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100%',
          maxWidth: 390,
          background: 'white',
          borderRadius: '24px 24px 0 0',
          padding: '28px 24px 40px',
          zIndex: 100,
          animation: 'sheetSlideUp 300ms ease-out forwards',
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 16,
            right: 20,
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 4,
          }}
          aria-label="닫기"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="#999999"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 5l10 10M15 5l-10 10" />
          </svg>
        </button>

        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <div style={{ fontSize: 32, color: theme.accent, lineHeight: 1 }}>✦</div>
        </div>

        <div
          style={{
            textAlign: 'center',
            fontSize: 18,
            fontWeight: 800,
            color: '#1A1A1A',
            letterSpacing: '-0.01em',
            marginBottom: 8,
          }}
        >
          저장하면 뭐가 달라지나요?
        </div>

        <div style={{ marginTop: 16, marginBottom: 24 }}>
          {BENEFITS.map((item, i) => (
            <div
              key={i}
              style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}
            >
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  background: theme.light,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  fontSize: 14,
                }}
              >
                {item.icon}
              </div>
              <span style={{ fontSize: 14, color: '#1a1a1a', lineHeight: 1.5 }}>
                {item.text}
              </span>
            </div>
          ))}
        </div>

        <div style={{ height: 1, background: '#EEEEEE', margin: '20px 0' }} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button
            onClick={onConfirm}
            style={{
              width: '100%',
              height: 52,
              borderRadius: 9999,
              background: '#1a1a1a',
              color: 'white',
              fontSize: 15,
              fontWeight: 700,
              border: 'none',
              cursor: 'pointer',
            }}
          >
            회원가입하고 저장하기 →
          </button>
          <button
            onClick={onConfirm}
            style={{
              width: '100%',
              height: 52,
              borderRadius: 9999,
              background: 'white',
              color: '#1a1a1a',
              fontSize: 15,
              fontWeight: 500,
              border: '1.5px solid #EEEEEE',
              cursor: 'pointer',
            }}
          >
            로그인하기
          </button>
        </div>
      </div>
    </>
  );
}
