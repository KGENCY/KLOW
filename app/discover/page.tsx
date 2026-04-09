'use client';

import MobileFrame from '@/components/layout/MobileFrame';
import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState, useEffect } from 'react';
import { ChevronRight, Search, Grid3x3, Play, Sparkles, Heart } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import {
  products,
  brands,
  videos as allVideos,
  getCreatorById,
  getProductById,
  type Product,
  type Video,
  type VideoTheme,
} from '@/data/mock';
import { useAppStore } from '@/store/useAppStore';
import SkinCard from '@/components/common/SkinCard';
import { useT, type Translatable, SKIN_TYPE_NAME } from '@/lib/i18n';

const KNOWN_CATEGORY_KEYS = [
  'cleanser',
  'toner',
  'serum',
  'cream',
  'mist',
  'suncream',
  'mask',
];
const categories: { id: string; label: Translatable }[] = [
  { id: 'cleanser', label: { ko: '클렌저', en: 'Cleanser', th: 'คลีนเซอร์' } },
  { id: 'toner', label: { ko: '토너', en: 'Toner', th: 'โทเนอร์' } },
  { id: 'serum', label: { ko: '세럼', en: 'Serum', th: 'เซรั่ม' } },
  { id: 'cream', label: { ko: '크림', en: 'Cream', th: 'ครีม' } },
  { id: 'mist', label: { ko: '미스트', en: 'Mist', th: 'มิสต์' } },
  { id: 'suncream', label: { ko: '선크림', en: 'Sunscreen', th: 'กันแดด' } },
  { id: 'mask', label: { ko: '마스크', en: 'Mask', th: 'มาสก์' } },
  { id: 'etc', label: { ko: '기타', en: 'More', th: 'อื่นๆ' } },
];

const concerns: { id: string; label: Translatable; emoji: string; color: string }[] = [
  { id: 'pore', label: { ko: '모공', en: 'Pores', th: 'รูขุมขน' }, emoji: '🔍', color: 'bg-blue-50' },
  { id: 'acne', label: { ko: '트러블', en: 'Acne', th: 'สิว' }, emoji: '🩹', color: 'bg-red-50' },
  { id: 'elasticity', label: { ko: '탄력', en: 'Firmness', th: 'ยืดหยุ่น' }, emoji: '✨', color: 'bg-amber-50' },
  { id: 'whitening', label: { ko: '미백', en: 'Brightening', th: 'กระจ่างใส' }, emoji: '🌕', color: 'bg-purple-50' },
  { id: 'soothing', label: { ko: '진정', en: 'Soothing', th: 'ปลอบประโลม' }, emoji: '🌿', color: 'bg-green-50' },
  { id: 'wrinkle', label: { ko: '주름', en: 'Wrinkles', th: 'ริ้วรอย' }, emoji: '〰️', color: 'bg-orange-50' },
  { id: 'dead_skin', label: { ko: '각질', en: 'Flakes', th: 'ผิวลอก' }, emoji: '🧊', color: 'bg-sky-50' },
  { id: 'hydration', label: { ko: '수분', en: 'Hydration', th: 'ความชุ่มชื้น' }, emoji: '💧', color: 'bg-cyan-50' },
];

const skinTypeMap: Record<string, { title: Translatable; subtitle: Translatable }> = {
  수부지: {
    title: { ko: '수부지', en: 'Dehydrated', th: 'ผิวขาดน้ำ' },
    subtitle: {
      ko: '속은 건조하고 겉은 번들거려요',
      en: 'Dry inside, oily outside',
      th: 'ภายในแห้ง ภายนอกมัน',
    },
  },
  건성: {
    title: { ko: '건성', en: 'Dry', th: 'ผิวแห้ง' },
    subtitle: {
      ko: '늘 당기고 속건조가 심해요',
      en: 'Always tight, deeply dehydrated',
      th: 'ตึงตลอดเวลา ขาดน้ำลึก',
    },
  },
  지성: {
    title: { ko: '지성', en: 'Oily', th: 'ผิวมัน' },
    subtitle: {
      ko: '피지가 많고 번들거려요',
      en: 'Excess sebum and shine',
      th: 'มันมากและเป็นเงา',
    },
  },
  복합성: {
    title: { ko: '복합성', en: 'Combination', th: 'ผิวผสม' },
    subtitle: {
      ko: 'T존 유분, U존·속은 건조',
      en: 'Oily T-zone, dry cheeks',
      th: 'T-zone มัน แก้มแห้ง',
    },
  },
  민감성: {
    title: { ko: '민감성', en: 'Sensitive', th: 'ผิวบอบบาง' },
    subtitle: {
      ko: '쉽게 붉어지고 자극에 약해요',
      en: 'Reactive and easily red',
      th: 'แดงง่ายและไวต่อสิ่งเร้า',
    },
  },
};

