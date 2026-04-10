'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, RotateCcw } from 'lucide-react';

import { useAppStore } from '@/store/useAppStore';
import { getSkinProfile, type SkinTypeProfile } from '@/data/skinTypes';
import { getCreatorById } from '@/data/mock';
import { useT, SKIN_TYPE_NAME, type Translatable } from '@/lib/i18n';

import TwinRoutineSheet from './TwinRoutineSheet';

// Layer 1 — Identity Hero
//
// 풀-블리드 5:6 카드. 페이지 들어오자마자 사용자의 피부 정체성을 시각적으로 마주하게 한다.
// - 큰 크리에이터 사진 (KLOW 자체 트윈, 상표권 안전)
// - 검정 그라디언트 위에 letterCode + 큰 헤드 + 트윈 라인
// - 4종 trait 바
// - 하단 ghost CTA → 트윈 5종 풀세트 시트로
//
// 미온보딩 시: 진단 CTA 단일 카드로 변환

const HEADLINE: Record<string, Translatable> = {
  건성: { ko: '도자기 수분광 타입', en: 'Porcelain glow type', th: 'ผิวพอร์ซเลน' },
  지성: { ko: '광 폭발 글로우 타입', en: 'Bold glow type', th: 'ผิวเปล่งประกาย' },
  복합성: { ko: '밸런스 큐레이터 타입', en: 'Balanced curator type', th: 'ผิวสมดุล' },
  수부지: { ko: '겉촉속건 글로우 타입', en: 'Dewy outside, dry inside', th: 'นอกฉ่ำในแห้ง' },
  민감성: { ko: '시카 진정러 타입', en: 'Calm sensitive type', th: 'ผิวบอบบางที่สงบ' },
};

const TAGLINE: Record<string, Translatable> = {
  건성: {
    ko: '한 겹 두 겹, 레이어로 완성되는 촉촉 글로우',
    en: 'Layer by layer, your dewy glow takes shape.',
    th: 'เลเยอร์ทีละชั้น สร้างผิวฉ่ำเปล่งปลั่ง',
  },
  지성: {
    ko: '유분은 무기, 컨트롤만 잡으면 진짜 광채',
    en: 'Oil is your weapon — control it for real glow.',
    th: 'น้ำมันคืออาวุธ คุมให้ดีคือเปล่งประกายจริง',
  },
  복합성: {
    ko: 'T존과 U존, 균형을 찾는 큐레이션이 핵심',
    en: 'Balancing T-zone and U-zone is your craft.',
    th: 'จัดสมดุลโซน T และ U คือหัวใจ',
  },
  수부지: {
    ko: '속수분을 채우면 결이 살아나는 컨트롤 마스터',
    en: 'Fill the inner thirst — your skin comes alive.',
    th: 'เติมน้ำให้ผิวจากภายในเพื่อให้กลับมามีชีวิต',
  },
  민감성: {
    ko: '덜어내는 케어가 정답인 섬세한 결',
    en: 'Less is more for your delicate barrier.',
    th: 'น้อยแต่มาก สำหรับผิวบอบบาง',
  },
};

const TRAIT_LABEL: Record<string, Translatable> = {
  moist: { ko: '수분', en: 'Hydration', th: 'ความชุ่มชื้น' },
  oil: { ko: '유분', en: 'Oil', th: 'ความมัน' },
  sensitive: { ko: '예민도', en: 'Sensitivity', th: 'ความไวต่อการระคายเคือง' },
  elastic: { ko: '탄력', en: 'Firmness', th: 'ความกระชับ' },
};

