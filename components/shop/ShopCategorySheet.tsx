'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { products } from '@/data/mock';
import { useT, useTKo, type Translatable } from '@/lib/i18n';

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

// 추천 이유 (concern) → 짧은 키워드 라벨
const REASON_LABEL: Record<string, Translatable> = {
  hydration: { ko: '#수분', en: '#hydration', th: '#ชุ่มชื้น' },
  soothing: { ko: '#진정', en: '#soothing', th: '#ปลอบประโลม' },
  brightening: { ko: '#브라이트닝', en: '#brightening', th: '#กระจ่างใส' },
  'anti-aging': { ko: '#안티에이징', en: '#anti-aging', th: '#ลดริ้วรอย' },
  pore: { ko: '#모공', en: '#pore', th: '#รูขุมขน' },
  acne: { ko: '#트러블', en: '#acne', th: '#สิว' },
  dead_skin: { ko: '#각질', en: '#exfoliate', th: '#ผลัดเซลล์' },
};

export default function ShopCategorySheet({
  categoryKey,
  onClose,
}: {
  categoryKey: string | null;
  onClose: () => void;
}) {
  const t = useT();
  const tko = useTKo();

  // 시트 안에서도 메인 카테고리를 자유롭게 전환할 수 있도록 내부 상태 보유
  const [activeMain, setActiveMain] = useState<string>(categoryKey ?? 'cleanser');
  const [activeSub, setActiveSub] = useState<string>('all');

  // 부모에서 새 카테고리로 열릴 때 동기화
  useEffect(() => {
    if (categoryKey) {
      setActiveMain(categoryKey);
      setActiveSub('all');
    }
  }, [categoryKey]);

  // 시트 열림 시 body 스크롤 잠금
  useEffect(() => {
    if (!categoryKey) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [categoryKey]);

  // 활성 메인 카테고리에 속한 전체 제품
  const baseList = useMemo(() => {
    return activeMain === 'etc'
      ? products.filter(
          (p) => !p.categoryKey || !KNOWN_KEYS.includes(p.categoryKey),
        )
      : products.filter((p) => p.categoryKey === activeMain);
  }, [activeMain]);

  // 서브 키워드 = 제품의 한국어 category 필드 unique
  const subKeywords = useMemo(() => {
    const set = new Set<string>();
    baseList.forEach((p) => p.category && set.add(p.category));
    return Array.from(set);
  }, [baseList]);

  // 활성 서브로 필터
  const list = useMemo(() => {
    if (activeSub === 'all') return baseList;
    return baseList.filter((p) => p.category === activeSub);
  }, [baseList, activeSub]);

  return (
    <AnimatePresence>
      {categoryKey && (
        <motion.div
          key="sheet"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-center"
          onClick={onClose}
        >
          {/* 백드롭 */}
          <div className="absolute inset-0 bg-black/30" />

          {/* 시트 본체 — 모바일 프레임 폭 */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[480px] h-full bg-white flex flex-col shadow-[0_-12px_40px_rgba(0,0,0,0.12)]"
          >
            {/* 헤더 */}
            <header className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-black/5">
              <h2 className="text-[18px] font-extrabold text-text-black tracking-tight">
                {t({ ko: '카테고리', en: 'Categories', th: 'หมวดหมู่' })}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label={t({ ko: '닫기', en: 'Close', th: 'ปิด' })}
                className="w-9 h-9 rounded-full bg-surface-gray flex items-center justify-center text-text-black hover:bg-black/5 transition-colors"
              >
                <X size={18} />
              </button>
            </header>

            {/* 좌측 사이드바 + 우측 콘텐츠 — 당근마켓 스타일 */}
            <div className="flex-1 flex min-h-0">
              {/* 좌측 메인 카테고리 사이드바 */}
              <aside className="w-[88px] shrink-0 bg-surface-gray overflow-y-auto overscroll-contain border-r border-black/5">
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
                          className={`relative w-full px-2 py-3.5 text-[12.5px] leading-tight font-semibold transition-colors ${
                            isOn
                              ? 'bg-white text-text-black font-extrabold'
                              : 'text-text-gray hover:text-text-black'
                          }`}
                        >
                          {isOn && (
                            <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-brand-mint" />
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
                {/* 서브 키워드 — 가로 드래그 스크롤 칩 */}
                {subKeywords.length > 0 && (
                  <div className="border-b border-black/5">
                    <div className="overflow-x-auto no-scrollbar">
                      <div className="flex items-center gap-1.5 px-4 py-3 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => setActiveSub('all')}
                          className={`shrink-0 h-8 px-3 rounded-full text-[12px] font-bold transition-all ${
                            activeSub === 'all'
                              ? 'bg-text-black text-white'
                              : 'bg-surface-gray text-text-gray hover:text-text-black'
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
                                  ? 'bg-text-black text-white'
                                  : 'bg-surface-gray text-text-gray hover:text-text-black'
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

                {/* 제품 그리드 — 세로 스크롤 영역 */}
                <div className="flex-1 overflow-y-auto overscroll-contain">
                  <div className="px-4 pt-3 pb-10">
                    <p className="text-[11px] text-text-light mb-2">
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
                              onClick={onClose}
                              className="block rounded-2xl bg-white border border-black/5 overflow-hidden hover:shadow-md transition-shadow"
                            >
                              <div className="relative aspect-square bg-surface-gray">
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
                                  ${p.salePrice.toLocaleString()}
                                </p>
                                {reasons.length > 0 && (
                                  <div className="flex flex-wrap gap-1 mt-1.5">
                                    {reasons.map((r, idx) => (
                                      <span
                                        key={idx}
                                        className="text-[9.5px] font-bold text-brand-mintInk bg-brand-mintBg rounded-full px-1.5 py-[2px]"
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
