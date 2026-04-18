'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import MobileFrame from '@/components/layout/MobileFrame';
import { products } from '@/data/mock';
import { useT, useTKo, type Translatable } from '@/lib/i18n';
import {
  SHOP_CATEGORY_KEYS,
  SHOP_CATEGORY_LABELS,
  SHOP_CATEGORY_LABELS_KO,
  type ShopCategoryKey,
} from '@/lib/shopCategories';

const isShopCategoryKey = (v: string | undefined): v is ShopCategoryKey =>
  !!v && (SHOP_CATEGORY_KEYS as readonly string[]).includes(v);

const REASON_LABEL: Record<string, Translatable> = {
  hydration: { ko: '#수분', en: '#hydration', th: '#ชุ่มชื้น' },
  soothing: { ko: '#진정', en: '#soothing', th: '#ปลอบประโลม' },
  brightening: { ko: '#브라이트닝', en: '#brightening', th: '#กระจ่างใส' },
  'anti-aging': { ko: '#안티에이징', en: '#anti-aging', th: '#ลดริ้วรอย' },
  pore: { ko: '#모공', en: '#pore', th: '#รูขุมขน' },
  acne: { ko: '#트러블', en: '#acne', th: '#สิว' },
  dead_skin: { ko: '#각질', en: '#exfoliate', th: '#ผลัดเซลล์' },
};

// Concern query param → concern tags stored on products
const CONCERN_QUERY_TAGS: Record<string, string[]> = {
  hydration: ['hydration'],
  antiaging: ['anti-aging', 'elasticity'],
  pore: ['pore'],
  acne: ['acne'],
  glow: ['brightening', 'dead_skin'],
};

const CONCERN_QUERY_LABEL: Record<string, Translatable> = {
  hydration: { ko: '수분', en: 'Hydration', th: 'ชุ่มชื้น' },
  antiaging: { ko: '안티에이징', en: 'Antiaging', th: 'ลดริ้วรอย' },
  pore: { ko: '모공', en: 'Pore', th: 'รูขุมขน' },
  acne: { ko: '트러블', en: 'Acne', th: 'สิว' },
  glow: { ko: '광채', en: 'Glow', th: 'ผิวกระจ่าง' },
};

