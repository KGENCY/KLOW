'use client';

import { useState, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  Heart,
  Share2,
  Star,
  Play,
  Sparkles,
  ShoppingBag,
} from 'lucide-react';
import KeyEffectInsight, {
  PurposeGlyph,
} from '@/components/product/KeyEffectInsight';
import MobileFrame from '@/components/layout/MobileFrame';
import ProductGallery from '@/components/product/ProductGallery';
import BenefitTags from '@/components/product/BenefitTags';
import MatchCard from '@/components/product/MatchCard';
import ReviewCard from '@/components/product/ReviewCard';
import ReviewFilter from '@/components/product/ReviewFilter';
import VideoClipModal from '@/components/product/VideoClipModal';
import VideoCarouselCard from '@/components/video/VideoCarouselCard';
import SkinCard from '@/components/common/SkinCard';
import {
  getProductById,
  getReviewsByProduct,
  getVideosByProduct,
  getCelebsCountByProduct,
} from '@/data/mock';
import { useAppStore } from '@/store/useAppStore';
import { useT, type Translatable } from '@/lib/i18n';
import PriceTag from '@/components/common/PriceTag';

const TAB_KEYS = ['ingredients', 'howto', 'reviews'] as const;
type Tab = (typeof TAB_KEYS)[number];
const TAB_LABELS: Record<Tab, Translatable> = {
  ingredients: { ko: '주요 성분', en: 'Key Ingredients', th: 'ส่วนผสมหลัก' },
  howto: { ko: '사용법', en: 'How to use', th: 'วิธีใช้' },
  reviews: { ko: '리뷰', en: 'Reviews', th: 'รีวิว' },
};

