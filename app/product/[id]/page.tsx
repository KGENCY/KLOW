'use client';

import { useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  Heart,
  Share2,
  Star,
  Users,
  Flame,
  Play,
  ChevronRight,
  Sparkles,
  ShoppingBag,
} from 'lucide-react';
import MobileFrame from '@/components/layout/MobileFrame';
import ProductGallery from '@/components/product/ProductGallery';
import ReviewCard from '@/components/product/ReviewCard';
import ReviewFilter from '@/components/product/ReviewFilter';
import VideoClipModal from '@/components/product/VideoClipModal';
import VideoCarouselCard from '@/components/video/VideoCarouselCard';
import SkinCard from '@/components/common/SkinCard';
import {
  getProductById,
  getReviewsByProduct,
  getCreatorByProduct,
  getVideosByProduct,
  getCelebsCountByProduct,
} from '@/data/mock';
import { useAppStore } from '@/store/useAppStore';

const TABS = ['상세 정보', '성분', '사용법'] as const;
type Tab = (typeof TABS)[number];

export default function ProductDetail() {
  const router = useRouter();
  const params = useParams<{ id: string }>();

  const product = getProductById(params.id);
  const wishlist = useAppStore((s) => s.wishlist);
  const toggleWishlist = useAppStore((s) => s.toggleWishlist);
  const addToCart = useAppStore((s) => s.addToCart);
  const skinType = useAppStore((s) => s.skinType);

  const [tab, setTab] = useState<Tab>('상세 정보');
  const [skinFilter, setSkinFilter] = useState('전체');
  const [clipOpen, setClipOpen] = useState(false);
  const [toast, setToast] = useState(false);

  const reviews = useMemo(
    () => (product ? getReviewsByProduct(product.id) : []),
    [product],
  );
  const creator = useMemo(
    () => (product ? getCreatorByProduct(product.id) : undefined),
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

  // Match score: base 3 stars + 1 if skin type matches recommendedFor + 1 for high rating
  const matchScore = useMemo<{
    stars: number;
    label: string;
    isMatch: boolean;
    isMismatch: boolean;
  }>(() => {
    if (!product)
      return { stars: 0, label: '', isMatch: false, isMismatch: false };
    let s = 3;
    const isMatch =
      !!skinType && !!product.recommendedFor?.includes(skinType);
    const isMismatch =
      !!skinType &&
      !!product.recommendedFor &&
      !product.recommendedFor.includes(skinType);
    if (isMatch) s += 1;
    if (product.rating >= 4.7) s += 1;
    return {
      stars: Math.min(5, s),
      label: !skinType
        ? '진단 후 매칭 점수가 나와요'
        : isMatch
          ? `${skinType}에 잘 맞아요`
          : isMismatch
            ? `${skinType}에는 추천하지 않아요`
            : `${skinType}에 무난해요`,
      isMatch,
      isMismatch,
    };
  }, [product, skinType]);

  if (!product) {
    return (
      <MobileFrame>
        <div className="p-10 text-center text-text-gray">
          상품을 찾을 수 없어요.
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
    addToCart([product.id], creator?.id);
    setToast(true);
    setTimeout(() => setToast(false), 1800);
  };

  const handleBuyNow = () => {
    addToCart([product.id], creator?.id);
    router.push('/cart');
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
            <Sparkles size={11} className="text-brand-mint" />
            <span className="text-[11px] font-extrabold">
              {celebsUsing}명의 K뷰티 크리에이터가 사용 중
            </span>
          </div>
        )}

        {product.videoClipUrl && (
          <button
            onClick={() => setClipOpen(true)}
            aria-label="제품 영상 보기"
            className="absolute bottom-5 right-5 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center z-10"
          >
            <Play size={18} className="text-text-black ml-0.5" fill="currentColor" />
          </button>
        )}
      </section>

      {/* Title */}
      <section className="px-5 pt-5">
        <p className="text-[11px] text-text-light font-bold uppercase tracking-wide">
          {product.brand} · {product.category}
        </p>
        <h1 className="text-[20px] font-extrabold tracking-tight text-text-black mt-1 leading-snug">
          {product.name}
        </h1>
        <div className="flex items-center gap-3 mt-2 text-[12px] text-text-gray">
          <span className="inline-flex items-center gap-1">
            <Star size={12} className="fill-brand-mint text-brand-mint" />
            <span className="font-bold text-text-black">
              {product.rating.toFixed(1)}
            </span>
            ({product.reviewCount.toLocaleString()})
          </span>
          <span>·</span>
          <span>🛒 {product.totalSold.toLocaleString()}개 판매</span>
        </div>
      </section>

      {/* ── Match score ───────────────────────────────────── */}
      <section className="px-5 mt-3">
        <div
          className={`rounded-2xl p-3 flex items-center gap-3 ${
            matchScore.isMismatch
              ? 'bg-brand-coral/10'
              : matchScore.isMatch
                ? 'bg-brand-mintBg'
                : 'bg-surface-gray'
          }`}
        >
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={14}
                className={
                  i < matchScore.stars
                    ? matchScore.isMismatch
                      ? 'fill-brand-coral text-brand-coral'
                      : 'fill-brand-mint text-brand-mint'
                    : 'text-text-light/40'
                }
              />
            ))}
          </div>
          <p className="text-[12px] font-bold text-text-black flex-1">
            이 제품, 당신의 피부에{' '}
            <span
              className={
                matchScore.isMismatch ? 'text-brand-coral' : 'text-brand-mint'
              }
            >
              {matchScore.label}
            </span>
          </p>
          {!skinType && (
            <button
              onClick={() => router.push('/test')}
              className="text-[11px] font-extrabold text-brand-mint flex items-center gap-0.5"
            >
              진단 <ChevronRight size={11} />
            </button>
          )}
        </div>
      </section>

      {/* ── 셀럽 영상 갤러리 (상품 상세 = 영상이 먼저) ──────── */}
      {productVideos.length > 0 && (
        <section className="mt-5">
          <div className="flex items-end justify-between px-5 mb-3">
            <h3 className="text-[15px] font-extrabold text-text-black tracking-tight">
              이 제품을 쓴 셀럽 영상
            </h3>
            <span className="text-[11px] text-text-gray font-semibold">
              {productVideos.length}개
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
        <div className="flex items-baseline gap-2">
          <span className="text-[26px] font-extrabold tracking-tight text-text-black">
            ${product.salePrice.toLocaleString()}
          </span>
          <span className="text-[12px] text-text-gray">/ {product.volume}</span>
        </div>
        <p className="text-[12px] text-text-gray mt-1">
          정가 · 시그니처 키트 포함
        </p>
      </section>

      {/* FOMO */}
      <section className="px-5 mt-4 space-y-2">
        <div className="bg-brand-mintBg rounded-2xl px-4 py-3 flex items-center gap-2">
          <Users size={14} className="text-brand-mint" />
          <p className="text-[12px] text-text-black font-semibold">
            지금{' '}
            <span className="text-brand-mint font-extrabold">
              {product.viewersNow}명
            </span>
            이 이 상품을 보고 있어요
          </p>
        </div>
        <div className="bg-brand-coral/10 rounded-2xl px-4 py-3 flex items-center gap-2">
          <Flame size={14} className="text-brand-coral" />
          <p className="text-[12px] text-text-black font-semibold">
            남은 재고{' '}
            <span className="text-brand-coral font-extrabold">
              {product.stockLeft}개
            </span>
          </p>
        </div>
      </section>

      {/* Creator block */}
      {creator && (
        <section className="px-5 mt-6">
          <p className="text-[11px] font-extrabold text-brand-mint tracking-wider mb-2">
            📹 이 제품을 쓰는 크리에이터
          </p>
          <button
            onClick={() => router.push(`/creator/${creator.id}`)}
            className="w-full bg-surface-gray rounded-2xl p-4 flex items-center gap-3 text-left"
          >
            <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
              <Image
                src={creator.profileImage}
                alt={creator.name}
                fill
                className="object-cover"
                sizes="48px"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-bold text-text-black">
                {creator.name}의 루틴에서 사용
              </p>
              <p className="text-[11px] text-text-gray mt-0.5 line-clamp-1">
                {creator.routineTitle}
              </p>
            </div>
            <ChevronRight size={18} className="text-text-light" />
          </button>

          <div className="mt-3 bg-brand-mintBg rounded-2xl p-4 relative">
            <div className="absolute -top-1.5 left-6 w-3 h-3 bg-brand-mintBg rotate-45" />
            <p className="text-[11px] font-extrabold text-brand-mint mb-1">
              💬 크리에이터 한마디
            </p>
            <p className="text-[13px] text-text-black leading-relaxed">
              “{product.tip}”
            </p>
          </div>
        </section>
      )}

      {/* Tabs */}
      <section className="px-5 mt-8">
        <div className="flex gap-1 border-b border-surface-line">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-3 text-[13px] font-bold transition-colors relative ${
                tab === t ? 'text-text-black' : 'text-text-light'
              }`}
            >
              {t}
              {tab === t && (
                <motion.div
                  layoutId="pdp-tab"
                  className="absolute bottom-0 inset-x-0 h-[2px] bg-brand-mint"
                />
              )}
            </button>
          ))}
        </div>

        <div className="pt-5 text-[13px] text-text-black leading-relaxed">
          {tab === '상세 정보' && (
            <div className="space-y-4">
              {product.detailImages.slice(1).map((img, i) => (
                <div
                  key={i}
                  className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-surface-gray"
                >
                  <Image
                    src={img}
                    alt={`detail ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 480px) 100vw, 480px"
                  />
                </div>
              ))}
              <p className="text-text-gray">
                {product.brand}의 시그니처 라인. 매일의 루틴에 자연스럽게 녹아드는
                구성으로, 결과 톤을 함께 다듬어 줍니다.
              </p>
            </div>
          )}
          {tab === '성분' && <p>{product.ingredients}</p>}
          {tab === '사용법' && <p>{product.howToUse}</p>}
        </div>
      </section>

      {/* Reviews */}
      <section className="px-5 mt-10">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[16px] font-extrabold text-text-black">
            리뷰 ({product.reviewCount.toLocaleString()})
          </h3>
          <div className="flex items-center gap-1 text-[13px]">
            <Star size={14} className="fill-brand-mint text-brand-mint" />
            <span className="font-bold text-text-black">
              {product.rating.toFixed(1)}
            </span>
          </div>
        </div>

        <ReviewFilter active={skinFilter} onChange={setSkinFilter} />

        <div className="mt-3">
          {filteredReviews.length === 0 ? (
            <p className="py-6 text-center text-[13px] text-text-light">
              해당 피부타입 리뷰가 아직 없어요.
            </p>
          ) : (
            filteredReviews
              .slice(0, 5)
              .map((r) => <ReviewCard key={r.id} review={r} />)
          )}
        </div>

        {filteredReviews.length > 5 && (
          <button className="w-full mt-3 py-3 rounded-full border border-surface-line text-[13px] font-bold text-text-black">
            리뷰 전체 보기 →
          </button>
        )}
      </section>

      {/* Sticky bottom bar */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-white border-t border-surface-line z-30 px-5 py-3.5 flex items-center gap-2">
        <button
          onClick={() => toggleWishlist(product.id)}
          aria-label="찜"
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
          aria-label="장바구니 담기"
          className="h-12 px-3.5 rounded-xl border border-surface-line flex items-center justify-center gap-1.5 flex-shrink-0"
        >
          <ShoppingBag size={16} className="text-text-black" />
          <span className="text-[12px] font-extrabold text-text-black">
            담기
          </span>
        </button>
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={handleBuyNow}
          className="flex-1 h-12 bg-brand-mint text-white rounded-xl font-extrabold text-[15px] shadow-[0_8px_20px_rgba(62,226,176,0.35)]"
        >
          바로 구매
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
            장바구니에 담겼어요 ✓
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
