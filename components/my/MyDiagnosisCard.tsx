'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, X, Sparkles } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { useUiStore } from '@/store/useUiStore';
import { getSkinProfile } from '@/data/skinTypes';
import { getCountryByCode } from '@/data/countries';
import { products, creators } from '@/data/mock';
import { useT, useTKo, SKIN_TYPE_NAME } from '@/lib/i18n';

// ─────────────────────────────────────────────────────────
// MyDiagnosisCard — /my 페이지 상단의 진단 카드
// (샵 탭 PersonalizedHero 이전)
// ─────────────────────────────────────────────────────────
export default function MyDiagnosisCard() {
  const skinType = useAppStore((s) => s.skinType);
  const country = useAppStore((s) => s.country);
  const onboardedAt = useAppStore((s) => s.onboardedAt);
  const openOnboarding = useUiStore((s) => s.openOnboarding);
  const t = useT();
  const tk = useTKo();

  if (!skinType || !onboardedAt) {
    // 미온보딩: 진단 유도 미니 카드
    return (
      <motion.button
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        whileTap={{ scale: 0.99 }}
        onClick={() => openOnboarding()}
        className="relative w-full overflow-hidden rounded-[22px] bg-text-black text-left p-5"
      >
        <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-brand-mint/15 blur-2xl" />
        <div className="relative flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[10px] font-extrabold tracking-[0.14em] text-brand-mint">
              SKIN TYPE TEST · 60s
            </p>
            <h2 className="mt-2 text-white text-[19px] font-extrabold leading-[1.25] tracking-tight">
              {t({
                ko: '내 피부 진단하고',
                en: 'Diagnose your skin',
                th: 'ตรวจวิเคราะห์ผิว',
              })}
              <br />
              {t({
                ko: '나만의 루틴 받기',
                en: 'and get your routine',
                th: 'รับรูทีนเฉพาะคุณ',
              })}
            </h2>
          </div>
          <div className="shrink-0 w-10 h-10 rounded-full bg-white text-text-black flex items-center justify-center">
            <ArrowUpRight size={18} strokeWidth={2.4} />
          </div>
        </div>
      </motion.button>
    );
  }

  const profile = getSkinProfile(skinType);
  const countryInfo = getCountryByCode(country);
  const peek = products.slice(0, 3);
  const fits = profile.goodCategories.slice(0, 2);
  const avoid = profile.avoidCategories.slice(0, 1);
  const topNeed = profile.cautions[0];

  return (
    <motion.button
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileTap={{ scale: 0.99 }}
      onClick={() => openOnboarding()}
      className="relative w-full text-left rounded-[26px] bg-brand-mintBg p-4"
    >
      {/* Top label row */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-1.5">
          <Sparkles size={11} className="text-brand-mint" />
          <p className="text-[10px] font-extrabold tracking-[0.18em] text-brand-mint">
            MY DIAGNOSIS
          </p>
          {countryInfo && (
            <>
              <span className="text-text-light/60 text-[9px]">·</span>
              <span className="text-[10px] font-extrabold text-text-gray">
                {countryInfo.flag}{' '}
                {t({
                  ko: countryInfo.name,
                  en: countryInfo.en,
                  th: countryInfo.en,
                })}
              </span>
            </>
          )}
        </div>
        <span className="text-[10px] font-extrabold text-text-light">
          {t({ ko: '다시 진단 →', en: 'Retake →', th: 'ทำใหม่ →' })}
        </span>
      </div>

      {/* Inner white card */}
      <div className="mt-2 bg-white rounded-[20px] p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-bold text-text-light">
              {t({
                ko: '내가 진단받은 피부',
                en: 'My diagnosed skin',
                th: 'ผลตรวจผิวของฉัน',
              })}
            </p>
            <h2 className="mt-1 text-text-black text-[21px] font-extrabold leading-[1.2] tracking-tight">
              {tk(profile.title)}
            </h2>
            <div className="mt-2 inline-flex items-center gap-1.5 bg-surface-gray rounded-full pl-1.5 pr-2 py-[3px]">
              <span className="text-[9.5px] font-extrabold text-brand-mint tracking-[0.1em]">
                {profile.letterCode}
              </span>
              <span className="w-0.5 h-0.5 rounded-full bg-text-light/60" />
              <span className="text-[10px] font-bold text-text-gray">
                {SKIN_TYPE_NAME[skinType]
                  ? t(SKIN_TYPE_NAME[skinType])
                  : skinType}{' '}
                · {tk(topNeed)}
              </span>
            </div>
          </div>

          <div className="shrink-0 flex items-center justify-center w-[58px] h-[58px] rounded-2xl bg-brand-mintBg text-[28px]">
            {profile.emoji}
          </div>
        </div>

        <div className="my-3.5 h-px bg-surface-line" />

        {/* Fits / avoids */}
        <div className="flex items-start gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1">
              <div className="w-3.5 h-3.5 rounded-full bg-brand-mint flex items-center justify-center">
                <Check size={9} strokeWidth={3.5} className="text-white" />
              </div>
              <span className="text-[9.5px] font-extrabold text-text-gray tracking-wider">
                {t({ ko: '딱 맞아요', en: 'Perfect fit', th: 'เหมาะมาก' })}
              </span>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {fits.map((f) => (
                <span
                  key={f.id}
                  className="text-[10.5px] font-bold text-text-black bg-brand-mintBg rounded-full px-2 py-[3px]"
                >
                  {tk(f.label)}
                </span>
              ))}
            </div>
          </div>

          <div className="w-px self-stretch bg-surface-line" />

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1">
              <div className="w-3.5 h-3.5 rounded-full bg-surface-gray flex items-center justify-center">
                <X size={9} strokeWidth={3.5} className="text-text-light" />
              </div>
              <span className="text-[9.5px] font-extrabold text-text-light tracking-wider">
                {t({ ko: '피하세요', en: 'Avoid', th: 'หลีกเลี่ยง' })}
              </span>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {avoid.map((f) => (
                <span
                  key={f.id}
                  className="text-[10.5px] font-bold text-text-light bg-surface-gray rounded-full px-2 py-[3px]"
                >
                  {tk(f.label)}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center -space-x-2">
            {peek.map((p) => (
              <div
                key={p.id}
                className="relative w-7 h-7 rounded-full overflow-hidden border-2 border-white bg-surface-gray ring-1 ring-surface-line"
              >
                <Image
                  src={p.image}
                  alt=""
                  fill
                  sizes="28px"
                  className="object-cover"
                />
              </div>
            ))}
            <div className="relative w-7 h-7 rounded-full overflow-hidden border-2 border-white bg-surface-gray ring-1 ring-surface-line">
              <Image
                src={creators[0].profileImage}
                alt=""
                fill
                sizes="28px"
                className="object-cover"
              />
            </div>
            <span className="pl-2.5 text-[10.5px] font-bold text-text-gray">
              {t({
                ko: '내 피부에 맞춰 12개',
                en: '12 picked for your skin',
                th: 'เลือกมาเพื่อผิวคุณ 12 รายการ',
              })}
            </span>
          </div>

          <div className="flex items-center gap-1 rounded-full bg-text-black text-white px-3 py-1.5">
            <span className="text-[11px] font-extrabold">
              {t({
                ko: '내 셋업 보기',
                en: 'See my setup',
                th: 'ดูเซ็ตของฉัน',
              })}
            </span>
            <ArrowUpRight size={12} strokeWidth={2.8} />
          </div>
        </div>
      </div>
    </motion.button>
  );
}