export default function ProductDetail() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const t = useT();

  const product = getProductById(params.id);
  const wishlist = useAppStore((s) => s.wishlist);
  const toggleWishlist = useAppStore((s) => s.toggleWishlist);
  const addToCart = useAppStore((s) => s.addToCart);

  const [tab, setTab] = useState<Tab>('ingredients');
  const [skinFilter, setSkinFilter] = useState('전체');
  const [clipOpen, setClipOpen] = useState(false);
  const [toast, setToast] = useState(false);

  const reviews = useMemo(
    () => (product ? getReviewsByProduct(product.id) : []),
    [product],
  );
  const productVideos = useMemo(
    () => (product ? getVideosByProduct(product.id) : []),
    [product],
  );
  const celebsUsing = useMemo(
    () => (product ? getCelebsCountByProduct(product.id) : 0),
    [product],
  );

  if (!product) {
    return (
      <MobileFrame>
        <div className="p-10 text-center text-text-gray">
          {t({
            ko: '상품을 찾을 수 없어요.',
            en: "We couldn't find that product.",
            th: 'ไม่พบสินค้านี้',
          })}
        </div>
      </MobileFrame>
    );
  }

  const isWished = wishlist.includes(product.id);

  const filteredReviews =
    skinFilter === '전체'
      ? reviews
      : reviews.filter((r) => r.userSkinType === skinFilter);

  const handleAdd = () => {
    addToCart([product.id]);
    setToast(true);
    setTimeout(() => setToast(false), 1800);
  };

  const handleBuyNow = () => {
    addToCart([product.id]);
    router.push('/bag');
  };

  return (
    <MobileFrame className="pb-28">
      {/* Gallery */}
      <section className="relative">
        <ProductGallery images={product.detailImages} />

        <header className="absolute top-0 inset-x-0 flex items-center justify-between px-5 pt-5 z-10">
          <button
            onClick={() => router.back()}
            className="w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow"
          >
            <ChevronLeft size={20} className="text-text-black" />
          </button>
          <div className="flex items-center gap-2">
            <SkinCard variant="light" />
            <button
              onClick={() => toggleWishlist(product.id)}
              className="w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow"
            >
              <Heart
                size={18}
                className={
                  isWished ? 'text-brand-coral' : 'text-text-black'
                }
                fill={isWished ? 'currentColor' : 'none'}
              />
            </button>
            <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow">
              <Share2 size={18} className="text-text-black" />
            </button>
          </div>
        </header>

        {celebsUsing > 0 && (
          <div className="absolute bottom-5 left-5 z-10 bg-text-black/85 backdrop-blur text-white rounded-full pl-2 pr-3 py-1.5 flex items-center gap-1.5 shadow-lg">
            <Sparkles size={11} className="text-brand-pink" />
            <span className="text-[11px] font-extrabold">
              {t({
                ko: `${celebsUsing}명의 K뷰티 크리에이터가 사용 중`,
                en: `${celebsUsing} K-beauty creators use this`,
                th: `ครีเอเตอร์ K-beauty ${celebsUsing} คนใช้อยู่`,
              })}
            </span>
          </div>
        )}

        {product.videoClipUrl && (
          <button
            onClick={() => setClipOpen(true)}
            aria-label={t({
              ko: '제품 영상 보기',
              en: 'Play product video',
              th: 'เล่นวิดีโอสินค้า',
            })}
            className="absolute bottom-5 right-5 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center z-10"
          >
            <Play size={18} className="text-text-black ml-0.5" fill="currentColor" />
          </button>
        )}
      </section>

      {/* Title */}
      <section className="px-5 pt-5">
        <p className="text-[11px] text-text-gray font-medium tracking-wide">
          {product.brand} · {product.category}
        </p>
        <h1 className="text-[18px] font-bold text-text-black mt-1 leading-snug">
          {product.name}
        </h1>
        <div className="flex items-center gap-2.5 mt-2.5 text-[12px] text-text-gray">
          <span className="inline-flex items-center gap-1">
            <Star size={11} className="fill-brand-mint text-brand-mint" />
            <span className="font-semibold text-text-black">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-text-light">({product.reviewCount.toLocaleString()})</span>
          </span>
          <span className="text-text-light/40">·</span>
          <span className="text-text-light">
            {t({
              ko: `${product.totalSold.toLocaleString()}개 판매`,
              en: `${product.totalSold.toLocaleString()} sold`,
              th: `ขายแล้ว ${product.totalSold.toLocaleString()}`,
            })}
          </span>
        </div>
      </section>


      {/* ── 셀럽 영상 갤러리 (상품 상세 = 영상이 먼저) ──────── */}
      {productVideos.length > 0 && (
        <section className="mt-5">
          <div className="flex items-end justify-between px-5 mb-3">
            <h3 className="text-[14px] font-bold text-text-black">
              {t({
                ko: '이 제품을 쓴 셀럽 영상',
                en: 'Creators using this product',
                th: 'ครีเอเตอร์ที่ใช้สินค้านี้',
              })}
            </h3>
            <span className="text-[11px] text-text-gray font-semibold">
              {t({
                ko: `${productVideos.length}개`,
                en: `${productVideos.length}`,
                th: `${productVideos.length}`,
              })}
            </span>
          </div>
          <div className="overflow-x-auto no-scrollbar">
            <div className="flex gap-3 px-5">
              {productVideos.map((v) => (
                <VideoCarouselCard key={v.id} video={v} size="md" />
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="mx-5 my-6 border-t border-surface-line" />

      {/* Price */}
      <section className="px-5">
        <PriceTag
          price={product.price}
          salePrice={product.salePrice}
          discount={product.discount}
          size="lg"
          animate
          label={product.discount >= 30 ? 'KLOW DEAL' : product.isHero ? 'CREATOR PICK' : undefined}
        />
        <span className="text-[12px] text-[#9CA3AF] ml-0.5">/ {product.volume}</span>
        <p className="text-[11px] text-text-light mt-1">
          {t({
            ko: '시그니처 키트 포함',
            en: 'Signature kit included',
            th: 'รวมเซ็ตซิกเนเจอร์',
          })}
        </p>
      </section>

      {/* ── Benefit Tags ──────────────────────────────────── */}
      {product.purposeBreakdown && (
        <section className="px-5 mt-5">
          <BenefitTags data={product.purposeBreakdown} />
        </section>
      )}

      {/* ── Match Card ───────────────────────────────────── */}
      <section className="px-5 mt-4">
        <MatchCard
          recommendedFor={product.recommendedFor}
          skinTypeMatch={product.skinTypeMatch}
          keyIngredients={product.keyIngredients}
          purposeBreakdown={product.purposeBreakdown}
          rating={product.rating}
        />
      </section>


      {/* Tabs: 성분 · 사용법 · 리뷰 */}
      <section className="mt-8">
        <div className="flex border-b border-surface-line mx-5">
          {TAB_KEYS.map((key) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`flex-1 py-2.5 text-[13px] font-semibold transition-colors relative ${
                tab === key ? 'text-text-black' : 'text-text-light'
              }`}
            >
              {t(TAB_LABELS[key])}
              {key === 'reviews' && (
                <span className="ml-1 text-[11px] text-text-light font-normal">
                  {product.reviewCount.toLocaleString()}
                </span>
              )}
              {tab === key && (
                <motion.div
                  layoutId="pdp-tab"
                  className="absolute bottom-0 inset-x-0 h-[2px] klow-gradient rounded-full"
                />
              )}
            </button>
          ))}
        </div>

        <div className="px-5 pt-5 pb-4">
          {/* ── 주요 성분 탭 ── */}
          {tab === 'ingredients' && (
            <div className="space-y-5">
              {/* Core effect visualization */}
              {product.purposeBreakdown && product.keyIngredients && (
                <KeyEffectInsight
                  purposeBreakdown={product.purposeBreakdown}
                  keyIngredients={product.keyIngredients}
                />
              )}

              {/* Individual ingredient detail cards */}
              {product.keyIngredients && product.keyIngredients.length > 0 && (
                <div className="pt-1">
                  <p className="text-[10px] font-extrabold tracking-[0.16em] text-text-gray/80 mb-2 px-1">
                    {t({
                      ko: '성분별 상세',
                      en: 'INGREDIENT DETAILS',
                      th: 'รายละเอียดส่วนผสม',
                    })}
                  </p>
                  <div className="space-y-2.5">
                    {product.keyIngredients.slice(0, 4).map((ing, i) => (
                      <div
                        key={i}
                        className="rounded-2xl bg-white border border-surface-line/80 p-4"
                      >
                        <div className="flex items-center gap-2.5 mb-2">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-pink/15 to-brand-purple/20 flex items-center justify-center flex-shrink-0 text-brand-purple">
                            <PurposeGlyph purpose={ing.purpose} size={22} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[16px] font-extrabold text-text-black tracking-tight leading-tight">
                              {ing.nameEn}
                            </p>
                            <p className="text-[10px] klow-gradient-text font-extrabold tracking-wider mt-0.5">
                              {ing.purpose.toUpperCase()}
                            </p>
                          </div>
                        </div>

                        <p className="text-[13px] text-text-gray leading-relaxed">
                          {t(ing.effect)}
                        </p>

                        {ing.forSkinTypes.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {ing.forSkinTypes.map((st) => (
                              <span
                                key={st}
                                className="px-2.5 py-1 rounded-full bg-gradient-to-r from-brand-pink/10 to-brand-purple/15 text-[11px] font-bold text-brand-purple border border-brand-purple/15"
                              >
                                {t({
                                  ko: st,
                                  en: ({ '건성': 'Dry', '지성': 'Oily', '복합성': 'Combo', '민감성': 'Sensitive', '수부지': 'Dehydrated' } as Record<string, string>)[st] ?? st,
                                  th: st,
                                })}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 전성분 접이식 */}
              <details className="group mt-2">
                <summary className="text-[12px] text-text-light font-medium cursor-pointer py-2 flex items-center gap-1">
                  {t({
                    ko: '전 성분 보기',
                    en: 'View all ingredients',
                    th: 'ดูส่วนผสมทั้งหมด',
                  })}
                  <span className="text-[10px] transition-transform group-open:rotate-180">▼</span>
                </summary>
                <p className="text-[11px] text-text-light leading-relaxed pt-1">
                  {product.ingredients}
                </p>
              </details>
            </div>
          )}

          {/* ── 사용법 탭 ── */}
          {tab === 'howto' && (
            <div className="space-y-4">
              {/* 스텝별 사용법 */}
              {product.howToUse.split('. ').filter(Boolean).map((step, i, arr) => {
                const cleanStep = step.replace(/\.$/, '').trim();
                if (!cleanStep) return null;
                return (
                  <div key={i} className="flex gap-3.5">
                    {/* 스텝 넘버 + 커넥터 라인 */}
                    <div className="flex flex-col items-center">
                      <div className="w-7 h-7 rounded-full bg-brand-mint flex items-center justify-center flex-shrink-0">
                        <span className="text-[12px] font-extrabold text-white">
                          {i + 1}
                        </span>
                      </div>
                      {i < arr.filter(s => s.replace(/\.$/, '').trim()).length - 1 && (
                        <div className="w-[1.5px] flex-1 bg-brand-mint/20 mt-1.5" />
                      )}
                    </div>

                    {/* 스텝 내용 */}
                    <div className="flex-1 pb-4">
                      <p className="text-[13px] font-medium text-text-black leading-relaxed pt-0.5">
                        {cleanStep}.
                      </p>
                    </div>
                  </div>
                );
              })}

              {/* 추가 팁 */}
              {product.step && (
                <div className="rounded-2xl bg-gradient-to-br from-brand-pink/10 to-brand-purple/10 border border-brand-purple/20 px-4 py-3.5 mt-2">
                  <p className="text-[12px] font-extrabold klow-gradient-text mb-1">
                    {t({ ko: '💡 KLOW Tip', en: '💡 KLOW Tip', th: '💡 KLOW Tip' })}
                  </p>
                  <p className="text-[12px] text-text-gray leading-relaxed">
                    {t({
                      ko: `${product.category} 단계에서 사용하면 가장 효과적이에요.${product.recommendedFor ? ` ${product.recommendedFor.join(', ')} 피부에 특히 추천!` : ''}`,
                      en: `Best used during the ${product.category} step.${product.recommendedFor ? ` Especially recommended for ${product.recommendedFor.map(s => ({ '건성': 'dry', '지성': 'oily', '복합성': 'combo', '민감성': 'sensitive', '수부지': 'dehydrated' } as Record<string, string>)[s] ?? s).join(', ')} skin!` : ''}`,
                      th: `ใช้ในขั้นตอน ${product.category} จะได้ผลดีที่สุด`,
                    })}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* ── 리뷰 탭 ── */}
          {tab === 'reviews' && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1.5">
                  <Star size={13} className="fill-brand-mint text-brand-mint" />
                  <span className="text-[14px] font-semibold text-text-black">
                    {product.rating.toFixed(1)}
                  </span>
                  <span className="text-[12px] text-text-light">
                    ({product.reviewCount.toLocaleString()})
                  </span>
                </div>
              </div>

              <ReviewFilter active={skinFilter} onChange={setSkinFilter} />

              <div className="mt-3">
                {filteredReviews.length === 0 ? (
                  <p className="py-8 text-center text-[13px] text-text-light">
                    {t({
                      ko: '해당 피부타입 리뷰가 아직 없어요.',
                      en: 'No reviews yet for this skin type.',
                      th: 'ยังไม่มีรีวิวสำหรับผิวประเภทนี้',
                    })}
                  </p>
                ) : (
                  filteredReviews
                    .slice(0, 5)
                    .map((r) => <ReviewCard key={r.id} review={r} />)
                )}
              </div>

              {filteredReviews.length > 5 && (
                <button className="w-full mt-3 py-2.5 rounded-full border border-surface-line text-[12px] font-semibold text-text-gray">
                  {t({
                    ko: '리뷰 더보기',
                    en: 'See more reviews',
                    th: 'ดูรีวิวเพิ่มเติม',
                  })}
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Sticky bottom bar */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-white border-t border-surface-line z-30 px-5 py-3.5 flex items-center gap-2">
        <button
          onClick={() => toggleWishlist(product.id)}
          aria-label={t({ ko: '찜', en: 'Save', th: 'บันทึก' })}
          className="w-12 h-12 rounded-xl border border-surface-line flex items-center justify-center flex-shrink-0"
        >
          <Heart
            size={18}
            className={isWished ? 'text-brand-coral' : 'text-text-black'}
            fill={isWished ? 'currentColor' : 'none'}
          />
        </button>
        <button
          onClick={handleAdd}
          aria-label={t({
            ko: '장바구니 담기',
            en: 'Add to cart',
            th: 'เพิ่มลงตะกร้า',
          })}
          className="h-12 px-3.5 rounded-xl border border-surface-line flex items-center justify-center gap-1.5 flex-shrink-0"
        >
          <ShoppingBag size={16} className="text-text-black" />
          <span className="text-[12px] font-extrabold text-text-black">
            {t({ ko: '담기', en: 'Add', th: 'เพิ่ม' })}
          </span>
        </button>
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={handleBuyNow}
          className="flex-1 h-12 bg-[#7C3AED] text-white rounded-xl font-extrabold text-[15px]"
        >
          {t({ ko: '바로 구매', en: 'Buy now', th: 'ซื้อเลย' })}
        </motion.button>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40 bg-text-black text-white px-5 py-3 rounded-full text-[13px] font-bold shadow-lg"
          >
            {t({
              ko: '장바구니에 담겼어요 ✓',
              en: 'Added to cart ✓',
              th: 'เพิ่มในตะกร้าแล้ว ✓',
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <VideoClipModal
        open={clipOpen}
        onClose={() => setClipOpen(false)}
        src={product.videoClipUrl}
        title={product.name}
      />
    </MobileFrame>
  );
}
