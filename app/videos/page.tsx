'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import VideoFeedCard from '@/components/video/VideoFeedCard';
import { useAppStore } from '@/store/useAppStore';
import { getRecommendedVideos, getTrendingVideos, videos as allVideos } from '@/data/mock';
import { useT, SKIN_TYPE_NAME } from '@/lib/i18n';

function VideoFeedInner() {
  const router = useRouter();
  const search = useSearchParams();
  const startId = search.get('start');

  const skinType = useAppStore((s) => s.skinType);
  const t = useT();

  // 진단 완료 시 맞춤 영상 우선, 그 외엔 인기순. ?start=videoId가 있으면 맨 앞으로.
  const ordered = useMemo(() => {
    const base = skinType
      ? getRecommendedVideos(skinType)
      : getTrendingVideos();
    // 진단했어도 다른 영상도 뒤에 노출
    const ids = new Set(base.map((v) => v.id));
    const tail = allVideos.filter((v) => !ids.has(v.id));
    let combined = [...base, ...tail];
    if (startId) {
      const idx = combined.findIndex((v) => v.id === startId);
      if (idx > 0) {
        const [picked] = combined.splice(idx, 1);
        combined = [picked, ...combined];
      }
    }
    return combined;
  }, [skinType, startId]);

  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [muted, setMuted] = useState(true);

  // IntersectionObserver to detect which card is currently visible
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
  }, [ordered]);

  return (
    <main className="fixed inset-x-0 top-0 bottom-[64px] max-w-[480px] mx-auto bg-black">
      {/* Top bar overlay */}
      <header className="absolute top-0 inset-x-0 z-30 flex items-center justify-between px-4 pt-4">
        <button
          onClick={() => router.back()}
          className="w-10 h-10 rounded-full bg-black/40 backdrop-blur flex items-center justify-center"
          aria-label={t({ ko: '뒤로', en: 'Back', th: 'ย้อนกลับ' })}
        >
          <ChevronLeft size={20} className="text-white" />
        </button>
        <div className="flex items-center gap-2">
          {skinType ? (
            <div className="bg-white/15 backdrop-blur rounded-full px-3 py-1.5">
              <span className="text-[11px] font-extrabold text-white">
                {(() => {
                  const sk = SKIN_TYPE_NAME[skinType]
                    ? t(SKIN_TYPE_NAME[skinType])
                    : skinType;
                  return t({
                    ko: `${sk} 맞춤 피드`,
                    en: `Picked for ${sk.toLowerCase()} skin`,
                    th: `ฟีดสำหรับผิว${sk}`,
                  });
                })()}
              </span>
            </div>
          ) : (
            <button
              onClick={() => router.push('/test')}
              className="bg-brand-mint rounded-full px-3 py-1.5"
            >
              <span className="text-[11px] font-extrabold text-white">
                {t({ ko: '내 피부 찾기', en: 'Find my skin', th: 'ค้นหาผิวฉัน' })}
              </span>
            </button>
          )}
        </div>
      </header>

      <div
        ref={containerRef}
        className="h-full w-full overflow-y-scroll snap-y snap-mandatory no-scrollbar"
      >
        {ordered.map((v, i) => (
          <div
            key={v.id}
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
    </main>
  );
}

export default function VideoFeedPage() {
  return (
    <Suspense fallback={<div className="bg-black h-screen" />}>
      <VideoFeedInner />
    </Suspense>
  );
}
