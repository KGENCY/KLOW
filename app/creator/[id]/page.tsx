'use client';

import { useEffect, useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Heart, Share2, BadgeCheck, Sparkles } from 'lucide-react';
import MobileFrame from '@/components/layout/MobileFrame';
import RoutineStepCard from '@/components/creator/RoutineStepCard';
import HeroVideo from '@/components/creator/HeroVideo';
import RoutineTabs from '@/components/creator/RoutineTabs';
import SocialLinks from '@/components/creator/SocialLinks';
import VideoClipModal from '@/components/product/VideoClipModal';
import CountdownBar from '@/components/common/CountdownBar';
import { getCreatorById, getProductById, Product } from '@/data/mock';
import { useAppStore } from '@/store/useAppStore';

export default function CreatorDetail() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const creator = getCreatorById(params.id);

  const addToCart = useAppStore((s) => s.addToCart);
  const selectedProducts = useAppStore((s) => s.selectedProducts);
  const toggleProduct = useAppStore((s) => s.toggleProduct);
  const resetSelection = useAppStore((s) => s.resetSelection);

  const [activeRoutineId, setActiveRoutineId] = useState<string>('');
  const [clipOpen, setClipOpen] = useState(false);
  const [clipSrc, setClipSrc] = useState<string | null>(null);
  const [clipTitle, setClipTitle] = useState('');

  const activeRoutine = useMemo(() => {
    if (!creator) return undefined;
    return (
      creator.routines.find((r) => r.id === activeRoutineId) ??
      creator.routines.find((r) => r.timeOfDay === 'morning') ??
      creator.routines[0]
    );
  }, [creator, activeRoutineId]);

  // Initialize active routine + selection on mount / route change
  useEffect(() => {
    if (!creator) return;
    const initial =
      creator.routines.find((r) => r.timeOfDay === 'morning') ??
      creator.routines[0];
    if (initial) {
      setActiveRoutineId(initial.id);
      resetSelection(initial.products);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [creator?.id]);

  if (!creator) {
    return (
      <MobileFrame>
        <div className="p-10 text-center text-text-gray">
          크리에이터를 찾을 수 없어요.
        </div>
      </MobileFrame>
    );
  }

  const routineProducts: Product[] = (activeRoutine?.products ?? [])
    .map((id) => getProductById(id))
    .filter(Boolean) as Product[];

  const isProductSelected = (pid: string) => selectedProducts[pid] ?? true;
  const selectedList = routineProducts.filter((p) => isProductSelected(p.id));
  const allSelected =
    selectedList.length === routineProducts.length &&
    routineProducts.length > 0;

  const individualTotal = selectedList.reduce((s, p) => s + p.salePrice, 0);
  const bundleTotal = activeRoutine?.bundlePrice ?? individualTotal;
  const displayedTotal = allSelected ? bundleTotal : individualTotal;

  const handleTabChange = (id: string) => {
    setActiveRoutineId(id);
    const r = creator.routines.find((x) => x.id === id);
    if (r) resetSelection(r.products);
  };

  const handleAdd = () => {
    if (selectedList.length === 0) return;
    addToCart(
      selectedList.map((p) => p.id),
      creator.id,
    );
    router.push('/cart');
  };

  const openClip = (p: Product) => {
    setClipSrc(p.videoClipUrl);
    setClipTitle(p.name);
    setClipOpen(true);
  };

  return (
    <MobileFrame className="pb-32">
      {/* Hero */}
      <section className="relative w-full h-[520px]">
        <HeroVideo
          src={creator.heroVideoUrl}
          poster={creator.heroImage}
          alt={creator.name}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/85 pointer-events-none" />

        <header className="absolute top-0 inset-x-0 flex items-center justify-between px-5 pt-5 z-10">
          <button
            onClick={() => router.back()}
            className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center"
          >
            <ChevronLeft size={20} className="text-white" />
          </button>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
              <Heart size={18} className="text-white" />
            </button>
            <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
              <Share2 size={18} className="text-white" />
            </button>
          </div>
        </header>

        {/* Profile bottom */}
        <div className="absolute inset-x-0 bottom-0 px-5 pb-6 text-white z-10">
          <div className="flex items-end gap-3">
            <div className="relative w-16 h-16 rounded-full overflow-hidden ring-4 ring-white/30 flex-shrink-0">
              <Image
                src={creator.profileImage}
                alt={creator.name}
                fill
                className="object-cover"
                sizes="64px"
              />
            </div>
            <div className="flex-1 pb-1 min-w-0">
              <p className="text-[11px] opacity-80">{creator.handle}</p>
              <h1 className="text-[24px] font-extrabold tracking-tight leading-tight">
                {creator.name}
              </h1>
              <p className="text-[12px] opacity-90 mt-0.5">
                팔로워 {creator.followers} · {creator.skinType}
              </p>
            </div>
            <div className="flex flex-col items-end gap-2 pb-1">
              <SocialLinks
                instagram={creator.instagram}
                tiktok={creator.tiktok}
              />
            </div>
          </div>
        </div>
      </section>

      <CountdownBar />

      {/* Story */}
      <section className="px-5 pt-6">
        <div className="bg-surface-gray rounded-3xl p-5 relative">
          <div className="absolute top-3 left-5 text-brand-mint text-[36px] font-serif leading-none">
            “
          </div>
          <p className="text-[14px] text-text-black leading-relaxed pt-5 pl-2">
            {creator.story}
          </p>
        </div>
      </section>

      {/* Routine tabs */}
      <section className="px-5 pt-8">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[11px] text-brand-mint font-extrabold tracking-wider">
            ROUTINE · {creator.routines.length}개
          </span>
          {creator.isReal && (
            <span className="inline-flex items-center gap-1 bg-brand-mintBg px-2 py-0.5 rounded-full">
              <BadgeCheck size={11} className="text-brand-mint" />
              <span className="text-[10px] font-bold text-text-black">
                실제 판매 중
              </span>
            </span>
          )}
        </div>
        <RoutineTabs
          routines={creator.routines}
          activeId={activeRoutine?.id ?? ''}
          onChange={handleTabChange}
        />
      </section>

      {/* Routine content */}
      <AnimatePresence mode="wait">
        {activeRoutine && (
          <motion.section
            key={activeRoutine.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.28 }}
            className="px-5 pt-5"
          >
            <h2 className="text-[20px] font-extrabold tracking-tight text-text-black leading-snug">
              {activeRoutine.title}
            </h2>
            <p className="text-[13px] text-text-gray mt-1">
              {activeRoutine.subtitle} · {activeRoutine.description}
            </p>

            <div className="mt-7 space-y-6">
              {routineProducts.map((p, i) => (
                <RoutineStepCard
                  key={p.id}
                  product={p}
                  index={i}
                  isLast={i === routineProducts.length - 1}
                  selected={isProductSelected(p.id)}
                  onToggleSelect={() => toggleProduct(p.id)}
                  onPlayClip={() => openClip(p)}
                />
              ))}
            </div>

            {/* Bundle save callout */}
            <div className="mt-8 bg-gradient-to-br from-brand-mint to-emerald-400 rounded-3xl p-5 text-white">
              <p className="text-[12px] font-bold opacity-90">
                전체로 함께 사면
              </p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-[28px] font-extrabold">
                  {activeRoutine.savedAmount.toLocaleString()}원
                </span>
                <span className="text-[14px] font-bold opacity-90">절약</span>
              </div>
              <p className="text-[12px] mt-1 opacity-90">
                낱개 {activeRoutine.originalTotal.toLocaleString()}원 → 루틴가{' '}
                {activeRoutine.bundlePrice.toLocaleString()}원
              </p>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Sticky bottom bar */}
      <motion.div
        initial={{ y: 80, x: '-50%' }}
        animate={{ y: 0, x: '-50%' }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 22 }}
        className="fixed bottom-0 left-1/2 w-full max-w-[480px] bg-white border-t border-surface-line z-30"
      >
        <div className="px-5 py-3.5">
          {!allSelected && selectedList.length > 0 && (
            <div className="mb-2 flex items-center gap-1 text-[11px] font-bold text-brand-mint">
              <Sparkles size={11} />
              전체 선택 시 추가{' '}
              {(individualTotal - bundleTotal > 0
                ? individualTotal - bundleTotal
                : 0
              ).toLocaleString()}
              원 할인
            </div>
          )}
          <div className="flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-[11px] text-text-gray font-semibold">
                선택 {selectedList.length}개{' '}
                {allSelected && (
                  <span className="text-brand-mint">· 루틴가 적용</span>
                )}
              </p>
              <div className="flex items-baseline gap-1.5">
                <span className="text-text-black text-[20px] font-extrabold tracking-tight">
                  {displayedTotal.toLocaleString()}원
                </span>
              </div>
            </div>
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={handleAdd}
              disabled={selectedList.length === 0}
              className="bg-brand-mint disabled:bg-surface-line disabled:text-text-light text-white rounded-full px-6 py-3.5 font-extrabold text-[14px] shadow-[0_8px_20px_rgba(62,226,176,0.35)] whitespace-nowrap"
            >
              담기 →
            </motion.button>
          </div>
        </div>
      </motion.div>

      <VideoClipModal
        open={clipOpen}
        onClose={() => setClipOpen(false)}
        src={clipSrc}
        title={clipTitle}
      />
    </MobileFrame>
  );
}
