'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Video } from '@/data/mock';
import { getCreatorById } from '@/data/mock';

/**
 * Compact thumbnail card for horizontal carousels (home, PDP).
 * Tapping it opens the full-screen feed at this video.
 */
export default function VideoCarouselCard({
  video,
  size = 'md',
}: {
  video: Video;
  size?: 'sm' | 'md' | 'lg';
}) {
  const creator = getCreatorById(video.creatorId);
  const dims =
    size === 'lg'
      ? 'w-[200px] h-[280px]'
      : size === 'sm'
        ? 'w-[140px] h-[200px]'
        : 'w-[170px] h-[240px]';

  return (
    <Link
      href={`/videos?start=${video.id}`}
      className="flex-shrink-0"
      aria-label={video.title}
    >
      <motion.div
        whileTap={{ scale: 0.97 }}
        className={`relative ${dims} rounded-2xl overflow-hidden bg-surface-gray`}
      >
        <Image
          src={video.thumbnailUrl}
          alt={video.title}
          fill
          className="object-cover"
          sizes="200px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />
        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur rounded-full px-2 py-1 flex items-center gap-1">
          <Play size={10} className="text-text-black" fill="currentColor" />
          <span className="text-[10px] font-extrabold text-text-black">
            {video.durationSec}s
          </span>
        </div>
        <div className="absolute bottom-3 inset-x-3 text-white">
          {creator && (
            <p className="text-[10.5px] opacity-80 font-semibold">
              {creator.handle}
            </p>
          )}
          <p className="text-[12.5px] font-bold leading-tight line-clamp-2 mt-0.5">
            {video.title}
          </p>
          <p className="text-[10px] opacity-70 mt-1">
            ▶ {(video.views / 1000).toFixed(0)}k
          </p>
        </div>
      </motion.div>
    </Link>
  );
}
