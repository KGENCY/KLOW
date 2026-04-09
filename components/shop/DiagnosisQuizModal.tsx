'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, X } from 'lucide-react';
import { writeKlowState } from '@/lib/klowUserState';

// ─────────────────────────────────────────────────────────
// DiagnosisQuizModal
//
// Bottom-sheet modal that runs the 5-question quiz, shows the
// result card, then routes the user into a tiny mock signup
// form. Two open modes:
//
//   mode="quiz"   → Q1 → Q2 → … → Result → Signup → done
//   mode="signup" → Skip the quiz, jump straight to Signup
//                   (used from STATE B "로그인하고 결과 보기")
//
// Closing the modal mid-quiz keeps the user on STATE A — answers
// are scoped to component state and discarded on close.
// ─────────────────────────────────────────────────────────

type View = 'quiz' | 'result' | 'signup';

type Q1 = 'A' | 'B' | 'C' | 'D' | 'E';
type Q2 = 'A' | 'B' | 'C' | 'D';
type Q3 = 'A' | 'B' | 'C' | 'D';
type Q4 = 'A' | 'B' | 'C' | 'D';
type Q5 = 'A' | 'B' | 'C';

type Answers = {
  q1: Q1[];
  q2: Q2 | null;
  q3: Q3[];
  q4: Q4 | null;
  q5: Q5 | null;
};

const EMPTY: Answers = { q1: [], q2: null, q3: [], q4: null, q5: null };

// ── Question definitions ─────────────────────────────────
type Option = { id: string; label: string };

const Q1_OPTIONS: Option[] = [
  { id: 'A', label: '수분/건조함' },
  { id: 'B', label: '트러블/여드름' },
  { id: 'C', label: '칙칙함/잡티' },
  { id: 'D', label: '주름/탄력' },
  { id: 'E', label: '없음' },
];

const Q2_OPTIONS: Option[] = [
  { id: 'A', label: '건성' },
  { id: 'B', label: '지성' },
  { id: 'C', label: '복합성' },
  { id: 'D', label: '민감성' },
];

const Q3_OPTIONS: Option[] = [
  { id: 'A', label: '핸드/네일' },
  { id: 'B', label: '바디' },
  { id: 'C', label: '헤어' },
  { id: 'D', label: '관심없음' },
];

const Q4_OPTIONS: Option[] = [
  { id: 'A', label: '매일 풀메' },
  { id: 'B', label: '가볍게 자주' },
  { id: 'C', label: '특별한 날만' },
  { id: 'D', label: '거의 안함' },
];

const Q5_OPTIONS: Option[] = [
  { id: 'A', label: '처음이에요' },
  { id: 'B', label: '몇 개 써봤어요' },
  { id: 'C', label: '자주 써요' },
];

// ── Q2 card design data ──────────────────────────────────
// Visual content for the 2×2 skin-type cards. Keys match
// Q2_OPTIONS ids so the card grid stays in sync with the
// underlying answer storage / mapping logic.
const Q2_CARDS: Record<
  Q2,
  {
    emoji: string;
    name: string;
    desc: string;
    tags: string[];
    bg: string;
    border: string;
  }
> = {
  A: {
    emoji: '💧',
    name: '건성 피부',
    desc: '세안 후 당김이 느껴져요',
    tags: ['#수분부족', '#당김', '#각질'],
    bg: '#EFF8FF',
    border: '#DBEAFE',
  },
  B: {
    emoji: '☀️',
    name: '지성 피부',
    desc: 'T존 번들거림이 고민이에요',
    tags: ['#피지', '#모공', '#번들거림'],
    bg: '#FFFBEF',
    border: '#FEF3C7',
  },
  C: {
    emoji: '🌤',
    name: '복합성 피부',
    desc: '부위마다 달라서 고민이에요',
    tags: ['#T존지성', '#U존건성', '#밸런스'],
    bg: '#F5F0FF',
    border: '#EDE9FE',
  },
  D: {
    emoji: '🌸',
    name: '민감성 피부',
    desc: '자극에 약하고 쉽게 빨개져요',
    tags: ['#민감', '#진정', '#저자극'],
    bg: '#FFF0F5',
    border: '#FCE7F3',
  },
};

