'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Search,
  Sparkles,
} from 'lucide-react';
import MobileFrame from '@/components/layout/MobileFrame';
import { useT } from '@/lib/i18n';

// ─────────────────────────────────────────────────────────
// Concierge page
// 샵 탭 배너에서 진입하는 전용 랜딩 페이지.
//
//   1. 훅 헤드라인으로 유저를 잡는다
//   2. 실제 배송 사례 카드를 애니메이션으로 풀어 사회적 증거 제공
//   3. 하단 CTA로 요청 폼을 슬라이드 업
// ─────────────────────────────────────────────────────────

type Status = 'delivered' | 'finding';

const DELIVERED: {
  name: string;
  brand: string;
  image: string;
  flag: string;
  country: string;
  status: Status;
}[] = [
  {
    name: 'Medicube Zero Pore Pad 2.0',
    brand: 'Medicube',
    image:
      'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=600&q=80',
    flag: '🇺🇸',
    country: 'Los Angeles',
    status: 'delivered',
  },
  {
    name: 'Beauty of Joseon Relief Sun',
    brand: 'Beauty of Joseon',
    image:
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&q=80',
    flag: '🇹🇭',
    country: 'Bangkok',
    status: 'delivered',
  },
  {
    name: 'Round Lab Dokdo Toner',
    brand: 'Round Lab',
    image:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80',
    flag: '🇯🇵',
    country: 'Tokyo',
    status: 'delivered',
  },
  {
    name: 'Anua Heartleaf 77% Toner',
    brand: 'Anua',
    image:
      'https://images.unsplash.com/photo-1556228720-da4e85bc6c63?w=600&q=80',
    flag: '🇬🇧',
    country: 'London',
    status: 'delivered',
  },
  {
    name: 'Torriden Dive-In Serum',
    brand: 'Torriden',
    image:
      'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=600&q=80',
    flag: '🇨🇦',
    country: 'Toronto',
    status: 'finding',
  },
  {
    name: "Dr. Jart+ Ceramidin Cream",
    brand: 'Dr. Jart+',
    image:
      'https://images.unsplash.com/photo-1556228841-a3f6c9e72353?w=600&q=80',
    flag: '🇦🇺',
    country: 'Sydney',
    status: 'delivered',
  },
];

