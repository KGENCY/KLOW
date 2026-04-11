'use client';

import {
  RESULT_COPY,
  CROSSSELL_COPY,
  CROSSSELL_PRODUCTS,
  TYPE_THEMES,
  AGE_GROUP_LABEL,
  AGE_COPY,
  KEY_INGREDIENTS,
  type ResultTypeKey,
} from '../explore-data';
import type { AgeGroup } from '../../../lib/klowUserState';
import SaveSheet from './SaveSheet';

type Props = {
  resultType: ResultTypeKey;
  ageGroup: AgeGroup;
  crosssellKeys: string[];
  isLoggedIn: boolean;
  showLoginToast: boolean;
  showSaveSheet: boolean;
  showSaveToast: boolean;
  onAddToCart: () => void;
  onSaveClick: () => void;
  onSaveConfirm: () => void;
  onSaveSheetClose: () => void;
  onReset: () => void;
};

export default function ResultStage({
  resultType,
  ageGroup,
  crosssellKeys,
  showLoginToast,
  showSaveSheet,
  showSaveToast,
  onAddToCart,
  onSaveClick,
  onSaveConfirm,
  onSaveSheetClose,
  onReset,
}: Props) {
  const result = RESULT_COPY[resultType];
  const theme = TYPE_THEMES[resultType];
  const ageLabel = AGE_GROUP_LABEL[ageGroup];
  const ageHeadline = AGE_COPY[resultType][ageGroup];
  const ingredients = KEY_INGREDIENTS[resultType][ageGroup];

  if (!result) return null;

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
        style={{ flex: 1, overflowY: 'auto', paddingBottom: '160px' }}
      >
        {/* Header */}
        <div style={{ background: theme.bg, padding: '32px 24px 24px', textAlign: 'center' }}>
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

          <div
            style={{
              fontSize: 26,
              fontWeight: 800,
              color: '#1A1A1A',
              letterSpacing: '-0.01em',
              opacity: 0,
              animation: 'fadeUp20 500ms ease-out 0.5s forwards',
            }}
          >
            {result.name}
          </div>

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

        {/* Personality card */}
        <div
          style={{
            margin: '20px 16px 0',
            background: 'white',
            border: '1px solid #EEEEEE',
            borderRadius: 20,
            padding: 22,
            opacity: 0,
            animation: 'fadeUp24 500ms ease-out 0.9s forwards',
          }}
        >
          <div style={{ fontSize: 16, fontWeight: 700, color: '#1a1a1a', marginBottom: 12 }}>
            {result.headline}
          </div>
          <div style={{ fontSize: 14, color: '#666666', lineHeight: 1.9 }}>
            {result.copy.map((line, i) => (
              <span key={i}>
                {line}
                <br />
              </span>
            ))}
          </div>

          <div style={{ height: 1, background: '#EEEEEE', margin: '16px 0' }} />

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
                  color: '#999999',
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
                      border: '1px solid #EEEEEE',
                      borderRadius: 9999,
                      padding: '6px 12px',
                      fontSize: 12,
                      color: '#999999',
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

        {/* Key ingredients */}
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

        {/* Star match */}
        <div
          style={{
            margin: '16px 16px 0',
            textAlign: 'center',
            opacity: 0,
            animation: 'fadeUp8 400ms ease-out 1.3s forwards',
          }}
        >
          <div style={{ fontSize: 11, color: '#999999', marginBottom: 12 }}>
            이런 피부결을 가진 스타
          </div>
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
                <span style={{ fontSize: 14, color: '#1a1a1a', fontWeight: 600 }}>
                  {s.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Videos */}
        <div
          style={{ marginTop: 24, opacity: 0, animation: 'fadeUp24 500ms ease-out 1.6s forwards' }}
        >
          <div style={{ padding: '0 16px', marginBottom: 12 }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#1a1a1a' }}>
              같은 타입이 실제로 쓰는 루틴
            </div>
            <div style={{ fontSize: 12, color: '#999999', marginTop: 2 }}>
              실제 K-뷰티 인플루언서 영상
            </div>
          </div>
          <div
            className="no-scrollbar"
            style={{ display: 'flex', gap: 12, overflowX: 'auto', padding: '0 16px' }}
          >
            {result.videos.map((video, i) => (
              <div
                key={i}
                style={{
                  width: 200,
                  flexShrink: 0,
                  background: 'white',
                  border: '1px solid #EEEEEE',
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
                  <div style={{ fontSize: 13, color: '#1a1a1a', fontWeight: 600 }}>
                    {video.influencer}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: '#666666',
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

        {/* Products */}
        <div
          style={{ marginTop: 24, opacity: 0, animation: 'fadeUp24 500ms ease-out 1.9s forwards' }}
        >
          <div style={{ padding: '0 16px', marginBottom: 12 }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#1a1a1a' }}>
              {result.name} 추천 제품
            </div>
            <div style={{ fontSize: 12, color: theme.accent, marginTop: 2 }}>
              {ageLabel} 피부에 맞는 성분으로 골랐어요
            </div>
          </div>
          <div
            className="no-scrollbar"
            style={{ display: 'flex', gap: 12, overflowX: 'auto', padding: '0 16px' }}
          >
            {result.products.map((prod, i) => (
              <div
                key={i}
                style={{
                  width: 160,
                  flexShrink: 0,
                  background: 'white',
                  border: '1px solid #EEEEEE',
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
                      color: '#999999',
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
                  <div
                    style={{ display: 'flex', alignItems: 'center', marginBottom: 10 }}
                  >
                    <span style={{ fontSize: 15, color: '#1a1a1a', fontWeight: 700 }}>
                      {prod.price}
                    </span>
                    <span
                      style={{
                        fontSize: 11,
                        color: '#999999',
                        textDecoration: 'line-through',
                        marginLeft: 4,
                      }}
                    >
                      {prod.original}
                    </span>
                  </div>
                  <button
                    onClick={onAddToCart}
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

        {/* Crosssell */}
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
                    <span style={{ fontSize: 14, color: theme.accent, fontWeight: 600 }}>
                      {cs.title}
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: '#666666', marginTop: 4 }}>{cs.sub}</div>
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
                          <div style={{ fontSize: 10, color: '#999999', marginBottom: 2 }}>
                            {p.brand}
                          </div>
                          <div
                            style={{
                              fontSize: 11,
                              color: '#1a1a1a',
                              fontWeight: 600,
                              lineHeight: 1.3,
                            }}
                          >
                            {p.name}
                          </div>
                          <div
                            style={{
                              fontSize: 12,
                              color: theme.accent,
                              fontWeight: 700,
                              marginTop: 4,
                            }}
                          >
                            {p.price}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Login toast */}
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

      {/* Save success toast */}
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

      {/* Save sheet */}
      {showSaveSheet && (
        <SaveSheet
          theme={theme}
          onClose={onSaveSheetClose}
          onConfirm={onSaveConfirm}
        />
      )}

      {/* Fixed CTA */}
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
          onClick={onSaveClick}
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
            e.currentTarget.style.boxShadow =
              '0 -2px 20px rgba(0,0,0,0.12), 0 8px 32px rgba(0,0,0,0.18)';
          }}
        >
          ✦ 내 프로필에 저장하기
        </button>

        <button
          onClick={onReset}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '12px',
            color: '#999999',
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
}
