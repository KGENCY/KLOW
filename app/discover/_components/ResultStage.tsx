'use client';

import Link from 'next/link';
import { useState } from 'react';
import { RESULT_THEME, type ResultTypeKey } from '../explore-data';
import { RESULT_COPY } from '../explore-results';
import type { AgeGroup } from '../../../lib/klowUserState';
import { useT } from '@/lib/i18n';
import { useAppStore } from '@/store/useAppStore';
import { Icon, RESULT_TYPE_ICON } from './Icon';
import { products as allProducts, type Product } from '@/data/mock';
import type { Translatable } from '@/lib/i18n';

// ── Category filter ─────────────────────────────────────────

type CatFilter = 'serum' | 'cream' | 'cleanser';

const CAT_FILTERS: { key: CatFilter; label: { ko: string; en: string } }[] = [
  { key: 'serum', label: { ko: '세럼', en: 'Serum' } },
  { key: 'cream', label: { ko: '크림', en: 'Cream' } },
  { key: 'cleanser', label: { ko: '클렌저', en: 'Cleanser' } },
];

// Match against categoryKey AND category string in mock data
function matchesCategory(p: Product, cat: CatFilter): boolean {
  const map: Record<CatFilter, string[]> = {
    serum: ['serum'],
    cream: ['cream'],
    cleanser: ['cleanser'],
  };
  const catStrings: Record<CatFilter, string[]> = {
    serum: ['세럼', '앰플', 'serum'],
    cream: ['크림', 'cream'],
    cleanser: ['클렌저', '클렌징', 'cleanser'],
  };
  if (map[cat].includes(p.categoryKey ?? '')) return true;
  const c = p.category.toLowerCase();
  return catStrings[cat].some((s) => c.includes(s));
}

// ── Per-product recommendation copy (painPoint + solution) ──
// Built from real product data in mock.ts

interface ProductCopy {
  painPoint: Translatable;
  solution: Translatable;
}

const PRODUCT_COPY: Record<string, ProductCopy> = {
  // 세럼
  dol2: {
    painPoint: {
      ko: '피부결이 울퉁불퉁하고 제품 흡수가 잘 안 되는 사람',
      en: 'For uneven texture where products just won\'t absorb',
    },
    solution: {
      ko: '스피큘이 각질층에 미세 자극을 줘서 흡수율을 극대화하고 콜라겐 생성을 촉진해요',
      en: 'Spicules micro-stimulate the skin to maximize absorption and boost collagen production',
    },
  },
  p8: {
    painPoint: {
      ko: '트러블이 자주 올라오고 붉은기가 쉽게 안 가라앉는 사람',
      en: 'For frequent breakouts and redness that won\'t calm down',
    },
    solution: {
      ko: '센텔라 100% 추출물이 트러블과 붉은기를 빠르게 진정시키고 피부 재생을 도와줘요',
      en: '100% Centella extract rapidly calms breakouts and redness while promoting skin repair',
    },
  },
  // 크림
  dol3: {
    painPoint: {
      ko: '수분 제품을 발라도 금방 날아가고 다시 건조해지는 사람',
      en: 'For skin where hydrating products evaporate quickly and dryness returns',
    },
    solution: {
      ko: '세라마이드가 무너진 피부 장벽을 복구하고 수분을 가둬서 하루종일 촉촉하게 유지해요',
      en: 'Ceramide repairs the damaged barrier and locks moisture in for all-day hydration',
    },
  },
  p6: {
    painPoint: {
      ko: '속이 당기는데 무거운 크림은 싫고 가볍게 보습하고 싶은 사람',
      en: 'For tight skin that hates heavy cream — you want light hydration',
    },
    solution: {
      ko: '겔 타입 텍스처가 답답함 없이 흡수되면서 속당김을 잡아줘요',
      en: 'Gel-type texture absorbs without heaviness, instantly relieving tightness',
    },
  },
  p9: {
    painPoint: {
      ko: '피부가 예민해서 자극 없이 진정시키면서 보습하고 싶은 사람',
      en: 'For sensitive skin needing irritation-free calming and moisture',
    },
    solution: {
      ko: '시카 성분이 자극받은 피부를 빠르게 진정시키면서 유수분 밸런스를 잡아줘요',
      en: 'Cica ingredients quickly calm irritation while balancing oil and moisture',
    },
  },
  // 클렌저
  p4: {
    painPoint: {
      ko: '세안 후 피부가 당기거나 건조해져서 순한 클렌저를 찾는 사람',
      en: 'For skin that feels tight and dry after cleansing — you need gentler',
    },
    solution: {
      ko: '독도 심층수와 약산성 포뮬라가 피부 장벽을 지키면서 노폐물만 깔끔하게 제거해요',
      en: 'Dokdo deep-sea water with low-pH formula cleanses without stripping the barrier',
    },
  },
  p7: {
    painPoint: {
      ko: '아침에 밤사이 쌓인 피지를 순하게 정리하고 싶은 사람',
      en: 'For a gentle morning cleanse that clears overnight oil buildup',
    },
    solution: {
      ko: 'BHA와 티트리가 모공 속 피지를 녹이면서 약산성으로 자극 없이 깨끗하게 세정해요',
      en: 'BHA and Tea Tree dissolve pore sebum at low pH — no irritation',
    },
  },
};

