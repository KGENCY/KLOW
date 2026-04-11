'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams } from 'next/navigation';
import MobileFrame from '@/components/layout/MobileFrame';
import { products } from '@/data/mock';
import { useT, useTKo, type Translatable } from '@/lib/i18n';
import PriceTag from '@/components/common/PriceTag';

const KNOWN_KEYS = ['cleanser', 'toner', 'serum', 'cream', 'mist', 'suncream', 'mask'];

const MAIN_CATEGORIES: { key: string; label: Translatable }[] = [
  { key: 'cleanser', label: { ko: '클렌저', en: 'Cleanser', th: 'คลีนเซอร์' } },
  { key: 'toner', label: { ko: '토너', en: 'Toner', th: 'โทเนอร์' } },
  { key: 'serum', label: { ko: '세럼', en: 'Serum', th: 'เซรั่ม' } },
  { key: 'cream', label: { ko: '크림', en: 'Cream', th: 'ครีม' } },
  { key: 'mist', label: { ko: '미스트', en: 'Mist', th: 'มิสต์' } },
  { key: 'suncream', label: { ko: '선크림', en: 'Sunscreen', th: 'กันแดด' } },
  { key: 'mask', label: { ko: '마스크', en: 'Mask', th: 'มาสก์' } },
  { key: 'etc', label: { ko: '기타', en: 'More', th: 'อื่นๆ' } },
];

const REASON_LABEL: Record<string, Translatable> = {
  hydration: { ko: '#수분', en: '#hydration', th: '#ชุ่มชื้น' },
  soothing: { ko: '#진정', en: '#soothing', th: '#ปลอบประโลม' },
  brightening: { ko: '#브라이트닝', en: '#brightening', th: '#กระจ่างใส' },
  'anti-aging': { ko: '#안티에이징', en: '#anti-aging', th: '#ลดริ้วรอย' },
  pore: { ko: '#모공', en: '#pore', th: '#รูขุมขน' },
  acne: { ko: '#트러블', en: '#acne', th: '#สิว' },
  dead_skin: { ko: '#각질', en: '#exfoliate', th: '#ผลัดเซลล์' },
};

export default function ShopCategoryPage() {
  const t = useT();
  const tko = useTKo();
  const params = useParams<{ key: string }>();
  const initialKey = (params?.key as string) || 'cleanser';

  const [activeMain, setActiveMain] = useState<string>(initialKey);
  const [activeSub, setActiveSub] = useState<string>('all');

  useEffect(() => {
    setActiveMain(initialKey);
    setActiveSub('all');
  }, [initialKey]);

  const baseList = useMemo(() => {
    return activeMain === 'etc'
      ? products.filter(
          (p) => !p.categoryKey || !KNOWN_KEYS.includes(p.categoryKey),
        )
      : products.filter((p) => p.categoryKey === activeMain);
  }, [activeMain]);

  const subKeywords = useMemo(() => {
    const set = new Set<string>();
    baseList.forEach((p) => p.category && set.add(p.category));
    return Array.from(set);
  }, [baseList]);

  const list = useMemo(() => {
    if (activeSub === 'all') return baseList;
    return baseList.filter((p) => p.category === activeSub);
  }, [baseList, activeSub]);

  return (
    <MobileFrame className="pb-24 bg-white">
      {/* 헤더 — 보라 액센트 */}
      <header className="relative px-5 pt-5 pb-4 bg-[#F5F0FF] border-b border-[#E5D9FF]">
        <h1 className="text-[22px] font-extrabold tracking-tight text-[#2B1A5C]">
          {t({ ko: '카테고리', en: 'Categories', th: 'หมวดหมู่' })}
        </h1>
      </header>

      {/* 좌측 사이드바 + 우측 콘텐츠 */}
      <div className="flex min-h-[calc(100vh-120px)]">
        {/* 좌측 메인 카테고리 */}
        <aside className="w-[92px] shrink-0 bg-[#FAF7FF] border-r border-[#EFE6FF]">
          <ul className="py-1">
            {MAIN_CATEGORIES.map((c) => {
              const isOn = activeMain === c.key;
              return (
                <li key={c.key}>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMain(c.key);
                      setActiveSub('all');
                    }}
                    className={`relative w-full px-2 py-4 text-[12.5px] leading-tight font-semibold transition-colors ${
                      isOn
                        ? 'bg-white text-[#2B1A5C] font-extrabold'
                        : 'text-text-gray hover:text-[#2B1A5C]'
                    }`}
                  >
                    {isOn && (
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 rounded-r-full bg-[#7C5CE5]" />
                    )}
                    {t(c.label)}
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* 우측 콘텐츠 */}
        <div className="flex-1 min-w-0 flex flex-col">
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
              <p className="text-[11px] text-[#9A86C9] mb-2 font-semibold">
                {t({
                  ko: `${list.length}개 제품`,
                  en: `${list.length} products`,
                  th: `${list.length} รายการ`,
                })}
              </p>
              {list.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="text-sm text-text-gray">
                    {t({
                      ko: '준비 중인 키워드예요',
                      en: 'Coming soon',
                      th: 'เร็วๆ นี้',
                    })}
                  </p>
                </div>
              ) : (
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
                        </div>
                        <div className="px-2.5 pt-2 pb-3">
                          <p className="text-[10px] text-text-light line-clamp-1">
                            {p.brand}
                          </p>
                          <p className="text-[12px] font-semibold text-text-black line-clamp-2 leading-snug min-h-[30px]">
                            {p.name}
                          </p>
                          <div className="mt-1">
                            <PriceTag
                              price={p.price}
                              salePrice={p.salePrice}
                              discount={p.discount ?? 0}
                              size="xs"
                            />
                          </div>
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
              )}
            </div>
          </div>
        </div>
      </div>
    </MobileFrame>
  );
}