export default function ConciergePage() {
  const router = useRouter();
  const t = useT();

  const [formOpen, setFormOpen] = useState(false);
  const [product, setProduct] = useState('');
  const [brand, setBrand] = useState('');
  const [note, setNote] = useState('');
  const [toast, setToast] = useState(false);

  const submit = () => {
    if (!product.trim()) return;
    setFormOpen(false);
    setProduct('');
    setBrand('');
    setNote('');
    setToast(true);
    setTimeout(() => setToast(false), 2600);
  };

  return (
    <MobileFrame className="pb-24 bg-white">
      {/* Header */}
      <header className="flex items-center justify-between px-5 pt-5 pb-2">
        <button
          onClick={() => router.back()}
          aria-label="back"
          className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-surface-gray"
        >
          <ArrowLeft size={20} className="text-text-black" />
        </button>
        <div
          className="flex items-center gap-1.5 rounded-full px-3 py-1.5"
          style={{ background: '#F1E8FB', border: '1px solid #EADFFB' }}
        >
          <Sparkles size={12} className="text-[#7B4A9E]" />
          <span className="text-[11px] font-extrabold text-[#3A1F4A]">
            {t({
              ko: 'BEST FRIEND IN KOREA',
              en: 'BEST FRIEND IN KOREA',
              th: 'BEST FRIEND IN KOREA',
            })}
          </span>
        </div>
      </header>

      {/* ── HERO ── */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="px-5 pt-4"
      >
        <h1
          className="text-[26px] font-black leading-[1.22] text-[#1A102A]"
          style={{ letterSpacing: '-0.03em' }}
        >
          {t({
            ko: '아마존에도 없는 그 제품?',
            en: "Can't find it on Amazon?",
            th: 'หาไม่เจอบน Amazon?',
          })}
          <br />
          {t({
            ko: '어떤 K-뷰티든 집 앞까지 보내줄게',
            en: 'We send any K-Beauty products to your home',
            th: 'เราส่ง K-beauty ทุกแบรนด์ถึงบ้านคุณ',
          })}
        </h1>
        <p className="mt-3 text-[13px] font-medium leading-[1.6] text-text-gray">
          {t({
            ko: '브랜드 이름만 알려주면 KLOW가 직접 구해서 당신 나라로 보내드릴게요.',
            en: 'Tell us the name and KLOW will hunt it down and ship it to your door.',
            th: 'บอกแค่ชื่อ KLOW จะไปหาและส่งถึงบ้านให้คุณ',
          })}
        </p>

        {/* Primary CTA — sits right under the hero for instant visibility */}
        <button
          onClick={() => setFormOpen(true)}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-[18px] py-[18px] text-[15px] font-extrabold text-white transition-transform active:scale-[0.98]"
          style={{
            background: '#2A1438',
            letterSpacing: '-0.01em',
            boxShadow: '0 10px 24px -10px rgba(100,50,130,0.55)',
          }}
        >
          {t({
            ko: '내 제품도 요청하기',
            en: 'Request your product',
            th: 'ขอให้ค้นหาของฉัน',
          })}
          <ArrowRight size={16} strokeWidth={2.5} />
        </button>
        <p className="mt-2.5 text-center text-[11px] font-medium text-text-light">
          {t({
            ko: '브랜드 상관 없이 · 24시간 내 답변 · 요청은 무료',
            en: 'Any brand · 24h reply · Free to ask',
            th: 'ทุกแบรนด์ · ตอบใน 24 ชม. · ฟรี',
          })}
        </p>
      </motion.section>

      {/* ── Social proof section title ── */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' }}
        className="mt-9 px-5"
      >
        <div className="flex items-center gap-1.5">
          <span className="h-1 w-1 rounded-full bg-[#7B4A9E]" />
          <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#7B4A9E]">
            {t({
              ko: '실제 배송 사례',
              en: 'Real deliveries',
              th: 'การจัดส่งจริง',
            })}
          </span>
        </div>
        <h2
          className="mt-2 text-[19px] font-black leading-[1.3] text-[#1A102A]"
          style={{ letterSpacing: '-0.02em' }}
        >
          {t({
            ko: 'KLOW가 실제로 배송드린',
            en: 'K-beauty items KLOW has',
            th: 'ไอเทม K-beauty ที่ KLOW',
          })}
          <br />
          {t({
            ko: 'K-뷰티 아이템이에요',
            en: 'actually shipped',
            th: 'ส่งไปแล้วจริง',
          })}
        </h2>
      </motion.section>

      {/* ── Delivered grid (staggered reveal) ── */}
      <section className="mt-5 px-5">
        <div className="grid grid-cols-2 gap-3">
          {DELIVERED.map((item, i) => {
            const isDone = item.status === 'delivered';
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.45,
                  delay: 0.3 + i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative overflow-hidden rounded-[18px] border border-[#F0EBF8] bg-white"
              >
                <div className="relative aspect-square w-full bg-[#F5F1FB]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 480px) 50vw, 200px"
                    className="object-cover"
                  />
                  {/* Flag badge */}
                  <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold backdrop-blur">
                    <span className="text-[12px] leading-none">{item.flag}</span>
                    <span className="text-text-black">{item.country}</span>
                  </div>
                  {/* Status */}
                  <div
                    className={`absolute right-2 top-2 inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[9.5px] font-extrabold ${
                      isDone
                        ? 'bg-[#7B4A9E] text-white'
                        : 'bg-white/90 text-text-gray backdrop-blur'
                    }`}
                  >
                    {isDone ? (
                      <>
                        <Check size={9} strokeWidth={3} />
                        {t({ ko: '배송', en: 'Sent', th: 'ส่งแล้ว' })}
                      </>
                    ) : (
                      <>
                        <Clock size={9} strokeWidth={2.5} />
                        {t({ ko: '진행', en: 'Now', th: 'กำลัง' })}
                      </>
                    )}
                  </div>
                </div>
                <div className="p-3">
                  <div className="text-[9.5px] font-bold uppercase tracking-wider text-text-light">
                    {item.brand}
                  </div>
                  <div className="mt-0.5 line-clamp-2 min-h-[32px] text-[12px] font-semibold leading-[1.35] text-text-black">
                    {item.name}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ── Request form sheet ── */}
      <AnimatePresence>
        {formOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setFormOpen(false)}
              className="fixed inset-0 z-[80]"
              style={{ background: 'rgba(26,16,42,0.45)' }}
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="fixed bottom-0 left-1/2 z-[90] w-full max-w-[480px] -translate-x-1/2 rounded-t-[24px] bg-white px-6 pb-8 pt-5"
              style={{ maxHeight: '88vh', overflowY: 'auto' }}
            >
              <div className="mx-auto mb-4 h-1 w-11 rounded-full bg-surface-line" />
              <div className="flex items-center gap-1.5">
                <Search size={12} className="text-[#7B4A9E]" />
                <span className="text-[10px] font-extrabold tracking-[0.12em] text-[#7B4A9E]">
                  {t({
                    ko: 'KLOW CONCIERGE',
                    en: 'KLOW CONCIERGE',
                    th: 'KLOW CONCIERGE',
                  })}
                </span>
              </div>
              <h2
                className="mt-2 text-[20px] font-black leading-[1.3] text-[#1A102A]"
                style={{ letterSpacing: '-0.02em' }}
              >
                {t({
                  ko: '어떤 제품을 찾고 계신가요?',
                  en: 'What are you looking for?',
                  th: 'กำลังมองหาอะไรอยู่?',
                })}
              </h2>
              <p className="mt-1.5 text-[13px] text-text-gray">
                {t({
                  ko: '제품 이름, 링크, 사진 아무거나 알려주세요.',
                  en: 'Send us a name, a link, a photo — anything works.',
                  th: 'ส่งชื่อ ลิงก์ หรือรูป อะไรก็ได้',
                })}
              </p>

              <div className="mt-5 flex flex-col gap-3.5">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[11px] font-bold text-text-black">
                    {t({
                      ko: '제품 이름 또는 링크',
                      en: 'Product name or link',
                      th: 'ชื่อสินค้าหรือลิงก์',
                    })}{' '}
                    <span className="text-[#7B4A9E]">*</span>
                  </span>
                  <input
                    value={product}
                    onChange={(e) => setProduct(e.target.value)}
                    placeholder={t({
                      ko: '예) 토리든 다이브인 세럼',
                      en: 'e.g. Torriden Dive-In Serum',
                      th: 'เช่น Torriden Dive-In Serum',
                    })}
                    className="h-12 rounded-2xl border border-surface-line bg-white px-4 text-[14px] text-text-black outline-none focus:border-[#A78BFA]"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[11px] font-bold text-text-black">
                    {t({ ko: '브랜드', en: 'Brand', th: 'แบรนด์' })}{' '}
                    <span className="font-medium text-text-light">
                      {t({ ko: '(선택)', en: '(optional)', th: '(ไม่บังคับ)' })}
                    </span>
                  </span>
                  <input
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder={t({
                      ko: '예) 조선미녀',
                      en: 'e.g. Beauty of Joseon',
                      th: 'เช่น Beauty of Joseon',
                    })}
                    className="h-12 rounded-2xl border border-surface-line bg-white px-4 text-[14px] text-text-black outline-none focus:border-[#A78BFA]"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[11px] font-bold text-text-black">
                    {t({
                      ko: '추가 요청사항',
                      en: 'Notes',
                      th: 'หมายเหตุ',
                    })}{' '}
                    <span className="font-medium text-text-light">
                      {t({ ko: '(선택)', en: '(optional)', th: '(ไม่บังคับ)' })}
                    </span>
                  </span>
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    rows={3}
                    placeholder={t({
                      ko: '용량, 색상, 수량 등 알고 계신 정보',
                      en: 'Shade, size, quantity — anything you know',
                      th: 'เฉดสี ขนาด จำนวน',
                    })}
                    className="resize-none rounded-2xl border border-surface-line bg-white px-4 py-3 text-[14px] text-text-black outline-none focus:border-[#A78BFA]"
                  />
                </label>
              </div>

              <button
                disabled={!product.trim()}
                onClick={submit}
                className={`mt-5 flex w-full items-center justify-center gap-1.5 rounded-2xl py-[16px] text-[14.5px] font-extrabold transition-transform active:scale-[0.98] ${
                  product.trim()
                    ? 'bg-[#2A1438] text-white'
                    : 'bg-surface-line text-text-light'
                }`}
                style={{
                  boxShadow: product.trim()
                    ? '0 8px 22px -10px rgba(100,50,130,0.55)'
                    : undefined,
                }}
              >
                {t({
                  ko: '요청 보내기',
                  en: 'Send request',
                  th: 'ส่งคำขอ',
                })}
                <ArrowRight size={15} strokeWidth={2.5} />
              </button>
              <p className="mt-2.5 text-center text-[11px] leading-[1.6] text-text-light">
                {t({
                  ko: '24시간 내에 답변드려요 · 요청은 무료예요',
                  en: 'Reply within 24h · Free to ask',
                  th: 'ตอบใน 24 ชม. · ฟรี',
                })}
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Toast ── */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 left-1/2 z-[100] -translate-x-1/2 whitespace-nowrap rounded-full bg-[#2A1438] px-5 py-3.5 text-[13px] font-bold text-white"
            style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.25)' }}
          >
            {t({
              ko: '요청이 접수되었어요 · 24시간 내 연락드릴게요',
              en: "Got it! We'll reply within 24 hours",
              th: 'รับคำขอแล้ว · ตอบภายใน 24 ชม.',
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </MobileFrame>
  );
}
