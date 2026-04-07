'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Heart,
  MessageCircle,
  Share2,
  ShoppingBag,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { motion } from 'framer-motion';
import type { Video } from '@/data/mock';
import { getCreatorById, getProductsByVideo } from '@/data/mock';
import { useAppStore } from '@/store/useAppStore';

/**
 * Full-screen vertical feed card.
 * NOTE: We intentionally do NOT load actual video files here — performance
 * matters more than autoplay for the MVP. The thumbnail + a play badge are
 * enough to communicate "this is a video".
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
  const creator = getCreatorById(video.creatorId);
  const products = getProductsByVideo(video.id);

  const liked = useAppStore((s) => s.likedVideos.includes(video.id));
  const toggleLike = useAppStore((s) => s.toggleLikeVideo);
  const followed = useAppStore((s) =>
    creator ? s.followedCreators.includes(creator.id) : false,
  );
  const toggleFollow = useAppStore((s) => s.toggleFollowCreator);
  const markWatched = useAppStore((s) => s.markWatched);

  useEffect(() => {
    if (active) markWatched(video.id);
  }, [active, video.id, markWatched]);

  return (
    <section className="relative h-full w-full snap-start snap-always bg-black overflow-hidden">
      <Image
        src={video.thumbnailUrl}
        alt={video.title}
        fill
        priority={active}
        className="object-cover"
        sizes="(max-width: 480px) 100vw, 480px"
      />
      {/* Subtle dark vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />

      {/* Center play indicator (visual cue, no real playback) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: active ? 1 : 0.6, scale: active ? 1 : 0.9 }}
          transition={{ duration: 0.4 }}
          className="w-20 h-20 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/30"
        >
          <Play size={30} className="text-white ml-1" fill="currentColor" />
        </motion.div>
      </div>

      {/* Top overlay */}
      <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-black/55 to-transparent pointer-events-none" />
      <button
        onClick={onToggleMute}
        aria-label={muted ? '소리 켜기' : '소리 끄기'}
        className="absolute top-5 right-5 z-10 w-9 h-9 rounded-full bg-white/20 backdrop-blur flex items-center justify-center"
      >
        {muted ? (
          <VolumeX size={16} className="text-white" />
        ) : (
          <Volume2 size={16} className="text-white" />
        )}
      </button>
      <div className="absolute top-5 left-5 z-10 bg-white/15 backdrop-blur rounded-full px-2.5 py-1 flex items-center gap-1">
        <Play size={9} className="text-white" fill="currentColor" />
        <span className="text-[10px] font-extrabold text-white">
          {video.durationSec}s
        </span>
      </div>

      {/* Right action rail */}
      <div className="absolute right-3 bottom-36 z-10 flex flex-col items-center gap-4">
        {creator && (
          <div className="relative">
            <Link
              href={`/creator/${creator.id}`}
              className="block"
              aria-label={creator.name}
            >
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
            <button
              onClick={() => toggleFollow(creator.id)}
              aria-label={followed ? '팔로우 해제' : '팔로우'}
              className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-2 border-black flex items-center justify-center text-[12px] font-extrabold ${
                followed ? 'bg-white text-text-black' : 'bg-brand-coral text-white'
              }`}
            >
              {followed ? '✓' : '+'}
            </button>
          </div>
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
      <div className="absolute bottom-0 inset-x-0 z-10 bg-gradient-to-t from-black/85 via-black/50 to-transparent pt-16 pb-6 px-4">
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
          <p className="text-white/75 text-[12px] mt-1 leading-snug line-clamp-2">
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
                  <div className="flex items-center gap-1.5 max-w-[170px]">
                    <span className="text-[11px] font-bold text-text-black truncate">
                      {p.brand}
                    </span>
                    <span className="text-[11px] font-extrabold text-brand-mint flex items-center gap-0.5">
                      <ShoppingBag size={10} />
                      ${p.salePrice.toLocaleString()}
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
