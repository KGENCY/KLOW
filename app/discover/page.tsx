'use client';

import { useState, useEffect } from 'react';
import Lottie from 'lottie-react';
import faceScanAnimation from '../../public/animations/face-scan.json';
import {
  QUESTIONS,
  RESULT_COPY,
  CROSSSELL_COPY,
  CROSSSELL_PRODUCTS,
  AGE_GROUP_BY_INDEX,
  getResultType,
} from './explore-data';
import type { ResultTypeKey } from './explore-data';
import { writeKlowState, useKlowState, type AgeGroup } from '../../lib/klowUserState';

/* ═══════════════════════════════════════════════════════════════
   Layout data
   ═══════════════════════════════════════════════════════════════ */

const FLOAT_TAGS: {
  text: string;
  pos: React.CSSProperties;
  appearDelay: number;
  floatDur: number;
  floatDelay: number;
}[] = [
  { text: '수분 레벨', pos: { left: -90, top: 40 }, appearDelay: 3.2, floatDur: 3, floatDelay: 0 },
  { text: '피지 분포', pos: { right: -85, top: 60 }, appearDelay: 3.4, floatDur: 3.5, floatDelay: 0.5 },
  { text: '탄력도', pos: { left: -75, bottom: 60 }, appearDelay: 3.6, floatDur: 4, floatDelay: 1 },
  { text: '민감도', pos: { right: -80, bottom: 40 }, appearDelay: 3.8, floatDur: 3.8, floatDelay: 1.5 },
];

const PF = "'Playfair Display', serif";

/* ═══════════════════════════════════════════════════════════════
   Result screen data (theme, age copy, ingredients)
   ═══════════════════════════════════════════════════════════════ */

const AGE_GROUP_LABEL: Record<AgeGroup, string> = {
  teen: '10대',
  twenties: '20대',
  thirties: '30대',
  forties: '40대 이상',
};

type TypeTheme = { bg: string; border: string; accent: string; light: string };

const TYPE_THEMES: Record<ResultTypeKey, TypeTheme> = {
  속건조유목민: { bg: '#EFF8FF', border: '#BFDBFE', accent: '#3B82F6', light: '#EFF8FF' },
  번들폭주형:   { bg: '#FFFBEB', border: '#FDE68A', accent: '#D97706', light: '#FFFBEB' },
  민감폭발형:   { bg: '#F0FDF4', border: '#BBF7D0', accent: '#3d7a5f', light: '#f0f7f3' },
  장벽붕괴형:   { bg: '#F0FDFA', border: '#99F6E4', accent: '#0D9488', light: '#F0FDFA' },
  수분중독형:   { bg: '#EFF6FF', border: '#BAE6FD', accent: '#0284C7', light: '#EFF6FF' },
  탄력저하형:   { bg: '#FFF1F2', border: '#FECDD3', accent: '#E11D48', light: '#FFF1F2' },
};

const AGE_COPY: Record<ResultTypeKey, Record<AgeGroup, string>> = {
  속건조유목민: {
    teen:     '10대 피부는 수분 공급만 잘 해줘도 확 달라져',
    twenties: '20대 속건조는 지금 잡아야 나이 들어서 편해',
    thirties: '30대부터는 수분이랑 영양을 같이 챙겨야 해',
    forties:  '40대 이상은 수분 잠금이 핵심이야, 오일까지 함께',
  },
  번들폭주형: {
    teen:     '10대 지성은 과도한 세안이 오히려 피지를 늘려',
    twenties: '20대 번들거림은 수분 부족이 원인인 경우가 많아',
    thirties: '30대는 피지 잡으면서 노화도 같이 신경 써야 해',
    forties:  '40대는 피지보다 모공 케어에 더 집중해야 할 때야',
  },
  민감폭발형: {
    teen:     '10대 민감성은 최대한 단순하게, 자극 없이가 답이야',
    twenties: '20대 민감성은 장벽 강화가 근본적인 해결책이야',
    thirties: '30대는 진정하면서 초기 노화도 같이 잡아야 해',
    forties:  '40대는 얇아진 피부 장벽부터 다시 채워야 해',
  },
  장벽붕괴형: {
    teen:     '10대 장벽 붕괴는 잘못된 세안 습관이 원인일 수 있어',
    twenties: '20대는 지금 장벽 회복에만 집중하면 금방 나아져',
    thirties: '30대 장벽 붕괴는 회복하면서 영양도 같이 줘야 해',
    forties:  '40대는 장벽 회복과 탄력 케어를 동시에 해야 해',
  },
  수분중독형: {
    teen:     '10대는 수분 레이어링 습관만 잡아도 피부가 달라져',
    twenties: '20대 수분 중독형은 수분 잠금 마지막 단계가 핵심이야',
    thirties: '30대는 수분 잠금에 콜라겐까지 더해줄 때야',
    forties:  '40대는 수분이랑 유분을 같이 채워줘야 촉촉함이 유지돼',
  },
  탄력저하형: {
    teen:     '10대에 탄력 케어라니, 나중에 진짜 감사하게 될 거야',
    twenties: '20대부터 탄력 관리 시작하면 30대가 완전히 달라져',
    thirties: '30대는 지금이 탄력 케어 골든타임이야, 지금 시작해',
    forties:  '40대는 집중 리프팅 케어가 필요한 시점이야',
  },
};

