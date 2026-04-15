'use client';

import { Star } from 'lucide-react';
import ReviewCard from '@/components/product/ReviewCard';
import ReviewFilter from '@/components/product/ReviewFilter';
import { useT } from '@/lib/i18n';
import type { Product, Review } from '@/data/mock';

type Props = {
  product: Product;
  reviews: Review[];
  skinFilter: string;
  onSkinFilterChange: (value: string) => void;
};

export default function ReviewsSection({
  product,
  reviews,
  skinFilter,
  onSkinFilterChange,
}: Props) {
  const t = useT();

  const filtered =
    skinFilter === '전체'
      ? reviews
      : reviews.filter((r) => r.userSkinType === skinFilter);

  return (
    <section className="px-5 mt-10">
      <div className="flex items-end justify-between mb-3">
        <h2 className="text-[15px] font-bold text-text-black">
          {t({ ko: '리뷰', en: 'Reviews', th: 'รีวิว' })}
        </h2>
        <div className="flex items-center gap-1.5">
          <Star size={13} className="fill-brand-mint text-brand-mint" />
          <span className="text-[14px] font-semibold text-text-black">
            {product.rating.toFixed(1)}
          </span>
          <span className="text-[12px] text-text-light">
            ({product.reviewCount.toLocaleString()})
          </span>
        </div>
      </div>

      <ReviewFilter active={skinFilter} onChange={onSkinFilterChange} />

      <div className="mt-3">
        {filtered.length === 0 ? (
          <p className="py-8 text-center text-[13px] text-text-light">
            {t({
              ko: '해당 피부타입 리뷰가 아직 없어요.',
              en: 'No reviews yet for this skin type.',
              th: 'ยังไม่มีรีวิวสำหรับผิวประเภทนี้',
            })}
          </p>
        ) : (
          filtered.slice(0, 5).map((r) => <ReviewCard key={r.id} review={r} />)
        )}
      </div>

      {filtered.length > 5 && (
        <button className="w-full mt-3 py-2.5 rounded-full border border-surface-line text-[12px] font-semibold text-text-gray">
          {t({
            ko: '리뷰 더보기',
            en: 'See more reviews',
            th: 'ดูรีวิวเพิ่มเติม',
          })}
        </button>
      )}
    </section>
  );
}
