'use client';

import Image from 'next/image';
import { Star, ThumbsUp } from 'lucide-react';
import { Review } from '@/data/mock';

export default function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="py-4 border-b border-surface-line last:border-0">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[13px] font-bold text-text-black">
            {review.userName}
          </span>
          <span className="text-[10px] font-bold bg-brand-mintBg text-brand-mint px-2 py-0.5 rounded-full">
            {review.userSkinType}
          </span>
        </div>
        <span className="text-[11px] text-text-light">{review.date}</span>
      </div>
      <div className="flex items-center gap-0.5 mt-1.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={12}
            className={
              i < review.rating
                ? 'fill-brand-mint text-brand-mint'
                : 'text-surface-line'
            }
          />
        ))}
      </div>
      <p className="text-[13px] text-text-black leading-relaxed mt-2">
        {review.content}
      </p>
      {review.images.length > 0 && (
        <div className="flex gap-2 mt-3">
          {review.images.map((img, i) => (
            <div
              key={i}
              className="relative w-16 h-16 rounded-xl overflow-hidden bg-surface-gray"
            >
              <Image
                src={img}
                alt="review"
                fill
                className="object-cover"
                sizes="64px"
              />
            </div>
          ))}
        </div>
      )}
      <button className="mt-3 inline-flex items-center gap-1 text-[11px] text-text-gray font-semibold">
        <ThumbsUp size={11} /> 도움됐어요 ({review.helpful})
      </button>
    </div>
  );
}