const KEY_INGREDIENTS: Record<ResultTypeKey, Record<AgeGroup, string[]>> = {
  속건조유목민: {
    teen:     ['히알루론산', '세라마이드', '알로에베라'],
    twenties: ['히알루론산', '판테놀', '글리세린'],
    thirties: ['히알루론산', '펩타이드', '나이아신아마이드'],
    forties:  ['히알루론산', '콜라겐', '스쿠알란'],
  },
  번들폭주형: {
    teen:     ['살리실산', '티트리', '나이아신아마이드'],
    twenties: ['BHA', 'AHA', '나이아신아마이드'],
    thirties: ['나이아신아마이드', '레티놀', 'AHA'],
    forties:  ['나이아신아마이드', '레티놀', '펩타이드'],
  },
  민감폭발형: {
    teen:     ['센텔라', '판테놀', '알로에베라'],
    twenties: ['센텔라', '마데카소사이드', '베타글루칸'],
    thirties: ['센텔라', '펩타이드', '아줄렌'],
    forties:  ['센텔라', '세라마이드', '스쿠알란'],
  },
  장벽붕괴형: {
    teen:     ['세라마이드', '판테놀', '마데카소사이드'],
    twenties: ['세라마이드', '콜레스테롤', '베타글루칸'],
    thirties: ['세라마이드', '펩타이드', '나이아신아마이드'],
    forties:  ['세라마이드', '레티놀', '스쿠알란'],
  },
  수분중독형: {
    teen:     ['히알루론산', '글리세린', '알란토인'],
    twenties: ['히알루론산', '판테놀', '폴리글루타민산'],
    thirties: ['히알루론산', '펩타이드', '마린콜라겐'],
    forties:  ['히알루론산', '콜라겐', '스쿠알란'],
  },
  탄력저하형: {
    teen:     ['나이아신아마이드', '비타민C', '펩타이드'],
    twenties: ['레티놀', '비타민C', '펩타이드'],
    thirties: ['레티놀', '콜라겐', 'EGF'],
    forties:  ['레티놀', '콜라겐', '엘라스틴'],
  },
};

/* ═══════════════════════════════════════════════════════════════
   Component
   ═══════════════════════════════════════════════════════════════ */

type PageState = 'intro' | 'quiz' | 'analyzing' | 'result';

