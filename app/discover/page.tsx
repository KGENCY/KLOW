'use client';

import MobileFrame from '@/components/layout/MobileFrame';
import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState, useEffect } from 'react';
import { ChevronRight, Search } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { products, brands, type Product } from '@/data/mock';
import { useAppStore } from '@/store/useAppStore';

const categories: { id: 'all' | string; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'cleanser', label: '클렌저' },
  { id: 'toner', label: '토너' },
  { id: 'serum', label: '세럼' },
  { id: 'cream', label: '크림' },
  { id: 'mist', label: '미스트' },
  { id: 'suncream', label: '선크림' },
  { id: 'mask', label: '마스크' },
];

const concerns = [
  { id: 'pore', label: '모공', emoji: '🔍', color: 'bg-blue-50' },
  { id: 'acne', label: '트러블', emoji: '🩹', color: 'bg-red-50' },
  { id: 'elasticity', label: '탄력', emoji: '✨', color: 'bg-amber-50' },
  { id: 'whitening', label: '미백', emoji: '🌕', color: 'bg-purple-50' },
  { id: 'soothing', label: '진정', emoji: '🌿', color: 'bg-green-50' },
  { id: 'wrinkle', label: '주름', emoji: '〰️', color: 'bg-orange-50' },
  { id: 'dead_skin', label: '각질', emoji: '🧊', color: 'bg-sky-50' },
  { id: 'hydration', label: '수분', emoji: '💧', color: 'bg-cyan-50' },
];

const skinTypeMap: Record<string, { title: string; subtitle: string }> = {
  수부지: { title: '수부지', subtitle: '속은 건조하고 겉은 번들거려요' },
  건성: { title: '건성', subtitle: '늘 당기고 속건조가 심해요' },
  지성: { title: '지성', subtitle: '피지가 많고 번들거려요' },
  복합성: { title: '복합성', subtitle: 'T존 유분, U존 건조' },
};

function DiscoverProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`}>
      <div className="group">
        <div className="relative aspect-square rounded-2xl overflow-hidden bg-surface-gray mb-3">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 480px) 45vw, 220px"
          />
        </div>
        <div className="px-1">
          <p className="text-xs text-text-light mb-1">{product.brand}</p>
          <h4 className="text-sm font-medium text-text-black line-clamp-2 leading-snug mb-2">
            {product.name}
          </h4>
          <p className="text-sm font-bold text-text-black">
            ₩{product.price.toLocaleString()}
          </p>
        </div>
      </div>
    </Link>
  );
}

export default function DiscoverPage() {
  const skinType = useAppStore((s) => s.skinType);
  const searchParams = useSearchParams();
  const initialCategory = searchParams?.get('cat') ?? 'all';
  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);

  useEffect(() => {
    const cat = searchParams?.get('cat');
    if (cat) setActiveCategory(cat);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    let list = [...products];
    if (activeCategory !== 'all') {
      list = list.filter((p) => p.categoryKey === activeCategory);
    }
    if (skinType) {
      list = list.sort((a, b) => {
        const aMatch = a.recommendedFor?.includes(skinType) ? 1 : 0;
        const bMatch = b.recommendedFor?.includes(skinType) ? 1 : 0;
        return bMatch - aMatch;
      });
    }
    return list;
  }, [activeCategory, skinType]);

  const popularProducts = useMemo(
    () => [...products].sort((a, b) => b.totalSold - a.totalSold).slice(0, 6),
    [],
  );

  const info = skinType ? skinTypeMap[skinType] : null;
  const activeCatLabel =
    categories.find((c) => c.id === activeCategory)?.label ?? '';

  return (
    <MobileFrame className="pb-24">
      {/* Header */}
      <header className="px-5 pt-6 pb-4">
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-2xl font-bold text-text-black">탐색</h1>
          <button className="p-2" aria-label="검색">
            <Search size={22} className="text-text-black" />
          </button>
        </div>

        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-text-light"
          />
          <input
            type="text"
            placeholder="어떤 고민이 있나요?"
            className="w-full rounded-full bg-surface-gray py-3.5 pl-11 pr-4 text-sm placeholder:text-text-light focus:outline-none"
            readOnly
          />
        </div>
      </header>

      {/* Section 1: Skin type banner */}
      <section className="px-5 pb-6">
        {info ? (
          <Link href="/discover">
            <div className="rounded-3xl bg-brand-mintBg p-5">
              <span className="inline-block text-xs font-medium text-brand-mint mb-2">
                당신의 피부 타입
              </span>
              <h3 className="text-2xl font-bold text-text-black mb-1">
                {info.title}
              </h3>
              <p className="text-sm text-text-gray mb-4">{info.subtitle}</p>
              <div className="flex items-center gap-1 text-sm font-medium text-brand-mint">
                맞춤 제품 보기 <ChevronRight size={16} />
              </div>
            </div>
          </Link>
        ) : (
          <Link href="/test">
            <div className="rounded-3xl bg-surface-gray p-5">
              <h3 className="text-lg font-bold mb-1 text-text-black">
                내 피부 타입이 궁금해요
              </h3>
              <p className="text-sm text-text-gray mb-3">
                3초 테스트로 알아보세요
              </p>
              <span className="text-sm font-medium text-brand-mint">
                테스트 시작 →
              </span>
            </div>
          </Link>
        )}
      </section>

      {/* Section 2: Category chips */}
      <section className="mb-6">
        <div className="flex items-center justify-between px-5 mb-3">
          <h3 className="text-lg font-bold text-text-black">카테고리</h3>
        </div>
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-2 px-5 pb-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                  activeCategory === cat.id
                    ? 'bg-text-black text-white'
                    : 'bg-surface-gray text-text-gray'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Filtered product grid */}
      <section className="px-5 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-text-black">
            {skinType ? `${skinType}에게 추천하는` : '추천'} {activeCatLabel}
          </h3>
          <span className="text-sm text-text-gray">
            {filteredProducts.length}개
          </span>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-3">
            {filteredProducts.map((p) => (
              <DiscoverProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-surface-gray py-10 text-center">
            <p className="text-sm text-text-gray">
              해당 카테고리 제품을 준비 중이에요
            </p>
          </div>
        )}
      </section>

      {/* Section 4: Concerns grid */}
      <section className="px-5 mb-8">
        <h3 className="text-lg font-bold text-text-black mb-4">
          고민별로 둘러보기
        </h3>
        <div className="grid grid-cols-4 gap-3">
          {concerns.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                // Map concern → most relevant category as a soft hint
                const hit = products.find((p) =>
                  p.concerns?.includes(c.id),
                );
                if (hit?.categoryKey) setActiveCategory(hit.categoryKey);
              }}
              className="flex flex-col items-center"
            >
              <div
                className={`w-16 h-16 rounded-2xl ${c.color} flex items-center justify-center text-2xl mb-2`}
              >
                {c.emoji}
              </div>
              <span className="text-xs text-text-black font-medium">
                {c.label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Section 5: Popular products horizontal */}
      <section className="mb-8">
        <div className="flex items-center justify-between px-5 mb-4">
          <h3 className="text-lg font-bold text-text-black">
            지금 많이 담는 제품
          </h3>
          <span className="text-sm text-text-gray flex items-center">
            전체 <ChevronRight size={14} className="inline" />
          </span>
        </div>
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-3 px-5">
            {popularProducts.map((p) => (
              <div key={p.id} className="shrink-0 w-[140px]">
                <DiscoverProductCard product={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Brands */}
      <section className="mb-12">
        <div className="flex items-center justify-between px-5 mb-4">
          <h3 className="text-lg font-bold text-text-black">브랜드</h3>
        </div>
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-3 px-5">
            {brands.map((b) => (
              <div
                key={b.id}
                className="shrink-0 w-[200px] rounded-2xl bg-surface-gray p-5"
              >
                <div className="w-12 h-12 rounded-full bg-white mb-3 flex items-center justify-center text-[11px] font-bold text-text-black">
                  {b.initial}
                </div>
                <h4 className="text-sm font-bold text-text-black mb-1">
                  {b.name}
                </h4>
                <p className="text-xs text-text-gray">{b.tagline}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MobileFrame>
  );
}