// ── Personalization helpers ────────────────────────────────
// Onboarding concern → product/concern tag ids
const concernExpansion: Record<string, string[]> = {
  hydration: ['hydration', 'soothing'],
  soothing: ['soothing', 'acne'],
  brightening: ['whitening', 'hydration'],
  'anti-aging': ['wrinkle', 'elasticity'],
  pore: ['pore', 'dead_skin', 'acne'],
};
const concernLabel: Record<string, Translatable> = {
  hydration: { ko: '깊은 수분', en: 'Deep hydration', th: 'ความชุ่มชื้นล้ำลึก' },
  soothing: { ko: '진정·민감', en: 'Calm & sensitive', th: 'ปลอบประโลมและบอบบาง' },
  brightening: { ko: '브라이트닝', en: 'Brightening', th: 'กระจ่างใส' },
  'anti-aging': { ko: '탄력·안티에이징', en: 'Firming & anti-aging', th: 'ยกกระชับและแอนตี้เอจ' },
  pore: { ko: '모공·피지', en: 'Pore & sebum', th: 'รูขุมขนและความมัน' },
};
// Test answers q2 → concern tags
const testConcernMap: Record<string, string[]> = {
  trouble: ['acne', 'soothing'],
  pore: ['pore', 'dead_skin'],
  dull: ['hydration', 'whitening'],
};
// Test answers q3 → finish preference label / theme
const finishLabel: Record<string, Translatable> = {
  glow: { ko: '촉촉 광채', en: 'Dewy glow', th: 'โกลว์ฉ่ำ' },
  matte: { ko: '보송 매트', en: 'Soft matte', th: 'เมตต์นวล' },
};
const finishTheme: Record<string, VideoTheme | null> = {
  glow: 'glow',
  matte: null,
};

type PersonaCtx = {
  skinType: string | null;
  concernTags: string[];
  finishTheme: VideoTheme | null;
  followedCreators: string[];
  wishlist: string[];
};

function scoreProduct(p: Product, ctx: PersonaCtx): number {
  let s = 40;
  if (ctx.skinType && p.recommendedFor?.includes(ctx.skinType)) s += 32;
  const overlap = (p.concerns ?? []).filter((c) => ctx.concernTags.includes(c)).length;
  s += overlap * 14;
  // tiny popularity nudge so the order isn't a flat tier
  s += Math.min(8, Math.floor(p.totalSold / 1500));
  // already wishlisted → demote slightly so it doesn't dominate
  if (ctx.wishlist.includes(p.id)) s -= 10;
  return Math.max(55, Math.min(99, s));
}

function scoreVideo(v: Video, ctx: PersonaCtx): number {
  let s = 38;
  if (ctx.skinType && v.forSkinTypes.includes(ctx.skinType)) s += 30;
  const themeOverlap = v.themes.filter((t) =>
    ctx.concernTags.includes(t),
  ).length;
  s += themeOverlap * 16;
  if (ctx.finishTheme && v.themes.includes(ctx.finishTheme)) s += 8;
  if (ctx.followedCreators.includes(v.creatorId)) s += 12;
  s += Math.min(6, Math.floor(v.likes / 5000));
  return Math.max(55, Math.min(99, s));
}

