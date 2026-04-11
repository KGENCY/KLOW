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
import { useT } from '@/lib/i18n';
import { useAppStore } from '@/store/useAppStore';
import { Icon, iconForEmoji, RESULT_TYPE_ICON } from './Icon';
import SaveSheet from './SaveSheet';

type Props = {
  resultType: ResultTypeKey;
  ageGroup: AgeGroup;
  crosssellKeys: string[];
  isLoggedIn: boolean;
  showLoginToast: boolean;
  showSaveSheet: boolean;
  showSaveToast: boolean;
  onAddToCart: (productId: string) => void;
  onBuyNow: (productId: string) => void;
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
  onBuyNow,
  onSaveClick,
  onSaveConfirm,
  onSaveSheetClose,
  onReset,
}: Props) {
  const t = useT();
  const result = RESULT_COPY[resultType];
  const theme = TYPE_THEMES[resultType];
  const ageLabel = t(AGE_GROUP_LABEL[ageGroup]);
  const ageHeadline = t(AGE_COPY[resultType][ageGroup]);
  const ingredients = KEY_INGREDIENTS[resultType][ageGroup];

  const wishlist = useAppStore((s) => s.wishlist);
  const toggleWishlist = useAppStore((s) => s.toggleWishlist);

  if (!result) return null;

  const HeartButton = ({ productId }: { productId: string }) => {
    const active = wishlist.includes(productId);
    return (
      <button
        onClick={(e) => {
          e.stopPropagation();
          toggleWishlist(productId);
        }}
        aria-label="Wishlist"
        style={{
          width: 36,
          height: 36,
          flexShrink: 0,
          borderRadius: 9999,
          border: `1px solid ${active ? '#7C3AED' : '#EFEAF7'}`,
          background: active ? '#F3EEFF' : '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'all 150ms ease',
        }}
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill={active ? '#7C3AED' : 'none'}
          stroke={active ? '#7C3AED' : '#8A80A5'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </button>
    );
  };

  const BuyButton = ({ productId }: { productId: string }) => (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onBuyNow(productId);
      }}
      style={{
        flex: 1,
        height: 36,
        borderRadius: 9999,
        background: '#7C3AED',
        color: 'white',
        fontSize: 12,
        fontWeight: 700,
        border: 'none',
        cursor: 'pointer',
        letterSpacing: '-0.01em',
      }}
    >
      {t({ ko: '구매하기', en: 'Buy now' })}
    </button>
  );

  return (
    <div
      style={{
        position: 'relative',
        height: '100vh',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        background: '#FFFFFF',
      }}
    >
      <div
        className="hide-scrollbar"
        style={{ flex: 1, overflowY: 'auto', paddingBottom: '160px' }}
      >
        {/* Header */}
        <div style={{ background: theme.bg, padding: '36px 24px 28px', textAlign: 'center' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              background: 'white',
              border: `1px solid ${theme.border}`,
              borderRadius: 9999,
              padding: '6px 14px',
              marginBottom: 18,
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
                letterSpacing: '-0.01em',
              }}
            >
              {ageLabel}
            </span>
            <span
              style={{
                fontSize: 13,
                color: theme.accent,
                fontWeight: 700,
                letterSpacing: '-0.01em',
              }}
            >
              {t(result.name)}
            </span>
          </div>

          <div
            style={{
              width: 92,
              height: 92,
              margin: '4px auto 14px',
              borderRadius: '50%',
              background: '#FFFFFF',
              border: `1px solid ${theme.border}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 10px 24px rgba(124,58,237,0.10)',
              opacity: 0,
              animation: 'emojiDrop 500ms cubic-bezier(0.34,1.56,0.64,1) forwards',
            }}
          >
            <Icon
              name={RESULT_TYPE_ICON[resultType]}
              size={48}
              color={theme.accent}
              strokeWidth={1.7}
            />
          </div>

          <div
            style={{
              fontSize: 26,
              fontWeight: 800,
              color: '#1A1A1A',
              letterSpacing: '-0.02em',
              opacity: 0,
              animation: 'fadeUp20 500ms ease-out 0.5s forwards',
            }}
          >
            {t(result.name)}
          </div>

          <div
            style={{
              fontSize: 13,
              color: theme.accent,
              fontWeight: 600,
              marginTop: 8,
              opacity: 0,
              animation: 'fadeUp8 400ms ease-out 0.7s forwards',
              letterSpacing: '-0.01em',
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
            border: '1px solid #F1ECFA',
            borderRadius: 20,
            padding: 22,
            opacity: 0,
            animation: 'fadeUp24 500ms ease-out 0.9s forwards',
          }}
        >
          <div
            style={{
              fontSize: 16,
              fontWeight: 800,
              color: '#1a1a1a',
              marginBottom: 14,
              letterSpacing: '-0.015em',
            }}
          >
            {t(result.headline)}
          </div>
          <div style={{ fontSize: 13.5, color: '#5B5566', lineHeight: 1.85 }}>
            {result.copy.map((line, i) => (
              <span key={i}>
                {t(line)}
                <br />
              </span>
            ))}
          </div>

          <div style={{ height: 1, background: '#F1ECFA', margin: '18px 0' }} />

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
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: 11,
                  color: theme.accent,
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: 12,
                }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={theme.accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l5 5L20 7" />
                </svg>
                {t({ ko: '좋아요', en: 'Loves' })}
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
                      fontWeight: 600,
                      display: 'inline-block',
                      whiteSpace: 'nowrap',
                      marginRight: 4,
                      marginBottom: 6,
                    }}
                  >
                    {t(item)}
                  </span>
                ))}
              </div>
            </div>
            <div style={{ width: '100%' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: 11,
                  color: '#9B93AE',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: 12,
                }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9B93AE" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
                {t({ ko: '피해요', en: 'Avoid' })}
              </div>
              <div>
                {result.bad.map((item, i) => (
                  <span
                    key={i}
                    style={{
                      background: '#F7F5FB',
                      border: '1px solid #EFEAF7',
                      borderRadius: 9999,
                      padding: '6px 12px',
                      fontSize: 12,
                      color: '#8A80A5',
                      fontWeight: 600,
                      display: 'inline-block',
                      whiteSpace: 'nowrap',
                      marginRight: 4,
                      marginBottom: 6,
                    }}
                  >
                    {t(item)}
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
            <Icon name="spark" size={14} color={theme.accent} strokeWidth={2} />
            <span
              style={{
                fontSize: 12,
                fontWeight: 800,
                color: theme.accent,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              {t({ ko: '지금 찾아봐야 할 성분', en: 'Look for these ingredients' })}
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
                  fontWeight: 700,
                  color: theme.accent,
                  letterSpacing: '-0.01em',
                }}
              >
                {t(ing)}
              </span>
            ))}
          </div>
        </div>

        {/* Star match */}
        <div
          style={{
            margin: '20px 16px 0',
            textAlign: 'center',
            opacity: 0,
            animation: 'fadeUp8 400ms ease-out 1.3s forwards',
          }}
        >
          <div
            style={{
              fontSize: 11,
              color: '#9B93AE',
              marginBottom: 12,
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            {t({ ko: '이런 피부결을 가진 스타', en: 'Stars with this skin' })}
          </div>
          <div style={{ display: 'inline-flex', gap: 8, justifyContent: 'center' }}>
            {[
              { label: { ko: '남', en: 'M' } as const, name: result.star.male },
              { label: { ko: '여', en: 'F' } as const, name: result.star.female },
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
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {t(s.label)}
                </div>
                <span style={{ fontSize: 14, color: '#1a1a1a', fontWeight: 700 }}>
                  {s.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Videos */}
        <div
          style={{ marginTop: 28, opacity: 0, animation: 'fadeUp24 500ms ease-out 1.6s forwards' }}
        >
          <div style={{ padding: '0 16px', marginBottom: 12 }}>
            <span
              style={{
                fontSize: 11,
                color: theme.accent,
                fontWeight: 800,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              {t({ ko: '매칭 루틴', en: 'MATCHED ROUTINES' })}
            </span>
            <div
              style={{
                fontSize: 15,
                fontWeight: 800,
                color: '#1a1a1a',
                marginTop: 2,
                letterSpacing: '-0.015em',
              }}
            >
              {t({
                ko: '같은 타입이 실제로 쓰는 루틴',
                en: 'Routines from the same skin type',
              })}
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
                  border: '1px solid #F1ECFA',
                  borderRadius: 18,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: 240,
                    background: theme.softGradient,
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
                      background: 'rgba(255,255,255,0.95)',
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
                      top: 10,
                      left: 10,
                      background: 'rgba(26,26,26,0.72)',
                      borderRadius: 9999,
                      padding: '4px 9px',
                      fontSize: 11,
                      color: 'white',
                      fontWeight: 700,
                    }}
                  >
                    {t(video.country)}
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 10,
                      right: 10,
                      background: 'rgba(26,26,26,0.72)',
                      borderRadius: 9999,
                      padding: '4px 9px',
                      fontSize: 11,
                      color: 'white',
                      fontWeight: 700,
                    }}
                  >
                    {video.duration}
                  </div>
                </div>
                <div style={{ padding: 12 }}>
                  <div style={{ fontSize: 13, color: '#1a1a1a', fontWeight: 700 }}>
                    {video.influencer}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: '#5B5566',
                      marginTop: 4,
                      lineHeight: 1.45,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {t(video.caption)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Products — creator-SHOP style grid */}
        <div
          style={{ marginTop: 32, opacity: 0, animation: 'fadeUp24 500ms ease-out 1.9s forwards' }}
        >
          <div style={{ padding: '0 16px', marginBottom: 14 }}>
            <span
              style={{
                fontSize: 11,
                color: theme.accent,
                fontWeight: 800,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              {t({ ko: '추천 제품', en: 'RECOMMENDED · SHOP' })} · {result.products.length}
            </span>
            <div
              style={{
                fontSize: 15,
                fontWeight: 800,
                color: '#1a1a1a',
                marginTop: 2,
                letterSpacing: '-0.015em',
              }}
            >
              {t({
                ko: '내 피부에 맞춘 제품이에요',
                en: 'Picked for your skin',
              })}
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, padding: '0 16px' }}>
            {result.products.map((prod) => (
              <div key={prod.id} style={{ display: 'flex', flexDirection: 'column' }}>
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    aspectRatio: '1 / 1',
                    borderRadius: 18,
                    overflow: 'hidden',
                    background: theme.softGradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      top: 10,
                      left: 10,
                      background: theme.accent,
                      color: 'white',
                      borderRadius: 6,
                      padding: '3px 8px',
                      fontSize: 11,
                      fontWeight: 800,
                      letterSpacing: '-0.01em',
                      zIndex: 1,
                    }}
                  >
                    −{prod.discount}
                  </div>
                  <Icon
                    name={iconForEmoji(prod.emoji)}
                    size={72}
                    color={theme.accent}
                    strokeWidth={1.5}
                  />
                </div>
                <p
                  style={{
                    fontSize: 10,
                    color: '#8A80A5',
                    fontWeight: 800,
                    marginTop: 10,
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                  }}
                >
                  {prod.brand}
                </p>
                <p
                  style={{
                    fontSize: 12.5,
                    color: '#1a1a1a',
                    fontWeight: 700,
                    lineHeight: 1.35,
                    marginTop: 2,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    minHeight: 32,
                  }}
                >
                  {t(prod.name)}
                </p>
                <div style={{ marginTop: 4, display: 'flex', alignItems: 'baseline', gap: 6 }}>
                  <span style={{ fontSize: 14, color: '#1a1a1a', fontWeight: 800 }}>
                    {prod.price}
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: '#B3ABC1',
                      textDecoration: 'line-through',
                      fontWeight: 600,
                    }}
                  >
                    {prod.original}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
                  <HeartButton productId={prod.id} />
                  <BuyButton productId={prod.id} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Crosssell — same card style with heart + buy */}
        {crosssellKeys.length > 0 && (
          <div style={{ marginTop: 32, padding: '0 16px' }}>
            {crosssellKeys.map((key) => {
              const cs = CROSSSELL_COPY[key];
              const prods = CROSSSELL_PRODUCTS[key];
              if (!cs) return null;
              return (
                <div key={key} style={{ marginBottom: 20 }}>
                  <div
                    style={{
                      background: theme.light,
                      border: `1px solid ${theme.border}`,
                      borderRadius: 16,
                      padding: '14px 16px',
                      marginBottom: 12,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                    }}
                  >
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 12,
                        background: '#FFFFFF',
                        border: `1px solid ${theme.border}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Icon
                        name={iconForEmoji(cs.emoji)}
                        size={22}
                        color={theme.accent}
                        strokeWidth={1.8}
                      />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: 13.5,
                          color: '#1a1a1a',
                          fontWeight: 800,
                          letterSpacing: '-0.01em',
                        }}
                      >
                        {t(cs.title)}
                      </div>
                      <div style={{ fontSize: 12, color: theme.accent, marginTop: 2, fontWeight: 600 }}>
                        {t(cs.sub)}
                      </div>
                    </div>
                  </div>
                  {prods && (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                      {prods.map((p) => (
                        <div key={p.id} style={{ display: 'flex', flexDirection: 'column' }}>
                          <div
                            style={{
                              position: 'relative',
                              width: '100%',
                              aspectRatio: '1 / 1',
                              borderRadius: 18,
                              overflow: 'hidden',
                              background: theme.softGradient,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <Icon
                              name={iconForEmoji(p.emoji)}
                              size={64}
                              color={theme.accent}
                              strokeWidth={1.5}
                            />
                          </div>
                          <p
                            style={{
                              fontSize: 10,
                              color: '#8A80A5',
                              fontWeight: 800,
                              marginTop: 10,
                              letterSpacing: '0.04em',
                              textTransform: 'uppercase',
                            }}
                          >
                            {p.brand}
                          </p>
                          <p
                            style={{
                              fontSize: 12.5,
                              color: '#1a1a1a',
                              fontWeight: 700,
                              lineHeight: 1.35,
                              marginTop: 2,
                              display: '-webkit-box',
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden',
                              minHeight: 32,
                            }}
                          >
                            {t(p.name)}
                          </p>
                          <div style={{ marginTop: 4 }}>
                            <span style={{ fontSize: 14, color: '#1a1a1a', fontWeight: 800 }}>
                              {p.price}
                            </span>
                          </div>
                          <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
                            <HeartButton productId={p.id} />
                            <BuyButton productId={p.id} />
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
            {t({
              ko: '로그인하고 장바구니에 담아보세요',
              en: 'Sign in to add to your cart',
            })}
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
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Icon name="spark" size={14} color="#FFFFFF" strokeWidth={2.2} />
            {t({
              ko: '프로필에 저장됐어요! 맞춤 추천이 더 정확해질 거예요',
              en: 'Saved to your profile — recommendations just got sharper',
            })}
          </span>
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
            background: '#7C3AED',
            color: 'white',
            fontSize: '15px',
            fontWeight: 800,
            letterSpacing: '-0.01em',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 10px 24px rgba(124,58,237,0.28)',
            transform: 'translateY(0px)',
            transition: 'all 200ms ease',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          <Icon name="spark" size={16} color="#FFFFFF" strokeWidth={2.2} />
          {t({ ko: '내 프로필에 저장하기', en: 'Save to my profile' })}
        </button>

        <button
          onClick={onReset}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '12px',
            color: '#9B93AE',
            textDecoration: 'underline',
            cursor: 'pointer',
            padding: '4px 0',
          }}
        >
          {t({ ko: '다시 분석하기', en: 'Re-analyze' })}
        </button>
      </div>
    </div>
  );
}
