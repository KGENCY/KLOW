'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

import VideoFeedCard from '@/components/video/VideoFeedCard';
import SkinCard from '@/components/common/SkinCard';
import {
  videos as allVideos,
  getRecommendedVideos,
  getTrendingVideos,
  FEED_THEMES,
  type Video,
  type VideoTheme,
} from '@/data/mock';
import { useAppStore } from '@/store/useAppStore';
import { useT, useTKo } from '@/lib/i18n';

type FeedTab =
  | { kind: 'foryou' }
  | { kind: 'theme'; theme: VideoTheme };

// How many themes does this video share with the average video already
// in the seed list? Used to order the "tail" so the feed drifts
// smoothly into nearby topics rather than jumping at random.
function videosByThemeOverlap(v: Video, seed: Video[]): number {
  if (seed.length === 0) return 0;
  const seedThemes = new Set<VideoTheme>();
  seed.forEach((s) => s.themes.forEach((t) => seedThemes.add(t)));
  return v.themes.filter((t) => seedThemes.has(t)).length;
}

export default function HomeFeedPage() {
  return (
    <Suspense
      fallback={
        <main className="fixed inset-x-0 top-0 bottom-[64px] max-w-[480px] mx-auto bg-black" />
      }
    >
      <HomeFeed />
    </Suspense>
  );
}

function HomeFeed() {
  const skinType = useAppStore((s) => s.skinType);
  const searchParams = useSearchParams();
  const t = useT();
  const tk = useTKo();

  // Initial tab: if arriving with ?theme=<id> (e.g. right after the
  // onboarding test), preselect that theme pill so the feed lands on
  // exactly the care the user just chose.
  const initialTab = useMemo<FeedTab>(() => {
    const t = searchParams?.get('theme');
    if (t && FEED_THEMES.some((ft) => ft.id === t)) {
      return { kind: 'theme', theme: t as VideoTheme };
    }
    return { kind: 'foryou' };
  }, [searchParams]);

  const [tab, setTab] = useState<FeedTab>(initialTab);
  const [muted, setMuted] = useState(true);
  const [activeIdx, setActiveIdx] = useState(0);

  // Sync when the URL theme changes (e.g. user re-runs onboarding)
  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  // Build the feed list based on selected tab.
  // For a theme tab we lead with that #category's videos but then keep
  // the feed alive by appending the rest — sorted so the next tag's
  // videos cluster together — so the user keeps swiping instead of
  // hitting a wall when the tag's clips run out.
  const feed: Video[] = useMemo(() => {
    if (tab.kind === 'foryou') {
      const base = skinType ? getRecommendedVideos(skinType) : getTrendingVideos();
      const ids = new Set(base.map((v) => v.id));
      const tail = allVideos.filter((v) => !ids.has(v.id));
      return [...base, ...tail];
    }
    const inTheme = allVideos.filter((v) => v.themes.includes(tab.theme));
    const inThemeIds = new Set(inTheme.map((v) => v.id));
    // Order remaining videos so videos that share the most other themes
    // with the current tag come first — gentle topic drift, not a jump.
    const rest = allVideos
      .filter((v) => !inThemeIds.has(v.id))
      .map((v) => {
        const themePeers = videosByThemeOverlap(v, inTheme);
        return { v, themePeers };
      })
      .sort((a, b) => b.themePeers - a.themePeers)
      .map(({ v }) => v);
    return [...inTheme, ...rest];
  }, [tab, skinType]);

  // Reset scroll/active when tab changes
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const themeStripRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setActiveIdx(0);
    if (containerRef.current) containerRef.current.scrollTo({ top: 0 });
  }, [tab]);

  // The pill that should look "selected" — derived from the currently
  // visible video so the top hashtag follows scrolling without
  // re-ordering the feed. Prefer the tab's theme when the active
  // video still belongs to it, otherwise take the first FEED_THEME the
  // video matches.
  const activeVideo = feed[activeIdx];
  const highlightedTheme: VideoTheme | null = useMemo(() => {
    if (!activeVideo) return tab.kind === 'theme' ? tab.theme : null;
    if (
      tab.kind === 'theme' &&
      activeVideo.themes.includes(tab.theme)
    ) {
      return tab.theme;
    }
    const match = FEED_THEMES.find((ft) => activeVideo.themes.includes(ft.id));
    return match ? match.id : null;
  }, [activeVideo, tab]);

  // Scroll the highlighted pill into view as it changes
  useEffect(() => {
    if (!highlightedTheme || !themeStripRef.current) return;
    const el = themeStripRef.current.querySelector<HTMLButtonElement>(
      `[data-theme-id="${highlightedTheme}"]`,
    );
    el?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, [highlightedTheme]);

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
          <Image
            src="/KLOW 클로우 텍스트 로고 .png"
            alt="KLOW"
            width={80}
            height={28}
            className="brightness-0 invert"
            priority
          />
          <SkinCard variant="dark" />
        </div>

        {/* Primary tab (추천) */}
        <div className="mt-3 flex items-center justify-center">
          <TabPill
            label={t({ ko: '추천', en: 'For you', th: 'แนะนำ' })}
            active={tab.kind === 'foryou' && highlightedTheme === null}
            onClick={() => setTab({ kind: 'foryou' })}
          />
        </div>

        {/* Theme strip — horizontally scrollable, larger pills.
            The highlighted pill follows the currently visible video so
            the user sees the #카테고리 update as the feed drifts. */}
        <div
          ref={themeStripRef}
          className="mt-3 -mx-2 px-3 overflow-x-auto no-scrollbar"
        >
          <div className="flex gap-2 w-max mx-auto">
            {FEED_THEMES.map((theme) => {
              const active = highlightedTheme === theme.id;
              return (
                <button
                  key={theme.id}
                  data-theme-id={theme.id}
                  onClick={() => setTab({ kind: 'theme', theme: theme.id })}
                  className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-extrabold transition-colors ${
                    active
                      ? 'bg-white text-text-black'
                      : 'bg-white/15 text-white backdrop-blur'
                  }`}
                >
                  #{tk(theme.label)}
                </button>
              );
            })}
          </div>
        </div>
      </header>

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
        <EmptyTheme onReset={() => setTab({ kind: 'foryou' })} />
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

function EmptyTheme({ onReset }: { onReset: () => void }) {
  const t = useT();
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
      <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4">
        <Sparkles size={26} className="text-brand-mint" />
      </div>
      <h2 className="text-white text-[18px] font-extrabold leading-tight">
        {t({
          ko: '해당 주제의 영상이 아직 없어요',
          en: 'No videos for this topic yet',
          th: 'ยังไม่มีวิดีโอในหัวข้อนี้',
        })}
      </h2>
      <p className="text-white/65 text-[13px] mt-2 leading-relaxed">
        {t({
          ko: '다른 태그를 골라보거나',
          en: 'Try a different tag or',
          th: 'ลองเลือกแท็กอื่น หรือ',
        })}
        <br />
        {t({
          ko: '추천 피드로 돌아가 보세요.',
          en: 'go back to your For You feed.',
          th: 'กลับไปที่ฟีดแนะนำของคุณ',
        })}
      </p>
      <button
        onClick={onReset}
        className="mt-5 rounded-full bg-brand-mint text-white px-5 py-2.5 text-[13px] font-extrabold"
      >
        {t({ ko: '추천 피드로', en: 'For You feed', th: 'ฟีดแนะนำ' })}
      </button>
    </div>
  );
}
