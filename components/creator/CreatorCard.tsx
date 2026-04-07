'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Creator, getProductById } from '@/data/mock';
import { BadgeCheck, Flame } from 'lucide-react';

export default function CreatorCard({
  creator,
  index = 0,
}: {
  creator: Creator;
  index?: number;
}) {
  const firstProductId = creator.routines[0]?.products[0];
  const viewers = firstProductId
    ? getProductById(firstProductId)?.viewersNow ?? 0
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.45, ease: 'easeOut' }}
    >
      <Link href={`/creator/${creator.id}`}>
        <motion.div
          whileTap={{ scale: 0.98 }}
          className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden bg-surface-gray"
        >
          <Image
            src={creator.heroImage}
            alt={creator.name}
            fill
            className="object-cover"
            sizes="(max-width: 480px) 100vw, 480px"
            priority={index === 0}
          />
          {/* Match badge */}
          <div className="absolute top-4 right-4 w-16 h-16 rounded-full bg-brand-mint flex items-center justify-center shadow-lg">
            <div className="text-center">
              <div className="text-white text-[18px] font-extrabold leading-none">
                {creator.match}
              </div>
              <div className="text-white text-[10px] font-bold opacity-90">
                MATCH
              </div>
            </div>
          </div>

          {creator.isReal && (
            <div className="absolute top-4 left-4 inline-flex items-center gap-1 bg-white/95 backdrop-blur px-2.5 py-1 rounded-full shadow">
              <BadgeCheck size={14} className="text-brand-mint" />
              <span className="text-[11px] font-bold text-text-black">
                실제 판매 중
              </span>
            </div>
          )}

          {viewers > 0 && (
            <div className="absolute top-[68px] left-4 inline-flex items-center gap-1 bg-white/90 backdrop-blur px-3 py-1 rounded-full shadow-sm">
              <Flame size={11} className="text-brand-coral" />
              <span className="text-[11px] font-bold text-text-black">
                지금 {viewers}명 보는 중
              </span>
            </div>
          )}

          {/* Bottom gradient + content */}
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 text-white">
            <p className="text-[12px] opacity-80 font-medium">
              {creator.handle} · 팔로워 {creator.followers}
            </p>
            <h3 className="text-[22px] font-bold tracking-tight mt-0.5">
              {creator.name}
            </h3>
            <p className="text-[13px] opacity-90 mt-1 leading-snug line-clamp-2">
              {creator.routineTitle}
            </p>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {creator.matchTags.map((t) => (
                <span
                  key={t}
                  className="text-[11px] font-semibold bg-white/20 backdrop-blur px-2 py-0.5 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
