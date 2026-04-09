'use client';

import MobileFrame from '@/components/layout/MobileFrame';
import Image from 'next/image';
import Link from 'next/link';
import { useMemo } from 'react';
import { ChevronRight, Sparkles, Star } from 'lucide-react';
import {
  products,
  videos as allVideos,
  creators,
  type Product,
  type Creator,
} from '@/data/mock';
import { getSkinProfile, type SkinTypeProfile } from '@/data/skinTypes';
import { useAppStore } from '@/store/useAppStore';
import SkinCard from '@/components/common/SkinCard';
import { useT, SKIN_TYPE_NAME, type Translatable } from '@/lib/i18n';

// ── Personalization helpers ────────────────────────────────
const concernExpansion: Record<string, string[]> = {
  hydration: ['hydration', 'soothing'],
  soothing: ['soothing', 'acne'],
  brightening: ['whitening', 'hydration'],
  'anti-aging': ['wrinkle', 'elasticity'],
  pore: ['pore', 'dead_skin', 'acne'],
};
const testConcernMap: Record<string, string[]> = {
  trouble: ['acne', 'soothing'],
  pore: ['pore', 'dead_skin'],
  dull: ['hydration', 'whitening'],
};

type PersonaCtx = {
  skinType: string | null;
  concernTags: string[];
  followedCreators: string[];
  wishlist: string[];
};

function scoreProduct(p: Product, ctx: PersonaCtx): number {
  let s = 40;
  if (ctx.skinType && p.recommendedFor?.includes(ctx.skinType)) s += 32;
  const overlap = (p.concerns ?? []).filter((c) => ctx.concernTags.includes(c)).length;
  s += overlap * 14;
  s += Math.min(8, Math.floor(p.totalSold / 1500));
  if (ctx.wishlist.includes(p.id)) s -= 10;
  return Math.max(55, Math.min(99, s));
}

// ── Concern label map ──────────────────────────────────────
const CONCERN_LABEL: Record<string, Translatable> = {
  hydration: { ko: '수분', en: 'hydration', th: 'ความชุ่มชื้น' },
  soothing: { ko: '진정', en: 'soothing', th: 'ปลอบประโลม' },
  whitening: { ko: '브라이트닝', en: 'brightening', th: 'ผิวกระจ่างใส' },
  brightening: { ko: '브라이트닝', en: 'brightening', th: 'ผิวกระจ่างใส' },
  wrinkle: { ko: '주름 케어', en: 'wrinkle care', th: 'ดูแลริ้วรอย' },
  elasticity: { ko: '탄력', en: 'firming', th: 'กระชับ' },
  pore: { ko: '모공', en: 'pore care', th: 'ดูแลรูขุมขน' },
  dead_skin: { ko: '각질 케어', en: 'exfoliation', th: 'ผลัดเซลล์' },
  acne: { ko: '트러블 진정', en: 'blemish care', th: 'ดูแลสิว' },
  antiaging: { ko: '안티에이징', en: 'anti-aging', th: 'ต่อต้านวัย' },
  glow: { ko: '광채', en: 'glow', th: 'ผิวเปล่งประกาย' },
};

function concernLabel(tag: string | undefined, t: (val: Translatable) => string): string | null {
  if (!tag) return null;
  return CONCERN_LABEL[tag] ? t(CONCERN_LABEL[tag]) : tag;
}

function skinLabel(
  skinType: string | null,
  t: (val: Translatable) => string,
): string | null {
  if (!skinType) return null;
  return SKIN_TYPE_NAME[skinType] ? t(SKIN_TYPE_NAME[skinType]) : skinType;
}

// ── Reason copy: explain WHY this product matched ─────────
function buildReason(
  p: Product,
  ctx: PersonaCtx,
  t: (val: Translatable) => string,
): string | null {
  const overlap = (p.concerns ?? []).filter((c) => ctx.concernTags.includes(c));
  if (overlap.length > 0) {
    return t({
      ko: `#${overlap[0]}`,
      en: `#${overlap[0]}`,
      th: `#${overlap[0]}`,
    });
  }
  if (ctx.skinType && p.recommendedFor?.includes(ctx.skinType)) {
    const sk = SKIN_TYPE_NAME[ctx.skinType] ? t(SKIN_TYPE_NAME[ctx.skinType]) : ctx.skinType;
    return t({
      ko: `${sk} 피부에 추천`,
      en: `For ${sk.toLowerCase()} skin`,
      th: `แนะนำสำหรับผิว${sk}`,
    });
  }
  if (p.concerns && p.concerns.length > 0) {
    return t({
      ko: `#${p.concerns[0]}`,
      en: `#${p.concerns[0]}`,
      th: `#${p.concerns[0]}`,
    });
  }
  return null;
}

