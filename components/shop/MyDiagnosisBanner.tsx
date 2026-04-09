'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, X } from 'lucide-react';
import {
  useKlowState,
  useBannerDismissed,
  KLOW_STATE_KEY,
  KLOW_BANNER_DISMISSED_KEY,
} from '@/lib/klowUserState';
import { getSkinProfile } from '@/data/skinTypes';
import { products } from '@/data/mock';
import DiagnosisQuizModal from './DiagnosisQuizModal';

// ─────────────────────────────────────────────────────────
// MyDiagnosisBanner — top of /shop
//
// Three states driven by localStorage 'klow_user_state':
//   STATE A — !quizCompleted          → invite to take quiz
//   STATE B — quizCompleted, !login   → invite to log in
//   STATE C — isLoggedIn              → full diagnosis card
//
// Dismiss flag (`klow_banner_dismissed`) only hides STATE B.
// STATE A and C always render — they're hero content, not nags.
// ─────────────────────────────────────────────────────────

// ⚠️ TEST MODE — wipes diagnosis state on every full page load so
// the banner always starts at STATE A and the quiz can be re-run
// from scratch. The flag lives at module scope so it runs exactly
// once per browser session (i.e. once per refresh, not on every
// SPA nav). Delete this block to restore production behaviour.
let __klowTestModeCleared = false;
if (typeof window !== 'undefined' && !__klowTestModeCleared) {
  window.localStorage.removeItem(KLOW_STATE_KEY);
  window.localStorage.removeItem(KLOW_BANNER_DISMISSED_KEY);
  __klowTestModeCleared = true;
}

export default function MyDiagnosisBanner() {
  const [state, , hydrated] = useKlowState();
  const [dismissed, setDismissed] = useBannerDismissed();
  const [quizMode, setQuizMode] = useState<null | 'quiz' | 'signup'>(null);

  // Avoid SSR/hydration mismatch — wait until we've read localStorage
  if (!hydrated) {
    return <div className="mx-4 mt-4 mb-6 h-[148px]" aria-hidden />;
  }

  const stateKey: 'A' | 'B' | 'C' = state.isLoggedIn
    ? 'C'
    : state.quizCompleted
      ? 'B'
      : 'A';

  // STATE B can be dismissed; A and C are persistent
  if (stateKey === 'B' && dismissed) return null;

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={stateKey}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16, height: 0, marginBottom: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mx-4 mt-4 mb-6"
        >
          {stateKey === 'A' && (
            <StateACard onStart={() => setQuizMode('quiz')} />
          )}
          {stateKey === 'B' && (
            <StateBCard
              onLogin={() => setQuizMode('signup')}
              onDismiss={() => setDismissed(true)}
            />
          )}
          {stateKey === 'C' && <StateCCard skinType={state.skinType} country={state.country} />}
        </motion.div>
      </AnimatePresence>

      <DiagnosisQuizModal
        open={quizMode !== null}
        mode={quizMode ?? 'quiz'}
        onClose={() => setQuizMode(null)}
      />
    </>
  );
}

