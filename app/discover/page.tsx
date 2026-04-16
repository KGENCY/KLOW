'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { BadgeCheck, Flame, Play, Sparkles, Globe2, Heart } from 'lucide-react';
import MobileFrame from '@/components/layout/MobileFrame';
import { creators, products } from '@/data/mock';
import { useT } from '@/lib/i18n';

const SKIN_FILTERS: { key: string; label: { ko: string; en: string; th: string } }[] = [
  { key: 'all', label: { ko: '전체', en: 'All', th: 'ทั้งหมด' } },
  { key: '수부지', label: { ko: '수부지', en: 'Combo-dry', th: 'ผิวผสม-แห้ง' } },
  { key: '건성', label: { ko: '건성', en: 'Dry', th: 'ผิวแห้ง' } },
  { key: '복합성', label: { ko: '복합성', en: 'Combination', th: 'ผิวผสม' } },
  { key: '지성', label: { ko: '지성', en: 'Oily', th: 'ผิวมัน' } },
];

const COUNTRY_FLAG: Record<string, string> = {
  KR: '🇰🇷',
  JP: '🇯🇵',
  TH: '🇹🇭',
  US: '🇺🇸',
};

export default function DiscoverPage() {
  const t = useT();
  const [filter, setFilter] = useState<string>('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return creators;
    return creators.filter((c) => c.skinType === filter);
  }, [filter]);

  const spotlight = filtered[0] ?? creators[0];
  const others = filtered.slice(1);

  const allRoutines = useMemo(
    () =>
      creators.flatMap((c) =>
        c.routines.map((r) => ({
          creator: c,
          routine: r,
        })),
      ),
    [],
  );

  return (
    <MobileFrame className="pb-28">
      <div
        style={{
          background:
            'radial-gradient(140% 110% at 50% 0%, #FDF1F7 0%, #F7F2FF 55%, #FFFFFF 100%)',
          minHeight: '100vh',
        }}
      >
      {/* ─── Header ──────────────────────────────────────── */}
      <div className="relative">
        <header className="px-5 pt-6 pb-1">
          <p className="text-[11px] font-bold tracking-[0.18em] text-brand-mintInk uppercase">
            KLOW · Creators
          </p>
          <h1 className="mt-1 text-[30px] font-extrabold tracking-tight text-text-black leading-[1.1]">
            {t({
              ko: '나와 닮은\n크리에이터를 만나요',
              en: 'Meet creators\nwho glow like you',
              th: 'พบครีเอเตอร์\nที่ผิวคล้ายคุณ',
            })
              .split('\n')
              .map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
          </h1>
          <p className="mt-2 text-[13px] text-text-gray leading-relaxed">
            {t({
              ko: '진짜 피부, 진짜 루틴. 당신의 결을 바꿀 한 사람을 찾아보세요.',
              en: 'Real skin, real routines — find the one who changes yours.',
              th: 'ผิวจริง รูทีนจริง — ค้นพบคนที่จะเปลี่ยนผิวคุณ',
            })}
          </p>
        </header>

        {/* Skin type filter pills */}
        <div className="mt-5 overflow-x-auto no-scrollbar">
          <div className="flex gap-2 px-5 pb-2">
            {SKIN_FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={`shrink-0 px-4 h-9 rounded-full text-[12.5px] font-bold transition-all ${
                    active
                      ? 'bg-text-black text-white shadow-[0_6px_16px_rgba(26,26,26,0.22)]'
                      : 'bg-white text-text-black border border-surface-line'
                  }`}
                >
                  {t(f.label)}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ─── Spotlight ───────────────────────────────────── */}
      {spotlight && (
        <section className="px-5 pt-4">
          <div className="flex items-center gap-1.5 mb-2.5">
            <Sparkles size={13} className="text-brand-mintInk" />
            <span className="text-[11px] font-extrabold tracking-[0.14em] text-brand-mintInk uppercase">
              {t({
                ko: '이번 주 스포트라이트',
                en: "This week's spotlight",
                th: 'สปอตไลท์สัปดาห์นี้',
              })}
            </span>
          </div>

          <Link href={`/creator/${spotlight.id}`}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              whileTap={{ scale: 0.985 }}
              className="relative w-full aspect-[4/5] rounded-[28px] overflow-hidden bg-surface-stone shadow-[0_20px_40px_-20px_rgba(90,60,140,0.35)]"
            >
              <Image
                src={spotlight.heroImage}
                alt={spotlight.name}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 480px) 100vw, 480px"
              />

              {/* Subtle color wash */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/85" />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#3B1E66]/30 via-transparent to-transparent mix-blend-multiply" />

              {/* Top chips */}
              <div className="absolute top-4 inset-x-4 flex items-start justify-between">
                <div className="flex flex-col gap-2">
                  {spotlight.isReal && (
                    <div className="inline-flex items-center gap-1 bg-white/95 backdrop-blur px-2.5 py-1 rounded-full shadow-sm">
                      <BadgeCheck size={13} className="text-brand-mintInk" />
                      <span className="text-[11px] font-extrabold text-text-black">
                        {t({ ko: '인증 크리에이터', en: 'Verified', th: 'ยืนยันแล้ว' })}
                      </span>
                    </div>
                  )}
                  <div className="inline-flex items-center gap-1 bg-white/90 backdrop-blur px-2.5 py-1 rounded-full shadow-sm">
                    <Flame size={11} className="text-brand-saleRed" />
                    <span className="text-[11px] font-bold text-text-black">
                      {t({ ko: '매칭률', en: 'Match', th: 'ตรงกัน' })} {spotlight.match}%
                    </span>
                  </div>
                </div>

                {spotlight.heroVideoUrl && (
                  <div className="w-11 h-11 rounded-full bg-white/95 backdrop-blur flex items-center justify-center shadow-[0_4px_14px_rgba(0,0,0,0.18)]">
                    <Play size={16} className="text-text-black fill-text-black ml-0.5" />
                  </div>
                )}
              </div>

              {/* Bottom content */}
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[12px] opacity-90 font-medium">
                    {spotlight.handle}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-white/60" />
                  <span className="text-[12px] opacity-90 font-medium">
                    {t({ ko: '팔로워', en: 'Followers', th: 'ผู้ติดตาม' })}{' '}
                    {spotlight.followers}
                  </span>
                </div>
                <h2 className="text-[28px] font-extrabold tracking-tight leading-[1.1]">
                  {spotlight.name}
                </h2>
                <p className="text-[13.5px] opacity-95 mt-2 leading-snug line-clamp-2">
                  {spotlight.routineTitle}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {spotlight.matchTags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-semibold bg-white/18 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </Link>
        </section>
      )}

      {/* ─── Rising stars grid ───────────────────────────── */}
      {others.length > 0 && (
        <section className="px-5 pt-9">
          <div className="flex items-end justify-between mb-3">
            <div>
              <h3 className="text-[20px] font-extrabold tracking-tight text-text-black">
                {t({
                  ko: '라이징 크리에이터',
                  en: 'Rising creators',
                  th: 'ครีเอเตอร์มาแรง',
                })}
              </h3>
              <p className="text-[12px] text-text-gray mt-0.5">
                {t({
                  ko: '지금 가장 많이 저장되는 루틴',
                  en: 'The routines being saved most right now',
                  th: 'รูทีนที่ถูกบันทึกมากสุดตอนนี้',
                })}
              </p>
            </div>
            <Link
              href="/creators"
              className="text-[12px] text-text-gray font-semibold"
            >
              {t({ ko: '전체보기', en: 'See all', th: 'ดูทั้งหมด' })}
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {others.map((c, i) => (
              <Link key={c.id} href={`/creator/${c.id}`}>
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  whileTap={{ scale: 0.97 }}
                  className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-surface-gray shadow-[0_6px_20px_-12px_rgba(0,0,0,0.2)]"
                >
                  <Image
                    src={c.heroImage}
                    alt={c.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 480px) 50vw, 240px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                  <div className="absolute top-2.5 right-2.5 inline-flex items-center gap-0.5 bg-white/95 backdrop-blur px-2 py-0.5 rounded-full">
                    <span className="text-[10px] font-extrabold text-brand-mintInk">
                      {c.match}%
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                    <p className="text-[10.5px] opacity-85 font-medium truncate">
                      {c.handle}
                    </p>
                    <p className="text-[15px] font-bold tracking-tight mt-0.5">
                      {c.name}
                    </p>
                    <p className="text-[10.5px] opacity-85 mt-0.5">
                      {COUNTRY_FLAG[c.country ?? 'KR']} · {c.followers}
                    </p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ─── Country rail ────────────────────────────────── */}
      <section className="pt-9">
        <div className="px-5 flex items-center gap-1.5 mb-3">
          <Globe2 size={15} className="text-text-black" />
          <h3 className="text-[20px] font-extrabold tracking-tight text-text-black">
            {t({
              ko: '전 세계의 뷰티 피플',
              en: 'Beauty people worldwide',
              th: 'ชาวบิวตี้ทั่วโลก',
            })}
          </h3>
        </div>
        <div className="overflow-x-auto no-scrollbar">
          <div className="flex gap-3 px-5">
            {creators.map((c, i) => (
              <Link
                key={c.id}
                href={`/creator/${c.id}`}
                className="shrink-0 w-[132px]"
              >
                <motion.div
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.06 }}
                  className="rounded-2xl bg-white p-3.5 border border-surface-line"
                >
                  <div className="relative w-full aspect-square rounded-full overflow-hidden bg-surface-gray">
                    <Image
                      src={c.profileImage}
                      alt={c.name}
                      fill
                      className="object-cover"
                      sizes="100px"
                    />
                    <span className="absolute bottom-0 right-0 text-[18px] drop-shadow">
                      {COUNTRY_FLAG[c.country ?? 'KR']}
                    </span>
                  </div>
                  <p className="text-[13px] font-bold text-text-black mt-2.5 text-center truncate">
                    {c.name}
                  </p>
                  <p className="text-[10.5px] text-text-gray text-center truncate">
                    {c.handle}
                  </p>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Trending routines ───────────────────────────── */}
      <section className="pt-9">
        <div className="px-5 flex items-end justify-between mb-3">
          <div>
            <p className="text-[11px] font-extrabold tracking-[0.14em] text-brand-mintInk uppercase">
              {t({ ko: '이번 주 트렌드', en: 'This week', th: 'สัปดาห์นี้' })}
            </p>
            <h3 className="text-[20px] font-extrabold tracking-tight text-text-black mt-0.5">
              {t({
                ko: '가장 많이 저장된 루틴',
                en: 'Most-saved routines',
                th: 'รูทีนที่ถูกบันทึกมากที่สุด',
              })}
            </h3>
          </div>
        </div>

        <div className="overflow-x-auto no-scrollbar">
          <div className="flex gap-3 px-5">
            {allRoutines.slice(0, 6).map(({ creator, routine }, i) => {
              const preview = routine.products
                .map((pid) => products.find((p) => p.id === pid))
                .filter((p): p is typeof products[number] => !!p)
                .slice(0, 3);
              return (
                <Link
                  key={routine.id}
                  href={`/creator/${creator.id}?routine=${routine.id}`}
                  className="shrink-0 w-[220px]"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 * i, duration: 0.4 }}
                    className="rounded-2xl bg-white border border-surface-line overflow-hidden"
                  >
                    <div className="relative w-full aspect-[4/3] bg-surface-gray">
                      <Image
                        src={routine.thumbnailImage}
                        alt={routine.title}
                        fill
                        className="object-cover"
                        sizes="220px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 bg-white/95 backdrop-blur px-2 py-0.5 rounded-full">
                        <Heart size={10} className="text-brand-saleRed fill-brand-saleRed" />
                        <span className="text-[10px] font-extrabold text-text-black">
                          -{routine.savedPercent}%
                        </span>
                      </div>
                      <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5">
                        <div className="relative w-6 h-6 rounded-full overflow-hidden bg-white ring-2 ring-white">
                          <Image
                            src={creator.profileImage}
                            alt={creator.name}
                            fill
                            className="object-cover"
                            sizes="24px"
                          />
                        </div>
                        <span className="text-[11px] font-bold text-white drop-shadow">
                          {creator.name}
                        </span>
                      </div>
                    </div>
                    <div className="p-3.5">
                      <p className="text-[13px] font-bold text-text-black leading-snug line-clamp-2">
                        {routine.title}
                      </p>
                      <div className="flex items-center gap-1 mt-2">
                        {preview.map((p) => (
                          <div
                            key={p.id}
                            className="w-8 h-8 rounded-lg bg-surface-gray flex items-center justify-center overflow-hidden"
                          >
                            <Image
                              src={p.image}
                              alt={p.name}
                              width={28}
                              height={28}
                              className="object-contain"
                            />
                          </div>
                        ))}
                        <span className="text-[10.5px] text-text-gray ml-1">
                          {routine.products.length}
                          {t({ ko: '개 제품', en: ' items', th: ' ชิ้น' })}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Footer hint ─────────────────────────────────── */}
      <div className="px-5 pt-10 pb-4 text-center">
        <p className="text-[11px] text-text-light">
          {t({
            ko: '더 많은 크리에이터가 매주 추가돼요 ✨',
            en: 'New creators added every week ✨',
            th: 'ครีเอเตอร์ใหม่ทุกสัปดาห์ ✨',
          })}
        </p>
      </div>
      </div>
    </MobileFrame>
  );
}