// ── PriceLine — 카드 하단 가격 (할인 시 원가 + 할인율) ──
function PriceLine({ p }: { p: Product }) {
  const hasDiscount = (p.discount ?? 0) > 0 && p.salePrice < p.price;
  return (
    <div className="flex items-baseline gap-1 mt-1">
      {hasDiscount && (
        <span className="text-[11px] font-extrabold text-brand-coral">
          {p.discount}%
        </span>
      )}
      <span className="text-[12.5px] font-extrabold text-text-black">
        ${p.salePrice.toLocaleString()}
      </span>
      {hasDiscount && (
        <span className="text-[10px] text-text-light line-through">
          ${p.price.toLocaleString()}
        </span>
      )}
    </div>
  );
}

// ── ReasonChip — 왜 추천하는지 키워드 박스 ───────────────
function ReasonChip({ text }: { text: string }) {
  return (
    <div className="inline-flex items-center gap-0.5 rounded-full bg-brand-mintBg px-1.5 py-0.5 mt-1 max-w-full">
      <Sparkles size={8} className="text-brand-mintInk shrink-0" />
      <span className="text-[9.5px] font-bold text-brand-mintInk truncate">{text}</span>
    </div>
  );
}

// ── Section header (with subtle inset divider on top) ─────
function SectionHeader({
  title,
  href,
  t,
}: {
  title: string;
  href: string;
  t: (val: Translatable) => string;
}) {
  return (
    <>
      <div aria-hidden className="mx-8 h-px bg-surface-lineStrong/45" />
      <div className="flex items-end justify-between px-5 mt-5 mb-3">
        <h3 className="text-[20px] font-extrabold text-text-black tracking-tight leading-tight">
          {title}
        </h3>
        <SeeAllLink href={href} t={t} />
      </div>
    </>
  );
}

// ─────────────────────────────────────────────────────────
// ⭐ TodayPickHeader — 내 피부 맞춤 요약
//    3가지 시안. VARIANT 한 줄로 전환.
//    'brief'  → 미니 브리프 카드형 (기본)
//    'inline' → 카드 없는 인라인 섹션형
//    'split'  → 상단 요약 카드 + 하단 액션 분리형
// ─────────────────────────────────────────────────────────
type HeaderVariant = 'brief' | 'inline' | 'split';
const HEADER_VARIANT: HeaderVariant = 'brief';

// 피부 타입별 "오늘의 한 줄". 짧고 자연스러운 한국어 톤.
const TODAY_MESSAGE: Record<string, Translatable> = {
  건성: {
    ko: '오늘은 수분을 오래 잡는 케어가 잘 맞아요',
    en: 'Long-lasting hydration suits you today',
    th: 'วันนี้เหมาะกับการบำรุงให้ผิวชุ่มชื้นยาวนาน',
  },
  지성: {
    ko: '오늘은 가볍게 유분을 잡아주는 게 좋아요',
    en: 'Light oil control fits you today',
    th: 'วันนี้เหมาะกับการคุมความมันแบบเบาสบาย',
  },
  복합성: {
    ko: '오늘은 부위별 균형 케어가 잘 맞아요',
    en: 'Zone-by-zone balance fits you today',
    th: 'วันนี้เหมาะกับการดูแลแบบแยกโซน',
  },
  수부지: {
    ko: '오늘은 속수분 채우기에 집중해요',
    en: 'Focus on inner hydration today',
    th: 'วันนี้เน้นเติมน้ำให้ผิวจากภายใน',
  },
  민감성: {
    ko: '오늘은 자극을 덜고 진정에 집중해요',
    en: 'Less is more — focus on calming today',
    th: 'วันนี้เน้นปลอบประโลม ลดการระคายเคือง',
  },
};

