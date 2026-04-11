'use client';

import { useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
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
  Sun,
  Moon,
} from 'lucide-react';
import MobileFrame from '@/components/layout/MobileFrame';
import RoutineStepCard from '@/components/creator/RoutineStepCard';
import {
  getCreatorById,
  getProductById,
  getVideosByCreator,
  Product,
  Routine,
} from '@/data/mock';
import { getCountryByCode } from '@/data/countries';
import { useAppStore } from '@/store/useAppStore';
import { useT, type Translatable, SKIN_TYPE_NAME } from '@/lib/i18n';

type RoutineKind = 'morning' | 'evening';

export default function CreatorDetail() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const creator = getCreatorById(params.id);
  const t = useT();

  const addToCart = useAppStore((s) => s.addToCart);
  const userSkinType = useAppStore((s) => s.skinType);

  const [activeKind, setActiveKind] = useState<RoutineKind>('morning');

  const creatorVideos = useMemo(
    () => (creator ? getVideosByCreator(creator.id) : []),
    [creator],
  );

  const morningRoutine = creator?.routines.find(
    (r) => r.timeOfDay === 'morning',
  );
  const eveningRoutine = creator?.routines.find(
    (r) => r.timeOfDay === 'evening',
  );

  const activeRoutine: Routine | undefined =
    activeKind === 'morning' ? morningRoutine : eveningRoutine;

  // 활성 루틴에 없는 다른 판매 제품
  const otherProducts: Product[] = useMemo(() => {
    if (!creator) return [];
    const activeIds = new Set(activeRoutine?.products ?? []);
    const seen = new Set<string>();
    const out: Product[] = [];
    creator.routines.forEach((r) =>
      r.products.forEach((pid) => {
        if (!activeIds.has(pid) && !seen.has(pid)) {
          seen.add(pid);
          const p = getProductById(pid);
          if (p) out.push(p);
        }
      }),
    );
    return out;
  }, [creator, activeRoutine]);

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

  const routineProducts: Product[] = (activeRoutine?.products ?? [])
    .map((id) => getProductById(id))
    .filter(Boolean) as Product[];

  const handleAddToCart = () => {
    if (routineProducts.length === 0) return;
    addToCart(routineProducts.map((p) => p.id), creator.id);
  };

  const handleBuyNow = () => {
    if (routineProducts.length === 0) return;
    addToCart(routineProducts.map((p) => p.id), creator.id);
    router.push('/bag');
  };

  const tabs: { kind: RoutineKind; label: Translatable; icon: typeof Sun; routine?: Routine }[] = [
    {
      kind: 'morning',
      label: { ko: '아침 루틴', en: 'Morning routine', th: 'รูทีนเช้า' },
      icon: Sun,
      routine: morningRoutine,
    },
    {
      kind: 'evening',
      label: { ko: '저녁 루틴', en: 'Evening routine', th: 'รูทีนเย็น' },
      icon: Moon,
      routine: eveningRoutine,
    },
  ].filter((tab) => !!tab.routine) as any;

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
          {creator.matchTags.slice(0, 3).map((t) => (
            <span
              key={t}
              className="text-[11px] font-bold text-text-gray bg-surface-gray rounded-full px-2.5 py-1.5"
            >
              {t}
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
          CREATOR VIDEOS
         ───────────────────────────────────────────── */}
      {creatorVideos.length > 0 && (
        <section className="pt-8">
          <div className="px-5 mb-3">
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
          <div className="flex gap-2.5 overflow-x-auto px-5 pb-1 no-scrollbar">
            {creatorVideos.map((v) => (
              <button
                key={v.id}
                onClick={() => router.push(`/videos?v=${v.id}`)}
                className="relative flex-shrink-0 w-[140px] aspect-[9/14] rounded-2xl overflow-hidden bg-surface-gray"
              >
                <Image
                  src={v.thumbnailUrl}
                  alt={v.title}
                  fill
                  className="object-cover"
                  sizes="140px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-11 h-11 rounded-full bg-white/95 flex items-center justify-center shadow-lg">
                    <Play
                      size={18}
                      className="text-text-black ml-0.5"
                      fill="currentColor"
                    />
                  </div>
                </div>
                <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded-full bg-black/55 backdrop-blur text-[9px] font-bold text-white">
                  {v.durationSec}s
                </div>
                <div className="absolute inset-x-0 bottom-0 p-2.5">
                  <p className="text-[11px] font-bold text-white leading-tight line-clamp-2">
                    {v.title}
                  </p>
                  <p className="text-[9px] text-white/80 mt-0.5">
                    {t({
                      ko: `조회 ${(v.views / 1000).toFixed(0)}K`,
                      en: `${(v.views / 1000).toFixed(0)}K views`,
                      th: `${(v.views / 1000).toFixed(0)}K วิว`,
                    })}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* ─────────────────────────────────────────────
          ROUTINE TABS — 가로 두 칸 (아침 / 저녁)
         ───────────────────────────────────────────── */}
      <section className="px-5 pt-10">
        <div className="grid grid-cols-2 gap-2 p-1 bg-surface-gray rounded-2xl">
          {tabs.map((tab) => {
            const active = tab.kind === activeKind;
            const Icon = tab.icon;
            return (
              <motion.button
                key={tab.kind}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveKind(tab.kind)}
                className={`relative h-12 rounded-xl flex items-center justify-center gap-1.5 transition-colors ${
                  active
                    ? 'bg-white shadow-sm text-text-black'
                    : 'text-text-gray'
                }`}
              >
                <Icon
                  size={15}
                  className={
                    active
                      ? tab.kind === 'morning'
                        ? 'text-amber-500'
                        : 'text-indigo-500'
                      : 'text-text-gray'
                  }
                />
                <span className="text-[13px] font-extrabold">
                  {t(tab.label)}
                </span>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* ─────────────────────────────────────────────
          ROUTINE CONTENT
         ───────────────────────────────────────────── */}
      <AnimatePresence mode="wait">
        {activeRoutine && (
          <motion.section
            key={activeRoutine.id}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.25 }}
            className="px-5 pt-6"
          >
            <p className="text-[12px] text-text-gray font-semibold">
              {activeRoutine.subtitle} ·{' '}
              {t({
                ko: `${routineProducts.length}단계`,
                en: `${routineProducts.length} steps`,
                th: `${routineProducts.length} ขั้นตอน`,
              })}
            </p>

            <div className="mt-5 space-y-6">
              {routineProducts.map((p, i) => (
                <RoutineStepCard
                  key={p.id}
                  product={p}
                  index={i}
                  isLast={i === routineProducts.length - 1}
                />
              ))}
            </div>

            {/* Bundle pricing — 가격 강조 */}
            <div className="mt-8 bg-gradient-to-br from-brand-pink/8 via-white to-brand-purple/8 border border-brand-purple/30 rounded-3xl p-5">
              <p className="text-[11px] font-extrabold klow-gradient-text tracking-wider">
                {t({
                  ko: `ROUTINE BUNDLE · ${routineProducts.length}개 함께`,
                  en: `ROUTINE BUNDLE · ${routineProducts.length} items together`,
                  th: `เซ็ตรูทีน · ${routineProducts.length} รายการ`,
                })}
              </p>

              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-[13px] text-text-light line-through font-semibold">
                  ${activeRoutine.originalTotal.toLocaleString()}
                </span>
                <span className="text-[11px] font-extrabold text-brand-coral">
                  −{activeRoutine.savedPercent}%
                </span>
              </div>

              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-[20px] font-extrabold text-text-black">
                  $
                </span>
                <span className="text-[32px] font-extrabold text-text-black tracking-tight">
                  {activeRoutine.bundlePrice.toLocaleString()}
                </span>
              </div>

              <div className="mt-3 inline-flex items-center gap-1 klow-gradient rounded-full px-2.5 py-1">
                <span className="text-[11px] font-extrabold text-white">
                  {t({
                    ko: `$${activeRoutine.savedAmount.toLocaleString()} 절약`,
                    en: `Save $${activeRoutine.savedAmount.toLocaleString()}`,
                    th: `ประหยัด $${activeRoutine.savedAmount.toLocaleString()}`,
                  })}
                </span>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* ─────────────────────────────────────────────
          OTHER PRODUCTS
         ───────────────────────────────────────────── */}
      {otherProducts.length > 0 && (
        <section className="pt-10">
          <div className="px-5 mb-3">
            <span className="text-[11px] klow-gradient-text font-extrabold tracking-wider">
              ALSO SELLING
            </span>
            <h2 className="text-[15px] font-extrabold text-text-black mt-0.5">
              {t({
                ko: `${creator.name}님이 함께 판매하는 제품`,
                en: `Other products from ${creator.name}`,
                th: `สินค้าอื่นจาก ${creator.name}`,
              })}
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3 px-5">
            {otherProducts.map((p) => (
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
            onClick={handleAddToCart}
            className="h-12 px-4 rounded-2xl border border-surface-line flex items-center justify-center gap-1.5 flex-shrink-0"
          >
            <ShoppingBag size={16} className="text-text-black" />
            <span className="text-[12px] font-extrabold text-text-black">
              {t({ ko: '담기', en: 'Add', th: 'เพิ่ม' })}
            </span>
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleBuyNow}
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
