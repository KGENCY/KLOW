'use client';

import Link from 'next/link';
import { useState } from 'react';
import { RESULT_THEME, type ResultTypeKey } from '../explore-data';
import { RESULT_COPY } from '../explore-results';
import type { AgeGroup } from '../../../lib/klowUserState';
import { useT } from '@/lib/i18n';
import { useAppStore } from '@/store/useAppStore';
import { Icon, RESULT_TYPE_ICON } from './Icon';
import { getProductById, products as allProducts } from '@/data/mock';
import { PRODUCT_RECOMMENDATIONS } from '@/data/productRecommendations';

type CatFilter = 'all' | 'serum' | 'sunscreen' | 'cream';

const CAT_FILTERS: { key: CatFilter; label: { ko: string; en: string } }[] = [
  { key: 'serum', label: { ko: '세럼', en: 'Serum' } },
  { key: 'sunscreen', label: { ko: '선크림', en: 'Sunscreen' } },
  { key: 'cream', label: { ko: '크림', en: 'Cream' } },
];

// Map category filter keys to mock data categoryKey values
const CAT_KEY_MAP: Record<CatFilter, string[]> = {
  all: [],
  serum: ['serum', '니들 세럼', '진정 세럼'],
  sunscreen: ['suncream'],
  cream: ['cream', '진정 크림', '수분 크림', '시카 크림'],
};

type Props = {
  resultType: ResultTypeKey;
  ageGroup: AgeGroup;
  crosssellKeys: string[];
  isLoggedIn: boolean;
  showLoginToast: boolean;
  onAddToCart: (productId: string) => void;
  onBuyNow: (productId: string) => void;
  onReset: () => void;
};

