'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, MessageCircle, Share2, Volume2, VolumeX, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Video } from '@/data/mock';
import { getCreatorById, getProductsByVideo } from '@/data/mock';
import { useAppStore } from '@/store/useAppStore';

/**
 * Full-screen vertical feed card. Designed to be stacked inside a
 * snap-scroll container. Plays automatically when in view (prop driven).
 */
export default function VideoFeedCard({
  video,
  active,
  muted,
  onToggleMute,
}: {
  video: Video;
  active: boolean;
  muted: boolean;
  onToggleMute: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  const creator = getCreatorById(video.creatorId);
  const products = getProductsByVideo(video.id);

  const liked = useAppStore((s) => s.likedVideos.includes(video.id));
  const toggleLike = useAppStore((s) => s.toggleLikeVideo);
  const markWatched = useAppStore((s) => s.markWatched);

  // Play/pause based on active state
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (active) {
      el.muted = muted;
      el.play().catch(() => {});
      markWatched(video.id);
    } else {
      el.pause();
      el.currentTime = 0;
    }
  }, [active, muted, video.id, markWatched]);

  return (
    <section className="relative h-full w-full snap-start snap-always bg-black overflow-hidden">
      {!failed ? (
        <video
          ref={videoRef}
          src={video.videoUrl}
          poster={video.thumbnailUrl}
          loop
          playsInline
          muted={muted}
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <Image
          src={video.thumbnailUrl}
          alt={video.title}
          fill
          className="object-cover"
          sizes="(max-width: 480px) 100vw, 480px"
        />
      )}

      {/* Top gradient + mute */}
      <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-black/60 to-transparent pointer-events-none" />
      <button
        onClick={onToggleMute}
        aria-label={muted ? '소리 켜기' : '소리 끄기'}
        className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center"
      >
        {muted ? (
          <VolumeX size={18} className="text-white" />
        ) : (
          <Volume2 size={18} className="text-white" />
        )}
      </button>

      {/* Right action rail */}
      <div className="absolute right-3 bottom-32 z-10 flex flex-col items-center gap-5">
        {creator && (
          <Link href={`/creator/${creator.id}`} className="flex flex-col items-center">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white">
              <Image
                src={creator.profileImage}
                alt={creator.name}
                fill
                className="object-cover"
                sizes="48px"
              />
            </div>
          </Link>
        )}
        <button
          onClick={() => toggleLike(video.id)}
          className="flex flex-col items-center gap-1"
          aria-label="좋아요"
        >
          <Heart
            size={30}
            className={liked ? 'text-brand-coral' : 'text-white'}
            fill={liked ? 'currentColor' : 'none'}
            strokeWidth={2}
          />
          <span className="text-[11px] font-bold text-white">
            {(video.likes + (liked ? 1 : 0)).toLocaleString()}
          </span>
        </button>
        <button className="flex flex-col items-center gap-1" aria-label="댓글">
          <MessageCircle size={28} className="text-white" strokeWidth={2} />
          <span className="text-[11px] font-bold text-white">댓글</span>
        </button>
        <button className="flex flex-col items-center gap-1" aria-label="공유">
          <Share2 size={26} className="text-white" strokeWidth={2} />
          <span className="text-[11px] font-bold text-white">공유</span>
        </button>
      </div>

      {/* Bottom info + product chips */}
      <div className="absolute bottom-0 inset-x-0 z-10 bg-gradient-to-t from-black/85 via-black/40 to-transparent pt-16 pb-6 px-4">
        {creator && (
          <Link
            href={`/creator/${creator.id}`}
            className="text-white text-[14px] font-extrabold tracking-tight"
          >
            {creator.handle}
          </Link>
        )}
        <p className="text-white text-[14px] mt-1 leading-snug font-semibold line-clamp-2">
          {video.title}
        </p>
        {video.description && (
          <p className="text-white/70 text-[12px] mt-1 leading-snug line-clamp-2">
            {video.description}
          </p>
        )}

        {products.length > 0 && (
          <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1">
            {products.map((p) => (
              <Link
                key={p.id}
                href={`/product/${p.id}`}
                className="flex-shrink-0"
              >
                <motion.div
                  whileTap={{ scale: 0.96 }}
                  className="flex items-center gap-2 bg-white/95 backdrop-blur rounded-full pl-1 pr-3 py-1"
                >
                  <div className="relative w-7 h-7 rounded-full overflow-hidden bg-surface-gray flex-shrink-0">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      className="object-cover"
                      sizes="28px"
                    />
                  </div>
                  <div className="flex items-center gap-1.5 max-w-[150px]">
                    <span className="text-[11px] font-bold text-text-black truncate">
                      {p.brand}
                    </span>
                    <span className="text-[11px] font-extrabold text-brand-mint flex items-center gap-0.5">
                      <ShoppingBag size={10} />
                      {p.salePrice.toLocaleString()}
                    </span>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
