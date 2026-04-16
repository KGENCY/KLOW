'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, Search, Sparkles, X, Send, Check } from 'lucide-react';
import { products } from '@/data/mock';
import { useT } from '@/lib/i18n';

type Mode = 'menu' | 'search';

export default function SearchLauncherSheet({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const t = useT();
  const [mode, setMode] = useState<Mode>('menu');
  const [query, setQuery] = useState('');
  const [requested, setRequested] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      const timer = setTimeout(() => {
        setMode('menu');
        setQuery('');
        setRequested(false);
      }, 280);
      return () => clearTimeout(timer);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter((p) => {
        const hay = `${p.name} ${p.brand} ${p.category}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 12);
  }, [query]);

  const showNotFound = query.trim().length >= 2 && results.length === 0;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="search-launcher"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-center items-end"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />

          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[480px] bg-white rounded-t-[28px] shadow-[0_-16px_48px_rgba(0,0,0,0.18)] flex flex-col"
            style={{
              maxHeight: mode === 'search' ? '86vh' : '88vh',
              height: mode === 'search' ? '86vh' : 'auto',
            }}
          >
            {/* Grip */}
            <div className="pt-3 pb-1 flex justify-center">
              <span className="w-10 h-1.5 rounded-full bg-black/12" />
            </div>

            {/* Header */}
            <header className="flex items-center justify-between px-5 pt-2 pb-3">
              <div className="flex items-center gap-2">
                {mode === 'search' && (
                  <button
                    type="button"
                    onClick={() => {
                      setMode('menu');
                      setQuery('');
                      setRequested(false);
                    }}
                    aria-label={t({ ko: '뒤로', en: 'Back', th: 'ย้อนกลับ' })}
                    className="w-9 h-9 -ml-2 flex items-center justify-center text-text-black"
                  >
                    <ChevronLeft size={20} />
                  </button>
                )}
                <h2 className="text-[18px] font-extrabold text-text-black tracking-tight">
                  {mode === 'menu'
                    ? t({
                        ko: '어떻게 찾아드릴까요?',
                        en: 'How can we help you find it?',
                        th: 'อยากให้ช่วยค้นยังไงดี?',
                      })
                    : t({
                        ko: '이름으로 검색',
                        en: 'Search by name',
                        th: 'ค้นหาด้วยชื่อ',
                      })}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t({ ko: '닫기', en: 'Close', th: 'ปิด' })}
                className="w-9 h-9 rounded-full bg-surface-gray flex items-center justify-center text-text-black"
              >
                <X size={18} />
              </button>
            </header>

            {/* Body */}
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain">
              {mode === 'menu' ? (
                <div className="px-5 pt-4 pb-8">
                  <div className="space-y-3.5">
                    {/* Option 1 — AI 진단 */}
                    <Link
                      href="/discover/quiz"
                      onClick={onClose}
                      className="block group"
                    >
                      <motion.div
                        whileTap={{ scale: 0.985 }}
                        className="relative overflow-hidden rounded-2xl px-6 py-8 text-white"
                        style={{
                          background:
                            'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 55%, #5B21B6 100%)',
                          boxShadow: '0 18px 38px -18px rgba(91,33,182,0.55)',
                        }}
                      >
                        <span
                          className="absolute -top-8 -right-8 w-36 h-36 rounded-full opacity-30"
                          style={{ background: 'radial-gradient(closest-side, #FFF 0%, transparent 70%)' }}
                        />
                        <div className="relative flex items-center gap-4">
                          <div className="shrink-0 w-12 h-12 rounded-2xl bg-white/18 backdrop-blur flex items-center justify-center">
                            <Sparkles size={22} className="text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[11px] font-extrabold tracking-[0.14em] uppercase opacity-85">
                              {t({ ko: '추천', en: 'Recommended', th: 'แนะนำ' })}
                            </p>
                            <h3 className="text-[17px] font-extrabold mt-1 leading-tight">
                              {t({
                                ko: '더 디테일하게 피부 추천 받기',
                                en: 'Get detailed skin recommendations',
                                th: 'รับคำแนะนำผิวแบบละเอียด',
                              })}
                            </h3>
                          </div>
                          <ArrowRight size={18} className="opacity-90 shrink-0" />
                        </div>
                      </motion.div>
                    </Link>

                    {/* Option 2 — 이름 검색 */}
                    <button
                      type="button"
                      onClick={() => setMode('search')}
                      className="w-full text-left group"
                    >
                      <motion.div
                        whileTap={{ scale: 0.985 }}
                        className="relative overflow-hidden rounded-2xl px-6 py-8 bg-white border border-surface-line"
                        style={{
                          boxShadow: '0 8px 22px -14px rgba(0,0,0,0.18)',
                        }}
                      >
                        <div className="flex items-center gap-4">
                          <div className="shrink-0 w-12 h-12 rounded-2xl bg-brand-mintBg flex items-center justify-center">
                            <Search size={21} className="text-brand-mintInk" strokeWidth={2.4} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[11px] font-extrabold tracking-[0.14em] uppercase text-text-light">
                              {t({ ko: '빠른 검색', en: 'Quick search', th: 'ค้นหาด่วน' })}
                            </p>
                            <h3 className="text-[17px] font-extrabold text-text-black mt-1 leading-tight">
                              {t({
                                ko: '이름으로 바로 찾기',
                                en: 'Find by name',
                                th: 'ค้นด้วยชื่อ',
                              })}
                            </h3>
                          </div>
                          <ArrowRight size={18} className="text-text-light shrink-0" />
                        </div>
                      </motion.div>
                    </button>
                  </div>

                  <p className="text-[11px] text-text-light text-center mt-6">
                    {t({
                      ko: 'KLOW에 없는 제품도 요청하면 찾아서 보내드려요',
                      en: 'Missing from KLOW? Request it and we\'ll source it',
                      th: 'ไม่มีใน KLOW? ขอได้ เราจะหามาให้',
                    })}
                  </p>
                </div>
              ) : (
                <div className="px-5 pt-1 pb-8">
                  {/* Search input */}
                  <div className="relative">
                    <Search
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-text-light"
                      strokeWidth={2.2}
                    />
                    <input
                      autoFocus
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        setRequested(false);
                      }}
                      placeholder={t({
                        ko: '제품명·브랜드·성분…',
                        en: 'Product · brand · keyword…',
                        th: 'สินค้า · แบรนด์ · คีย์เวิร์ด…',
                      })}
                      className="w-full h-12 bg-surface-gray rounded-2xl pl-11 pr-10 text-[14px] font-medium text-text-black placeholder:text-text-light focus:outline-none focus:ring-2 focus:ring-brand-mintInk/40"
                    />
                    {query && (
                      <button
                        type="button"
                        onClick={() => setQuery('')}
                        aria-label={t({ ko: '지우기', en: 'Clear', th: 'ล้าง' })}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-black/15 flex items-center justify-center text-white"
                      >
                        <X size={12} />
                      </button>
                    )}
                  </div>

                  {/* Results */}
                  <div className="mt-5">
                    {!query.trim() && (
                      <div className="py-8 text-center">
                        <p className="text-[13px] text-text-gray">
                          {t({
                            ko: '찾고 계신 제품 이름이나 브랜드를 입력해보세요',
                            en: 'Type a product, brand, or keyword to begin',
                            th: 'พิมพ์ชื่อสินค้า แบรนด์ หรือคีย์เวิร์ด',
                          })}
                        </p>
                      </div>
                    )}

                    {query.trim() && results.length > 0 && (
                      <>
                        <p className="text-[11px] font-bold text-text-light mb-2">
                          {t({
                            ko: `${results.length}개 결과`,
                            en: `${results.length} results`,
                            th: `${results.length} รายการ`,
                          })}
                        </p>
                        <ul className="divide-y divide-surface-line">
                          {results.map((p) => (
                            <li key={p.id}>
                              <Link
                                href={`/product/${p.id}`}
                                onClick={onClose}
                                className="flex items-center gap-3 py-3"
                              >
                                <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-surface-gray flex items-center justify-center shrink-0">
                                  <Image
                                    src={p.image}
                                    alt={p.name}
                                    width={48}
                                    height={48}
                                    className="object-contain"
                                  />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-[11px] text-text-light truncate">
                                    {p.brand}
                                  </p>
                                  <p className="text-[13.5px] font-semibold text-text-black line-clamp-2 leading-snug">
                                    {p.name}
                                  </p>
                                </div>
                                <ArrowRight size={16} className="text-text-light shrink-0" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}

                    {/* Not found — request flow */}
                    {showNotFound && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-2 rounded-2xl border border-brand-mintInk/15 bg-brand-mintBg/60 p-6 flex flex-col items-center text-center"
                      >
                        {requested ? (
                          <div className="inline-flex items-center gap-1.5 bg-white text-brand-mintInk text-[13px] font-extrabold px-5 py-3 rounded-full">
                            <Check size={15} strokeWidth={3} />
                            {t({
                              ko: '요청이 접수됐어요',
                              en: 'Request received',
                              th: 'รับคำขอแล้ว',
                            })}
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setRequested(true)}
                            className="inline-flex items-center gap-1.5 bg-text-black text-white text-[13.5px] font-extrabold px-6 py-3.5 rounded-full"
                          >
                            <Send size={14} />
                            {t({
                              ko: '이 제품 요청하기',
                              en: 'Request this product',
                              th: 'ขอสินค้านี้',
                            })}
                          </button>
                        )}
                        <p className="text-[12.5px] text-text-gray mt-3 leading-snug">
                          {t({
                            ko: 'KLOW가 직접 파악해서 보내드릴게요!',
                            en: "KLOW will track it down and deliver it to you!",
                            th: 'KLOW จะตามหาและส่งถึงคุณเอง!',
                          })}
                        </p>
                      </motion.div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