export default function ResultStage({
  resultType,
  showLoginToast,
  onBuyNow,
  onReset,
}: Props) {
  const t = useT();
  const result = RESULT_COPY[resultType];
  const theme = RESULT_THEME;
  const recommendations = PRODUCT_RECOMMENDATIONS[resultType];
  const [catFilter, setCatFilter] = useState<CatFilter>('serum');

  const wishlist = useAppStore((s) => s.wishlist);
  const toggleWishlist = useAppStore((s) => s.toggleWishlist);

  if (!result) return null;

  // Build ranked additional products based on category filter
  const recProductIds = new Set(recommendations.map((r) => r.productId));
  const filteredExtra = allProducts
    .filter((p) => {
      if (recProductIds.has(p.id)) return false;
      if (!p.categoryKey) return false;
      const cats = CAT_KEY_MAP[catFilter];
      // Match by categoryKey or category string
      return cats.some(
        (c) =>
          p.categoryKey === c ||
          p.category.toLowerCase().includes(c.toLowerCase())
      );
    })
    .slice(0, 4);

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
          width: 40,
          height: 40,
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
          width="16"
          height="16"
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
        height: 40,
        borderRadius: 9999,
        background: '#7C3AED',
        color: 'white',
        fontSize: 13,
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
        <div style={{ background: theme.bg, padding: '32px 24px 24px', textAlign: 'center' }}>
          <div
            style={{
              width: 72,
              height: 72,
              margin: '0 auto 14px',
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
              size={38}
              color={theme.accent}
              strokeWidth={1.7}
            />
          </div>

          <div
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: '#1A1A1A',
              letterSpacing: '-0.02em',
              opacity: 0,
              animation: 'fadeUp20 500ms ease-out 0.3s forwards',
            }}
          >
            {t(result.name)}
          </div>

          <div
            style={{
              fontSize: 13,
              color: theme.accent,
              fontWeight: 600,
              marginTop: 6,
              opacity: 0,
              animation: 'fadeUp8 400ms ease-out 0.5s forwards',
              letterSpacing: '-0.01em',
            }}
          >
            {t(result.headline)}
          </div>
        </div>

        {/* Category keyword pills */}
        <div style={{ padding: '16px 16px 4px', display: 'flex', gap: 8 }}>
          {CAT_FILTERS.map((cf) => (
            <button
              key={cf.key}
              onClick={() => setCatFilter(cf.key)}
              style={{
                padding: '8px 16px',
                borderRadius: 9999,
                fontSize: 13,
                fontWeight: 700,
                border: 'none',
                cursor: 'pointer',
                transition: 'all 150ms ease',
                ...(catFilter === cf.key
                  ? { background: '#7C3AED', color: '#FFFFFF' }
                  : { background: '#F3EEFF', color: '#7C3AED', border: '1px solid #E8DEF8' }),
              }}
            >
              {t(cf.label)}
            </button>
          ))}
        </div>

        {/* Section title */}
        <div style={{ padding: '16px 16px 8px' }}>
          <span
            style={{
              fontSize: 11,
              color: theme.accent,
              fontWeight: 800,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            {t({ ko: '맞춤 추천', en: 'PERSONALIZED PICKS' })}
          </span>
          <div
            style={{
              fontSize: 16,
              fontWeight: 800,
              color: '#1a1a1a',
              marginTop: 4,
              letterSpacing: '-0.015em',
            }}
          >
            {t({
              ko: '이 제품이면 달라질 수 있어요',
              en: 'These products can make a difference',
            })}
          </div>
        </div>

        {/* Product recommendation cards — 설명.png style */}
        <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {recommendations.map((rec, idx) => {
            const product = getProductById(rec.productId);
            if (!product) return null;
            const delay = 0.7 + idx * 0.2;

            return (
              <div
                key={rec.productId}
                style={{
                  background: 'white',
                  border: '1px solid #F1ECFA',
                  borderRadius: 20,
                  overflow: 'hidden',
                  opacity: 0,
                  animation: `fadeUp24 500ms ease-out ${delay}s forwards`,
                }}
              >
                {/* Product info row — clickable to product detail */}
                <Link
                  href={`/product/${rec.productId}`}
                  style={{ display: 'flex', gap: 14, padding: '18px 18px 0', textDecoration: 'none', color: 'inherit' }}
                >
                  {/* Rank badge + image */}
                  <div style={{ position: 'relative', flexShrink: 0 }}>
                    <div
                      style={{
                        position: 'absolute',
                        top: -4,
                        left: -4,
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        background: idx === 0 ? '#7C3AED' : idx === 1 ? '#9061F9' : '#B3ABC1',
                        color: 'white',
                        fontSize: 12,
                        fontWeight: 800,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 2,
                        boxShadow: '0 2px 6px rgba(124,58,237,0.25)',
                      }}
                    >
                      {rec.rank}
                    </div>
                    <div
                      style={{
                        width: 80,
                        height: 80,
                        borderRadius: 16,
                        background: '#F8F6FB',
                        overflow: 'hidden',
                      }}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                  </div>

                  {/* Brand + Name + Price */}
                  <div style={{ flex: 1, minWidth: 0, paddingTop: 2 }}>
                    <div style={{ fontSize: 10, color: '#8A80A5', fontWeight: 800, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                      {product.brand}
                    </div>
                    <div
                      style={{
                        fontSize: 14,
                        color: '#1a1a1a',
                        fontWeight: 700,
                        lineHeight: 1.35,
                        marginTop: 3,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {product.name}
                    </div>
                    <div style={{ marginTop: 6, display: 'flex', alignItems: 'baseline', gap: 6 }}>
                      <span style={{ fontSize: 15, color: '#1a1a1a', fontWeight: 800 }}>
                        ${product.salePrice}
                      </span>
                      {product.discount > 0 && (
                        <>
                          <span style={{ fontSize: 11, color: '#B3ABC1', textDecoration: 'line-through', fontWeight: 600 }}>
                            ${product.price}
                          </span>
                          <span style={{ fontSize: 11, color: theme.accent, fontWeight: 800 }}>
                            -{product.discount}%
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Arrow indicator */}
                  <div style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </div>
                </Link>

                {/* 설명.png style description card */}
                <div
                  style={{
                    margin: '14px 18px 0',
                    padding: '14px 16px',
                    background: '#FAFAFA',
                    borderRadius: 12,
                    borderLeft: '3px solid #7C3AED',
                    border: '1px solid rgba(0,0,0,0.04)',
                    borderLeftWidth: 3,
                    borderLeftColor: '#7C3AED',
                  }}
                >
                  {/* forWhom — purple quoted text */}
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#7C3AED', lineHeight: 1.5 }}>
                    &ldquo;{t(rec.reason.painPoint)}&rdquo;
                  </div>

                  {/* solution — gray text */}
                  <div style={{ fontSize: 12, color: '#6b6b6b', lineHeight: 1.55, marginTop: 6 }}>
                    {t(rec.reason.solution)}
                  </div>

                  {/* ingredient tags */}
                  {product.keyIngredients && product.keyIngredients.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
                      {product.keyIngredients.slice(0, 3).map((ing) => (
                        <span
                          key={ing.nameEn}
                          style={{
                            fontSize: 10.5,
                            fontWeight: 700,
                            color: '#1a1a1a',
                            background: '#FFFFFF',
                            border: '1px solid rgba(0,0,0,0.08)',
                            borderRadius: 9999,
                            padding: '3px 10px',
                          }}
                        >
                          {ing.nameEn}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Action buttons */}
                <div style={{ display: 'flex', gap: 8, padding: '14px 18px 18px' }}>
                  <HeartButton productId={rec.productId} />
                  <BuyButton productId={rec.productId} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional ranked products by category */}
        {filteredExtra.length > 0 && (
          <div style={{ padding: '28px 16px 0' }}>
            <div style={{ fontSize: 11, color: '#9a9a9a', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>
              {t({ ko: '이런 제품도 잘 맞아요', en: 'Also a great match' })}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {filteredExtra.map((p, i) => (
                <Link
                  key={p.id}
                  href={`/product/${p.id}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '10px 12px',
                    background: '#FAFAFA',
                    borderRadius: 14,
                    border: '1px solid rgba(0,0,0,0.04)',
                    textDecoration: 'none',
                    color: 'inherit',
                  }}
                >
                  <span style={{ fontSize: 12, fontWeight: 800, color: '#b3b3b3', width: 20, textAlign: 'center', flexShrink: 0 }}>
                    {i + 4}
                  </span>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 10,
                      overflow: 'hidden',
                      background: '#fff',
                      flexShrink: 0,
                    }}
                  >
                    <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: '#9a9a9a', textTransform: 'uppercase' }}>{p.brand}</div>
                    <div style={{ fontSize: 12.5, fontWeight: 600, color: '#1a1a1a', lineHeight: 1.3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                    {p.keyIngredients && p.keyIngredients[0] && (
                      <span style={{ fontSize: 9, fontWeight: 700, color: '#7C3AED', background: '#F3EEFF', borderRadius: 9999, padding: '2px 8px' }}>
                        {p.keyIngredients[0].nameEn}
                      </span>
                    )}
                    <span style={{ fontSize: 12, fontWeight: 800, color: '#1a1a1a' }}>${p.salePrice}</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </div>
                </Link>
              ))}
            </div>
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

      {/* Fixed reset link */}
      <div
        style={{
          position: 'fixed',
          bottom: '76px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100%',
          maxWidth: '390px',
          padding: '0 24px',
          zIndex: 50,
          display: 'flex',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <button
          onClick={onReset}
          style={{
            background: 'rgba(255,255,255,0.92)',
            backdropFilter: 'blur(8px)',
            border: '1px solid #EFEAF7',
            borderRadius: 9999,
            padding: '8px 16px',
            fontSize: '12px',
            color: '#7C3AED',
            fontWeight: 700,
            cursor: 'pointer',
            pointerEvents: 'auto',
          }}
        >
          {t({ ko: '다시 분석하기', en: 'Re-analyze' })}
        </button>
      </div>
    </div>
  );
}
