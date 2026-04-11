'use client';

import { useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  Heart,
  Share2,
  BadgeCheck,
  Play,
  Users,
  Droplets,
  Instagram,
  ShoppingBag,
} from 'lucide-react';
import MobileFrame from '@/components/layout/MobileFrame';
import CreatorVideoGrid from '@/components/creator/CreatorVideoGrid';
import CompactRoutine from '@/components/creator/CompactRoutine';
import {
  getCreatorById,
  getProductById,
  getVideosByCreator,
  Product,
} from '@/data/mock';
import { getCountryByCode } from '@/data/countries';
import { useAppStore } from '@/store/useAppStore';
import { useT, SKIN_TYPE_NAME } from '@/lib/i18n';

export default function CreatorDetail() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const creator = getCreatorById(params.id);
  const t = useT();

  const addToCart = useAppStore((s) => s.addToCart);
  const userSkinType = useAppStore((s) => s.skinType);

  const creatorVideos = useMemo(
    () => (creator ? getVideosByCreator(creator.id) : []),
    [creator],
  );

  // "이 크리에이터가 파는 제품" = 모든 루틴에 포함된 제품 ∪ 영상에 등장한 제품
  const sellingProducts: Product[] = useMemo(() => {
    if (!creator) return [];
    const seen = new Set<string>();
    const out: Product[] = [];
    const add = (pid: string) => {
      if (seen.has(pid)) return;
      seen.add(pid);
      const p = getProductById(pid);
      if (p) out.push(p);
    };
    creator.routines.forEach((r) => r.products.forEach(add));
    creatorVideos.forEach((v) => v.productIds.forEach(add));
    return out;
  }, [creator, creatorVideos]);

  if (!creator) {
    return (
      <MobileFrame>
        <div className="p-10 text-center text-text-gray">
          {t({
            ko: '크리에이터를 찾을 수 없어요.',
            en: "We couldn't find that creator.",
            th: 'ไม่พบครีเอเตอร์นี้',
          })}
        </div>
      </MobileFrame>
    );
  }

  const country = getCountryByCode(creator.country);
  const isSameSkinType =
    !!userSkinType && userSkinType === creator.skinType;

  const handleAddAllToCart = () => {
    if (sellingProducts.length === 0) return;
    addToCart(sellingProducts.map((p) => p.id), creator.id);
  };

  const handleBuyAllNow = () => {
    if (sellingProducts.length === 0) return;
    addToCart(sellingProducts.map((p) => p.id), creator.id);
    router.push('/bag');
  };

  return (
    <MobileFrame className="pb-32">
      {/* ─────────────────────────────────────────────
          HERO — 깔끔한 프로필
         ───────────────────────────────────────────── */}
      <header className="flex items-center justify-between px-5 pt-5">
        <button
          onClick={() => router.back()}
          className="w-10 h-10 rounded-full bg-surface-gray flex items-center justify-center"
        >
          <ChevronLeft size={20} className="text-text-black" />
        </button>
        <button className="w-10 h-10 rounded-full bg-surface-gray flex items-center justify-center">
          <Share2 size={18} className="text-text-black" />
        </button>
      </header>

      <section className="px-5 pt-4">
        <div className="flex items-start gap-4">
          <div className="relative w-[92px] h-[92px] rounded-full flex-shrink-0 klow-gradient p-[3px]">
            <div className="relative w-full h-full rounded-full overflow-hidden bg-white p-[2px]">
              <div className="relative w-full h-full rounded-full overflow-hidden">
                <Image
                  src={creator.profileImage}
                  alt={creator.name}
                  fill
                  className="object-cover"
                  sizes="88px"
                  priority
                />
              </div>
            </div>
          </div>

          <div className="flex-1 min-w-0 pt-1">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h1 className="text-[22px] font-extrabold tracking-tight text-text-black leading-tight">
                {creator.name}
              </h1>
              {creator.isReal && (
                <BadgeCheck size={18} className="text-brand-purple" />
              )}
            </div>
            <p className="text-[12px] text-text-gray font-semibold mt-0.5">
              {creator.handle}
            </p>

            <div className="flex items-center gap-1.5 mt-2 flex-wrap">
              {country && (
                <span className="inline-flex items-center gap-1 bg-surface-gray rounded-full px-2.5 py-1 text-[11px] font-bold text-text-black">
                  <span className="text-[13px] leading-none">
                    {country.flag}
                  </span>
                  {t({ ko: country.name, en: country.en, th: country.en })}
                </span>
              )}
              <span className="inline-flex items-center gap-1 bg-surface-gray rounded-full px-2.5 py-1 text-[11px] font-bold text-text-black">
                <Users size={11} />
                {creator.followers}
              </span>
              <span className="inline-flex items-center gap-1 bg-gradient-to-r from-brand-pink/15 to-brand-purple/15 rounded-full px-2.5 py-1 text-[11px] font-bold text-brand-purple">
                <Droplets size={11} />
                {SKIN_TYPE_NAME[creator.skinType]
                  ? t(SKIN_TYPE_NAME[creator.skinType])
                  : creator.skinType}
              </span>
            </div>
          </div>
        </div>

        {/* 같은 피부타입 매칭 + 관심사 태그 */}
        <div className="mt-4 flex items-center gap-2 flex-wrap">
          {isSameSkinType && (
            <span className="inline-flex items-center gap-1 klow-gradient text-white rounded-full px-3 py-1.5 text-[11px] font-extrabold">
              <Sparkle />
              {(() => {
                const sk = SKIN_TYPE_NAME[creator.skinType]
                  ? t(SKIN_TYPE_NAME[creator.skinType])
                  : creator.skinType;
                return t({
                  ko: `나랑 같은 ${sk}`,
                  en: `Same ${sk.toLowerCase()} skin as you`,
                  th: `${sk}เหมือนคุณ`,
                });
              })()}
            </span>
          )}
          {creator.matchTags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-bold text-text-gray bg-surface-gray rounded-full px-2.5 py-1.5"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* 소셜 */}
        <div className="mt-4 flex items-center gap-2">
          {creator.instagram && (
            <a
              href={creator.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 h-10 rounded-full border border-surface-line text-[12px] font-bold text-text-black"
            >
              <Instagram size={14} />
              {t({ ko: '인스타그램', en: 'Instagram', th: 'อินสตาแกรม' })}
            </a>
          )}
          {creator.tiktok && (
            <a
              href={creator.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 h-10 rounded-full border border-surface-line text-[12px] font-bold text-text-black"
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V8.84a8.16 8.16 0 0 0 4.77 1.52V6.93a4.85 4.85 0 0 1-1.84-.24z" />
              </svg>
              {t({ ko: '틱톡', en: 'TikTok', th: 'TikTok' })}
            </a>
          )}
        </div>
      </section>

      {/* ─────────────────────────────────────────────
          VIDEO GRID — 2×2, 4개 초과 시 가로 페이지네이션
         ───────────────────────────────────────────── */}
      {creatorVideos.length > 0 && (
        <section className="pt-8">
          <div className="px-5 mb-4">
            <span className="text-[11px] klow-gradient-text font-extrabold tracking-wider">
              CREATOR REELS · {creatorVideos.length}
            </span>
            <h2 className="text-[15px] font-extrabold text-text-black mt-0.5">
              {t({
                ko: `${creator.name}님이 직접 보여드려요`,
                en: `${creator.name} shows you in person`,
                th: `${creator.name} โชว์ให้คุณเอง`,
              })}
            </h2>
          </div>
          <CreatorVideoGrid videos={creatorVideos} creatorId={creator.id} />
        </section>
      )}

      {/* ─────────────────────────────────────────────
          SELLING PRODUCTS — 크리에이터가 파는 제품
         ───────────────────────────────────────────── */}
      {sellingProducts.length > 0 && (
        <section className="pt-10">
          <div className="px-5 mb-3">
            <span className="text-[11px] klow-gradient-text font-extrabold tracking-wider">
              SHOP · {sellingProducts.length}
            </span>
            <h2 className="text-[15px] font-extrabold text-text-black mt-0.5">
              {t({
                ko: `${creator.name}님이 파는 제품`,
                en: `Products from ${creator.name}`,
                th: `สินค้าจาก ${creator.name}`,
              })}
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3 px-5">
            {sellingProducts.map((p) => (
              <button
                key={p.id}
                onClick={() => router.push(`/product/${p.id}`)}
                className="text-left"
              >
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-surface-gray">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 480px) 50vw, 240px"
                  />
                  {p.videoClipUrl && (
                    <div className="absolute top-2 left-2 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-black/65 backdrop-blur">
                      <Play size={9} className="text-white" fill="white" />
                      <span className="text-[9px] font-bold text-white">
                        {t({ ko: '영상', en: 'Video', th: 'วิดีโอ' })}
                      </span>
                    </div>
                  )}
                  {p.discount > 0 && (
                    <div className="absolute bottom-2 left-2 px-1.5 py-0.5 rounded-md klow-gradient text-white text-[10px] font-extrabold">
                      {p.discount}%
                    </div>
                  )}
                </div>
                <p className="text-[10px] text-text-gray font-bold mt-2">
                  {p.brand}
                </p>
                <p className="text-[12px] font-semibold text-text-black leading-tight line-clamp-2 mt-0.5">
                  {p.name}
                </p>
                <p className="text-[13px] font-extrabold text-text-black mt-1">
                  ${p.salePrice.toLocaleString()}
                </p>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* ─────────────────────────────────────────────
          COMPACT ROUTINE — 하단 작은 세로 리스트
         ───────────────────────────────────────────── */}
      <CompactRoutine routines={creator.routines} />

      {/* ─────────────────────────────────────────────
          STICKY BOTTOM — 하트 | 담기 | 바로구매
         ───────────────────────────────────────────── */}
      <motion.div
        initial={{ y: 80, x: '-50%' }}
        animate={{ y: 0, x: '-50%' }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 22 }}
        className="fixed bottom-0 left-1/2 w-full max-w-[480px] bg-white border-t border-surface-line z-30"
      >
        <div className="px-4 py-3 flex items-center gap-2">
          <button
            aria-label={t({ ko: '찜', en: 'Save', th: 'บันทึก' })}
            className="w-12 h-12 rounded-2xl border border-surface-line flex items-center justify-center flex-shrink-0"
          >
            <Heart size={20} className="text-text-black" />
          </button>
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={handleAddAllToCart}
            className="h-12 px-4 rounded-2xl border border-surface-line flex items-center justify-center gap-1.5 flex-shrink-0"
          >
            <ShoppingBag size={16} className="text-text-black" />
            <span className="text-[12px] font-extrabold text-text-black">
              {t({ ko: '담기', en: 'Add', th: 'เพิ่ม' })}
            </span>
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleBuyAllNow}
            className="flex-1 h-12 rounded-2xl bg-[#7C3AED] text-white font-extrabold text-[14px]"
          >
            {t({ ko: '바로구매', en: 'Buy now', th: 'ซื้อเลย' })}
          </motion.button>
        </div>
      </motion.div>
    </MobileFrame>
  );
}

function Sparkle() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0l2.4 8.4L24 12l-9.6 3.6L12 24l-2.4-8.4L0 12l9.6-3.6L12 0z" />
    </svg>
  );
}