// ─────────────────────────────────────────────────────────
// STATE A — empty / invite
// ─────────────────────────────────────────────────────────
function StateACard({ onStart }: { onStart: () => void }) {
  return (
    <div className="relative overflow-hidden bg-[#f0f7f3] border-[1.5px] border-[#c8e4d8] rounded-[20px] p-5">
      {/* Decorative emoji */}
      <span
        aria-hidden
        className="absolute top-1/2 right-4 -translate-y-1/2 text-[48px] opacity-[0.15] pointer-events-none select-none"
      >
        🧴
      </span>

      <div className="relative">
        <p className="text-[11px] text-[#3d7a5f] font-semibold uppercase tracking-[0.08em]">
          ✦ 내 피부 진단
        </p>
        <h2 className="text-[17px] font-bold text-[#1a1a1a] leading-snug mt-1">
          내 피부에 딱 맞는 K-뷰티, 찾아드릴게요
        </h2>
        <p className="text-[12px] text-[#6b6b6b] mt-1.5 leading-relaxed">
          2분 테스트로 피부 타입 분석부터
          <br />
          맞춤 제품 추천까지
        </p>

        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={onStart}
          className="mt-4 inline-flex items-center gap-1.5 h-[42px] px-5 rounded-full bg-[#3d7a5f] text-white font-semibold text-[14px] hover:bg-[#2d6a4f] transition-colors duration-150"
        >
          지금 진단받기
          <ArrowRight size={15} strokeWidth={2.6} />
        </motion.button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// STATE B — quiz done, not logged in
// ─────────────────────────────────────────────────────────
function StateBCard({
  onLogin,
  onDismiss,
}: {
  onLogin: () => void;
  onDismiss: () => void;
}) {
  return (
    <div className="relative bg-[#f0f7f3] border-[1.5px] border-[#c8e4d8] rounded-[20px] p-5">
      <p className="text-[11px] text-[#3d7a5f] font-semibold uppercase tracking-[0.08em]">
        ✦ 내 피부 진단
      </p>
      <h2 className="text-[17px] font-bold text-[#1a1a1a] leading-snug mt-1">
        더 정밀한 추천을 받으려면
        <br />
        로그인이 필요해요
      </h2>
      <p className="text-[12px] text-[#6b6b6b] mt-1.5 leading-relaxed">
        진단 결과를 저장하고
        <br />
        나만의 알고리즘을 켜보세요
      </p>

      <div className="mt-4 flex items-center gap-2">
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={onLogin}
          className="inline-flex items-center gap-1.5 h-[42px] px-5 rounded-full bg-[#1a1a1a] text-white font-semibold text-[14px] hover:bg-[#2d2d2d] transition-colors duration-150"
        >
          로그인하고 결과 보기
          <ArrowRight size={15} strokeWidth={2.6} />
        </motion.button>
        <button
          onClick={onDismiss}
          className="text-[13px] text-[#6b6b6b] underline underline-offset-2"
        >
          먼저 둘러볼게요
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// STATE C — full diagnosis
// ─────────────────────────────────────────────────────────
function StateCCard({
  skinType,
  country,
}: {
  skinType: string | null;
  country: string | null;
}) {
  const router = useRouter();
  const profile = getSkinProfile(skinType);
  const fits = profile.goodCategories.slice(0, 2);
  const avoid = profile.avoidCategories.slice(0, 1);
  const peek = products.slice(0, 3);

  // klow_user_state.country is a free-form display string, may be null.
  // We render it inline only when available.
  const countryFlag = country ? FLAG_BY_NAME[country] ?? '' : '';

  return (
    <div className="bg-[#f0f7f3] border-[1.5px] border-[#c8e4d8] rounded-[20px] p-5">
      {/* Row 1 — header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 min-w-0">
          <span className="text-[11px] font-semibold text-[#3d7a5f] truncate">
            ✦ MY DIAGNOSIS
            {country && (
              <>
                <span className="mx-1.5 opacity-50">·</span>
                {countryFlag && <span className="mr-1">{countryFlag}</span>}
                {country}
              </>
            )}
          </span>
        </div>
        <button
          onClick={() => router.push('/my')}
          className="text-[11px] font-medium text-[#3d7a5f] flex items-center gap-0.5 shrink-0"
        >
          내 진단 <ArrowRight size={11} strokeWidth={2.5} />
        </button>
      </div>

      {/* Row 2 — title */}
      <div className="mt-2">
        <p className="text-[11px] text-[#9a9a9a]">내가 진단받은 피부</p>
        <h2
          className="text-[18px] font-bold text-[#1a1a1a] leading-tight mt-0.5"
          style={{
            fontFamily:
              "'Playfair Display', 'Pretendard Variable', Pretendard, serif",
          }}
        >
          {profile.title}
        </h2>
        <p className="text-[12px] text-[#6b6b6b] mt-0.5">
          {profile.letterCode} · {profile.code} · {profile.cautions[0]}
        </p>
      </div>

      {/* Row 3 — fits / avoids */}
      <div className="mt-3 grid grid-cols-2 gap-3">
        <div>
          <p className="text-[11px] font-semibold text-[#3d7a5f] flex items-center gap-1">
            <Check size={11} strokeWidth={3} /> 딱 맞아요
          </p>
          <div className="mt-1.5 flex flex-wrap gap-1">
            {fits.map((f) => (
              <span
                key={f.id}
                className="text-[11px] text-[#3d7a5f] bg-[#f0f7f3] border border-[#c8e4d8] rounded-full px-2.5 py-1"
              >
                {f.label}
              </span>
            ))}
          </div>
        </div>
        <div>
          <p className="text-[11px] font-semibold text-[#9a9a9a] flex items-center gap-1">
            <X size={11} strokeWidth={3} /> 피하세요
          </p>
          <div className="mt-1.5 flex flex-wrap gap-1">
            {avoid.map((f) => (
              <span
                key={f.id}
                className="text-[11px] text-[#9a9a9a] bg-[#f5f5f5] border border-[#e8e4de] rounded-full px-2.5 py-1"
              >
                {f.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Row 4 — thumbnails + CTA */}
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center">
          <div className="flex -space-x-2">
            {peek.map((p) => (
              <div
                key={p.id}
                className="relative w-7 h-7 rounded-full overflow-hidden border-2 border-white bg-[#f5f5f5]"
              >
                <Image
                  src={p.image}
                  alt=""
                  fill
                  sizes="28px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          <span className="ml-2 text-[11px] text-[#6b6b6b]">+9개</span>
        </div>

        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => router.push('/my')}
          className="ml-auto inline-flex items-center gap-1 h-9 px-4 rounded-full bg-[#1a1a1a] text-white font-semibold text-[13px]"
        >
          내 셋업 보기 <ArrowUpRight size={13} strokeWidth={2.6} />
        </motion.button>
      </div>
    </div>
  );
}

// Tiny lookup so STATE C can show a flag inline when country is set.
// Keys match the human-readable names written by the onboarding flow.
const FLAG_BY_NAME: Record<string, string> = {
  대한민국: '🇰🇷',
  일본: '🇯🇵',
  중국: '🇨🇳',
  대만: '🇹🇼',
  홍콩: '🇭🇰',
  태국: '🇹🇭',
  베트남: '🇻🇳',
  싱가포르: '🇸🇬',
  인도네시아: '🇮🇩',
  말레이시아: '🇲🇾',
  카자흐스탄: '🇰🇿',
  몽골: '🇲🇳',
  우즈베키스탄: '🇺🇿',
  미국: '🇺🇸',
  캐나다: '🇨🇦',
  영국: '🇬🇧',
  독일: '🇩🇪',
  프랑스: '🇫🇷',
  브라질: '🇧🇷',
  멕시코: '🇲🇽',
};