// Stable references — framer-motion compares animate by identity,
// so reusing these prevents the chip bounce from re-firing on every
// unrelated re-render.
const REST_SCALE = { scale: 1 };
const BOUNCE_SCALE = { scale: [1, 1.02, 1] as [number, number, number] };

// Step-level "is this question answered" check. Lifted out of
// QuizView so the footer can read it without prop-drilling state.
function canAdvanceForStep(stepIdx: number, a: Answers): boolean {
  switch (stepIdx) {
    case 0:
      return a.q1.length > 0;
    case 1:
      return a.q2 !== null;
    case 2:
      return a.q3.length > 0;
    case 3:
      return a.q4 !== null;
    case 4:
      return a.q5 !== null;
    default:
      return false;
  }
}

// ── Result type catalog ──────────────────────────────────
type TypeKey =
  | '수분집중형'
  | '브라이트닝형'
  | '민감순한형'
  | '안티에이징형'
  | '메이크업중심형'
  | '올케어형';

type Profile = {
  emoji: string;
  displayName: string; // visible heading, e.g. "수분 집중형" (with space)
  title: string; // section 2 header line, e.g. "💧 당신은 수분 집중형이에요"
  copy: string[]; // 5 personality lines
  likes: string[]; // 3 likes
  dislikes: string[]; // 3 dislikes
  star: { male: string; female: string };
};

const PROFILES: Record<TypeKey, Profile> = {
  수분집중형: {
    emoji: '💧',
    displayName: '수분 집중형',
    title: '💧 당신은 수분 집중형이에요',
    copy: [
      '수분 없이는 하루가 시작이 안 돼',
      '텍스처 하나에도 예민한 편이야',
      '자극적인 건 일단 멀리하고 싶어',
      '성분표 한 번쯤은 읽어본 적 있지',
      '스킨케어는 나한테 주는 작은 선물 같은 거야',
    ],
    likes: [
      '피부에 스르륵 스며드는 그 느낌',
      '바르고 나서 촉촉하게 유지되는 하루',
      '순하지만 확실히 효과 있는 제품',
    ],
    dislikes: [
      '바르고 나서 더 당기는 거',
      '향이 너무 강한 제품',
      '성분도 모르면서 유명하다고 쓰라는 거',
    ],
    star: { male: '정해인', female: '아이브 레이' },
  },

  브라이트닝형: {
    emoji: '✨',
    displayName: '브라이트닝형',
    title: '✨ 당신은 브라이트닝형이에요',
    copy: [
      '칙칙한 건 못 참아, 광채가 정답이야',
      '잡티 하나도 그냥 넘어가질 않거든',
      '거울 볼 때 빛나는 피부가 목표야',
      '효과 없으면 미련 없이 갈아타는 편',
      '한 번 믿은 제품은 끝까지 써봐야 알지',
    ],
    likes: [
      '맑고 투명하게 올라오는 피부 톤',
      '전후 비교가 확실한 제품',
      '비타민C, 나이아신아마이드 얘기',
    ],
    dislikes: ['써도 써도 변화가 없는 거', '무거운 텍스처', '효과 없는데 비싼 거'],
    star: { male: 'BTS 뷔', female: '수지' },
  },

  민감순한형: {
    emoji: '🌿',
    displayName: '민감 순한형',
    title: '🌿 당신은 민감 순한형이에요',
    copy: [
      '뭐든 피부에 올리기 전에 한 번 더 생각해',
      '새 제품 쓸 때 긴장되는 거 알지?',
      '자극 한 번에 피부가 다 무너지는 경험 있어',
      '그래서 성분 보는 눈이 생긴 거야',
      '순하다는 말이 제일 반가운 타입',
    ],
    likes: [
      '무향 무색소 무자극',
      '발랐을 때 아무 느낌 없는 편안함',
      '피부과 추천 or 더마 브랜드',
    ],
    dislikes: [
      '알코올 들어간 토너',
      '향 강한 크림',
      '트렌디하다고 막 써보라는 거',
    ],
    star: { male: '하성운', female: '김성은' },
  },

  안티에이징형: {
    emoji: '💪',
    displayName: '안티에이징형',
    title: '💪 당신은 안티에이징형이에요',
    copy: [
      '탄력이 곧 자신감이야',
      '콜라겐, 레티놀 이름만 들어도 귀가 열려',
      '나이 들어도 피부만큼은 지키고 싶거든',
      '대충 바르는 건 없어, 다 이유가 있어',
      '꾸준함이 최고의 스킨케어라는 거 알아',
    ],
    likes: [
      '탱탱하게 올라오는 피부 탄력',
      '성분이 확실한 기능성 제품',
      '꾸준히 쓰면 달라지는 그 뿌듯함',
    ],
    dislikes: [
      '일시적인 효과만 있는 제품',
      '성분 근거 없이 좋다는 것만 강조하는 거',
      '귀찮다고 스킨케어 건너뛰는 것',
    ],
    star: { male: '이정재', female: '고현정' },
  },

  메이크업중심형: {
    emoji: '💄',
    displayName: '메이크업 중심형',
    title: '💄 당신은 메이크업 중심형이에요',
    copy: [
      '메이크업은 나를 표현하는 언어야',
      '베이스부터 포인트까지 다 신경 써',
      '피부가 캔버스라는 거 너무 잘 알아',
      '트렌드는 항상 체크하는 편이야',
      '뷰티 영상 보다가 시간 훌쩍 간 적 있지',
    ],
    likes: [
      '발색 좋고 지속력 있는 제품',
      '피부 표현 예쁘게 되는 베이스',
      'K-뷰티 특유의 자연스러운 글로우',
    ],
    dislikes: [
      '떠 보이는 파운데이션',
      '오후 되면 다 뭉개지는 거',
      '성분은 모르고 포장만 예쁜 제품',
    ],
    star: { male: 'BTS 지민', female: '블랙핑크 제니' },
  },

  올케어형: {
    emoji: '🧴',
    displayName: '올케어형',
    title: '🧴 당신은 올케어형이에요',
    copy: [
      '얼굴만큼 몸이랑 머리도 중요하거든',
      '핸드크림 없으면 하루가 불안해',
      '샤워 후 루틴이 진짜 나만의 시간이야',
      '향도 중요해, 기분까지 케어되니까',
      '디테일까지 챙기는 게 진짜 뷰티라고 생각해',
    ],
    likes: [
      '손끝까지 촉촉한 느낌',
      '머릿결 좋아졌다는 소리 들을 때',
      '향기로운 바디케어 루틴',
    ],
    dislikes: [
      '바디로션 바르고 끈적한 거',
      '샴푸 후 머리가 뻣뻣해지는 거',
      '향이 너무 인공적인 제품',
    ],
    star: { male: '송중기', female: '소이현' },
  },
};

