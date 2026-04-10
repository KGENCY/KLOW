'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useT } from '@/lib/i18n';

// ─────────────────────────────────────────────────────────
// PromoBanner — 닥터오아시스랩 광고판
// 한국 스타트업 커머스 감성의 가로형 히어로 배너
// ─────────────────────────────────────────────────────────
export default function PromoBanner() {
  const t = useT();
  return (
    <Link href="/creator/c1" className="block">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        whileTap={{ scale: 0.99 }}
        className="relative w-full overflow-hidden rounded-[22px] bg-gradient-to-br from-[#EDE3F6] via-[#E8D5F0] to-[#F2D0E8]"
      >
        {/* soft purple-pink glow accent */}
        <div className="absolute -left-10 -bottom-16 w-44 h-44 rounded-full bg-[#C9A0DC]/25 blur-3xl" />
        <div className="absolute right-0 top-0 w-32 h-32 rounded-full bg-white/40 blur-2xl" />

        <div className="relative flex items-center justify-between gap-2 pl-5 pr-3 py-4 min-h-[124px]">
          {/* ── Left: brand + copy ─────────────────────── */}
          <div className="min-w-0 flex-1 max-w-[58%]">
            <div className="inline-flex items-center gap-1.5 px-2 py-[3px] rounded-full bg-white/70 backdrop-blur-sm ring-1 ring-[#9B6DB5]/15">
              <span className="w-1 h-1 rounded-full bg-[#9B6DB5]" />
              <span className="text-[9px] font-extrabold tracking-[0.14em] text-[#5B3A7A]">
                Dr. OASIS LAB
              </span>
            </div>

            <h2 className="mt-2 text-[#3A1F4A] text-[17px] font-extrabold leading-[1.22] tracking-tight">
              {t({
                ko: '트리플 콜라겐,',
                en: 'Triple collagen,',
                th: 'ทริปเปิ้ลคอลลาเจน',
              })}
              <br />
              {t({
                ko: '홈 에스테틱의 기준',
                en: 'home esthetic redefined',
                th: 'มาตรฐานใหม่ของโฮมเอสเทติก',
              })}
            </h2>

            <div className="mt-2 inline-flex items-center gap-1">
              <span className="text-[10px] font-bold text-[#5B3A7A]/80">
                {t({
                  ko: '자생케어 3종 세트',
                  en: '3-step regen kit',
                  th: 'เซ็ตฟื้นฟู 3 ขั้นตอน',
                })}
              </span>
              <span className="text-[10px] font-extrabold text-[#5B3A7A]">
                · 21% OFF
              </span>
            </div>
          </div>

          {/* ── Right: product photo ───────────────────── */}
          <div className="relative shrink-0 w-[128px] h-[128px]">
            <Image
              src="https://ecimg.cafe24img.com/pg1627b17501560001/ogmarketing/web/product/medium/20260304/6563a98e6fd36ae30390c75640d0826f.jpg"
              alt="Dr. OASIS LAB 슈퍼겐 트리플 스피큘 앰플"
              fill
              sizes="128px"
              className="object-contain drop-shadow-[0_10px_18px_rgba(100,50,120,0.18)]"
              priority
            />
          </div>

          {/* floating CTA */}
          <div className="absolute right-4 bottom-3 w-8 h-8 rounded-full bg-[#7B4A9E] text-white flex items-center justify-center shadow-[0_6px_14px_rgba(100,50,130,0.25)]">
            <ArrowUpRight size={15} strokeWidth={2.6} />
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
