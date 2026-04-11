'use client';

import { useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Play } from 'lucide-react';
import { Video, getProductById } from '@/data/mock';
import { useAppStore } from '@/store/useAppStore';
import { useT } from '@/lib/i18n';

const PAGE_SIZE = 4;

function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

export default function CreatorVideoGrid({
  videos,
  creatorId,
}: {
  videos: Video[];
  creatorId: string;
}) {
  const pages = useMemo(() => chunk(videos, PAGE_SIZE), [videos]);
  const [pageIndex, setPageIndex] = useState(0);
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    if (idx !== pageIndex) setPageIndex(idx);
  };

  return (
    <div>
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar"
      >
        {pages.map((page, pIdx) => (
          <div
            key={pIdx}
            className="flex-shrink-0 w-full snap-start px-5"
          >
            <div className="grid grid-cols-2 gap-3">
              {page.map((v) => (
                <VideoTile key={v.id} video={v} creatorId={creatorId} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {pages.length > 1 && (
        <div className="mt-4 flex items-center justify-center gap-1.5">
          {pages.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all ${
                i === pageIndex
                  ? 'w-5 klow-gradient'
                  : 'w-1.5 bg-surface-line'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function VideoTile({
  video,
  creatorId,
}: {
  video: Video;
  creatorId: string;
}) {
  const router = useRouter();
  const t = useT();
  const addToCart = useAppStore((s) => s.addToCart);

  const hook = video.concept?.hook;
  const hookText = hook ? t(hook) : video.title;

  const primaryProductId = video.productIds[0];
  const primaryProduct = primaryProductId
    ? getProductById(primaryProductId)
    : undefined;

  const handleOpenVideo = () => router.push(`/videos?v=${video.id}`);
  const handleBuy = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!primaryProduct) return;
    addToCart([primaryProduct.id], creatorId);
    router.push('/bag');
  };

  return (
    <div className="rounded-2xl overflow-hidden bg-white border border-surface-line flex flex-col">
      <div className="px-3 pt-3 pb-2 min-h-[44px]">
        <p className="text-[12px] font-extrabold text-text-black leading-tight line-clamp-2 whitespace-pre-line">
          {hookText}
        </p>
      </div>

      <button
        onClick={handleOpenVideo}
        className="relative w-full aspect-[3/4] bg-surface-gray"
        aria-label={t({ ko: '영상 보기', en: 'Play video', th: 'ดูวิดีโอ' })}
      >
        <Image
          src={video.thumbnailUrl}
          alt={hookText}
          fill
          className="object-cover"
          sizes="(max-width: 480px) 45vw, 220px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-10 h-10 rounded-full bg-white/95 flex items-center justify-center shadow-lg">
            <Play
              size={16}
              className="text-text-black ml-0.5"
              fill="currentColor"
            />
          </div>
        </div>
      </button>

      <div className="p-2">
        <button
          onClick={handleBuy}
          disabled={!primaryProduct}
          className="w-full h-9 rounded-lg bg-[#7C3AED] text-white text-[12px] font-extrabold disabled:opacity-50 active:scale-[0.98] transition-transform"
        >
          {t({ ko: '바로구매', en: 'Buy now', th: 'ซื้อเลย' })}
        </button>
      </div>
    </div>
  );
}