// Map result type → internal skinType / careNeed identifiers used by
// the rest of the app (STATE C banner, getSkinProfile, etc.).
const TYPE_TO_SKIN: Record<TypeKey, string> = {
  수분집중형: '건성',
  브라이트닝형: '복합성',
  민감순한형: '수부지',
  안티에이징형: '복합성',
  메이크업중심형: '지성',
  올케어형: '복합성',
};

const TYPE_TO_CARE: Record<TypeKey, string> = {
  수분집중형: 'hydration',
  브라이트닝형: 'brightening',
  민감순한형: 'soothing',
  안티에이징형: 'anti-aging',
  메이크업중심형: 'pore',
  올케어형: 'hydration',
};

// Convert raw answers (id form) to label form so the spec mapping
// function can be written exactly as the design doc states.
function toLabels(a: Answers) {
  return {
    q1: a.q1.map((id) => Q1_OPTIONS.find((o) => o.id === id)?.label ?? ''),
    q2: a.q2 ? Q2_OPTIONS.find((o) => o.id === a.q2)?.label ?? '' : '',
    q3: a.q3.map((id) => Q3_OPTIONS.find((o) => o.id === id)?.label ?? ''),
    q4: a.q4 ? Q4_OPTIONS.find((o) => o.id === a.q4)?.label ?? '' : '',
  };
}