// ── Cards ──────────────────────────────────────────────────
function MatchBadge({ score }: { score: number }) {
  const t = useT();
  return (
    <div className="absolute top-2 left-2 bg-white/95 rounded-full px-2 py-0.5 flex items-center gap-1 shadow-sm">
      <Sparkles size={9} className="text-brand-mint" />
      <span className="text-[10px] font-extrabold text-text-black">
        {score}% {t({ ko: '매치', en: 'match', th: 'ตรงกัน' })}
      </span>
    </div>
  );
}

function DiscoverVideoCard({
  video,
  matchScore,
}: {
  video: Video;
  matchScore?: number;
}) {
  const creator = getCreatorById(video.creatorId);
  return (
    <Link href={`/videos?start=${video.id}`} className="block">
      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-surface-gray mb-2">
        <Image
          src={video.thumbnailUrl}
          alt={video.title}
          fill
          className="object-cover"
          sizes="(max-width: 480px) 45vw, 220px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />
        {matchScore != null ? (
          <MatchBadge score={matchScore} />
        ) : (
          <div className="absolute top-2 left-2 bg-white/95 rounded-full px-1.5 py-0.5 flex items-center gap-0.5">
            <Play size={8} className="text-text-black" fill="currentColor" />
            <span className="text-[9px] font-extrabold text-text-black">
              {video.durationSec}s
            </span>
          </div>
        )}
        <div className="absolute bottom-2 inset-x-2 text-white">
          {creator && (
            <p className="text-[10px] font-semibold opacity-85">
              {creator.handle}
            </p>
          )}
          <p className="text-[11px] font-bold leading-tight line-clamp-2">
            {video.title}
          </p>
        </div>
      </div>
    </Link>
  );
}

function DiscoverProductCard({
  product,
  matchScore,
}: {
  product: Product;
  matchScore?: number;
}) {
  return (
    <Link href={`/product/${product.id}`}>
      <div className="group">
        <div className="relative aspect-square rounded-2xl overflow-hidden bg-surface-gray mb-3">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 480px) 45vw, 220px"
          />
          {matchScore != null && <MatchBadge score={matchScore} />}
        </div>
        <div className="px-1">
          <p className="text-xs text-text-light mb-1">{product.brand}</p>
          <h4 className="text-sm font-medium text-text-black line-clamp-2 leading-snug mb-2">
            {product.name}
          </h4>
          <p className="text-sm font-bold text-text-black">
            ${product.price.toLocaleString()}
          </p>
        </div>
      </div>
    </Link>
  );
}

