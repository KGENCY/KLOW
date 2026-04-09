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
import { useT, type Translatable, SKIN_TYPE_NAME } from '@/lib/i18n';

const TAB_KEYS = ['details', 'ingredients', 'howto'] as const;
type Tab = (typeof TAB_KEYS)[number];
const TAB_LABELS: Record<Tab, Translatable> = {
  details: { ko: '상세 정보', en: 'Details', th: 'รายละเอียด' },
  ingredients: { ko: '성분', en: 'Ingredients', th: 'ส่วนผสม' },
  howto: { ko: '사용법', en: 'How to use', th: 'วิธีใช้' },
};

export default function ProductDetail() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const t = useT();

  const product = getProductById(params.id);
  const wishlist = useAppStore((s) => s.wishlist);
  const toggleWishlist = useAppStore((s) => s.toggleWishlist);
  const addToCart = useAppStore((s) => s.addToCart);
  const skinType = useAppStore((s) => s.skinType);

  const [tab, setTab] = useState<Tab>('details');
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
    const skinName = skinType
      ? SKIN_TYPE_NAME[skinType]
        ? t(SKIN_TYPE_NAME[skinType])
        : skinType
      : '';
    return {
      stars: Math.min(5, s),
      label: !skinType
        ? t({
            ko: '진단 후 매칭 점수가 나와요',
            en: 'Take the quiz to see your match',
            th: 'ทำแบบทดสอบเพื่อดูคะแนนความเข้ากัน',
          })
        : isMatch
          ? t({
              ko: `${skinName}에 잘 맞아요`,
              en: `Great for ${skinName.toLowerCase()} skin`,
              th: `เหมาะกับผิว${skinName}`,
            })
          : isMismatch
            ? t({
                ko: `${skinName}에는 추천하지 않아요`,
                en: `Not recommended for ${skinName.toLowerCase()} skin`,
                th: `ไม่แนะนำสำหรับผิว${skinName}`,
              })
            : t({
                ko: `${skinName}에 무난해요`,
                en: `Fine for ${skinName.toLowerCase()} skin`,
                th: `ใช้ได้กับผิว${skinName}`,
              }),
      isMatch,
      isMismatch,
    };
  }, [product, skinType, t]);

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
          <span>
            🛒{' '}
            {t({
              ko: `${product.totalSold.toLocaleString()}개 판매`,
              en: `${product.totalSold.toLocaleString()} sold`,
              th: `ขายแล้ว ${product.totalSold.toLocaleString()}`,
            })}
          </span>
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
            {t({
              ko: '이 제품, 당신의 피부에 ',
              en: 'For your skin, this is ',
              th: 'สำหรับผิวคุณ ',
            })}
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
              {t({ ko: '진단', en: 'Quiz', th: 'ทดสอบ' })}{' '}
              <ChevronRight size={11} />
            </button>
          )}
        </div>
      </section>

      {/* ── 셀럽 영상 갤러리 (상품 상세 = 영상이 먼저) ──────── */}
      {productVideos.length > 0 && (
        <section className="mt-5">
          <div className="flex items-end justify-between px-5 mb-3">
            <h3 className="text-[15px] font-extrabold text-text-black tracking-tight">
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
        <div className="flex items-baseline gap-2">
          <span className="text-[26px] font-extrabold tracking-tight text-text-black">
            ${product.salePrice.toLocaleString()}
          </span>
          <span className="text-[12px] text-text-gray">/ {product.volume}</span>
        </div>
        <p className="text-[12px] text-text-gray mt-1">
          {t({
            ko: '정가 · 시그니처 키트 포함',
            en: 'List price · signature kit included',
            th: 'ราคาเต็ม · รวมเซ็ตซิกเนเจอร์',
          })}
        </p>
      </section>

      {/* FOMO */}
      <section className="px-5 mt-4 space-y-2">
        <div className="bg-brand-mintBg rounded-2xl px-4 py-3 flex items-center gap-2">
          <Users size={14} className="text-brand-mint" />
          <p className="text-[12px] text-text-black font-semibold">
            {t({
              ko: '지금 ',
              en: '',
              th: 'ขณะนี้ ',
            })}
            <span className="text-brand-mint font-extrabold">
              {t({
                ko: `${product.viewersNow}명`,
                en: `${product.viewersNow} people`,
                th: `${product.viewersNow} คน`,
              })}
            </span>
            {t({
              ko: '이 이 상품을 보고 있어요',
              en: ' are viewing this right now',
              th: ' กำลังดูสินค้านี้',
            })}
          </p>
        </div>
        <div className="bg-brand-coral/10 rounded-2xl px-4 py-3 flex items-center gap-2">
          <Flame size={14} className="text-brand-coral" />
          <p className="text-[12px] text-text-black font-semibold">
            {t({ ko: '남은 재고 ', en: 'Only ', th: 'เหลือ ' })}
            <span className="text-brand-coral font-extrabold">
              {t({
                ko: `${product.stockLeft}개`,
                en: `${product.stockLeft} left`,
                th: `${product.stockLeft} ชิ้น`,
              })}
            </span>
          </p>
        </div>
      </section>

      {/* Creator block */}
      {creator && (
        <section className="px-5 mt-6">
          <p className="text-[11px] font-extrabold text-brand-mint tracking-wider mb-2">
            📹{' '}
            {t({
              ko: '이 제품을 쓰는 크리에이터',
              en: 'Creator using this',
              th: 'ครีเอเตอร์ที่ใช้สินค้านี้',
            })}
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
                {t({
                  ko: `${creator.name}의 루틴에서 사용`,
                  en: `Used in ${creator.name}'s routine`,
                  th: `ใช้ในรูทีนของ ${creator.name}`,
                })}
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
              💬{' '}
              {t({
                ko: '크리에이터 한마디',
                en: 'A note from the creator',
                th: 'ข้อความจากครีเอเตอร์',
              })}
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
          {TAB_KEYS.map((key) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`flex-1 py-3 text-[13px] font-bold transition-colors relative ${
                tab === key ? 'text-text-black' : 'text-text-light'
              }`}
            >
              {t(TAB_LABELS[key])}
              {tab === key && (
                <motion.div
                  layoutId="pdp-tab"
                  className="absolute bottom-0 inset-x-0 h-[2px] bg-brand-mint"
                />
              )}
            </button>
          ))}
        </div>

        <div className="pt-5 text-[13px] text-text-black leading-relaxed">
          {tab === 'details' && (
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
                {t({
                  ko: `${product.brand}의 시그니처 라인. 매일의 루틴에 자연스럽게 녹아드는 구성으로, 결과 톤을 함께 다듬어 줍니다.`,
                  en: `${product.brand}'s signature line. Designed to slip into your daily routine and refine texture and tone over time.`,
                  th: `ไลน์ซิกเนเจอร์ของ ${product.brand} ออกแบบมาให้เข้ากับรูทีนประจำวันของคุณ ปรับปรุงพื้นผิวและสีผิวอย่างค่อยเป็นค่อยไป`,
                })}
              </p>
            </div>
          )}
          {tab === 'ingredients' && <p>{product.ingredients}</p>}
          {tab === 'howto' && <p>{product.howToUse}</p>}
        </div>
      </section>

      {/* Reviews */}
      <section className="px-5 mt-10">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[16px] font-extrabold text-text-black">
            {t({ ko: '리뷰', en: 'Reviews', th: 'รีวิว' })} (
            {product.reviewCount.toLocaleString()})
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
          <button className="w-full mt-3 py-3 rounded-full border border-surface-line text-[13px] font-bold text-text-black">
            {t({
              ko: '리뷰 전체 보기 →',
              en: 'See all reviews →',
              th: 'ดูรีวิวทั้งหมด →',
            })}
          </button>
        )}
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
          className="flex-1 h-12 bg-brand-mint text-white rounded-xl font-extrabold text-[15px] shadow-[0_8px_20px_rgba(62,226,176,0.35)]"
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
