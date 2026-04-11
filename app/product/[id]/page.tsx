'use client';

import { useState, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Heart, Share2, Star, Play, Sparkles } from 'lucide-react';
import MobileFrame from '@/components/layout/MobileFrame';
import ProductGallery from '@/components/product/ProductGallery';
import BenefitTags from '@/components/product/BenefitTags';
import MatchCard from '@/components/product/MatchCard';
import VideoClipModal from '@/components/product/VideoClipModal';
import VideoCarouselCard from '@/components/video/VideoCarouselCard';
import SkinCard from '@/components/common/SkinCard';
import PriceTag from '@/components/common/PriceTag';
import {
  getProductById,
  getReviewsByProduct,
  getVideosByProduct,
  getCelebsCountByProduct,
} from '@/data/mock';
import { useAppStore } from '@/store/useAppStore';
import { useT, type Translatable } from '@/lib/i18n';
import IngredientsTab from './_components/IngredientsTab';
import HowToTab from './_components/HowToTab';
import ReviewsTab from './_components/ReviewsTab';
import ProductActionBar from './_components/ProductActionBar';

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
                className={isWished ? 'text-brand-coral' : 'text-text-black'}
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
            <span className="text-text-light">
              ({product.reviewCount.toLocaleString()})
            </span>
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

      {/* Creator videos */}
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
              {productVideos.length}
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
          label={
            product.discount >= 30
              ? 'KLOW DEAL'
              : product.isHero
              ? 'CREATOR PICK'
              : undefined
          }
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

      {/* Benefit Tags */}
      {product.purposeBreakdown && (
        <section className="px-5 mt-5">
          <BenefitTags data={product.purposeBreakdown} />
        </section>
      )}

      {/* Match Card */}
      <section className="px-5 mt-4">
        <MatchCard
          recommendedFor={product.recommendedFor}
          skinTypeMatch={product.skinTypeMatch}
          keyIngredients={product.keyIngredients}
          purposeBreakdown={product.purposeBreakdown}
          rating={product.rating}
        />
      </section>

      {/* Tabs */}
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
          {tab === 'ingredients' && <IngredientsTab product={product} />}
          {tab === 'howto' && <HowToTab product={product} />}
          {tab === 'reviews' && (
            <ReviewsTab
              product={product}
              reviews={reviews}
              skinFilter={skinFilter}
              onSkinFilterChange={setSkinFilter}
            />
          )}
        </div>
      </section>

      <ProductActionBar
        isWished={isWished}
        onToggleWish={() => toggleWishlist(product.id)}
        onAdd={handleAdd}
        onBuyNow={handleBuyNow}
      />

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