export default function DiscoverPage() {
  const skinType = useAppStore((s) => s.skinType);
  const concern = useAppStore((s) => s.concern);
  const testAnswers = useAppStore((s) => s.testAnswers);
  const followedCreators = useAppStore((s) => s.followedCreators);
  const wishlist = useAppStore((s) => s.wishlist);
  const t = useT();

  const searchParams = useSearchParams();
  const initialCategory = searchParams?.get('cat') ?? 'all';
  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);
  const [viewMode, setViewMode] = useState<'product' | 'video'>('video');

  useEffect(() => {
    const cat = searchParams?.get('cat');
    if (cat) setActiveCategory(cat);
  }, [searchParams]);

  // ── Build the persona context from every signal we have ──
  const persona: PersonaCtx = useMemo(() => {
    const tags = new Set<string>();
    if (concern && concernExpansion[concern]) {
      concernExpansion[concern].forEach((t) => tags.add(t));
    }
    const testQ2 = testAnswers[1];
    if (testQ2 && testConcernMap[testQ2]) {
      testConcernMap[testQ2].forEach((t) => tags.add(t));
    }
    const testQ3 = testAnswers[2];
    return {
      skinType,
      concernTags: Array.from(tags),
      finishTheme: testQ3 ? finishTheme[testQ3] ?? null : null,
      followedCreators,
      wishlist,
    };
  }, [skinType, concern, testAnswers, followedCreators, wishlist]);

  const hasPersona =
    !!skinType || persona.concernTags.length > 0 || !!persona.finishTheme;

  // Reasoning chips for the personal banner
  const reasonChips = useMemo(() => {
    const chips: string[] = [];
    if (skinType) {
      chips.push(
        SKIN_TYPE_NAME[skinType] ? t(SKIN_TYPE_NAME[skinType]) : skinType,
      );
    }
    if (concern && concernLabel[concern]) chips.push(t(concernLabel[concern]));
    const q3 = testAnswers[2];
    if (q3 && finishLabel[q3]) chips.push(t(finishLabel[q3]));
    if (followedCreators.length > 0)
      chips.push(
        t({
          ko: `팔로우 ${followedCreators.length}`,
          en: `${followedCreators.length} following`,
          th: `กำลังติดตาม ${followedCreators.length}`,
        }),
      );
    return chips;
  }, [skinType, concern, testAnswers, followedCreators, t]);

  // ── Scored & filtered products / videos for the main grid ──
  const filteredProducts = useMemo(() => {
    let list = [...products];
    if (activeCategory === 'etc') {
      list = list.filter(
        (p) => !p.categoryKey || !KNOWN_CATEGORY_KEYS.includes(p.categoryKey),
      );
    } else if (activeCategory !== 'all') {
      list = list.filter((p) => p.categoryKey === activeCategory);
    }
    return list
      .map((p) => ({ p, score: scoreProduct(p, persona) }))
      .sort((a, b) => b.score - a.score)
      .map(({ p, score }) => ({ ...p, _score: score }));
  }, [activeCategory, persona]);

  const filteredVideos = useMemo(() => {
    let list = [...allVideos];
    if (activeCategory === 'etc') {
      list = list.filter((v) =>
        v.productIds.some((pid) => {
          const p = products.find((pp) => pp.id === pid);
          return (
            !p?.categoryKey || !KNOWN_CATEGORY_KEYS.includes(p.categoryKey)
          );
        }),
      );
    } else if (activeCategory !== 'all') {
      list = list.filter((v) =>
        v.productIds.some((pid) => {
          const p = products.find((pp) => pp.id === pid);
          return p?.categoryKey === activeCategory;
        }),
      );
    }
    return list
      .map((v) => ({ v, score: scoreVideo(v, persona) }))
      .sort((a, b) => b.score - a.score)
      .map(({ v, score }) => ({ ...v, _score: score }));
  }, [activeCategory, persona]);

  // ── "팔로우한 크리에이터의 새 영상" ──
  const followedVideos = useMemo(() => {
    if (followedCreators.length === 0) return [];
    return allVideos
      .filter((v) => followedCreators.includes(v.creatorId))
      .slice(0, 6);
  }, [followedCreators]);

  // ── "찜한 제품과 어울리는" ──
  const wishlistPairings = useMemo(() => {
    if (wishlist.length === 0) return [];
    const seedProducts = wishlist
      .map((id) => getProductById(id))
      .filter((p): p is Product => !!p);
    if (seedProducts.length === 0) return [];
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
        const overlap = (p.concerns ?? []).filter((c) =>
          seedConcerns.has(c),
        ).length;
        s += overlap * 20;
        // prefer DIFFERENT category to build a routine
        if (p.categoryKey && !seedCategories.has(p.categoryKey)) s += 12;
        if (skinType && p.recommendedFor?.includes(skinType)) s += 10;
        return { p, s };
      })
      .sort((a, b) => b.s - a.s)
      .slice(0, 6)
      .map(({ p }) => p);
  }, [wishlist, skinType]);

  const popularProducts = useMemo(
    () => [...products].sort((a, b) => b.totalSold - a.totalSold).slice(0, 6),
    [],
  );

  const info = skinType ? skinTypeMap[skinType] : null;
  const activeCatRaw = categories.find((c) => c.id === activeCategory)?.label;
  const activeCatLabel = activeCatRaw ? t(activeCatRaw) : '';

  // Personalized section heading
  const pickHeading = useMemo(() => {
    if (!hasPersona) {
      return t({
        ko: `추천 ${activeCatLabel}`.trim(),
        en: `Recommended ${activeCatLabel}`.trim(),
        th: `${activeCatLabel} แนะนำ`.trim(),
      });
    }
    const parts: string[] = [];
    if (skinType) {
      parts.push(
        SKIN_TYPE_NAME[skinType] ? t(SKIN_TYPE_NAME[skinType]) : skinType,
      );
    }
    if (concern && concernLabel[concern]) parts.push(t(concernLabel[concern]));
    return t({
      ko: `${parts.join(' · ')}을 위한 ${activeCatLabel || '픽'}`,
      en: `${activeCatLabel || 'Picks'} for ${parts.join(' · ')}`,
      th: `${activeCatLabel || 'แนะนำ'} สำหรับ ${parts.join(' · ')}`,
    });
  }, [hasPersona, skinType, concern, activeCatLabel, t]);

  return (
    <MobileFrame className="pb-24">
      {/* Header */}
      <header className="px-5 pt-6 pb-4">
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-2xl font-bold text-text-black">
            {t({ ko: '탐색', en: 'Discover', th: 'สำรวจ' })}
          </h1>
          <SkinCard variant="light" />
        </div>

        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-text-light"
          />
          <input
            type="text"
            placeholder={t({
              ko: '어떤 고민이 있나요?',
              en: "What's your skin concern?",
              th: 'มีปัญหาผิวอะไรอยู่?',
            })}
            className="w-full rounded-full bg-surface-gray py-3.5 pl-11 pr-4 text-sm placeholder:text-text-light focus:outline-none"
            readOnly
          />
        </div>
      </header>

      {/* Section 1: Personal banner — multi-signal, not just skin type */}
      <section className="px-5 pb-6">
        {hasPersona ? (
          <div className="rounded-3xl bg-brand-mintBg p-5">
            <div className="flex items-center gap-1.5 mb-2">
              <Sparkles size={12} className="text-brand-mint" />
              <span className="text-[11px] font-extrabold text-brand-mint tracking-wide">
                FOR YOU
              </span>
            </div>
            <h3 className="text-[22px] font-extrabold text-text-black leading-tight mb-1">
              {(() => {
                const sk = skinType
                  ? SKIN_TYPE_NAME[skinType]
                    ? t(SKIN_TYPE_NAME[skinType])
                    : skinType
                  : t({ ko: '당신', en: 'you', th: 'คุณ' });
                if (concern && concernLabel[concern]) {
                  const c = t(concernLabel[concern]);
                  return (
                    <>
                      {t({
                        ko: `${sk}을 위한`,
                        en: `For ${sk.toLowerCase()} skin`,
                        th: `สำหรับ${sk}`,
                      })}
                      <br />
                      <span>
                        {t({
                          ko: `${c} 루틴`,
                          en: `${c} routine`,
                          th: `รูทีน${c}`,
                        })}
                      </span>
                    </>
                  );
                }
                return t({
                  ko: `${sk}을 위한 맞춤 루틴`,
                  en: `A routine for ${sk.toLowerCase()} skin`,
                  th: `รูทีนสำหรับ${sk}`,
                });
              })()}
            </h3>
            {info && (
              <p className="text-sm text-text-gray mb-3">{t(info.subtitle)}</p>
            )}
            <div className="flex flex-wrap gap-1.5 mb-4">
              {reasonChips.map((c) => (
                <span
                  key={c}
                  className="inline-flex items-center rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-bold text-text-black"
                >
                  {c}
                </span>
              ))}
            </div>
            <Link
              href="/test"
              className="inline-flex items-center gap-1 text-sm font-bold text-brand-mint"
            >
              {t({
                ko: '내 프로필 다시 분석',
                en: 'Re-analyze my profile',
                th: 'วิเคราะห์โปรไฟล์ใหม่',
              })}
              <ChevronRight size={16} />
            </Link>
          </div>
        ) : (
          <Link href="/test">
            <div className="rounded-3xl bg-surface-gray p-5">
              <h3 className="text-lg font-bold mb-1 text-text-black">
                {t({
                  ko: '내 피부 타입이 궁금해요',
                  en: "What's my skin type?",
                  th: 'ผิวฉันเป็นแบบไหน?',
                })}
              </h3>
              <p className="text-sm text-text-gray mb-3">
                {t({
                  ko: '3초 테스트로 알아보세요',
                  en: 'Find out in a 3-second quiz',
                  th: 'หาคำตอบในแบบทดสอบ 3 วินาที',
                })}
              </p>
              <span className="text-sm font-medium text-brand-mint">
                {t({ ko: '테스트 시작 →', en: 'Start quiz →', th: 'เริ่มทดสอบ →' })}
              </span>
            </div>
          </Link>
        )}
      </section>

      {/* Section 2: Category chips */}
      <section className="mb-6">
        <div className="px-5 mb-3">
          <h3 className="text-lg font-bold text-text-black leading-tight">
            {pickHeading}
          </h3>
          {hasPersona && reasonChips.length > 0 && (
            <p className="text-[11px] text-text-gray mt-1">
              {t({
                ko: `${reasonChips.join(' · ')} 기반으로 골랐어요`,
                en: `Picked based on ${reasonChips.join(' · ')}`,
                th: `เลือกจาก ${reasonChips.join(' · ')}`,
              })}
            </p>
          )}
        </div>
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-2 px-5 pb-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                  activeCategory === cat.id
                    ? 'bg-text-black text-white'
                    : 'bg-surface-gray text-text-gray'
                }`}
              >
                {t(cat.label)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Filtered product / video grid (with match badges) */}
      <section className="px-5 mb-8">
        <div className="flex items-center w-full bg-surface-gray rounded-full p-1 mb-4">
          <button
            onClick={() => setViewMode('product')}
            aria-label={t({ ko: '상품 보기', en: 'View products', th: 'ดูสินค้า' })}
            className={`flex-1 flex items-center justify-center gap-1.5 rounded-full py-2.5 text-sm font-bold transition-colors ${
              viewMode === 'product'
                ? 'bg-text-black text-white shadow-sm'
                : 'text-text-gray'
            }`}
          >
            <Grid3x3 size={15} /> {t({ ko: '상품', en: 'Products', th: 'สินค้า' })}
          </button>
          <button
            onClick={() => setViewMode('video')}
            aria-label={t({ ko: '영상 보기', en: 'View videos', th: 'ดูวิดีโอ' })}
            className={`flex-1 flex items-center justify-center gap-1.5 rounded-full py-2.5 text-sm font-bold transition-colors ${
              viewMode === 'video'
                ? 'bg-text-black text-white shadow-sm'
                : 'text-text-gray'
            }`}
          >
            <Play size={13} fill="currentColor" />{' '}
            {t({ ko: '영상', en: 'Videos', th: 'วิดีโอ' })}
          </button>
        </div>

        {viewMode === 'product' ? (
          filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 mt-3">
              {filteredProducts.map((p) => (
                <DiscoverProductCard
                  key={p.id}
                  product={p}
                  matchScore={hasPersona ? p._score : undefined}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-surface-gray py-10 text-center">
              <p className="text-sm text-text-gray">
                {t({
                  ko: '해당 카테고리 제품을 준비 중이에요',
                  en: "We're stocking products for this category",
                  th: 'เรากำลังเตรียมสินค้าสำหรับหมวดนี้',
                })}
              </p>
            </div>
          )
        ) : filteredVideos.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 mt-3">
            {filteredVideos.map((v) => (
              <DiscoverVideoCard
                key={v.id}
                video={v}
                matchScore={hasPersona ? v._score : undefined}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-surface-gray py-10 text-center">
            <p className="text-sm text-text-gray">
              {t({
                ko: '해당 카테고리 영상을 준비 중이에요',
                en: "We're filming videos for this category",
                th: 'เรากำลังถ่ายวิดีโอสำหรับหมวดนี้',
              })}
            </p>
          </div>
        )}
      </section>

      {/* Section 3.5: Followed creators' new uploads */}
      {followedVideos.length > 0 && (
        <section className="mb-8">
          <div className="flex items-center justify-between px-5 mb-3">
            <div>
              <h3 className="text-lg font-bold text-text-black leading-tight">
                {t({
                  ko: '팔로우한 크리에이터의 새 영상',
                  en: 'New from creators you follow',
                  th: 'วิดีโอใหม่จากครีเอเตอร์ที่คุณติดตาม',
                })}
              </h3>
              <p className="text-[11px] text-text-gray mt-0.5">
                {t({
                  ko: `${followedCreators.length}명을 팔로우하고 있어요`,
                  en: `Following ${followedCreators.length} creators`,
                  th: `กำลังติดตามครีเอเตอร์ ${followedCreators.length} คน`,
                })}
              </p>
            </div>
            <span className="text-sm text-text-gray flex items-center">
              {t({ ko: '전체', en: 'See all', th: 'ทั้งหมด' })}{' '}
              <ChevronRight size={14} className="inline" />
            </span>
          </div>
          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex gap-3 px-5">
              {followedVideos.map((v) => (
                <div key={v.id} className="shrink-0 w-[150px]">
                  <DiscoverVideoCard video={v} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section 3.6: Pairings for wishlisted items */}
      {wishlistPairings.length > 0 && (
        <section className="mb-8">
          <div className="flex items-center justify-between px-5 mb-3">
            <div>
              <h3 className="text-lg font-bold text-text-black leading-tight flex items-center gap-1.5">
                <Heart size={15} className="text-brand-mint" fill="currentColor" />
                {t({
                  ko: '찜한 제품과 어울리는',
                  en: 'Pairs with your wishlist',
                  th: 'เข้ากับรายการโปรดของคุณ',
                })}
              </h3>
              <p className="text-[11px] text-text-gray mt-0.5">
                {t({
                  ko: `찜한 ${wishlist.length}개와 함께 쓰면 좋아요`,
                  en: `Goes well with your ${wishlist.length} saved`,
                  th: `ใช้คู่กับ ${wishlist.length} รายการที่บันทึกไว้`,
                })}
              </p>
            </div>
          </div>
          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex gap-3 px-5">
              {wishlistPairings.map((p) => (
                <div key={p.id} className="shrink-0 w-[140px]">
                  <DiscoverProductCard product={p} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section 4: Concerns grid */}
      <section className="px-5 mb-8">
        <h3 className="text-lg font-bold text-text-black mb-4">
          {t({ ko: '고민별로 둘러보기', en: 'Browse by concern', th: 'เลือกตามปัญหาผิว' })}
        </h3>
        <div className="grid grid-cols-4 gap-3">
          {concerns.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                // Map concern → most relevant category as a soft hint
                const hit = products.find((p) =>
                  p.concerns?.includes(c.id),
                );
                if (hit?.categoryKey) setActiveCategory(hit.categoryKey);
              }}
              className="flex flex-col items-center"
            >
              <div
                className={`w-16 h-16 rounded-2xl ${c.color} flex items-center justify-center text-2xl mb-2`}
              >
                {c.emoji}
              </div>
              <span className="text-xs text-text-black font-medium">
                {t(c.label)}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Section 5: Popular products horizontal */}
      <section className="mb-8">
        <div className="flex items-center justify-between px-5 mb-4">
          <h3 className="text-lg font-bold text-text-black">
            {t({
              ko: '지금 많이 담는 제품',
              en: 'Most-added right now',
              th: 'สินค้าที่ถูกหยิบมากสุด',
            })}
          </h3>
          <span className="text-sm text-text-gray flex items-center">
            {t({ ko: '전체', en: 'See all', th: 'ทั้งหมด' })}{' '}
            <ChevronRight size={14} className="inline" />
          </span>
        </div>
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-3 px-5">
            {popularProducts.map((p) => (
              <div key={p.id} className="shrink-0 w-[140px]">
                <DiscoverProductCard product={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Brands */}
      <section className="mb-12">
        <div className="flex items-center justify-between px-5 mb-4">
          <h3 className="text-lg font-bold text-text-black">
            {t({ ko: '브랜드', en: 'Brands', th: 'แบรนด์' })}
          </h3>
        </div>
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-3 px-5">
            {brands.map((b) => (
              <div
                key={b.id}
                className="shrink-0 w-[200px] rounded-2xl bg-surface-gray p-5"
              >
                <div className="w-12 h-12 rounded-full bg-white mb-3 flex items-center justify-center text-[11px] font-bold text-text-black">
                  {b.initial}
                </div>
                <h4 className="text-sm font-bold text-text-black mb-1">
                  {b.name}
                </h4>
                <p className="text-xs text-text-gray">{b.tagline}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MobileFrame>
  );
}
