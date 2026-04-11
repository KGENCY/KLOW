'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, PlaneTakeoff, Package, Sparkles } from 'lucide-react';
import { useT } from '@/lib/i18n';

// ─────────────────────────────────────────────────────────
// ConciergeBanner — 샵 상단 히어로 배너
// "올리브영·아마존에 없는 K-뷰티, 집 앞까지!" 컨시어지 훅
// PromoBanner와 동일한 dimension/tone으로 맞춤
// ─────────────────────────────────────────────────────────
export default function ConciergeBanner() {
  const t = useT();
  return (
    <Link href="/concierge" className="block">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        whileTap={{ scale: 0.99 }}
        className="relative w-full overflow-hidden rounded-[22px] bg-gradient-to-br from-[#F1E8FB] via-[#ECDCF3] to-[#F5DEEA]"
      >
        {/* soft purple glow accents */}
        <div className="pointer-events-none absolute -left-10 -bottom-16 h-44 w-44 rounded-full bg-[#C9A0DC]/25 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-0 h-32 w-32 rounded-full bg-white/40 blur-2xl" />

        {/* ── Top-right tight delivery icons cluster ── */}
        <div className="pointer-events-none absolute right-3 top-3 h-10 w-[54px]">
          {/* Sparkles — tiny accent between plane & box, upper area */}
          <Sparkles
            size={10}
            strokeWidth={2.5}
            className="absolute text-[#7B4A9E]"
            style={{ left: 13, top: -2, transform: 'rotate(-8deg)' }}
          />
          {/* Plane — upper-right hero */}
          <PlaneTakeoff
            size={20}
            strokeWidth={2.2}
            className="absolute text-[#7B4A9E]"
            style={{ right: 6, top: 4, transform: 'rotate(-14deg)' }}
          />
          {/* Package — lower-left, tight to plane */}
          <Package
            size={17}
            strokeWidth={2.2}
            className="absolute text-[#8A5BB8]"
            style={{ left: 4, top: 14, transform: 'rotate(6deg)' }}
          />
        </div>

        <div className="relative flex min-h-[140px] items-center justify-between gap-2 py-5 pl-5 pr-3">
          {/* ── Left: brand + copy ─────────────────────── */}
          <div className="min-w-0 max-w-[70%] flex-1">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/75 px-2 py-[3px] ring-1 ring-[#7B4A9E]/15 backdrop-blur-sm">
              <span className="h-1 w-1 rounded-full bg-[#7B4A9E]" />
              <span className="text-[9px] font-extrabold tracking-[0.14em] text-[#3A1F4A]">
                {t({
                  ko: 'BEST FRIEND IN KOREA',
                  en: 'BEST FRIEND IN KOREA',
                  th: 'BEST FRIEND IN KOREA',
                })}
              </span>
            </div>

            <h2
              className="mt-2 whitespace-nowrap text-[17px] font-extrabold leading-[1.4] text-[#2A1438]"
              style={{ letterSpacing: '-0.015em' }}
            >
              {t({
                ko: '아마존에도 없는 그 제품?',
                en: "Can't find it on Amazon?",
                th: 'หาไม่เจอบน Amazon?',
              })}
              <br />
              {t({
                ko: '어떤 K-뷰티든 집 앞까지 보내줄게',
                en: 'Get any K-Beauty products to your home',
                th: 'เราส่ง K-beauty ทุกแบรนด์ถึงบ้านคุณ',
              })}
            </h2>

            <div className="mt-2 inline-flex items-center gap-1">
              <span className="text-[10px] font-bold text-[#5B3A7A]/85">
                {t({
                  ko: '브랜드 상관 없이',
                  en: 'Any K-beauty brand',
                  th: 'ทุกแบรนด์ K-beauty',
                })}
              </span>
              <span className="text-[10px] font-extrabold text-[#5B3A7A]">
                {t({
                  ko: '· 24시간 답변',
                  en: '· 24h reply',
                  th: '· ตอบภายใน 24 ชม.',
                })}
              </span>
            </div>
          </div>

          {/* ── Right: floating CTA ────────────────────── */}
          <div className="absolute right-4 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#7B4A9E] text-white shadow-[0_6px_14px_rgba(100,50,130,0.25)]">
            <ArrowUpRight size={15} strokeWidth={2.6} />
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