// ── Component ───────────────────────────────────────────────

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
  const [catFilter, setCatFilter] = useState<CatFilter>('serum');

  const wishlist = useAppStore((s) => s.wishlist);
  const toggleWishlist = useAppStore((s) => s.toggleWishlist);

  if (!result) return null;

  // Filter ALL products by selected category
  const catProducts = allProducts.filter((p) => matchesCategory(p, catFilter));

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
        <svg width="16" height="16" viewBox="0 0 24 24" fill={active ? '#7C3AED' : 'none'} stroke={active ? '#7C3AED' : '#8A80A5'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </button>
    );
  };

  const BuyButton = ({ productId }: { productId: string }) => (
    <button
      onClick={(e) => { e.stopPropagation(); onBuyNow(productId); }}
      style={{
        flex: 1, height: 40, borderRadius: 9999, background: '#7C3AED',
        color: 'white', fontSize: 13, fontWeight: 700, border: 'none', cursor: 'pointer',
      }}
    >
      {t({ ko: '구매하기', en: 'Buy now' })}
    </button>
  );

  return (
    <div style={{ position: 'relative', height: '100vh', overflow: 'hidden', display: 'flex', flexDirection: 'column', background: '#FFFFFF' }}>
      <div className="hide-scrollbar" style={{ flex: 1, overflowY: 'auto', paddingBottom: '160px' }}>

        {/* Header */}
        <div style={{ background: theme.bg, padding: '32px 24px 24px', textAlign: 'center' }}>
          <div style={{
            width: 72, height: 72, margin: '0 auto 14px', borderRadius: '50%',
            background: '#FFFFFF', border: `1px solid ${theme.border}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 10px 24px rgba(124,58,237,0.10)',
            opacity: 0, animation: 'emojiDrop 500ms cubic-bezier(0.34,1.56,0.64,1) forwards',
          }}>
            <Icon name={RESULT_TYPE_ICON[resultType]} size={38} color={theme.accent} strokeWidth={1.7} />
          </div>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#1A1A1A', letterSpacing: '-0.02em', opacity: 0, animation: 'fadeUp20 500ms ease-out 0.3s forwards' }}>
            {t(result.name)}
          </div>
          <div style={{ fontSize: 13, color: theme.accent, fontWeight: 600, marginTop: 6, opacity: 0, animation: 'fadeUp8 400ms ease-out 0.5s forwards' }}>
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
                padding: '8px 16px', borderRadius: 9999, fontSize: 13, fontWeight: 700,
                cursor: 'pointer', transition: 'all 150ms ease',
                ...(catFilter === cf.key
                  ? { background: '#7C3AED', color: '#FFFFFF', border: '1px solid #7C3AED' }
                  : { background: '#F3EEFF', color: '#7C3AED', border: '1px solid #E8DEF8' }),
              }}
            >
              {t(cf.label)}
            </button>
          ))}
        </div>

        {/* Section title */}
        <div style={{ padding: '16px 16px 8px' }}>
          <span style={{ fontSize: 11, color: theme.accent, fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            {t({ ko: '맞춤 추천', en: 'PERSONALIZED PICKS' })}
          </span>
          <div style={{ fontSize: 16, fontWeight: 800, color: '#1a1a1a', marginTop: 4 }}>
            {t({ ko: '이 제품이면 달라질 수 있어요', en: 'These products can make a difference' })}
          </div>
        </div>

        {/* Product cards — ALL from selected category */}
        <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {catProducts.map((product, idx) => {
            const copy = PRODUCT_COPY[product.id];
            const delay = 0.7 + idx * 0.15;

            return (
              <div
                key={product.id}
                style={{
                  background: 'white', border: '1px solid #F1ECFA', borderRadius: 20,
                  overflow: 'hidden', opacity: 0,
                  animation: `fadeUp24 500ms ease-out ${delay}s forwards`,
                }}
              >
                {/* Product info — clickable */}
                <Link
                  href={`/product/${product.id}`}
                  style={{ display: 'flex', gap: 14, padding: '18px 18px 0', textDecoration: 'none', color: 'inherit' }}
                >
                  {/* Rank + image */}
                  <div style={{ position: 'relative', flexShrink: 0 }}>
                    <div style={{
                      position: 'absolute', top: -4, left: -4, width: 24, height: 24,
                      borderRadius: '50%',
                      background: idx === 0 ? '#7C3AED' : idx === 1 ? '#9061F9' : '#B3ABC1',
                      color: 'white', fontSize: 12, fontWeight: 800,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      zIndex: 2, boxShadow: '0 2px 6px rgba(124,58,237,0.25)',
                    }}>
                      {idx + 1}
                    </div>
                    <div style={{ width: 80, height: 80, borderRadius: 16, background: '#F8F6FB', overflow: 'hidden' }}>
                      <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0, paddingTop: 2 }}>
                    <div style={{ fontSize: 10, color: '#8A80A5', fontWeight: 800, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                      {product.brand}
                    </div>
                    <div style={{ fontSize: 14, color: '#1a1a1a', fontWeight: 700, lineHeight: 1.35, marginTop: 3, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {product.name}
                    </div>
                    <div style={{ marginTop: 6, display: 'flex', alignItems: 'baseline', gap: 6 }}>
                      <span style={{ fontSize: 15, color: '#1a1a1a', fontWeight: 800 }}>${product.salePrice}</span>
                      {product.discount > 0 && (
                        <>
                          <span style={{ fontSize: 11, color: '#B3ABC1', textDecoration: 'line-through', fontWeight: 600 }}>${product.price}</span>
                          <span style={{ fontSize: 11, color: theme.accent, fontWeight: 800 }}>-{product.discount}%</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </div>
                </Link>

                {/* 설명.png style card */}
                <div style={{
                  margin: '14px 18px 0', padding: '14px 16px',
                  background: '#FAFAFA', borderRadius: 12,
                  borderLeft: '3px solid #7C3AED',
                  borderTop: '1px solid rgba(0,0,0,0.04)',
                  borderRight: '1px solid rgba(0,0,0,0.04)',
                  borderBottom: '1px solid rgba(0,0,0,0.04)',
                }}>
                  {/* Purple quoted text */}
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#7C3AED', lineHeight: 1.5 }}>
                    &ldquo;{copy ? t(copy.painPoint) : product.tip}&rdquo;
                  </div>

                  {/* Gray solution text */}
                  <div style={{ fontSize: 12, color: '#6b6b6b', lineHeight: 1.55, marginTop: 6 }}>
                    {copy ? t(copy.solution) : (product.keyIngredients?.[0]?.effect ? t(product.keyIngredients[0].effect) : product.tip)}
                  </div>

                  {/* Ingredient tags */}
                  {product.keyIngredients && product.keyIngredients.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
                      {product.keyIngredients.slice(0, 3).map((ing) => (
                        <span key={ing.nameEn} style={{
                          fontSize: 10.5, fontWeight: 700, color: '#1a1a1a',
                          background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)',
                          borderRadius: 9999, padding: '3px 10px',
                        }}>
                          {ing.nameEn}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Buttons */}
                <div style={{ display: 'flex', gap: 8, padding: '14px 18px 18px' }}>
                  <HeartButton productId={product.id} />
                  <BuyButton productId={product.id} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty state */}
        {catProducts.length === 0 && (
          <div style={{ padding: '40px 16px', textAlign: 'center' }}>
            <div style={{ fontSize: 14, color: '#9a9a9a' }}>
              {t({ ko: '해당 카테고리 제품이 아직 없어요', en: 'No products in this category yet' })}
            </div>
          </div>
        )}

        {/* Login toast */}
        {showLoginToast && (
          <div style={{
            position: 'fixed', bottom: 210, left: '50%', transform: 'translateX(-50%)',
            background: '#1a1a1a', color: 'white', padding: '12px 20px',
            borderRadius: 9999, fontSize: 13, fontWeight: 600, zIndex: 100,
            whiteSpace: 'nowrap', boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
          }}>
            {t({ ko: '로그인하고 장바구니에 담아보세요', en: 'Sign in to add to your cart' })}
          </div>
        )}
      </div>

      {/* Fixed reset */}
      <div style={{
        position: 'fixed', bottom: '76px', left: '50%', transform: 'translateX(-50%)',
        width: '100%', maxWidth: '390px', padding: '0 24px', zIndex: 50,
        display: 'flex', justifyContent: 'center', pointerEvents: 'none',
      }}>
        <button onClick={onReset} style={{
          background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(8px)',
          border: '1px solid #EFEAF7', borderRadius: 9999, padding: '8px 16px',
          fontSize: '12px', color: '#7C3AED', fontWeight: 700, cursor: 'pointer', pointerEvents: 'auto',
        }}>
          {t({ ko: '다시 분석하기', en: 'Re-analyze' })}
        </button>
      </div>
    </div>
  );
}