export default function DiscoverPage() {
  const [pageState, setPageState] = useState<PageState>('intro');
  const [fading, setFading] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(8).fill(null));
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
      const saved = localStorage.getItem('klow-explore-result');
      if (saved && !RESULT_COPY[saved as ResultTypeKey]) {
        localStorage.removeItem('klow-explore-result');
      }
    } catch { /* noop */ }
  }, []);

  // Auto-transition from analyzing → result
  useEffect(() => {
    if (pageState === 'analyzing') {
      const t = setTimeout(() => fadeToState('result'), 4500);
      return () => clearTimeout(t);
    }
  }, [pageState]);

  /* ── Helpers ───────────────────────────────── */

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
      } else {
        if (opt.score) {
          Object.entries(opt.score).forEach(([k, v]) => {
            scores[k] = (scores[k] || 0) + v;
          });
        }
      }
    });

    const type = getResultType(scores);
    setResultType(type);
    setCrosssellKeys(cs.filter(Boolean));
    try { localStorage.setItem('klow-explore-result', type); } catch { /* noop */ }
    fadeToState('analyzing');
  };

  const resetAll = () => {
    setAnswers(Array(8).fill(null));
    setCurrentQ(0);
    setResultType(null);
    setCrosssellKeys([]);
    setSlideDir('next');
    setQKey(0);
    fadeToState('intro');
  };

  const skipToResult = () => {
    try {
      const saved = localStorage.getItem('klow-explore-result') as ResultTypeKey | null;
      if (saved && RESULT_COPY[saved]) {
        setResultType(saved);
        fadeToState('result');
      }
    } catch { /* noop */ }
  };

  const result = resultType ? RESULT_COPY[resultType] : null;
  const q = QUESTIONS[currentQ];
  const selected = answers[currentQ];

  /* ═══════════════════════════════════════════════════════════
     STATE 1: INTRO
     ═══════════════════════════════════════════════════════════ */

  const renderIntro = () => (
    <div style={{ paddingBottom: 100 }}>
      {/* Top nav */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px 0' }}>
        <span style={{ fontSize: 20, fontWeight: 700, color: '#1a1a1a' }}>탐색</span>
        <div
          style={{
            background: '#f0f7f3',
            border: '1px solid #c8e4d8',
            borderRadius: 9999,
            padding: '6px 12px',
            fontSize: 12,
            color: '#3d7a5f',
          }}
        >
          ME · MY SKIN{resultType ? ` · ${RESULT_COPY[resultType].name}` : ''}
        </div>
      </div>

      {/* Scan animation container */}
      <div style={{ width: 240, height: 240, position: 'relative', margin: '48px auto 0' }}>
        {/* Lottie face scan */}
        <Lottie
          animationData={faceScanAnimation}
          loop={true}
          autoplay={true}
          style={{
            width: '100%',
            height: '100%',
            filter: 'hue-rotate(140deg) saturate(0.8)',
          }}
        />

        {/* Floating tags */}
        {FLOAT_TAGS.map((tag, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              ...tag.pos,
              background: 'white',
              border: '1px solid #c8e4d8',
              borderRadius: 9999,
              padding: '5px 12px',
              fontSize: 11,
              color: '#3d7a5f',
              fontWeight: 600,
              whiteSpace: 'nowrap',
              opacity: 0,
              animation: `tagAppear 400ms ease-out ${tag.appearDelay}s both, tagFloat ${tag.floatDur}s ease-in-out ${tag.appearDelay + 0.4 + tag.floatDelay}s infinite`,
            }}
          >
            {tag.text}
          </div>
        ))}
      </div>

      {/* Text */}
      <div style={{ marginTop: 44, textAlign: 'center', padding: '0 28px' }}>
        <div
          style={{
            fontSize: 11,
            color: '#3d7a5f',
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: 8,
            opacity: 0,
            animation: 'fadeUp8 500ms ease-out 4s forwards',
          }}
        >
          AI 피부 분석
        </div>
        <div
          style={{
            fontSize: 26,
            fontFamily: PF,
            fontWeight: 700,
            color: '#1a1a1a',
            lineHeight: 1.35,
            marginBottom: 8,
            opacity: 0,
            animation: 'fadeUp16 600ms ease-out 4.2s forwards',
          }}
        >
          지금 내 피부 상태,
          <br />
          정확하게 알고 싶지 않아?
        </div>
        <div
          style={{
            fontSize: 13,
            color: '#6b6b6b',
            lineHeight: 1.6,
            opacity: 0,
            animation: 'fadeUp8 500ms ease-out 4.5s forwards',
          }}
        >
          7가지 상황으로 딱 짚어드릴게요
        </div>
      </div>

      {/* CTA */}
      <div style={{ marginTop: 32, padding: '0 24px' }}>
        <button
          onClick={() => fadeToState('quiz')}
          style={{
            width: '100%',
            height: 56,
            borderRadius: 9999,
            background: '#1a1a1a',
            color: 'white',
            fontSize: 16,
            fontWeight: 700,
            border: 'none',
            cursor: 'pointer',
            opacity: 0,
            animation: 'fadeUp16 500ms ease-out 4.8s forwards, ctaPulse 2.2s ease-out 6s infinite',
          }}
        >
          내 피부 알아보기 →
        </button>
      </div>

      {/* Skip link */}
      <div
        style={{
          marginTop: 64,
          textAlign: 'center',
          opacity: 0,
          animation: 'fadeIn 400ms ease-out 5.2s forwards',
        }}
      >
        <button
          onClick={skipToResult}
          style={{
            fontSize: 12,
            color: '#9a9a9a',
            textDecoration: 'underline',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          이미 분석했어요
        </button>
      </div>
    </div>
  );

  /* ═══════════════════════════════════════════════════════════
     STATE 2: QUIZ
     ═══════════════════════════════════════════════════════════ */

  const renderQuiz = () => (
    <div style={{ paddingBottom: 180 }}>
      {/* Header */}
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
          background: '#f9f9f7',
          borderBottom: '1px solid #e8e4de',
        }}
      >
        <button
          onClick={goBack}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13 4l-6 6 6 6" />
          </svg>
        </button>
        <div style={{ width: 200, height: 3, background: '#e8e4de', borderRadius: 9999, position: 'relative' }}>
          <div
            style={{
              width: `${((currentQ + 1) / 8) * 100}%`,
              height: '100%',
              background: '#3d7a5f',
              borderRadius: 9999,
              transition: 'width 400ms ease',
            }}
          />
        </div>
        <span style={{ fontSize: 12, color: '#9a9a9a', fontWeight: 500 }}>
          Q{currentQ + 1} / 8
        </span>
      </div>

      {/* Question area */}
      <div
        key={`q-${qKey}`}
        style={{
          padding: '36px 24px 0',
          animation: `${slideDir === 'next' ? 'slideInRight' : 'slideInLeft'} 220ms ease-out`,
        }}
      >
        <div
          style={{
            fontSize: 11,
            color: '#9a9a9a',
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: 8,
          }}
        >
          {q.label}
        </div>
        <div
          style={{
            fontSize: 22,
            fontFamily: PF,
            fontWeight: 700,
            color: '#1a1a1a',
            lineHeight: 1.35,
            marginBottom: 32,
          }}
        >
          {q.question}
        </div>

        {/* Options */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {q.options.map((opt, i) => {
            const isSel = selected === i;
            return (
              <button
                key={`${currentQ}-${i}-${isSel}`}
                onClick={() => selectAnswer(i)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  padding: '16px 20px',
                  background: isSel ? '#f0f7f3' : 'white',
                  border: isSel ? '2px solid #3d7a5f' : '1.5px solid #e8e4de',
                  borderRadius: 18,
                  cursor: 'pointer',
                  position: 'relative',
                  transition: 'all 150ms ease',
                  textAlign: 'left',
                  width: '100%',
                  animation: isSel ? 'selectBounce 250ms ease' : 'none',
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    background: isSel ? '#e8f4ee' : '#f9f9f7',
                    borderRadius: 14,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 24,
                    transition: 'background 150ms',
                    flexShrink: 0,
                  }}
                >
                  {opt.emoji}
                </div>
                <span style={{ fontSize: 15, fontWeight: 500, color: '#1a1a1a', lineHeight: 1.4, flex: 1 }}>
                  {opt.text}
                </span>
                {isSel && (
                  <div
                    style={{
                      width: 22,
                      height: 22,
                      background: '#3d7a5f',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: 11,
                      position: 'absolute',
                      right: 16,
                    }}
                  >
                    ✓
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Fixed CTA */}
      <div
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          margin: '0 auto',
          maxWidth: 480,
          background: '#f9f9f7',
          padding: '16px 24px 100px',
          borderTop: '1px solid #e8e4de',
          zIndex: 20,
        }}
      >
        <button
          disabled={selected === null}
          onClick={currentQ === 7 ? submitQuiz : goNext}
          style={{
            width: '100%',
            height: 54,
            borderRadius: 9999,
            background: selected !== null ? '#1a1a1a' : '#e8e4de',
            color: selected !== null ? 'white' : '#9a9a9a',
            fontSize: 16,
            fontWeight: selected !== null ? 700 : 600,
            border: 'none',
            cursor: selected !== null ? 'pointer' : 'default',
            pointerEvents: selected === null ? 'none' : 'auto',
          }}
        >
          {selected === null ? '선택해주세요' : currentQ === 7 ? '결과 분석하기 →' : '다음 →'}
        </button>
      </div>
    </div>
  );

  /* ═══════════════════════════════════════════════════════════
     STATE 3: ANALYZING
     ═══════════════════════════════════════════════════════════ */

  const renderAnalyzing = () => (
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
      {/* Lottie face scan (smaller) */}
      <div style={{ width: 180, height: 180, position: 'relative' }}>
        <Lottie
          animationData={faceScanAnimation}
          loop={true}
          autoplay={true}
          style={{
            width: '100%',
            height: '100%',
            filter: 'hue-rotate(140deg) saturate(0.8)',
          }}
        />
      </div>

      {/* Cycling text */}
      <div style={{ position: 'relative', marginTop: 40, height: 28, width: 280 }}>
        {['피부 상태 분석 중…', '패턴 확인하는 중…', '거의 다 왔어요 ✨'].map((msg, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: '100%',
              textAlign: 'center',
              fontSize: 16,
              color: '#3d7a5f',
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

  /* ═══════════════════════════════════════════════════════════
     STATE 4: RESULT
     ═══════════════════════════════════════════════════════════ */

  const renderResult = () => {
    if (!result || !resultType) return null;

    const theme = TYPE_THEMES[resultType];
    const ageGroup: AgeGroup = klowState.ageGroup ?? 'twenties';
    const ageLabel = AGE_GROUP_LABEL[ageGroup];
    const ageHeadline = AGE_COPY[resultType][ageGroup];
    const ingredients = KEY_INGREDIENTS[resultType][ageGroup];

    const handleAddToCart = () => {
      if (!klowState.isLoggedIn) {
        setShowLoginToast(true);
        setTimeout(() => setShowLoginToast(false), 2200);
      }
    };

    return (
      <div
        style={{
          position: 'relative',
          height: '100vh',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          className="hide-scrollbar"
          style={{
            flex: 1,
            overflowY: 'auto',
            paddingBottom: '160px',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
        {/* ── Section 1: Header ── */}
        <div style={{ background: theme.bg, padding: '32px 24px 24px', textAlign: 'center' }}>
          {/* Combo tag */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              background: 'white',
              border: `1px solid ${theme.border}`,
              borderRadius: 9999,
              padding: '6px 14px',
              marginBottom: 16,
              opacity: 0,
              animation: 'fadeUp8 400ms ease-out 0.15s forwards',
            }}
          >
            <span
              style={{
                background: theme.accent,
                color: 'white',
                borderRadius: 9999,
                padding: '2px 8px',
                fontSize: 11,
                fontWeight: 700,
              }}
            >
              {ageLabel}
            </span>
            <span style={{ fontSize: 13, color: theme.accent, fontWeight: 600 }}>
              {result.name}
            </span>
          </div>

          {/* Emoji */}
          <div
            style={{
              fontSize: 64,
              marginTop: 4,
              marginBottom: 8,
              opacity: 0,
              animation: 'emojiDrop 500ms cubic-bezier(0.34,1.56,0.64,1) forwards',
            }}
          >
            {result.emoji}
          </div>

          {/* Type name large */}
          <div
            style={{
              fontSize: 32,
              fontFamily: PF,
              fontWeight: 700,
              color: '#1a1a1a',
              opacity: 0,
              animation: 'fadeUp20 500ms ease-out 0.5s forwards',
            }}
          >
            {result.name}
          </div>

          {/* Age-based subtext */}
          <div
            style={{
              fontSize: 14,
              color: theme.accent,
              fontWeight: 500,
              marginTop: 6,
              opacity: 0,
              animation: 'fadeUp8 400ms ease-out 0.7s forwards',
            }}
          >
            {ageHeadline}
          </div>
        </div>

        {/* ── Section 2: Personality card ── */}
        <div
          style={{
            margin: '20px 16px 0',
            background: 'white',
            border: '1px solid #e8e4de',
            borderRadius: 20,
            padding: 22,
            opacity: 0,
            animation: 'fadeUp24 500ms ease-out 0.9s forwards',
          }}
        >
          <div style={{ fontSize: 16, fontWeight: 700, color: '#1a1a1a', marginBottom: 12 }}>
            {result.headline}
          </div>
          <div style={{ fontSize: 14, color: '#6b6b6b', lineHeight: 1.9 }}>
            {result.copy.map((line, i) => (
              <span key={i}>
                {line}
                <br />
              </span>
            ))}
          </div>

          <div style={{ height: 1, background: '#e8e4de', margin: '16px 0' }} />

          {/* Good / Bad columns */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 16,
              alignItems: 'start',
            }}
          >
            <div style={{ width: '100%' }}>
              <div
                style={{
                  fontSize: 11,
                  color: theme.accent,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  marginBottom: 12,
                }}
              >
                ✓ 좋아요
              </div>
              <div>
                {result.good.map((item, i) => (
                  <span
                    key={i}
                    style={{
                      background: theme.light,
                      border: `1px solid ${theme.border}`,
                      borderRadius: 9999,
                      padding: '6px 12px',
                      fontSize: 12,
                      color: theme.accent,
                      fontWeight: 500,
                      display: 'inline-block',
                      whiteSpace: 'nowrap',
                      marginRight: 4,
                      marginBottom: 6,
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div style={{ width: '100%' }}>
              <div
                style={{
                  fontSize: 11,
                  color: '#9a9a9a',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  marginBottom: 12,
                }}
              >
                ✗ 피해요
              </div>
              <div>
                {result.bad.map((item, i) => (
                  <span
                    key={i}
                    style={{
                      background: '#f5f5f5',
                      border: '1px solid #e8e4de',
                      borderRadius: 9999,
                      padding: '6px 12px',
                      fontSize: 12,
                      color: '#9a9a9a',
                      fontWeight: 500,
                      display: 'inline-block',
                      whiteSpace: 'nowrap',
                      marginRight: 4,
                      marginBottom: 6,
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Section 3: Key ingredients ── */}
        <div
          style={{
            margin: '12px 16px 0',
            background: theme.light,
            border: `1px solid ${theme.border}`,
            borderRadius: 16,
            padding: 18,
            opacity: 0,
            animation: 'fadeUp24 500ms ease-out 1.1s forwards',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <span style={{ fontSize: 16 }}>🔬</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: theme.accent }}>
              지금 이 성분 찾아봐
            </span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {ingredients.map((ing, i) => (
              <span
                key={i}
                style={{
                  background: 'white',
                  border: `1.5px solid ${theme.border}`,
                  borderRadius: 9999,
                  padding: '6px 14px',
                  fontSize: 13,
                  fontWeight: 600,
                  color: theme.accent,
                }}
              >
                {ing}
              </span>
            ))}
          </div>
        </div>

        {/* ── Section 4: Star match ── */}
        <div
          style={{
            margin: '16px 16px 0',
            textAlign: 'center',
            opacity: 0,
            animation: 'fadeUp8 400ms ease-out 1.3s forwards',
          }}
        >
          <div style={{ fontSize: 11, color: '#9a9a9a', marginBottom: 12 }}>이런 피부결을 가진 스타</div>
          <div style={{ display: 'inline-flex', gap: 8, justifyContent: 'center' }}>
            {[
              { label: '남', name: result.star.male },
              { label: '여', name: result.star.female },
            ].map((s, i) => (
              <div
                key={i}
                style={{
                  background: 'white',
                  border: `1px solid ${theme.border}`,
                  borderRadius: 9999,
                  padding: '10px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <div
                  style={{
                    width: 20,
                    height: 20,
                    background: theme.accent,
                    borderRadius: '50%',
                    color: 'white',
                    fontSize: 10,
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {s.label}
                </div>
                <span style={{ fontSize: 14, color: '#1a1a1a', fontWeight: 600 }}>{s.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Section 5: Video section (unchanged) ── */}
        <div style={{ marginTop: 24, opacity: 0, animation: 'fadeUp24 500ms ease-out 1.6s forwards' }}>
          <div style={{ padding: '0 16px', marginBottom: 12 }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#1a1a1a' }}>같은 타입이 실제로 쓰는 루틴</div>
            <div style={{ fontSize: 12, color: '#9a9a9a', marginTop: 2 }}>실제 K-뷰티 인플루언서 영상</div>
          </div>
          <div className="no-scrollbar" style={{ display: 'flex', gap: 12, overflowX: 'auto', padding: '0 16px' }}>
            {result.videos.map((video, i) => (
              <div
                key={i}
                style={{
                  width: 200,
                  flexShrink: 0,
                  background: 'white',
                  border: '1px solid #e8e4de',
                  borderRadius: 18,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: 240,
                    background: result.videoGradient,
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      background: 'rgba(255,255,255,0.9)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="#1a1a1a">
                      <path d="M5 2.5l10 6.5-10 6.5z" />
                    </svg>
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      top: 8,
                      left: 8,
                      background: 'rgba(0,0,0,0.6)',
                      borderRadius: 9999,
                      padding: '4px 8px',
                      fontSize: 11,
                      color: 'white',
                    }}
                  >
                    {video.country}
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 8,
                      right: 8,
                      background: 'rgba(0,0,0,0.6)',
                      borderRadius: 9999,
                      padding: '4px 8px',
                      fontSize: 11,
                      color: 'white',
                    }}
                  >
                    {video.duration}
                  </div>
                </div>
                <div style={{ padding: 12 }}>
                  <div style={{ fontSize: 13, color: '#1a1a1a', fontWeight: 600 }}>{video.influencer}</div>
                  <div
                    style={{
                      fontSize: 12,
                      color: '#6b6b6b',
                      marginTop: 4,
                      lineHeight: 1.4,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {video.caption}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Section 6: Product section (redesigned) ── */}
        <div style={{ marginTop: 24, opacity: 0, animation: 'fadeUp24 500ms ease-out 1.9s forwards' }}>
          <div style={{ padding: '0 16px', marginBottom: 12 }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#1a1a1a' }}>{result.name} 추천 제품</div>
            <div style={{ fontSize: 12, color: theme.accent, marginTop: 2 }}>
              {ageLabel} 피부에 맞는 성분으로 골랐어요
            </div>
          </div>
          <div className="no-scrollbar" style={{ display: 'flex', gap: 12, overflowX: 'auto', padding: '0 16px' }}>
            {result.products.map((prod, i) => (
              <div
                key={i}
                style={{
                  width: 160,
                  flexShrink: 0,
                  background: 'white',
                  border: '1px solid #e8e4de',
                  borderRadius: 18,
                  overflow: 'hidden',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    height: 160,
                    background: theme.light,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 56,
                    position: 'relative',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      top: 8,
                      left: 8,
                      background: theme.accent,
                      color: 'white',
                      borderRadius: 6,
                      padding: '3px 8px',
                      fontSize: 11,
                      fontWeight: 700,
                    }}
                  >
                    {prod.discount}
                  </div>
                  {prod.emoji}
                </div>
                <div style={{ padding: 12 }}>
                  <div
                    style={{
                      fontSize: 10,
                      color: '#9a9a9a',
                      fontWeight: 500,
                      marginBottom: 4,
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {prod.brand}
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      color: '#1a1a1a',
                      fontWeight: 600,
                      lineHeight: 1.3,
                      marginBottom: 8,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {prod.name}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: 10 }}>
                    <span style={{ fontSize: 15, color: '#1a1a1a', fontWeight: 700 }}>{prod.price}</span>
                    <span
                      style={{
                        fontSize: 11,
                        color: '#9a9a9a',
                        textDecoration: 'line-through',
                        marginLeft: 4,
                      }}
                    >
                      {prod.original}
                    </span>
                  </div>
                  <button
                    onClick={handleAddToCart}
                    style={{
                      width: '100%',
                      height: 32,
                      borderRadius: 9999,
                      background: theme.accent,
                      color: 'white',
                      fontSize: 12,
                      fontWeight: 700,
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    담기 +
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Section 7: Crosssell ── */}
        {crosssellKeys.length > 0 && (
          <div style={{ marginTop: 24, padding: '0 16px' }}>
            {crosssellKeys.map((key) => {
              const cs = CROSSSELL_COPY[key];
              const prods = CROSSSELL_PRODUCTS[key];
              if (!cs) return null;
              return (
                <div
                  key={key}
                  style={{
                    background: theme.light,
                    border: `1px solid ${theme.border}`,
                    borderRadius: 16,
                    padding: '16px 18px',
                    marginBottom: 12,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 20 }}>{cs.emoji}</span>
                    <span style={{ fontSize: 14, color: theme.accent, fontWeight: 600 }}>{cs.title}</span>
                  </div>
                  <div style={{ fontSize: 12, color: '#6b6b6b', marginTop: 4 }}>{cs.sub}</div>
                  {prods && (
                    <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                      {prods.map((p, i) => (
                        <div
                          key={i}
                          style={{
                            flex: 1,
                            background: 'white',
                            border: `1px solid ${theme.border}`,
                            borderRadius: 12,
                            padding: 10,
                            textAlign: 'center',
                          }}
                        >
                          <div style={{ fontSize: 28, marginBottom: 4 }}>{p.emoji}</div>
                          <div style={{ fontSize: 10, color: '#9a9a9a', marginBottom: 2 }}>{p.brand}</div>
                          <div style={{ fontSize: 11, color: '#1a1a1a', fontWeight: 600, lineHeight: 1.3 }}>{p.name}</div>
                          <div style={{ fontSize: 12, color: theme.accent, fontWeight: 700, marginTop: 4 }}>{p.price}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ── Login toast ── */}
        {showLoginToast && (
          <div
            style={{
              position: 'fixed',
              bottom: 210,
              left: '50%',
              transform: 'translateX(-50%)',
              background: '#1a1a1a',
              color: 'white',
              padding: '12px 20px',
              borderRadius: 9999,
              fontSize: 13,
              fontWeight: 600,
              zIndex: 100,
              whiteSpace: 'nowrap',
              boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
            }}
          >
            로그인하고 장바구니에 담아보세요
          </div>
        )}

        </div>
        {/* ── Save success toast ── */}
        {showSaveToast && (
          <div
            style={{
              position: 'fixed',
              bottom: 100,
              left: '50%',
              transform: 'translateX(-50%)',
              background: '#1a1a1a',
              color: 'white',
              borderRadius: 12,
              padding: '12px 20px',
              fontSize: 13,
              fontWeight: 500,
              zIndex: 100,
              maxWidth: 'calc(100% - 32px)',
              boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
            }}
          >
            ✦ 프로필에 저장됐어요! 맞춤 추천이 더 정확해질 거예요
          </div>
        )}

        {/* ── Save sheet modal (not logged in) ── */}
        {showSaveSheet && (
          <>
            <div
              onClick={() => setShowSaveSheet(false)}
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
              {/* Close button */}
              <button
                onClick={() => setShowSaveSheet(false)}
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
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#9a9a9a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 5l10 10M15 5l-10 10" />
                </svg>
              </button>

              {/* Icon */}
              <div style={{ textAlign: 'center', marginBottom: 16 }}>
                <div style={{ fontSize: 32, color: theme.accent, lineHeight: 1 }}>✦</div>
              </div>

              {/* Title */}
              <div
                style={{
                  textAlign: 'center',
                  fontSize: 20,
                  fontFamily: PF,
                  fontWeight: 700,
                  color: '#1a1a1a',
                  marginBottom: 8,
                }}
              >
                저장하면 뭐가 달라지나요?
              </div>

              {/* Benefits list */}
              <div style={{ marginTop: 16, marginBottom: 24 }}>
                {[
                  { icon: '🎯', text: '내 피부 타입 기반 맞춤 제품만 보여줘요' },
                  { icon: '📊', text: '구매 기록으로 루틴이 점점 정교해져요' },
                  { icon: '🔔', text: '내 피부 타입에 새 제품 입고 시 알림 받아요' },
                  { icon: '💰', text: '타입별 할인 쿠폰을 먼저 받을 수 있어요' },
                ].map((item, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      marginBottom: 12,
                    }}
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

              {/* Divider */}
              <div style={{ height: 1, background: '#e8e4de', margin: '20px 0' }} />

              {/* Buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <button
                  onClick={() => {
                    updateKlowState({
                      isLoggedIn: true,
                      quizCompleted: true,
                      skinType: resultType,
                    });
                    setShowSaveSheet(false);
                    setShowSaveToast(true);
                    setTimeout(() => setShowSaveToast(false), 2500);
                  }}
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
                  onClick={() => {
                    updateKlowState({
                      isLoggedIn: true,
                      quizCompleted: true,
                      skinType: resultType,
                    });
                    setShowSaveSheet(false);
                    setShowSaveToast(true);
                    setTimeout(() => setShowSaveToast(false), 2500);
                  }}
                  style={{
                    width: '100%',
                    height: 52,
                    borderRadius: 9999,
                    background: 'white',
                    color: '#1a1a1a',
                    fontSize: 15,
                    fontWeight: 500,
                    border: '1.5px solid #e8e4de',
                    cursor: 'pointer',
                  }}
                >
                  로그인하기
                </button>
              </div>
            </div>
          </>
        )}

        {/* ── Fixed CTA ── */}
        <div
          style={{
            position: 'fixed',
            bottom: '70px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '100%',
            maxWidth: '390px',
            backgroundColor: 'transparent',
            border: 'none',
            padding: '0 24px',
            zIndex: 50,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <button
            onClick={() => {
              if (klowState.isLoggedIn) {
                updateKlowState({
                  quizCompleted: true,
                  skinType: resultType,
                });
                setShowSaveToast(true);
                setTimeout(() => setShowSaveToast(false), 2500);
              } else {
                setShowSaveSheet(true);
              }
            }}
            style={{
              width: '100%',
              height: '54px',
              borderRadius: '9999px',
              background: `linear-gradient(135deg, ${theme.accent} 0%, ${theme.accent} 100%)`,
              color: 'white',
              fontSize: '15px',
              fontWeight: 700,
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 -2px 20px rgba(0,0,0,0.12), 0 8px 32px rgba(0,0,0,0.18)',
              transform: 'translateY(0px)',
              transition: 'all 200ms ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = `0 12px 28px ${theme.accent}66, 0 4px 12px ${theme.accent}44`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0px)';
              e.currentTarget.style.boxShadow = '0 -2px 20px rgba(0,0,0,0.12), 0 8px 32px rgba(0,0,0,0.18)';
            }}
          >
            ✦ 내 프로필에 저장하기
          </button>

          <button
            onClick={resetAll}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '12px',
              color: '#9a9a9a',
              textDecoration: 'underline',
              cursor: 'pointer',
              padding: '4px 0',
            }}
          >
            다시 분석하기
          </button>
        </div>
      </div>
    );
  };

  /* ═══════════════════════════════════════════════════════════
     RENDER
     ═══════════════════════════════════════════════════════════ */

  return (
    <main className="max-w-[480px] mx-auto min-h-screen relative shadow-[0_0_40px_rgba(0,0,0,0.04)] overflow-x-hidden" style={{ background: '#f9f9f7', fontFamily: "'Inter', 'Pretendard Variable', Pretendard, sans-serif" }}>
      <div style={{ opacity: fading ? 0 : 1, transition: 'opacity 300ms ease' }}>
        {pageState === 'intro' && renderIntro()}
        {pageState === 'quiz' && renderQuiz()}
        {pageState === 'analyzing' && renderAnalyzing()}
        {pageState === 'result' && renderResult()}
      </div>
    </main>
  );
}
