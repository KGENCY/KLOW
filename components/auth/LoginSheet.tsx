'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Apple, X } from 'lucide-react';
import { useAuthStore, type AuthReason } from '@/store/useAuthStore';

// Continuation copy — never says "login" or "sign up".
// Tone keeps the user inside their current intent.
const REASON_COPY: Record<AuthReason, { title: string; sub: string }> = {
  buy: {
    title: '주문을 이어갈게요',
    sub: '1초면 돼요',
  },
  checkout: {
    title: '결제를 마무리할게요',
    sub: '1초면 돼요',
  },
  save_product: {
    title: '담은 픽을 저장할게요',
    sub: '1초면 돼요',
  },
  follow: {
    title: '팔로우를 이어갈게요',
    sub: '1초면 돼요',
  },
  comment: {
    title: '댓글을 남길게요',
    sub: '1초면 돼요',
  },
  order_history: {
    title: '주문 내역을 불러올게요',
    sub: '1초면 돼요',
  },
};

export default function LoginSheet() {
  const sheetOpen = useAuthStore((s) => s.sheetOpen);
  const reason = useAuthStore((s) => s.reason);
  const closeSheet = useAuthStore((s) => s._closeSheet);
  const signIn = useAuthStore((s) => s.signIn);

  // Lock body scroll while open
  useEffect(() => {
    if (!sheetOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [sheetOpen]);

  const copy = reason ? REASON_COPY[reason] : REASON_COPY.buy;

  return (
    <AnimatePresence>
      {sheetOpen && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center">
          {/* Backdrop — keeps the page faintly visible behind */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => closeSheet(true)}
            className="absolute inset-0 bg-black/45 backdrop-blur-[3px]"
          />

          {/* Sheet */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative w-full max-w-[480px] mx-auto bg-white rounded-t-[28px] pb-7 shadow-[0_-12px_40px_rgba(0,0,0,0.18)]"
          >
            {/* Drag indicator */}
            <div className="pt-2.5 pb-1 flex justify-center">
              <div className="w-10 h-1 rounded-full bg-surface-line" />
            </div>

            {/* Close button */}
            <button
              onClick={() => closeSheet(true)}
              aria-label="닫기"
              className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-gray"
            >
              <X size={16} className="text-text-light" />
            </button>

            {/* Header */}
            <div className="px-6 pt-3">
              <h2 className="text-[20px] font-extrabold tracking-tight text-text-black">
                {copy.title}
              </h2>
              <p className="text-[12.5px] text-text-gray mt-1">{copy.sub}</p>
            </div>

            {/* Provider buttons — order: Apple, Google, Kakao.
                Tap = mock instant sign-in (in prod: open OAuth popup,
                preserving current page DOM so context is intact). */}
            <div className="px-6 pt-5 space-y-2.5">
              <ProviderButton
                label="Apple로 계속"
                onClick={() => signIn('apple')}
                bg="bg-text-black"
                fg="text-white"
                icon={<Apple size={18} fill="currentColor" />}
              />
              <ProviderButton
                label="Google로 계속"
                onClick={() => signIn('google')}
                bg="bg-white border border-surface-line"
                fg="text-text-black"
                icon={<GoogleGlyph />}
              />
              <ProviderButton
                label="카카오로 계속"
                onClick={() => signIn('kakao')}
                bg="bg-[#FEE500]"
                fg="text-[#191600]"
                icon={<KakaoGlyph />}
              />
            </div>

            {/* Hidden 2nd-tier option */}
            <button
              onClick={() => closeSheet(true)}
              className="block mx-auto mt-4 text-[11.5px] text-text-light font-semibold underline-offset-2 hover:underline"
            >
              이메일로 할래요
            </button>

            <p className="text-center text-[10.5px] text-text-light px-10 mt-3 leading-relaxed">
              계속하면 KLOW의{' '}
              <span className="underline">이용약관</span>과{' '}
              <span className="underline">개인정보 처리방침</span>에 동의하게 돼요.
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function ProviderButton({
  label,
  onClick,
  bg,
  fg,
  icon,
}: {
  label: string;
  onClick: () => void;
  bg: string;
  fg: string;
  icon: React.ReactNode;
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`w-full h-[52px] rounded-2xl ${bg} ${fg} font-extrabold text-[14.5px] flex items-center justify-center gap-2.5`}
    >
      <span className="flex items-center justify-center w-5">{icon}</span>
      {label}
    </motion.button>
  );
}

function GoogleGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path
        d="M17.64 9.2c0-.64-.06-1.25-.17-1.84H9v3.49h4.84a4.13 4.13 0 0 1-1.79 2.71v2.26h2.9c1.7-1.56 2.69-3.86 2.69-6.62z"
        fill="#4285F4"
      />
      <path
        d="M9 18c2.43 0 4.47-.81 5.96-2.18l-2.9-2.26c-.8.54-1.83.86-3.06.86-2.35 0-4.34-1.59-5.06-3.72H.96v2.33A9 9 0 0 0 9 18z"
        fill="#34A853"
      />
      <path
        d="M3.94 10.7A5.4 5.4 0 0 1 3.66 9c0-.59.1-1.17.28-1.7V4.97H.96A9 9 0 0 0 0 9c0 1.45.35 2.83.96 4.03l2.98-2.33z"
        fill="#FBBC05"
      />
      <path
        d="M9 3.58c1.32 0 2.51.45 3.44 1.35l2.58-2.58A9 9 0 0 0 .96 4.97l2.98 2.33C4.66 5.17 6.65 3.58 9 3.58z"
        fill="#EA4335"
      />
    </svg>
  );
}

function KakaoGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path
        d="M9 2C4.58 2 1 4.85 1 8.36c0 2.27 1.5 4.27 3.78 5.4l-.79 2.9c-.07.27.23.48.46.34l3.46-2.3c.36.04.72.06 1.09.06 4.42 0 8-2.85 8-6.4S13.42 2 9 2z"
        fill="#191600"
      />
    </svg>
  );
}
