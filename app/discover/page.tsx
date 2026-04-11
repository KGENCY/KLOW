'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  QUESTIONS,
  RESULT_COPY,
  AGE_GROUP_BY_INDEX,
  getResultType,
  type ResultTypeKey,
} from './explore-data';
import { writeKlowState, useKlowState, type AgeGroup } from '../../lib/klowUserState';
import { useAppStore } from '@/store/useAppStore';
import IntroStage from './_components/IntroStage';
import QuizStage from './_components/QuizStage';
import AnalyzingStage from './_components/AnalyzingStage';
import ResultStage from './_components/ResultStage';

const QUIZ_LENGTH = QUESTIONS.length;
const EXPLORE_RESULT_KEY = 'klow-explore-result';

type PageState = 'intro' | 'quiz' | 'analyzing' | 'result';

export default function DiscoverPage() {
  const router = useRouter();
  const addToCart = useAppStore((s) => s.addToCart);
  const [pageState, setPageState] = useState<PageState>('intro');
  const [fading, setFading] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    Array(QUIZ_LENGTH).fill(null),
  );
  const [resultType, setResultType] = useState<ResultTypeKey | null>(null);
  const [crosssellKeys, setCrosssellKeys] = useState<string[]>([]);
  const [slideDir, setSlideDir] = useState<'next' | 'prev'>('next');
  const [qKey, setQKey] = useState(0);
  const [klowState, updateKlowState] = useKlowState();
  const [showLoginToast, setShowLoginToast] = useState(false);
  const [showSaveSheet, setShowSaveSheet] = useState(false);
  const [showSaveToast, setShowSaveToast] = useState(false);

  // Clear stale localStorage from removed types
  useEffect(() => {
    try {
      const saved = localStorage.getItem(EXPLORE_RESULT_KEY);
      if (saved && !RESULT_COPY[saved as ResultTypeKey]) {
        localStorage.removeItem(EXPLORE_RESULT_KEY);
      }
    } catch {
      /* noop */
    }
  }, []);

  // Auto-transition from analyzing → result
  useEffect(() => {
    if (pageState === 'analyzing') {
      const timer = setTimeout(() => fadeToState('result'), 4500);
      return () => clearTimeout(timer);
    }
  }, [pageState]);

  const fadeToState = (next: PageState) => {
    setFading(true);
    setTimeout(() => {
      setPageState(next);
      setTimeout(() => setFading(false), 50);
    }, 300);
  };

  const selectAnswer = (idx: number) => {
    setAnswers((prev) => {
      const copy = [...prev];
      copy[currentQ] = idx;
      return copy;
    });
  };

  const goNext = () => {
    setSlideDir('next');
    setQKey((k) => k + 1);
    setCurrentQ((q) => q + 1);
  };

  const goBack = () => {
    if (currentQ === 0) {
      fadeToState('intro');
    } else {
      setSlideDir('prev');
      setQKey((k) => k + 1);
      setCurrentQ((q) => q - 1);
    }
  };

  const submitQuiz = () => {
    const scores: Record<string, number> = { 속건조: 0, 유분: 0, 민감: 0, 탄력: 0 };
    const cs: string[] = [];

    answers.forEach((ai, qi) => {
      if (ai === null) return;
      const q = QUESTIONS[qi];
      const opt = q.options[ai];
      if (q.type === 'CROSSSELL_DATA') {
        if (opt.crosssell) cs.push(opt.crosssell);
      } else if (q.type === 'AGE_DATA') {
        const age = AGE_GROUP_BY_INDEX[ai];
        if (age) writeKlowState({ ageGroup: age });
      } else if (opt.score) {
        Object.entries(opt.score).forEach(([k, v]) => {
          scores[k] = (scores[k] || 0) + v;
        });
      }
    });

    const type = getResultType(scores);
    setResultType(type);
    setCrosssellKeys(cs.filter(Boolean));
    try {
      localStorage.setItem(EXPLORE_RESULT_KEY, type);
    } catch {
      /* noop */
    }
    fadeToState('analyzing');
  };

  const resetAll = () => {
    setAnswers(Array(QUIZ_LENGTH).fill(null));
    setCurrentQ(0);
    setResultType(null);
    setCrosssellKeys([]);
    setSlideDir('next');
    setQKey(0);
    fadeToState('intro');
  };

  const skipToResult = () => {
    try {
      const saved = localStorage.getItem(EXPLORE_RESULT_KEY) as ResultTypeKey | null;
      if (saved && RESULT_COPY[saved]) {
        setResultType(saved);
        fadeToState('result');
      }
    } catch {
      /* noop */
    }
  };

  const handleAddToCart = (productId: string) => {
    if (!klowState.isLoggedIn) {
      setShowLoginToast(true);
      setTimeout(() => setShowLoginToast(false), 2200);
      return;
    }
    addToCart([productId]);
  };

  const handleBuyNow = (productId: string) => {
    if (!klowState.isLoggedIn) {
      setShowLoginToast(true);
      setTimeout(() => setShowLoginToast(false), 2200);
      return;
    }
    addToCart([productId]);
    router.push('/bag');
  };

  const handleSaveClick = () => {
    if (klowState.isLoggedIn) {
      updateKlowState({ quizCompleted: true, skinType: resultType });
      setShowSaveToast(true);
      setTimeout(() => setShowSaveToast(false), 2500);
    } else {
      setShowSaveSheet(true);
    }
  };

  const handleSaveConfirm = () => {
    updateKlowState({
      isLoggedIn: true,
      quizCompleted: true,
      skinType: resultType,
    });
    setShowSaveSheet(false);
    setShowSaveToast(true);
    setTimeout(() => setShowSaveToast(false), 2500);
  };

  const ageGroup: AgeGroup = klowState.ageGroup ?? 'twenties';

  return (
    <main className="max-w-[480px] mx-auto min-h-screen relative bg-white shadow-[0_0_40px_rgba(0,0,0,0.04)] overflow-x-hidden font-sans">
      <div style={{ opacity: fading ? 0 : 1, transition: 'opacity 300ms ease' }}>
        {pageState === 'intro' && (
          <IntroStage onStart={() => fadeToState('quiz')} onSkip={skipToResult} />
        )}
        {pageState === 'quiz' && (
          <QuizStage
            currentQ={currentQ}
            selected={answers[currentQ]}
            slideDir={slideDir}
            qKey={qKey}
            onSelect={selectAnswer}
            onBack={goBack}
            onNext={goNext}
            onSubmit={submitQuiz}
          />
        )}
        {pageState === 'analyzing' && <AnalyzingStage />}
        {pageState === 'result' && resultType && (
          <ResultStage
            resultType={resultType}
            ageGroup={ageGroup}
            crosssellKeys={crosssellKeys}
            isLoggedIn={klowState.isLoggedIn ?? false}
            showLoginToast={showLoginToast}
            showSaveSheet={showSaveSheet}
            showSaveToast={showSaveToast}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onSaveClick={handleSaveClick}
            onSaveConfirm={handleSaveConfirm}
            onSaveSheetClose={() => setShowSaveSheet(false)}
            onReset={resetAll}
          />
        )}
      </div>
    </main>
  );
}