export default function ShopCategoryPage() {
  const t = useT();
  const tko = useTKo();
  const params = useParams<{ key: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialKey: ShopCategoryKey = isShopCategoryKey(params?.key)
    ? params!.key
    : 'cleanser';
  const concernQuery = searchParams?.get('concern') ?? null;
  const activeConcern =
    concernQuery && CONCERN_QUERY_TAGS[concernQuery] ? concernQuery : null;

  const [activeMain, setActiveMain] = useState<ShopCategoryKey>(initialKey);
  const [activeSub, setActiveSub] = useState<string>('all');

  useEffect(() => {
    setActiveMain(initialKey);
    setActiveSub('all');
  }, [initialKey]);

  const baseList = useMemo(() => {
    const byCategory = products.filter((p) => p.categoryKey === activeMain);
    if (!activeConcern) return byCategory;
    const tags = CONCERN_QUERY_TAGS[activeConcern];
    return byCategory.filter((p) =>
      p.concerns?.some((c) => tags.includes(c)),
    );
  }, [activeMain, activeConcern]);

  const subKeywords = useMemo(() => {
    const set = new Set<string>();
    baseList.forEach((p) => p.category && set.add(p.category));
    return Array.from(set);
  }, [baseList]);

  const list = useMemo(() => {
    if (activeSub === 'all') return baseList;
    return baseList.filter((p) => p.category === activeSub);
  }, [baseList, activeSub]);

  const handleSelectMain = (key: ShopCategoryKey) => {
    setActiveMain(key);
    setActiveSub('all');
    const qs = activeConcern ? `?concern=${activeConcern}` : '';
    router.replace(`/shop/category/${key}${qs}`, { scroll: false });
  };

  const clearConcern = () => {
    router.replace(`/shop/category/${activeMain}`, { scroll: false });
  };

  return (
    <MobileFrame className="pb-24 bg-white">
      {/* Sticky header — ChevronLeft + Categories title */}
      <header className="sticky top-0 z-10 flex items-center gap-2 px-3 py-3 bg-[#F5F0FF] border-b border-[#E5D9FF]">
        <button
          type="button"
          onClick={() => router.push('/shop')}
          className="w-9 h-9 rounded-full flex items-center justify-center"
          aria-label="back"
        >
          <ChevronLeft size={22} className="text-[#2B1A5C]" />
        </button>
        <h1 className="text-[16px] font-extrabold text-[#2B1A5C]">
          {t({ ko: '카테고리', en: 'Categories', th: 'หมวดหมู่' })}
        </h1>
      </header>

      {/* 좌측 사이드바 + 우측 콘텐츠 */}
      <div className="flex min-h-[calc(100vh-120px)]">
        {/* 좌측 메인 카테고리 */}
        <aside className="w-[92px] shrink-0 bg-[#FAF7FF] border-r border-[#EFE6FF]">
          <ul className="py-1">
            {SHOP_CATEGORY_KEYS.map((key) => {
              const isOn = activeMain === key;
              const label = t({
                ko: SHOP_CATEGORY_LABELS_KO[key],
                en: SHOP_CATEGORY_LABELS[key],
                th: SHOP_CATEGORY_LABELS[key],
              });
              return (
                <li key={key}>
                  <button
                    type="button"
                    onClick={() => handleSelectMain(key)}
                    className={`relative w-full px-2 py-4 text-[12.5px] leading-tight font-semibold transition-colors ${
                      isOn
                        ? 'bg-white text-[#2B1A5C] font-extrabold'
                        : 'text-text-gray hover:text-[#2B1A5C]'
                    }`}
                  >
                    {isOn && (
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 rounded-r-full bg-[#7C5CE5]" />
                    )}
                    {label}
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* 우측 콘텐츠 */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Concern filter chip (from ?concern= query) */}
          {activeConcern && CONCERN_QUERY_LABEL[activeConcern] && (
            <div className="px-4 pt-3">
              <button
                type="button"
                onClick={clearConcern}
                className="inline-flex items-center gap-1 h-7 pl-3 pr-2 rounded-full text-[11.5px] font-bold bg-[#7C5CE5] text-white"
              >
                #{t(CONCERN_QUERY_LABEL[activeConcern])}
                <span aria-hidden className="text-[13px] leading-none">×</span>
              </button>
            </div>
          )}

          {/* 서브 키워드 */}
          {subKeywords.length > 0 && (
            <div className="border-b border-[#EFE6FF]">
              <div className="overflow-x-auto no-scrollbar">
                <div className="flex items-center gap-1.5 px-4 py-3 whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => setActiveSub('all')}
                    className={`shrink-0 h-8 px-3 rounded-full text-[12px] font-bold transition-all ${
                      activeSub === 'all'
                        ? 'bg-[#7C5CE5] text-white'
                        : 'bg-[#F3EEFF] text-[#7C5CE5] hover:bg-[#EADFFF]'
                    }`}
                  >
                    {t({ ko: '전체', en: 'All', th: 'ทั้งหมด' })}
                  </button>
                  {subKeywords.map((kw) => {
                    const isOn = activeSub === kw;
                    return (
                      <button
                        key={kw}
                        type="button"
                        onClick={() => setActiveSub(kw)}
                        className={`shrink-0 h-8 px-3 rounded-full text-[12px] font-bold transition-all ${
                          isOn
                            ? 'bg-[#7C5CE5] text-white'
                            : 'bg-[#F3EEFF] text-[#7C5CE5] hover:bg-[#EADFFF]'
                        }`}
                      >
                        {tko(kw)}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* 제품 그리드 */}
          <div className="flex-1 overflow-y-auto">
            <div className="px-4 pt-3 pb-10">
              {list.length === 0 ? (
                <p className="text-[12px] text-text-light py-12 text-center">
                  {t({
                    ko: '이 카테고리에는 제품이 없어요.',
                    en: 'No products in this category.',
                    th: 'ไม่มีสินค้าในหมวดหมู่นี้',
                  })}
                </p>
              ) : (
                <>
                  <p className="text-[11px] text-[#9A86C9] mb-2 font-semibold">
                    {t({
                      ko: `${list.length}개 제품`,
                      en: `${list.length} products`,
                      th: `${list.length} รายการ`,
                    })}
                  </p>
                  <motion.div
                    key={`${activeMain}-${activeSub}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-2 gap-2.5"
                  >
                    {list.map((p) => {
                      const reasons = (p.concerns ?? [])
                        .map((c) => REASON_LABEL[c])
                        .filter(Boolean)
                        .slice(0, 2);
                      return (
                        <Link
                          key={p.id}
                          href={`/product/${p.id}`}
                          className="block rounded-2xl bg-white border border-[#EFE6FF] overflow-hidden hover:shadow-[0_6px_20px_rgba(124,92,229,0.12)] hover:border-[#D8C6FF] transition-all"
                        >
                          <div className="relative aspect-square bg-[#FAF7FF]">
                            <Image
                              src={p.image}
                              alt={p.name}
                              fill
                              sizes="(max-width: 480px) 40vw, 200px"
                              className="object-contain p-3"
                            />
                            {(p.discount ?? 0) > 0 && (
                              <div className="absolute top-2 left-2 bg-brand-coral text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                                -{p.discount}%
                              </div>
                            )}
                          </div>
                          <div className="px-2.5 pt-2 pb-3">
                            <p className="text-[10px] text-text-light line-clamp-1">
                              {p.brand}
                            </p>
                            <p className="text-[12px] font-semibold text-text-black line-clamp-2 leading-snug min-h-[30px]">
                              {p.name}
                            </p>
                            <p className="text-[12.5px] font-extrabold text-text-black mt-1">
                              ${p.salePrice.toFixed(2)}
                            </p>
                            {reasons.length > 0 && (
                              <div className="flex flex-wrap gap-1 mt-1.5">
                                {reasons.map((r, idx) => (
                                  <span
                                    key={idx}
                                    className="text-[9.5px] font-bold text-[#6B46E5] bg-[#F3EEFF] rounded-full px-1.5 py-[2px]"
                                  >
                                    {t(r)}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </Link>
                      );
                    })}
                  </motion.div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </MobileFrame>
  );
}