function TodayPickHeader({
  profile,
  hasPersona,
  t,
}: {
  profile: SkinTypeProfile;
  hasPersona: boolean;
  t: (val: Translatable) => string;
}) {
  // ── 빈 상태: 테스트 유도 (이모지·그림자 대신 아주 옅은 도트 라벨) ──
  if (!hasPersona) {
    return (
      <Link href="/test" className="block">
        <div className="rounded-2xl bg-white border border-surface-lineSoft px-5 py-4">
          <div className="flex items-center gap-1.5 mb-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-mint" />
            <span className="text-[11px] font-bold text-brand-mintInk tracking-wide">
              {t({ ko: '내 피부 알아보기', en: 'Find your skin', th: 'รู้จักผิวของคุณ' })}
            </span>
          </div>
          <h3 className="text-[16px] font-extrabold text-text-black leading-snug mb-1">
            {t({
              ko: '3초 테스트로 맞춤 추천을 받아보세요',
              en: 'A 3-second quiz unlocks picks for you',
              th: 'แบบทดสอบ 3 วินาทีเพื่อคำแนะนำเฉพาะคุณ',
            })}
          </h3>
          <span className="inline-flex items-center gap-0.5 text-[12.5px] font-bold text-brand-mintInk mt-1">
            {t({ ko: '테스트 시작', en: 'Start quiz', th: 'เริ่มทดสอบ' })}
            <ChevronRight size={13} />
          </span>
        </div>
      </Link>
    );
  }

  const skinTypeLabel = profile.code
    ? SKIN_TYPE_NAME[profile.code]
      ? t(SKIN_TYPE_NAME[profile.code])
      : profile.code
    : '';

  const headline = TODAY_MESSAGE[profile.code]
    ? t(TODAY_MESSAGE[profile.code])
    : profile.tagline;

  const goodLabels = profile.goodCategories.map((g) => g.label);
  const avoidLabels = profile.avoidCategories.map((a) => a.label);

  // ── V1: 미니 브리프 카드형 ─────────────────────────────
  // 흰 카드 + 옅은 라인. 정보 위계: eyebrow → 한 줄 메시지 → (잘 맞아요/피해요)
  if (HEADER_VARIANT === 'brief') {
    return (
      <div className="rounded-2xl bg-white border border-surface-lineSoft px-5 pt-4 pb-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-mint" />
            <span className="text-[11px] font-bold text-text-muted tracking-wide">
              {t({
                ko: `${skinTypeLabel} 피부 · 오늘의 케어`,
                en: `${skinTypeLabel} skin · today’s care`,
                th: `ผิว${skinTypeLabel} · แคร์วันนี้`,
              })}
            </span>
          </div>
          <Link
            href="/test"
            className="text-[11px] text-text-light font-semibold flex items-center gap-0.5"
          >
            {t({ ko: '다시 분석', en: 'Re-analyze', th: 'วิเคราะห์ใหม่' })}
            <ChevronRight size={11} />
          </Link>
        </div>

        <h2 className="text-[17px] font-extrabold text-text-black leading-snug tracking-tight mb-3.5">
          {headline}
        </h2>

        <div aria-hidden className="h-px bg-surface-lineSoft mb-3" />

        <div className="grid grid-cols-[auto,1fr] gap-x-3 gap-y-1.5 items-baseline">
          <span className="text-[11px] font-extrabold text-brand-mintInk">
            {t({ ko: '잘 맞아요', en: 'Good', th: 'เหมาะ' })}
          </span>
          <p className="text-[12.5px] font-medium text-text-black leading-relaxed">
            {goodLabels.slice(0, 4).join(' · ')}
          </p>
          <span className="text-[11px] font-extrabold text-text-light">
            {t({ ko: '피해요', en: 'Avoid', th: 'เลี่ยง' })}
          </span>
          <p className="text-[12.5px] font-medium text-text-light leading-relaxed">
            {avoidLabels.slice(0, 3).join(' · ')}
          </p>
        </div>
      </div>
    );
  }

  // ── V2: 카드 없는 인라인 섹션형 ────────────────────────
  // 박스 없음. 페이지 배경 위에 직접. 타이포 위계로만 정보를 정리.
  // 추천 카테고리는 흰 캡슐 칩, 가로 스크롤. 피해요는 작은 텍스트 한 줄.
  if (HEADER_VARIANT === 'inline') {
    return (
      <div className="px-1">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-mint" />
            <span className="text-[11px] font-bold text-text-muted tracking-wide">
              {t({
                ko: `${skinTypeLabel} 피부 · 오늘의 케어`,
                en: `${skinTypeLabel} skin · today’s care`,
                th: `ผิว${skinTypeLabel} · แคร์วันนี้`,
              })}
            </span>
          </div>
          <Link
            href="/test"
            className="text-[11px] text-text-light font-semibold flex items-center gap-0.5"
          >
            {t({ ko: '다시 분석', en: 'Re-analyze', th: 'วิเคราะห์ใหม่' })}
            <ChevronRight size={11} />
          </Link>
        </div>

        <h2 className="text-[19px] font-extrabold text-text-black leading-[1.3] tracking-tight mb-3">
          {headline}
        </h2>

        <div className="-mx-6 px-6 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1.5 w-max">
            {goodLabels.slice(0, 4).map((g) => (
              <span
                key={g}
                className="inline-flex items-center gap-1.5 rounded-full bg-white border border-surface-lineSoft px-3 py-1.5 text-[12px] font-semibold text-text-black whitespace-nowrap"
              >
                <span className="w-1 h-1 rounded-full bg-brand-mint" />
                {g}
              </span>
            ))}
          </div>
        </div>

        <p className="text-[11.5px] text-text-light font-medium mt-2.5">
          <span className="font-bold text-text-muted">
            {t({ ko: '피해요', en: 'Avoid', th: 'เลี่ยง' })}
          </span>
          {'  '}
          {avoidLabels.slice(0, 3).join(', ')}
        </p>
      </div>
    );
  }

  // ── V3: 상단 요약 카드 + 하단 액션 분리형 ──────────────
  // 위: 흰 카드(피부 타입 + 한 줄 메시지). 아래: 추천 카테고리 가로 칩 행.
  // "잘 맞는 카테고리"가 액션 가능한 단위로 분리되어 탐색으로 이어지는 느낌.
  return (
    <div>
      <div className="rounded-2xl bg-white border border-surface-lineSoft px-5 py-4 mb-3">
        <div className="flex items-center mb-1.5">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-mint" />
            <span className="text-[11px] font-bold text-text-muted tracking-wide">
              {t({
                ko: `${skinTypeLabel} 피부`,
                en: `${skinTypeLabel} skin`,
                th: `ผิว${skinTypeLabel}`,
              })}
            </span>
          </div>
          <Link
            href="/test"
            className="ml-auto text-[11px] text-text-light font-semibold flex items-center gap-0.5"
          >
            {t({ ko: '다시 분석', en: 'Re-analyze', th: 'วิเคราะห์ใหม่' })}
            <ChevronRight size={11} />
          </Link>
        </div>
        <h2 className="text-[16.5px] font-extrabold text-text-black leading-snug tracking-tight">
          {headline}
        </h2>
      </div>

      <div className="flex items-baseline justify-between mb-2 px-1">
        <span className="text-[12px] font-extrabold text-text-black">
          {t({ ko: '오늘의 케어', en: 'Today’s care', th: 'แคร์วันนี้' })}
        </span>
        <span className="text-[10.5px] text-text-light">
          {t({ ko: '잘 맞는 카테고리', en: 'Good categories', th: 'หมวดที่เหมาะ' })}
        </span>
      </div>
      <div className="-mx-6 px-6 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-2 w-max">
          {goodLabels.slice(0, 4).map((g) => (
            <span
              key={g}
              className="inline-flex items-center gap-1 rounded-xl bg-brand-mintBg px-3.5 py-2 text-[12.5px] font-bold text-brand-mintInk whitespace-nowrap"
            >
              {g}
            </span>
          ))}
        </div>
      </div>
      <p className="text-[11px] text-text-light font-medium mt-2.5 px-1">
        <span className="font-bold text-text-muted">
          {t({ ko: '피해요', en: 'Avoid', th: 'เลี่ยง' })}
        </span>
        {'  '}
        {avoidLabels.slice(0, 3).join(', ')}
      </p>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// 너에게 맞는 제품
// ─────────────────────────────────────────────────────────
function SeeAllLink({ href, t }: { href: string; t: (val: Translatable) => string }) {
  return (
    <Link
      href={href}
      className="text-[11px] text-text-light font-semibold flex items-center gap-0.5"
    >
      {t({ ko: '전체보기', en: 'See all', th: 'ดูทั้งหมด' })}
      <ChevronRight size={11} />
    </Link>
  );
}

function RecommendedProducts({
  list,
  persona,
  t,
}: {
  list: (Product & { _score: number })[];
  persona: PersonaCtx;
  t: (val: Translatable) => string;
}) {
  const skin = skinLabel(persona.skinType, t);
  const concern = concernLabel(persona.concernTags[0], t);

  const title =
    skin && concern
      ? t({
          ko: `${skin} 피부 · ${concern} 추천`,
          en: `${concern} picks for ${skin.toLowerCase()} skin`,
          th: `พิค${concern}สำหรับผิว${skin}`,
        })
      : skin
        ? t({
            ko: `${skin} 피부 추천 제품`,
            en: `Picks for ${skin.toLowerCase()} skin`,
            th: `ของเด็ดสำหรับผิว${skin}`,
          })
        : concern
          ? t({
              ko: `${concern} 추천 제품`,
              en: `For ${concern.toLowerCase()}`,
              th: `แนะนำสำหรับ${concern}`,
            })
          : t({ ko: '너에게 맞는 제품', en: 'Picks for you', th: 'สินค้าสำหรับคุณ' });

  return (
    <section className="mt-8">
      <SectionHeader title={title} href="/shop" t={t} />
      <div className="overflow-x-auto no-scrollbar">
        <div className="flex gap-3 px-5">
          {list.slice(0, 10).map((p) => {
            const reason = buildReason(p, persona, t);
            return (
              <Link key={p.id} href={`/product/${p.id}`} className="shrink-0 w-[132px]">
                <div className="relative aspect-square rounded-2xl bg-white overflow-hidden mb-1.5">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    className="object-contain p-0.5"
                    sizes="132px"
                  />
                </div>
                <p className="text-[10px] text-text-light line-clamp-1">{p.brand}</p>
                <h4 className="text-[12px] font-semibold text-text-black line-clamp-1 leading-snug">
                  {p.name}
                </h4>
                <PriceLine p={p} />
                {reason && <ReasonChip text={reason} />}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────
// 너에게 맞는 브랜드
// ─────────────────────────────────────────────────────────
function RecommendedBrands({
  scoredProducts,
  persona,
  t,
}: {
  scoredProducts: (Product & { _score: number })[];
  persona: PersonaCtx;
  t: (val: Translatable) => string;
}) {
  const brandRanking = useMemo(() => {
    const map = new Map<
      string,
      { brand: string; total: number; count: number; topProduct: Product & { _score: number } }
    >();
    for (const p of scoredProducts) {
      const existing = map.get(p.brand);
      if (existing) {
        existing.total += p._score;
        existing.count += 1;
        if (p._score > existing.topProduct._score) existing.topProduct = p;
      } else {
        map.set(p.brand, { brand: p.brand, total: p._score, count: 1, topProduct: p });
      }
    }
    return Array.from(map.values())
      .map((b) => ({ ...b, avg: b.total / b.count }))
      .sort((a, b) => b.avg - a.avg)
      .slice(0, 6);
  }, [scoredProducts]);

  if (brandRanking.length === 0) return null;

  const skin = skinLabel(persona.skinType, t);
  const concern = concernLabel(persona.concernTags[0], t);
  const title =
    skin && concern
      ? t({
          ko: `${skin} 피부 · ${concern} 강자 브랜드`,
          en: `Brands strong in ${concern.toLowerCase()} for ${skin.toLowerCase()} skin`,
          th: `แบรนด์เก่ง${concern}สำหรับผิว${skin}`,
        })
      : skin
        ? t({
            ko: `${skin} 피부 추천 브랜드`,
            en: `Brands that fit ${skin.toLowerCase()} skin`,
            th: `แบรนด์ที่เข้ากับผิว${skin}`,
          })
        : t({
            ko: '너에게 맞는 브랜드',
            en: 'Brands for you',
            th: 'แบรนด์สำหรับคุณ',
          });

  return (
    <section className="mt-8">
      <SectionHeader title={title} href="/shop" t={t} />
      <div className="overflow-x-auto no-scrollbar">
        <div className="flex gap-3 px-5">
          {brandRanking.map((b) => {
            const topConcern = b.topProduct.concerns?.[0];
            return (
              <Link
                key={b.brand}
                href={`/product/${b.topProduct.id}`}
                className="shrink-0 w-[132px]"
              >
                <div className="relative aspect-square rounded-2xl bg-white overflow-hidden mb-1.5">
                  <Image
                    src={b.topProduct.image}
                    alt={b.brand}
                    fill
                    className="object-contain p-0.5"
                    sizes="132px"
                  />
                </div>
                <p className="text-[12px] font-extrabold text-text-black line-clamp-1">
                  {b.brand}
                </p>
                {topConcern && <ReasonChip text={`#${topConcern}`} />}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────
// ⭐ SkinTwinCreators — "내 피부와 닮은 사람들"
//    팔로우 피드가 아니라 발견의 공간. 안 팔로우한 사람을 우선 노출.
// ─────────────────────────────────────────────────────────
function formatViews(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${Math.round(n / 1_000)}K`;
  return `${n}`;
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function SkinTwinCreators({
  skinType,
  followedCreators,
  persona,
  t,
}: {
  skinType: string | null;
  followedCreators: string[];
  persona: PersonaCtx;
  t: (val: Translatable) => string;
}) {
  const twinVideos = useMemo(() => {
    if (!skinType) return [];
    const creatorScore = new Map<string, number>();
    for (const c of creators) {
      let s = 0;
      if (c.skinType === skinType) s += 50;
      const themes = new Set<string>();
      for (const v of allVideos) {
        if (v.creatorId === c.id) v.themes.forEach((th) => themes.add(th));
      }
      for (const tag of persona.concernTags) if (themes.has(tag)) s += 8;
      if (followedCreators.includes(c.id)) s -= 35;
      creatorScore.set(c.id, s);
    }
    // pick best video per creator (most views)
    const bestByCreator = new Map<string, (typeof allVideos)[number]>();
    for (const v of allVideos) {
      const cur = bestByCreator.get(v.creatorId);
      if (!cur || v.views > cur.views) bestByCreator.set(v.creatorId, v);
    }
    return Array.from(bestByCreator.values())
      .map((v) => {
        const c = creators.find((cr) => cr.id === v.creatorId);
        return c ? { video: v, creator: c, score: creatorScore.get(c.id) ?? 0 } : null;
      })
      .filter(
        (x): x is { video: (typeof allVideos)[number]; creator: Creator; score: number } => !!x,
      )
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);
  }, [skinType, followedCreators, persona]);

  if (twinVideos.length === 0) return null;

  // pick a "why" keyword per creator: prefer matchTag, fall back to skin type
  const reasonFor = (c: Creator): string => {
    if (c.matchTags && c.matchTags.length > 0) {
      const tag = c.matchTags[0];
      return tag.startsWith('#') ? tag : `#${tag}`;
    }
    return `#${c.skinType}`;
  };

  const skin = skinLabel(skinType, t);
  const concern = concernLabel(persona.concernTags[0], t);
  const title =
    skin && concern
      ? t({
          ko: `${skin} 피부 · ${concern} 크리에이터`,
          en: `${skin} creators tackling ${concern.toLowerCase()}`,
          th: `รูทีน${concern}ของครีเอเตอร์ผิว${skin}`,
        })
      : skin
        ? t({
            ko: `${skin} 피부 크리에이터 루틴`,
            en: `Real routines from ${skin.toLowerCase()} skin creators`,
            th: `รูทีนจริงของครีเอเตอร์ผิว${skin}`,
          })
        : t({
            ko: '내 피부 닮은 크리에이터',
            en: 'Creators like you',
            th: 'ครีเอเตอร์ที่เหมือนคุณ',
          });

  return (
    <section className="mt-8">
      <SectionHeader title={title} href="/creators" t={t} />
      <div className="overflow-x-auto no-scrollbar">
        <div className="flex gap-3 px-5">
          {twinVideos.map(({ video, creator }) => (
            <Link
              key={video.id}
              href={`/creator/${creator.id}`}
              className="shrink-0 w-[160px]"
            >
              <div className="relative w-[160px] h-[210px] rounded-2xl overflow-hidden bg-surface-gray shadow-[0_10px_24px_-14px_rgba(20,30,40,0.35)]">
                <Image
                  src={video.thumbnailUrl}
                  alt={video.title}
                  fill
                  className="object-cover"
                  sizes="160px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

                {/* play icon */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-10 h-10 rounded-full bg-white/95 flex items-center justify-center shadow-lg">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="text-text-black ml-0.5"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>

                {/* reason keyword chip */}
                <div className="absolute top-2 left-2 inline-flex items-center gap-0.5 bg-white/95 text-brand-mintInk text-[9.5px] font-extrabold px-1.5 py-0.5 rounded-full shadow-sm">
                  <Sparkles size={8} className="text-brand-mintInk" />
                  {reasonFor(creator)}
                </div>

                {/* duration */}
                <div className="absolute top-2 right-2 bg-black/65 text-white text-[9.5px] font-bold px-1.5 py-0.5 rounded">
                  {formatDuration(video.durationSec)}
                </div>

                {/* footer overlay */}
                <div className="absolute bottom-2 inset-x-2 text-white">
                  <div className="flex items-center gap-1.5 mb-1">
                    <div className="relative w-5 h-5 rounded-full overflow-hidden bg-white/30 shrink-0">
                      <Image
                        src={creator.profileImage}
                        alt={creator.name}
                        fill
                        sizes="20px"
                        className="object-cover"
                      />
                    </div>
                    <p className="text-[10.5px] font-bold truncate">{creator.name}</p>
                  </div>
                  <p className="text-[11px] font-extrabold leading-tight line-clamp-2">
                    {video.title}
                  </p>
                  <p className="text-[9.5px] opacity-80 mt-0.5">
                    {formatViews(video.views)} views
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────
// 비슷한 피부 사용자들이 좋아한 것 — social proof 신호 (rating × totalSold)
// ─────────────────────────────────────────────────────────
function PeerLoved({
  skinType,
  persona,
  t,
}: {
  skinType: string | null;
  persona: PersonaCtx;
  t: (val: Translatable) => string;
}) {
  const list = useMemo(() => {
    if (!skinType) return [];
    return [...products]
      .filter((p) => p.recommendedFor?.includes(skinType))
      .sort((a, b) => b.rating * b.totalSold - a.rating * a.totalSold)
      .slice(0, 6);
  }, [skinType]);

  if (list.length === 0) return null;

  const skin = skinLabel(skinType, t);
  const concern = concernLabel(persona.concernTags[0], t);
  const title =
    skin && concern
      ? t({
          ko: `${skin} 피부 · ${concern} 베스트`,
          en: `${skin} skin's top picks for ${concern.toLowerCase()}`,
          th: `เบสท์ของผิว${skin}สำหรับ${concern}`,
        })
      : skin
        ? t({
            ko: `같은 ${skin} 피부 베스트`,
            en: `Loved by other ${skin.toLowerCase()} skin`,
            th: `ที่ผิว${skin}คนอื่นรัก`,
          })
        : t({
            ko: '비슷한 피부 베스트',
            en: 'Loved by similar skin',
            th: 'ผิวแบบเดียวกันรัก',
          });

  return (
    <section className="mt-8">
      <SectionHeader title={title} href="/shop" t={t} />
      <div className="overflow-x-auto no-scrollbar">
        <div className="flex gap-3 px-5">
          {list.map((p) => {
            const concern = p.concerns?.[0];
            return (
              <Link key={p.id} href={`/product/${p.id}`} className="shrink-0 w-[132px]">
                <div className="relative aspect-square rounded-2xl bg-white overflow-hidden mb-1.5">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="132px"
                    className="object-contain p-0.5"
                  />
                  <div className="absolute top-1.5 left-1.5 bg-white/95 rounded-full px-1.5 py-0.5 flex items-center gap-0.5 shadow-sm">
                    <Star size={8} fill="currentColor" className="text-amber-400" />
                    <span className="text-[9.5px] font-extrabold text-text-black">
                      {p.rating.toFixed(1)}
                    </span>
                  </div>
                </div>
                <p className="text-[10px] text-text-light line-clamp-1">{p.brand}</p>
                <p className="text-[12px] font-semibold text-text-black line-clamp-1 leading-snug">
                  {p.name}
                </p>
                <PriceLine p={p} />
                {concern && <ReasonChip text={`#${concern}`} />}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────
// 너의 루틴에 더할 만한 것 — wishlist pairings, fallback to step picks
// ─────────────────────────────────────────────────────────
function RoutineAddOns({
  wishlist,
  persona,
  t,
}: {
  wishlist: string[];
  persona: PersonaCtx;
  t: (val: Translatable) => string;
}) {
  const list = useMemo(() => {
    if (wishlist.length > 0) {
      const seedProducts = wishlist
        .map((id) => products.find((p) => p.id === id))
        .filter((p): p is Product => !!p);
      const seedConcerns = new Set<string>();
      const seedCategories = new Set<string>();
      seedProducts.forEach((p) => {
        (p.concerns ?? []).forEach((c) => seedConcerns.add(c));
        if (p.categoryKey) seedCategories.add(p.categoryKey);
      });
      return products
        .filter((p) => !wishlist.includes(p.id))
        .map((p) => {
          let s = 0;
          const overlap = (p.concerns ?? []).filter((c) => seedConcerns.has(c)).length;
          s += overlap * 20;
          if (p.categoryKey && !seedCategories.has(p.categoryKey)) s += 12;
          if (persona.skinType && p.recommendedFor?.includes(persona.skinType)) s += 10;
          return { p, s };
        })
        .sort((a, b) => b.s - a.s)
        .slice(0, 6)
        .map(({ p }) => p);
    }
    // fallback: step 1→7 routine preview
    const byStep = new Map<number, Product>();
    [...products]
      .map((p) => ({ p, score: scoreProduct(p, persona) }))
      .sort((a, b) => b.score - a.score)
      .forEach(({ p }) => {
        if (!byStep.has(p.step)) byStep.set(p.step, p);
      });
    return Array.from(byStep.values())
      .sort((a, b) => a.step - b.step)
      .slice(0, 6);
  }, [wishlist, persona]);

  if (list.length === 0) return null;

  const isPreview = wishlist.length === 0;
  const skin = skinLabel(persona.skinType, t);
  const concern = concernLabel(persona.concernTags[0], t);

  const title = isPreview
    ? skin && concern
      ? t({
          ko: `${skin} 피부 · ${concern} 7-step 루틴`,
          en: `7-step ${concern.toLowerCase()} routine for ${skin.toLowerCase()} skin`,
          th: `รูทีน 7 ขั้น ${concern}สำหรับผิว${skin}`,
        })
      : skin
        ? t({
            ko: `${skin} 피부 7-step 루틴`,
            en: `A 7-step routine for ${skin.toLowerCase()} skin`,
            th: `รูทีน 7 ขั้นตอนสำหรับผิว${skin}`,
          })
        : t({
            ko: '추천 루틴 미리보기',
            en: 'Preview your routine',
            th: 'ตัวอย่างรูทีนของคุณ',
          })
    : t({
        ko: '찜한 제품 페어링',
        en: 'Pairs well with your wishlist',
        th: 'เข้าคู่กับรายการโปรดของคุณ',
      });

  return (
    <section className="mt-8 mb-4">
      <SectionHeader title={title} href="/shop" t={t} />
      <div className="overflow-x-auto no-scrollbar">
        <div className="flex gap-3 px-5">
          {list.map((p) => {
            const concern = p.concerns?.[0];
            return (
              <Link key={p.id} href={`/product/${p.id}`} className="shrink-0 w-[132px]">
                <div className="relative aspect-square rounded-2xl bg-white overflow-hidden mb-1.5">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="132px"
                    className="object-contain p-0.5"
                  />
                  <div className="absolute top-1.5 left-1.5 bg-text-black text-white text-[8.5px] font-extrabold px-1.5 py-0.5 rounded-full">
                    STEP {p.step}
                  </div>
                </div>
                <p className="text-[10px] text-text-light line-clamp-1">{p.brand}</p>
                <p className="text-[12px] font-semibold text-text-black line-clamp-1 leading-snug">
                  {p.name}
                </p>
                <PriceLine p={p} />
                {concern && <ReasonChip text={`#${concern}`} />}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────────────────
export default function DiscoverPage() {
  const skinType = useAppStore((s) => s.skinType);
  const concern = useAppStore((s) => s.concern);
  const testAnswers = useAppStore((s) => s.testAnswers);
  const followedCreators = useAppStore((s) => s.followedCreators);
  const wishlist = useAppStore((s) => s.wishlist);
  const t = useT();

  const persona: PersonaCtx = useMemo(() => {
    const tags = new Set<string>();
    if (concern && concernExpansion[concern]) {
      concernExpansion[concern].forEach((tag) => tags.add(tag));
    }
    const testQ2 = testAnswers[1];
    if (testQ2 && testConcernMap[testQ2]) {
      testConcernMap[testQ2].forEach((tag) => tags.add(tag));
    }
    return {
      skinType,
      concernTags: Array.from(tags),
      followedCreators,
      wishlist,
    };
  }, [skinType, concern, testAnswers, followedCreators, wishlist]);

  const hasPersona = !!skinType || persona.concernTags.length > 0;

  const profile = useMemo(() => getSkinProfile(skinType), [skinType]);

  const scoredProducts = useMemo(() => {
    return [...products]
      .map((p) => ({ ...p, _score: scoreProduct(p, persona) }))
      .sort((a, b) => b._score - a._score);
  }, [persona]);

  return (
    <MobileFrame className="pb-24 bg-surface-stone">
      {/* Header — 간소화 */}
      <header className="flex items-center justify-between px-5 pt-6 pb-4">
        <h1 className="text-[22px] font-extrabold tracking-tight text-text-black">
          {t({ ko: '탐색', en: 'Discover', th: 'สำรวจ' })}
        </h1>
        <SkinCard variant="light" />
      </header>

      {/* ⭐ Section 1 — TodayPickHeader (compact) */}
      <section className="px-5 mb-2">
        <TodayPickHeader profile={profile} hasPersona={hasPersona} t={t} />
      </section>

      {/* Section 2 — 너에게 맞는 제품 */}
      <RecommendedProducts list={scoredProducts} persona={persona} t={t} />

      {/* Section 3 — 비슷한 피부가 좋아한 것 */}
      <PeerLoved skinType={skinType} persona={persona} t={t} />

      {/* Section 4 — 내 피부와 닮은 크리에이터 */}
      <SkinTwinCreators
        skinType={skinType}
        followedCreators={followedCreators}
        persona={persona}
        t={t}
      />

      {/* Section 5 — 너에게 맞는 브랜드 */}
      <RecommendedBrands scoredProducts={scoredProducts} persona={persona} t={t} />

      {/* Section 6 — 너의 루틴에 더할 만한 것 */}
      <RoutineAddOns wishlist={wishlist} persona={persona} t={t} />
    </MobileFrame>
  );
}
