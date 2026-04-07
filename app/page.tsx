'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, Sparkles, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import VideoFeedCard from '@/components/video/VideoFeedCard';
import SkinCard from '@/components/common/SkinCard';
import {
  videos as allVideos,
  creators,
  getRecommendedVideos,
  getTrendingVideos,
  getProductById,
  FEED_THEMES,
  type Video,
  type VideoTheme,
} from '@/data/mock';
import { useAppStore } from '@/store/useAppStore';

type FeedTab =
  | { kind: 'foryou' }
  | { kind: 'following' }
  | { kind: 'theme'; theme: VideoTheme };

const TAB_STORAGE_KEY = 'klow.routineCardDismissed.v1';

export default function HomeFeed() {
  const router = useRouter();
  const skinType = useAppStore((s) => s.skinType);
  const followedCreators = useAppStore((s) => s.followedCreators);

  const [tab, setTab] = useState<FeedTab>({ kind: 'foryou' });
  const [muted, setMuted] = useState(true);
  const [activeIdx, setActiveIdx] = useState(0);
  const [routineCardOpen, setRoutineCardOpen] = useState(true);

  // Restore dismissed state for the pinned routine card (per session)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (sessionStorage.getItem(TAB_STORAGE_KEY) === '1') {
      setRoutineCardOpen(false);
    }
  }, []);

  const dismissRoutineCard = () => {
    setRoutineCardOpen(false);
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(TAB_STORAGE_KEY, '1');
    }
  };

  // Today's celebrity (rotates daily — deterministic)
  const todaysCreator = useMemo(() => {
    const dayIndex = Math.floor(Date.now() / 86_400_000) % creators.length;
    return creators[dayIndex];
  }, []);
  const todaysRoutine =
    todaysCreator.routines.find((r) => r.timeOfDay === 'morning') ??
    todaysCreator.routines[0];

  // Build the feed list based on selected tab
  const feed: Video[] = useMemo(() => {
    if (tab.kind === 'foryou') {
      const base = skinType ? getRecommendedVideos(skinType) : getTrendingVideos();
      const ids = new Set(base.map((v) => v.id));
      const tail = allVideos.filter((v) => !ids.has(v.id));
      return [...base, ...tail];
    }
    if (tab.kind === 'following') {
      if (followedCreators.length === 0) return [];
      return allVideos.filter((v) => followedCreators.includes(v.creatorId));
    }
    return allVideos.filter((v) => v.themes.includes(tab.theme));
  }, [tab, skinType, followedCreators]);

  // Reset scroll/active when tab changes
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    setActiveIdx(0);
    if (containerRef.current) containerRef.current.scrollTo({ top: 0 });
  }, [tab]);

  // IntersectionObserver to track currently visible card
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            const idx = Number(
              (entry.target as HTMLElement).dataset.idx ?? '0',
            );
            setActiveIdx(idx);
          }
        });
      },
      { root, threshold: [0.6] },
    );
    cardRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [feed]);

  return (
    <main className="fixed inset-x-0 top-0 bottom-[64px] max-w-[480px] mx-auto bg-black overflow-hidden">
      {/* ── Top bar: brand + tabs + skin card ────────────────── */}
      <header className="absolute top-0 inset-x-0 z-30 pt-4 pb-2 bg-gradient-to-b from-black/70 via-black/30 to-transparent">
        <div className="flex items-center justify-between px-4">
          <h1 className="text-white text-[20px] font-extrabold tracking-tight">
            KLOW
          </h1>
          <SkinCard variant="dark" />
        </div>

        {/* Primary tabs (For You / Following) */}
        <div className="mt-3 flex items-center justify-center gap-6">
          <TabPill
            label="추천"
            active={tab.kind === 'foryou'}
            onClick={() => setTab({ kind: 'foryou' })}
          />
          <TabPill
            label="팔로잉"
            active={tab.kind === 'following'}
            onClick={() => setTab({ kind: 'following' })}
          />
        </div>

        {/* Theme strip */}
        <div className="mt-3 overflow-x-auto no-scrollbar">
          <div className="flex gap-2 px-4">
            {FEED_THEMES.map((t) => {
              const active = tab.kind === 'theme' && tab.theme === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab({ kind: 'theme', theme: t.id })}
                  className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-extrabold transition-colors ${
                    active
                      ? 'bg-white text-text-black'
                      : 'bg-white/15 text-white backdrop-blur'
                  }`}
                >
                  #{t.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* ── Today's celebrity routine — pinned card ──────────── */}
      <AnimatePresence>
        {routineCardOpen && tab.kind === 'foryou' && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute top-[150px] inset-x-3 z-20"
          >
            <div className="relative rounded-2xl bg-white/10 backdrop-blur-xl border border-white/15 p-3 pr-9 flex items-center gap-3">
              <Link
                href={`/creator/${todaysCreator.id}`}
                className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-white/20"
              >
                <Image
                  src={todaysCreator.profileImage}
                  alt={todaysCreator.name}
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </Link>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-extrabold tracking-wider text-brand-mint">
                  TODAY · {todaysCreator.name}의 루틴
                </p>
                <Link
                  href={`/creator/${todaysCreator.id}`}
                  className="block text-[12px] font-bold text-white leading-snug truncate"
                >
                  {todaysRoutine.title}
                </Link>
                <div className="mt-1 flex items-center gap-1">
                  {todaysRoutine.products.slice(0, 4).map((pid) => {
                    const p = getProductById(pid);
                    if (!p) return null;
                    return (
                      <div
                        key={pid}
                        className="relative w-5 h-5 rounded-full overflow-hidden border border-white/40 bg-white"
                      >
                        <Image
                          src={p.image}
                          alt={p.name}
                          fill
                          className="object-cover"
                          sizes="20px"
                        />
                      </div>
                    );
                  })}
                  <span className="text-[10px] font-bold text-white/70 ml-1">
                    {todaysRoutine.products.length}단계
                  </span>
                </div>
              </div>
              <Link
                href={`/creator/${todaysCreator.id}`}
                className="rounded-full bg-brand-mint text-white text-[11px] font-extrabold px-3 py-1.5 flex items-center gap-0.5 flex-shrink-0"
              >
                풀세트 <ChevronRight size={12} />
              </Link>
              <button
                onClick={dismissRoutineCard}
                aria-label="닫기"
                className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-white/20 flex items-center justify-center"
              >
                <X size={10} className="text-white" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Feed body ─────────────────────────────────────────── */}
      {feed.length > 0 ? (
        <div
          ref={containerRef}
          className="h-full w-full overflow-y-scroll snap-y snap-mandatory no-scrollbar"
        >
          {feed.map((v, i) => (
            <div
              key={`${tab.kind}-${v.id}`}
              data-idx={i}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="h-full w-full"
            >
              <VideoFeedCard
                video={v}
                active={i === activeIdx}
                muted={muted}
                onToggleMute={() => setMuted((m) => !m)}
              />
            </div>
          ))}
        </div>
      ) : (
        <EmptyFollowing onTest={() => router.push('/test')} />
      )}
    </main>
  );
}

function TabPill({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button onClick={onClick} className="relative pb-1">
      <span
        className={`text-[14px] font-extrabold tracking-tight transition-colors ${
          active ? 'text-white' : 'text-white/55'
        }`}
      >
        {label}
      </span>
      {active && (
        <motion.div
          layoutId="home-tab"
          className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-6 h-[2px] rounded-full bg-white"
        />
      )}
    </button>
  );
}

function EmptyFollowing({ onTest }: { onTest: () => void }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
      <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4">
        <Sparkles size={26} className="text-brand-mint" />
      </div>
      <h2 className="text-white text-[18px] font-extrabold leading-tight">
        아직 팔로잉한 셀럽이 없어요
      </h2>
      <p className="text-white/65 text-[13px] mt-2 leading-relaxed">
        진단을 마치면 내 피부와 닮은
        <br />
        셀럽을 자동으로 추천해 드려요.
      </p>
      <button
        onClick={onTest}
        className="mt-5 rounded-full bg-brand-mint text-white px-5 py-2.5 text-[13px] font-extrabold"
      >
        90초 진단 시작
      </button>
    </div>
  );
}