export default function IdentityHero() {
  const skinType = useAppStore((s) => s.skinType);
  const t = useT();
  const [sheetOpen, setSheetOpen] = useState(false);

  // ── 미온보딩 빈 상태 ───────────────────────────────
  if (!skinType) {
    return (
      <Link
        href="/test"
        className="block rounded-3xl bg-text-black text-white px-6 py-10 text-center"
      >
        <p className="text-[10px] font-bold tracking-[0.16em] text-white/55 uppercase">
          For You
        </p>
        <h2 className="text-[22px] font-extrabold leading-tight mt-2">
          {t({
            ko: '30초 진단으로\n내 피부 트윈을 만나보세요',
            en: 'Take a 30-second quiz\nto meet your skin twin',
            th: 'ทำแบบทดสอบ 30 วินาที\nเพื่อเจอทวินผิวของคุณ',
          })
            .split('\n')
            .map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
        </h2>
        <span className="inline-flex items-center gap-1.5 mt-5 text-[12px] font-extrabold text-brand-purple">
          {t({ ko: '진단 시작', en: 'Start the quiz', th: 'เริ่มทดสอบ' })}
          <ArrowRight size={14} />
        </span>
      </Link>
    );
  }

  const profile: SkinTypeProfile = getSkinProfile(skinType);
  const twin = getCreatorById(profile.creatorMatch.creatorId);

  const skinTypeLabel = SKIN_TYPE_NAME[skinType]
    ? t(SKIN_TYPE_NAME[skinType])
    : skinType;

  const headline = HEADLINE[skinType] ? t(HEADLINE[skinType]) : profile.title;
  const tagline = TAGLINE[skinType] ? t(TAGLINE[skinType]) : profile.tagline;

  // 풀-블리드 사진: 트윈의 hero 이미지
  const heroSrc = twin?.heroImage;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative rounded-3xl overflow-hidden aspect-[5/6] bg-text-black shadow-[0_24px_60px_-30px_rgba(20,30,40,0.3)]"
      >
        {/* 풀-블리드 사진 */}
        {heroSrc && (
          <Image
            src={heroSrc}
            alt={twin?.name ?? skinTypeLabel}
            fill
            sizes="(max-width: 480px) 100vw, 480px"
            className="object-cover object-center"
            priority
          />
        )}
        {/* 사진 위 그라디언트: 위 35% 어둡게, 아래 50% 어둡게 — 텍스트 가독성 */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/75" />

        {/* 상단 텍스트 영역 */}
        <div className="absolute top-0 inset-x-0 px-6 pt-6">
          <p className="text-[10px] font-bold tracking-[0.18em] text-white/65 uppercase">
            {profile.letterCode.replace(/-/g, ' · ')}
          </p>
          <h1 className="mt-2 text-white text-[30px] font-extrabold leading-[1.05] tracking-tight">
            {headline}
          </h1>
          <p className="mt-2 text-white/80 text-[12.5px] font-medium leading-snug max-w-[280px]">
            {tagline}
          </p>
        </div>

        {/* 우상단 작은 다시 분석 링크 */}
        <Link
          href="/test"
          className="absolute top-5 right-5 flex items-center gap-1 rounded-full bg-white/12 backdrop-blur border border-white/20 px-2.5 py-1.5 text-[10px] font-bold text-white/85"
          aria-label="Re-analyze"
        >
          <RotateCcw size={10} />
          {t({ ko: '다시', en: 'Reset', th: 'รีเซ็ต' })}
        </Link>

        {/* 하단 영역: trait 바 + 트윈 라인 + ghost CTA */}
        <div className="absolute bottom-0 inset-x-0 px-6 pb-6">
          {/* trait bars */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 mb-5">
            {profile.traits.map((trait) => {
              const label = TRAIT_LABEL[trait.key]
                ? t(TRAIT_LABEL[trait.key])
                : trait.label;
              return (
                <div key={trait.key}>
                  <div className="flex items-baseline justify-between mb-1">
                    <span className="text-[10px] font-bold tracking-wide text-white/60 uppercase">
                      {label}
                    </span>
                    <span className="text-[11px] font-extrabold text-white tabular-nums">
                      {trait.value}
                    </span>
                  </div>
                  <div className="h-[3px] rounded-full bg-white/15 overflow-hidden">
                    <div
                      className="h-full klow-gradient rounded-full"
                      style={{ width: `${trait.value}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* 트윈 라인 */}
          {twin && (
            <div className="flex items-center gap-2.5 mb-4">
              <div className="relative w-9 h-9 rounded-full overflow-hidden bg-white/15 ring-1 ring-white/30 shrink-0">
                <Image
                  src={twin.profileImage}
                  alt={twin.name}
                  fill
                  sizes="36px"
                  className="object-cover"
                />
              </div>
              <div className="leading-tight min-w-0">
                <p className="text-[10px] font-bold tracking-wide text-white/55 uppercase">
                  {t({ ko: '내 피부 트윈', en: 'Your skin twin', th: 'ทวินของคุณ' })}
                </p>
                <p className="text-[14px] font-extrabold text-white truncate">
                  {twin.name}
                  <span className="ml-1.5 text-[11px] font-semibold text-white/60">
                    {twin.handle}
                  </span>
                </p>
              </div>
            </div>
          )}

          {/* ghost CTA */}
          {twin && (
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              className="w-full h-[46px] rounded-full border border-white/40 bg-white/8 backdrop-blur flex items-center justify-center gap-1.5 text-white text-[13px] font-extrabold active:scale-[0.98] transition"
            >
              {t({
                ko: `${twin.name}의 루틴 보기`,
                en: `See ${twin.name}'s routine`,
                th: `ดูรูทีนของ ${twin.name}`,
              })}
              <ArrowRight size={14} />
            </button>
          )}
        </div>
      </motion.div>

      {twin && (
        <TwinRoutineSheet
          open={sheetOpen}
          onClose={() => setSheetOpen(false)}
          creator={twin}
        />
      )}
    </>
  );
}
