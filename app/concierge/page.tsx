'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ImagePlus,
  Sparkles,
  X,
} from 'lucide-react';
import MobileFrame from '@/components/layout/MobileFrame';
import { useT } from '@/lib/i18n';

// ─────────────────────────────────────────────────────────
// Concierge page — 전면 리뉴얼
//
// "못 찾던 K-뷰티 상품, 여기서 다 해결돼"
// 사진 업로드 우선, 텍스트 보조, 하단 소셜 프루프 마퀴
// ─────────────────────────────────────────────────────────

const EASE = [0.22, 1, 0.36, 1] as const;

const SOCIAL_PROOF = [
  { id: 1, image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400&q=80', label: 'Seoul → LA', flag: '🇺🇸' },
  { id: 2, image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&q=80', label: 'Seoul → Bangkok', flag: '🇹🇭' },
  { id: 3, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80', label: 'Seoul → Tokyo', flag: '🇯🇵' },
  { id: 4, image: 'https://images.unsplash.com/photo-1556228720-da4e85bc6c63?w=400&q=80', label: 'Seoul → London', flag: '🇬🇧' },
  { id: 5, image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400&q=80', label: 'Seoul → Toronto', flag: '🇨🇦' },
  { id: 6, image: 'https://images.unsplash.com/photo-1556228841-a3f6c9e72353?w=400&q=80', label: 'Seoul → Sydney', flag: '🇦🇺' },
  { id: 7, image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80', label: 'Seoul → NYC', flag: '🇺🇸' },
  { id: 8, image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&q=80', label: 'Seoul → Paris', flag: '🇫🇷' },
];

export default function ConciergePage() {
  const router = useRouter();
  const t = useT();
  const fileRef = useRef<HTMLInputElement>(null);

  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [product, setProduct] = useState('');
  const [brand, setBrand] = useState('');
  const [note, setNote] = useState('');
  const [toast, setToast] = useState(false);

  const canSubmit = !!(photoPreview || product.trim());

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setPhotoPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const clearPhoto = () => {
    setPhotoPreview(null);
    if (fileRef.current) fileRef.current.value = '';
  };

  const submit = () => {
    if (!canSubmit) return;
    setPhotoPreview(null);
    setProduct('');
    setBrand('');
    setNote('');
    if (fileRef.current) fileRef.current.value = '';
    setToast(true);
    setTimeout(() => setToast(false), 2600);
  };

  return (
    <MobileFrame className="bg-white pb-24">
      {/* ── Full-page gradient background ── */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(140% 110% at 50% 0%, #FDF1F7 0%, #F7F2FF 55%, #FFFFFF 100%)',
        }}
      />

      {/* ── Decorative blobs ── */}
      <div className="pointer-events-none absolute -left-16 top-20 h-60 w-60 rounded-full opacity-20 blur-3xl klow-gradient" />
      <div className="pointer-events-none absolute -right-10 top-40 h-44 w-44 rounded-full bg-[#C9A0DC]/20 blur-3xl" />

      {/* ── Header ── */}
      <header className="relative flex items-center justify-between px-5 pt-5 pb-2">
        <button
          onClick={() => router.back()}
          aria-label="back"
          className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/60"
        >
          <ArrowLeft size={20} className="text-text-black" />
        </button>
        <div
          className="flex items-center gap-1.5 rounded-full px-3 py-1.5"
          style={{ background: 'rgba(241,232,251,0.8)', border: '1px solid #EADFFB' }}
        >
          <Sparkles size={12} className="text-[#7B4A9E]" />
          <span className="text-[11px] font-extrabold text-[#3A1F4A]">
            BEST FRIEND IN KOREA
          </span>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="relative px-5 pt-8">
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="text-[30px] font-black leading-[1.18] text-[#1A102A]"
          style={{ letterSpacing: '-0.035em' }}
        >
          {t({
            ko: '못 찾던 K-뷰티 상품,',
            en: 'That K-Beauty product',
            th: 'K-beauty ที่หาไม่เจอ?',
          })}
        </motion.h1>
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: EASE }}
          className="text-[30px] font-black leading-[1.18] text-[#1A102A]"
          style={{ letterSpacing: '-0.035em' }}
        >
          {t({
            ko: '여기서 다 해결돼',
            en: "you couldn't find?",
            th: 'จบที่นี่',
          })}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
          className="mt-3.5 text-[15.5px] font-bold leading-[1.5] text-[#5B3A7A]"
          style={{ letterSpacing: '-0.015em' }}
        >
          {t({
            ko: 'KLOW TEAM이 한국에서 직접 찾아서 보내드려요!',
            en: 'KLOW TEAM finds it in Korea and ships it to you!',
            th: 'KLOW TEAM จะ��าจากเกาหลีแล���ส่งให้คุณ!',
          })}
        </motion.p>
      </section>

      {/* ── Photo Upload Zone ── */}
      <motion.section
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.45, ease: EASE }}
        className="relative mx-5 mt-6"
      >
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="hidden"
          id="photo-upload"
        />

        <AnimatePresence mode="wait">
          {!photoPreview ? (
            <motion.label
              key="empty"
              htmlFor="photo-upload"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex min-h-[200px] cursor-pointer flex-col items-center justify-center gap-3 rounded-[24px] border-2 border-dashed border-[#A78BFA] bg-[#F7F2FF]/70 p-8 transition-colors active:bg-[#F0EAFF]"
            >
              <motion.div
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ImagePlus size={48} strokeWidth={1.5} className="text-[#7C3AED]" />
              </motion.div>
              <span className="text-[15px] font-bold text-[#7B4A9E]" style={{ letterSpacing: '-0.01em' }}>
                {t({
                  ko: '사진을 올려보세요',
                  en: 'Upload a photo',
                  th: 'อัปโหลดรูปภาพ',
                })}
              </span>
              <span className="text-[12.5px] font-medium text-text-light">
                {t({
                  ko: '스크린샷, 제품 사진, 링크 캡처 뭐든 OK!',
                  en: 'Screenshot, product photo, anything works!',
                  th: 'สกรีนช็อต, รูปสินค้า, อะไรก็ได้!',
                })}
              </span>
            </motion.label>
          ) : (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="relative overflow-hidden rounded-[24px] border-2 border-[#A78BFA] bg-[#F7F2FF]"
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={photoPreview}
                  alt="uploaded preview"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <button
                onClick={clearPhoto}
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-transform active:scale-90"
              >
                <X size={16} strokeWidth={2.5} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>

      {/* ── Text Fields ── */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.45, ease: EASE }}
        className="relative mt-6 px-5"
      >
        <div className="flex flex-col gap-4">
          <label className="flex flex-col gap-2">
            <span className="text-[13px] font-extrabold text-[#1A102A]" style={{ letterSpacing: '-0.01em' }}>
              {t({
                ko: '제품 이름 또는 링크',
                en: 'Product name or link',
                th: 'ชื่อสินค้าหรือลิงก์',
              })}{' '}
              <span className="text-[11.5px] font-semibold text-text-light">
                {t({ ko: '선택', en: 'optional', th: 'ไม่บังคับ' })}
              </span>
            </span>
            <input
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              placeholder={t({
                ko: '토리든 다이브인 세럼, 올리브영 링크 등',
                en: 'Torriden Dive-In Serum, Olive Young link, etc.',
                th: 'Torriden Dive-In Serum, ลิงก์ Olive Young ฯลฯ',
              })}
              className="h-[52px] rounded-2xl border border-surface-line bg-white px-4 text-[14.5px] font-medium text-text-black placeholder:text-[13px] placeholder:font-normal placeholder:text-text-light/60 outline-none focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/10"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-[13px] font-extrabold text-[#1A102A]" style={{ letterSpacing: '-0.01em' }}>
              {t({ ko: '브랜드', en: 'Brand', th: 'แบรนด์' })}{' '}
              <span className="text-[11.5px] font-semibold text-text-light">
                {t({ ko: '선택', en: 'optional', th: 'ไม่บังคับ' })}
              </span>
            </span>
            <input
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder={t({
                ko: '조선미녀, 메디큐브, 라운드랩 등',
                en: 'Beauty of Joseon, Medicube, Round Lab, etc.',
                th: 'Beauty of Joseon, Medicube, Round Lab ฯลฯ',
              })}
              className="h-[52px] rounded-2xl border border-surface-line bg-white px-4 text-[14.5px] font-medium text-text-black placeholder:text-[13px] placeholder:font-normal placeholder:text-text-light/60 outline-none focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/10"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-[13px] font-extrabold text-[#1A102A]" style={{ letterSpacing: '-0.01em' }}>
              {t({ ko: '추가 메모', en: 'Notes', th: 'หมายเหตุ' })}{' '}
              <span className="text-[11.5px] font-semibold text-text-light">
                {t({ ko: '선택', en: 'optional', th: 'ไม่บังคับ' })}
              </span>
            </span>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              placeholder={t({
                ko: '용량, 색상, 수량 등 알고 계신 정보',
                en: 'Shade, size, quantity — anything helpful',
                th: 'เฉดสี ขนาด จำนวน — ข้อมูลที่ช่วยได้',
              })}
              className="resize-none rounded-2xl border border-surface-line bg-white px-4 py-3.5 text-[14.5px] font-medium text-text-black placeholder:text-[13px] placeholder:font-normal placeholder:text-text-light/60 outline-none focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/10"
            />
          </label>
        </div>

        {/* Submit */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          disabled={!canSubmit}
          onClick={submit}
          className={`mt-6 flex w-full items-center justify-center gap-2 rounded-[18px] py-[18px] text-[15.5px] font-extrabold transition-colors ${
            canSubmit
              ? 'bg-[#2A1438] text-white'
              : 'bg-surface-line text-text-light'
          }`}
          style={{
            letterSpacing: '-0.01em',
            boxShadow: canSubmit
              ? '0 10px 24px -10px rgba(100,50,130,0.55)'
              : undefined,
          }}
        >
          {t({
            ko: '요청 보내기',
            en: 'Send request',
            th: 'ส่งคำขอ',
          })}
          <ArrowRight size={16} strokeWidth={2.5} />
        </motion.button>
        <p className="mt-3 text-center text-[11.5px] font-semibold text-text-light">
          {t({
            ko: '브랜드 상관 없이 · 24시간 내 답변 · 요청은 무료',
            en: 'Any brand · 24h reply · Free to ask',
            th: 'ทุกแบรนด์ · ตอบใน 24 ชม. · ฟรี',
          })}
        </p>
      </motion.section>

      {/* ── Social Proof Marquee ── */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-30px' }}
        transition={{ duration: 0.5, ease: EASE }}
        className="relative mt-10 pb-8"
      >
        <div className="px-5">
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
            className="mt-2.5 text-[20px] font-black leading-[1.25] text-[#1A102A]"
            style={{ letterSpacing: '-0.02em' }}
          >
            {t({
              ko: 'KLOW가 실제로 보내드린',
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
        </div>

        {/* Marquee */}
        <div className="mt-5 overflow-hidden">
          <div
            className="flex w-max gap-3"
            style={{ animation: 'marqueeScroll 35s linear infinite' }}
          >
            {[...SOCIAL_PROOF, ...SOCIAL_PROOF].map((item, i) => (
              <div
                key={`${item.id}-${i}`}
                className="relative h-[140px] w-[140px] shrink-0 overflow-hidden rounded-[16px]"
              >
                <Image
                  src={item.image}
                  alt={item.label}
                  fill
                  sizes="140px"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-2.5 pb-2 pt-6">
                  <span className="text-[11px] font-bold text-white">
                    {item.flag} {item.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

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