// Profile mapping — exact rules from the design spec.
function getProfile(answers: Answers): TypeKey {
  const { q1, q2, q3, q4 } = toLabels(answers);

  if (q3.length >= 2 && (q4 === '특별한 날만' || q4 === '거의 안함'))
    return '올케어형';
  if (q1.includes('주름/탄력')) return '안티에이징형';
  if (q2 === '민감성' || q1.includes('트러블/여드름')) return '민감순한형';
  if (q1.includes('칙칙함/잡티') && (q2 === '지성' || q2 === '복합성'))
    return '브라이트닝형';
  if (
    (q4 === '매일 풀메' || q4 === '가볍게 자주') &&
    (q1.includes('없음') || q1.includes('칙칙함/잡티'))
  )
    return '메이크업중심형';
  if (q1.includes('수분/건조함') || q2 === '건성') return '수분집중형';
  return '수분집중형';
}

// ─────────────────────────────────────────────────────────
// Modal component
// ─────────────────────────────────────────────────────────
interface DiagnosisQuizModalProps {
  open: boolean;
  mode: 'quiz' | 'signup';
  onClose: () => void;
}

export default function DiagnosisQuizModal({
  open,
  mode,
  onClose,
}: DiagnosisQuizModalProps) {
  const [view, setView] = useState<View>('quiz');
  const [stepIdx, setStepIdx] = useState(0); // 0..4
  const [answers, setAnswers] = useState<Answers>(EMPTY);
  const [resultType, setResultType] = useState<TypeKey>('수분집중형');

  // Reset state every time the modal opens
  useEffect(() => {
    if (!open) return;
    if (mode === 'signup') {
      setView('signup');
    } else {
      setView('quiz');
      setStepIdx(0);
      setAnswers(EMPTY);
    }
  }, [open, mode]);

  // Lock body scroll while open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const handleClose = () => {
    // Mid-quiz close discards answers — STATE A remains.
    onClose();
  };

  const advanceFromQuiz = () => {
    if (stepIdx < 4) {
      setStepIdx(stepIdx + 1);
      return;
    }
    // Finished Q5 → compute and write quiz result
    const t = getProfile(answers);
    setResultType(t);
    writeKlowState({
      quizCompleted: true,
      skinType: TYPE_TO_SKIN[t],
      careNeed: TYPE_TO_CARE[t],
    });
    setView('result');
  };

  const handleSignupSuccess = () => {
    writeKlowState({
      isLoggedIn: true,
      quizCompleted: true,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center">
          {/* Backdrop — disabled on result so the user must commit */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={view === 'result' ? undefined : handleClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
          />

          {/* Sheet */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative w-full max-w-[390px] mx-auto bg-white rounded-t-[24px] flex flex-col max-h-[88vh] overflow-hidden"
          >
            {/* Per-view container — each view manages its own
                header/body/footer triplet so the chrome doesn't have
                to be conditionally placed at the modal level. */}
            <AnimatePresence mode="wait">
              {view === 'quiz' && (
                <motion.div
                  key="view-quiz"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="flex flex-col flex-1 overflow-hidden"
                >
                  <QuizHeader stepIdx={stepIdx} onClose={handleClose} />
                  <div className="flex-1 overflow-y-auto no-scrollbar">
                    <AnimatePresence mode="wait">
                      <QuizView
                        key={`quiz-${stepIdx}`}
                        stepIdx={stepIdx}
                        answers={answers}
                        setAnswers={setAnswers}
                      />
                    </AnimatePresence>
                  </div>
                  <QuizFooter
                    stepIdx={stepIdx}
                    canAdvance={canAdvanceForStep(stepIdx, answers)}
                    onNext={advanceFromQuiz}
                  />
                </motion.div>
              )}

              {view === 'result' && (
                <motion.div
                  key="view-result"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="flex flex-col flex-1 overflow-hidden"
                >
                  <div className="flex-1 overflow-y-auto no-scrollbar">
                    <ResultContent typeKey={resultType} />
                  </div>
                  <ResultFooter
                    typeKey={resultType}
                    onSignup={() => setView('signup')}
                  />
                </motion.div>
              )}

              {view === 'signup' && (
                <motion.div
                  key="view-signup"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="flex flex-col flex-1 overflow-hidden relative"
                >
                  <button
                    onClick={handleClose}
                    aria-label="닫기"
                    className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-[#f5f5f5] hover:bg-[#e8e4de] transition-colors"
                  >
                    <X size={14} className="text-[#6b6b6b]" />
                  </button>
                  <div className="flex-1 overflow-y-auto no-scrollbar">
                    <SignupView onSuccess={handleSignupSuccess} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

// ─────────────────────────────────────────────────────────
// QuizView — one question at a time
//
// Renders ONLY the question content. The progress bar lives in
// QuizHeader and the "다음" CTA lives in QuizFooter, both
// rendered by the parent modal so they stay outside the scroll
// area and never move with the question.
// ─────────────────────────────────────────────────────────
function QuizView({
  stepIdx,
  answers,
  setAnswers,
}: {
  stepIdx: number;
  answers: Answers;
  setAnswers: (a: Answers) => void;
}) {
  // ── Q1 — multi, max 2
  const q1Selected = answers.q1;
  const toggleQ1 = (id: Q1) => {
    if (q1Selected.includes(id)) {
      setAnswers({ ...answers, q1: q1Selected.filter((x) => x !== id) });
    } else if (q1Selected.length < 2) {
      setAnswers({ ...answers, q1: [...q1Selected, id] });
    } else {
      // Replace oldest at cap
      setAnswers({ ...answers, q1: [q1Selected[1], id] });
    }
  };

  // ── Q3 — multi
  const q3Selected = answers.q3;
  const toggleQ3 = (id: Q3) => {
    if (q3Selected.includes(id)) {
      setAnswers({ ...answers, q3: q3Selected.filter((x) => x !== id) });
    } else {
      setAnswers({ ...answers, q3: [...q3Selected, id] });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="px-6 pt-7 pb-8"
    >
      <p
        className="text-[11px] font-medium text-[#9a9a9a] mb-2"
        style={{ letterSpacing: '0.06em' }}
      >
        Q{stepIdx + 1} / 5
      </p>

      {/* Q1 — multi max 2 */}
      {stepIdx === 0 && (
        <>
          <h2 className="text-[20px] font-bold text-[#1a1a1a] leading-[1.4] mb-1">
            가장 신경 쓰이는 피부 고민은?
          </h2>
          <p className="text-[12px] text-[#9a9a9a] mb-6">최대 2개</p>
          <div className="flex flex-wrap gap-2.5">
            {Q1_OPTIONS.map((opt) => (
              <ChipOption
                key={opt.id}
                label={opt.label}
                selected={q1Selected.includes(opt.id as Q1)}
                onClick={() => toggleQ1(opt.id as Q1)}
              />
            ))}
          </div>
        </>
      )}

      {/* Q2 — 2×2 skin type cards */}
      {stepIdx === 1 && (
        <>
          <h2 className="text-[20px] font-bold text-[#1a1a1a] leading-[1.4] mb-6">
            내 피부 타입은?
          </h2>
          <div className="grid grid-cols-2 gap-3 mt-1">
            {Q2_OPTIONS.map((opt) => (
              <Q2Card
                key={opt.id}
                id={opt.id as Q2}
                selected={answers.q2 === opt.id}
                onClick={() => setAnswers({ ...answers, q2: opt.id as Q2 })}
              />
            ))}
          </div>
        </>
      )}

      {/* Q3 — multi */}
      {stepIdx === 2 && (
        <>
          <h2 className="text-[20px] font-bold text-[#1a1a1a] leading-[1.4] mb-1">
            스킨케어 외 관심 케어는?
          </h2>
          <p className="text-[12px] text-[#9a9a9a] mb-6">복수선택</p>
          <div className="flex flex-wrap gap-2.5">
            {Q3_OPTIONS.map((opt) => (
              <ChipOption
                key={opt.id}
                label={opt.label}
                selected={q3Selected.includes(opt.id as Q3)}
                onClick={() => toggleQ3(opt.id as Q3)}
              />
            ))}
          </div>
        </>
      )}

      {/* Q4 — single */}
      {stepIdx === 3 && (
        <>
          <h2 className="text-[20px] font-bold text-[#1a1a1a] leading-[1.4] mb-6">
            메이크업은 얼마나 해요?
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {Q4_OPTIONS.map((opt) => (
              <ChipOption
                key={opt.id}
                label={opt.label}
                selected={answers.q4 === opt.id}
                onClick={() => setAnswers({ ...answers, q4: opt.id as Q4 })}
              />
            ))}
          </div>
        </>
      )}

      {/* Q5 — single */}
      {stepIdx === 4 && (
        <>
          <h2 className="text-[20px] font-bold text-[#1a1a1a] leading-[1.4] mb-6">
            K-뷰티 경험은?
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {Q5_OPTIONS.map((opt) => (
              <ChipOption
                key={opt.id}
                label={opt.label}
                selected={answers.q5 === opt.id}
                onClick={() => setAnswers({ ...answers, q5: opt.id as Q5 })}
              />
            ))}
          </div>
        </>
      )}
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────
// QuizHeader — fixed top bar with progress bar + X
// ─────────────────────────────────────────────────────────
function QuizHeader({
  stepIdx,
  onClose,
}: {
  stepIdx: number;
  onClose: () => void;
}) {
  const progress = ((stepIdx + 1) / 5) * 100;
  return (
    <div className="h-14 px-5 flex items-center justify-between border-b border-[#e8e4de] shrink-0">
      <div className="w-[160px] h-[3px] bg-[#e8e4de] rounded-full overflow-hidden">
        <motion.div
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="h-full bg-[#3d7a5f] rounded-full"
        />
      </div>
      <button
        onClick={onClose}
        aria-label="닫기"
        className="w-8 h-8 rounded-full bg-[#f5f5f5] hover:bg-[#e8e4de] transition-colors flex items-center justify-center"
      >
        <X size={14} className="text-[#6b6b6b]" />
      </button>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// QuizFooter — fixed bottom CTA. Changing canAdvance flips
// the key, which remounts the button so the 1→1.02→1 bounce
// plays exactly once on the disabled→enabled transition.
// ─────────────────────────────────────────────────────────
function QuizFooter({
  stepIdx,
  canAdvance,
  onNext,
}: {
  stepIdx: number;
  canAdvance: boolean;
  onNext: () => void;
}) {
  return (
    <div className="px-6 pt-4 pb-7 bg-white border-t border-[#e8e4de] shrink-0">
      <motion.button
        key={canAdvance ? 'cta-on' : 'cta-off'}
        initial={{ scale: 1 }}
        animate={canAdvance ? BOUNCE_SCALE : REST_SCALE}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        whileTap={canAdvance ? { scale: 0.97 } : undefined}
        onClick={canAdvance ? onNext : undefined}
        disabled={!canAdvance}
        className={`w-full h-[54px] rounded-full text-[16px] flex items-center justify-center gap-2 transition-colors duration-200 ${
          canAdvance
            ? 'bg-[#1a1a1a] text-white font-bold'
            : 'bg-[#e8e4de] text-[#9a9a9a] font-semibold cursor-not-allowed pointer-events-none'
        }`}
      >
        {!canAdvance
          ? '선택해주세요'
          : stepIdx === 4
            ? '결과 보기'
            : '다음'}
        {canAdvance && <ArrowRight size={17} strokeWidth={2.6} />}
      </motion.button>
    </div>
  );
}

// ── Shared option components ─────────────────────────────
function ChipOption({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      animate={selected ? BOUNCE_SCALE : REST_SCALE}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      onClick={onClick}
      className={`rounded-full py-[10px] px-[18px] text-[14px] transition-colors duration-150 ${
        selected
          ? 'bg-[#f0f7f3] text-[#3d7a5f] font-semibold border-[1.5px] border-[#3d7a5f]'
          : 'bg-white text-[#1a1a1a] font-medium border-[1.5px] border-[#e8e4de]'
      }`}
    >
      {label}
    </motion.button>
  );
}

// Q2 — colored 2×2 skin-type cards. Each card carries its own
// pastel background (default) and flips to the brand green when
// selected, with an absolute checkmark in the top-right corner.
function Q2Card({
  id,
  selected,
  onClick,
}: {
  id: Q2;
  selected: boolean;
  onClick: () => void;
}) {
  const card = Q2_CARDS[id];
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="relative rounded-[18px] py-5 px-4 min-h-[110px] flex flex-col text-left transition-colors duration-150"
      style={{
        background: selected ? '#f0f7f3' : card.bg,
        borderColor: selected ? '#3d7a5f' : card.border,
        borderWidth: selected ? 2 : 1.5,
        borderStyle: 'solid',
      }}
    >
      <span className="text-[28px] leading-none">{card.emoji}</span>
      <p className="text-[15px] font-bold text-[#1a1a1a] mt-2 leading-tight">
        {card.name}
      </p>
      <p
        className="text-[12px] text-[#6b6b6b] mt-1"
        style={{ lineHeight: 1.4 }}
      >
        {card.desc}
      </p>
      <div className="mt-2 flex flex-wrap gap-1">
        {card.tags.map((t) => (
          <span
            key={t}
            className="text-[11px] text-[#6b6b6b] bg-black/5 rounded-full px-2 py-0.5"
          >
            {t}
          </span>
        ))}
      </div>

      {selected && (
        <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-[#3d7a5f] flex items-center justify-center">
          <Check size={10} strokeWidth={3.5} className="text-white" />
        </div>
      )}
    </motion.button>
  );
}

// ─────────────────────────────────────────────────────────
// Result content — scrollable body
//
// The CTAs live in a separate <ResultFooter /> that the parent
// modal renders outside the scroll area, so they stay pinned to
// the bottom of the sheet even on long-content profiles.
// ─────────────────────────────────────────────────────────
function ResultContent({ typeKey }: { typeKey: TypeKey }) {
  const profile = PROFILES[typeKey];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="p-6"
    >
      {/* ── Section 1: Type reveal ───────────────────────── */}
      <div className="flex flex-col items-center text-center">
        <span className="text-[48px] leading-none">{profile.emoji}</span>
        <p className="text-[13px] text-[#9a9a9a] mt-2">뭔가 맞는 것 같기도,,</p>
        <h2
          className="text-[28px] font-bold text-[#1a1a1a] mt-1 leading-tight"
          style={{
            fontFamily:
              "'Playfair Display', 'Pretendard Variable', Pretendard, serif",
          }}
        >
          {profile.displayName}
        </h2>
        <div className="mt-3 inline-flex items-center bg-[#f0f7f3] border border-[#c8e4d8] rounded-full px-4 py-1.5">
          <span className="text-[14px] font-semibold text-[#3d7a5f]">
            {profile.emoji} {profile.displayName}
          </span>
        </div>
      </div>

      {/* ── Section 2: Personality copy card ─────────────── */}
      <div className="mt-4 bg-[#f9f9f7] border border-[#e8e4de] rounded-2xl p-5">
        <p className="text-[15px] font-bold text-[#1a1a1a] mb-3">
          {profile.title}
        </p>
        <ul>
          {profile.copy.map((line, i) => (
            <li
              key={i}
              className="text-[14px] text-[#6b6b6b]"
              style={{ lineHeight: 1.8 }}
            >
              {line}
            </li>
          ))}
        </ul>

        <div className="my-3 h-px bg-[#e8e4de]" />

        <p className="text-[12px] font-semibold text-[#3d7a5f] mb-2">
          이런 게 좋아요
        </p>
        <ul>
          {profile.likes.map((line, i) => (
            <li
              key={i}
              className="text-[13px] text-[#6b6b6b]"
              style={{ lineHeight: 1.7 }}
            >
              · {line}
            </li>
          ))}
        </ul>

        <div className="my-3 h-px bg-[#e8e4de]" />

        <p className="text-[12px] font-semibold text-[#9a9a9a] mb-2">
          이런 건 별로예요
        </p>
        <ul>
          {profile.dislikes.map((line, i) => (
            <li
              key={i}
              className="text-[13px] text-[#6b6b6b]"
              style={{ lineHeight: 1.7 }}
            >
              · {line}
            </li>
          ))}
        </ul>
      </div>

      {/* ── Section 3: Star match — two pills side by side ─ */}
      <div className="mt-4 flex items-center justify-center gap-1.5">
        <StarPill gender="남" name={profile.star.male} />
        <StarPill gender="여" name={profile.star.female} />
      </div>
    </motion.div>
  );
}

function StarPill({ gender, name }: { gender: '남' | '여'; name: string }) {
  return (
    <div className="inline-flex items-center gap-1.5 bg-[#f0f7f3] border border-[#c8e4d8] rounded-full px-3 py-1.5">
      <span className="text-[12px] font-semibold text-[#9a9a9a]">{gender}</span>
      <span className="w-px h-3 bg-[#c8e4d8]" />
      <span className="text-[13px] font-medium text-[#3d7a5f]">{name}</span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// Result footer — fixed CTAs at the bottom of the modal
// ─────────────────────────────────────────────────────────
function ResultFooter({
  typeKey,
  onSignup,
}: {
  typeKey: TypeKey;
  onSignup: () => void;
}) {
  const profile = PROFILES[typeKey];

  const handleShare = async () => {
    const shareText = `나는 ${profile.displayName}이에요! 내 K-뷰티 타입 알아보기`;
    if (typeof navigator !== 'undefined' && 'share' in navigator) {
      try {
        await navigator.share({
          title: '나의 K-뷰티 타입',
          text: shareText,
          url: 'https://klow.com/quiz',
        });
        return;
      } catch {
        /* fall through to clipboard */
      }
    }
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(
          `${shareText} → https://klow.com/quiz`,
        );
      } catch {
        /* ignore */
      }
    }
  };

  return (
    <div className="px-6 pt-4 pb-8 bg-white border-t border-[#e8e4de]">
      <motion.button
        whileTap={{ scale: 0.98 }}
        onClick={onSignup}
        className="w-full h-[54px] rounded-full bg-[#1a1a1a] text-white font-bold text-[16px] flex items-center justify-center gap-2"
      >
        회원가입하고 맞춤 추천 받기
        <ArrowRight size={18} strokeWidth={2.8} />
      </motion.button>
      <motion.button
        whileTap={{ scale: 0.98 }}
        onClick={handleShare}
        className="mt-2 w-full h-[54px] rounded-full bg-white border-[1.5px] border-[#e8e4de] text-[#1a1a1a] font-medium text-[15px] flex items-center justify-center"
      >
        결과 공유하기 🔗
      </motion.button>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// Signup view — minimal mock form
// ─────────────────────────────────────────────────────────
function SignupView({ onSuccess }: { onSuccess: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const isValid = useMemo(
    () => email.includes('@') && password.length >= 4,
    [email, password],
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="px-6 pt-14 pb-8 flex flex-col"
    >
      <h2
        className="text-[24px] font-bold text-[#1a1a1a]"
        style={{
          fontFamily:
            "'Playfair Display', 'Pretendard Variable', Pretendard, serif",
        }}
      >
        회원가입
      </h2>
      <p className="text-[13px] text-[#6b6b6b] mt-2 leading-relaxed">
        진단 결과를 저장하고 맞춤 추천을 받아보세요.
      </p>

      <div className="mt-6 space-y-3">
        <input
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="이메일"
          className="w-full h-12 bg-white border-[1.5px] border-[#e8e4de] rounded-[14px] px-4 text-[15px] text-[#1a1a1a] placeholder:text-[#9a9a9a] outline-none focus:border-[#3d7a5f] focus:shadow-[0_0_0_3px_rgba(61,122,95,0.1)] transition-all"
        />
        <input
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="비밀번호"
          className="w-full h-12 bg-white border-[1.5px] border-[#e8e4de] rounded-[14px] px-4 text-[15px] text-[#1a1a1a] placeholder:text-[#9a9a9a] outline-none focus:border-[#3d7a5f] focus:shadow-[0_0_0_3px_rgba(61,122,95,0.1)] transition-all"
        />
      </div>

      <div className="flex-1 min-h-[40px]" />

      <motion.button
        whileTap={isValid ? { scale: 0.98 } : undefined}
        onClick={isValid ? onSuccess : undefined}
        disabled={!isValid}
        className={`mt-8 w-full h-[52px] rounded-full font-bold text-[15px] flex items-center justify-center gap-2 transition-colors duration-200 ${
          isValid
            ? 'bg-[#1a1a1a] text-white'
            : 'bg-[#e8e4de] text-[#9a9a9a] cursor-not-allowed'
        }`}
      >
        가입 완료
        {isValid && <Check size={17} strokeWidth={3} />}
      </motion.button>

      <p className="text-center text-[11px] text-[#9a9a9a] mt-3 leading-relaxed">
        가입하면 KLOW의 이용약관과 개인정보 처리방침에 동의하게 돼요.
      </p>
    </motion.div>
  );
}
