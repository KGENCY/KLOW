'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ChevronLeft,
  Sparkles,
  Pencil,
  Check,
  Plus,
  X,
  ArrowRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import MobileFrame from '@/components/layout/MobileFrame';
import { useAppStore } from '@/store/useAppStore';
import { getSkinProfile, SkinTypeProfile, Trait } from '@/data/skinTypes';
import { creators } from '@/data/mock';
import { useT, useTKo, SKIN_TYPE_NAME } from '@/lib/i18n';

export default function ResultPage() {
  const router = useRouter();
  const skinType = useAppStore((s) => s.skinType);
  const base = useMemo(() => getSkinProfile(skinType), [skinType]);
  const t = useT();
  const tk = useTKo();

  // 사용자 편집 가능한 로컬 상태 (mock — persist 안 함)
  const [profile, setProfile] = useState<SkinTypeProfile>(base);
  const [editing, setEditing] = useState(false);
  const [newKeyword, setNewKeyword] = useState('');

  const matchedCreators = useMemo(
    () =>
      creators
        .map((c) => ({
          ...c,
          score: c.skinType === profile.code ? 96 : 70 + Math.floor(Math.random() * 15),
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, 3),
    [profile.code],
  );

  const updateTrait = (key: string, value: number) =>
    setProfile((p) => ({
      ...p,
      traits: p.traits.map((t) => (t.key === key ? { ...t, value } : t)),
    }));

  const removeKeyword = (k: string) =>
    setProfile((p) => ({ ...p, keywords: p.keywords.filter((x) => x !== k) }));

  const addKeyword = () => {
    const v = newKeyword.trim();
    if (!v) return;
    const tagged = v.startsWith('#') ? v : `#${v}`;
    if (profile.keywords.includes(tagged)) return;
    setProfile((p) => ({ ...p, keywords: [...p.keywords, tagged] }));
    setNewKeyword('');
  };

  return (
    <MobileFrame className="pb-32">
      {/* Top */}
      <header className="flex items-center justify-between px-5 pt-5">
        <button
          onClick={() => router.back()}
          className="w-10 h-10 -ml-2 flex items-center justify-center"
        >
          <ChevronLeft size={24} />
        </button>
        <span className="text-[14px] font-semibold text-text-black">
          {t({
            ko: '피부타입 결과',
            en: 'Skin type result',
            th: 'ผลตรวจประเภทผิว',
          })}
        </span>
        <button
          onClick={() => setEditing((e) => !e)}
          className={`h-9 px-3 rounded-full flex items-center gap-1 text-[12px] font-bold transition-all ${
            editing
              ? 'bg-brand-mint text-white'
              : 'bg-surface-gray text-text-black'
          }`}
        >
          {editing ? (
            <>
              <Check size={14} strokeWidth={3} />{' '}
              {t({ ko: '완료', en: 'Done', th: 'เสร็จ' })}
            </>
          ) : (
            <>
              <Pencil size={13} /> {t({ ko: '수정', en: 'Edit', th: 'แก้ไข' })}
            </>
          )}
        </button>
      </header>

      {/* Hero reveal */}
      <section
        className={`mx-5 mt-4 rounded-3xl p-6 bg-gradient-to-b ${profile.gradient} border border-surface-line overflow-hidden relative`}
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-1 bg-white/80 backdrop-blur text-text-black text-[11px] font-extrabold px-2.5 py-1 rounded-full">
            <Sparkles size={11} className="text-brand-mint" />
            {profile.letterCode}
          </div>

          <div className="mt-3 text-[64px] leading-none">{profile.emoji}</div>

          {editing ? (
            <input
              value={profile.title}
              onChange={(e) =>
                setProfile((p) => ({ ...p, title: e.target.value }))
              }
              className="mt-3 w-full text-[26px] font-extrabold tracking-tight text-text-black bg-white/70 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-brand-mint"
            />
          ) : (
            <h1 className="text-[28px] font-extrabold tracking-tight text-text-black mt-3 leading-[1.2]">
              {tk(profile.title)}
            </h1>
          )}

          <p className="text-[14px] text-text-gray mt-2">{tk(profile.tagline)}</p>

          <div className="mt-4 inline-flex items-center gap-2 bg-text-black text-white text-[12px] font-bold px-3 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-mint" />
            {(() => {
              const sk = SKIN_TYPE_NAME[profile.code]
                ? t(SKIN_TYPE_NAME[profile.code])
                : profile.code;
              return (
                <>
                  {t({ ko: '당신은', en: "You're", th: 'คุณคือ' })}{' '}
                  <span className="text-brand-mint">{sk}</span>{' '}
                  {t({ ko: '입니다', en: 'skin', th: '' })}
                </>
              );
            })()}
          </div>
        </motion.div>
      </section>

      {/* Idol match */}
      <section className="px-5 pt-8">
        <h2 className="text-[18px] font-extrabold text-text-black">
          {t({
            ko: '같은 타입의 K-pop 아이돌 ✨',
            en: 'K-pop idols with your type ✨',
            th: 'ไอดอล K-pop ผิวแบบเดียวกับคุณ ✨',
          })}
        </h2>
        <p className="text-[12px] text-text-gray mt-1">
          {t({
            ko: '비슷한 베이스·결을 가진 아이돌이에요',
            en: 'Idols with a similar base and texture',
            th: 'ไอดอลที่มีเบสและผิวคล้ายกัน',
          })}
        </p>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="mt-4 flex gap-4 p-4 rounded-3xl bg-surface-gray border border-surface-line"
        >
          <div
            className="w-24 h-28 rounded-2xl bg-cover bg-center flex-shrink-0"
            style={{ backgroundImage: `url(${profile.hero.image})` }}
          />
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-bold text-brand-mint">
              MAIN MATCH
            </p>
            <p className="text-[20px] font-extrabold text-text-black mt-0.5">
              {profile.hero.name}
            </p>
            <p className="text-[12px] text-text-gray">{profile.hero.group}</p>
            <p className="text-[12px] text-text-black mt-2 leading-snug">
              {profile.hero.why}
            </p>
          </div>
        </motion.div>

        <div className="mt-3 flex gap-2 overflow-x-auto -mx-5 px-5 scrollbar-hide">
          {profile.sideIdols.map((s) => (
            <div
              key={s.name}
              className="flex-shrink-0 px-3 py-2 rounded-full bg-white border border-surface-line text-[12px]"
            >
              <span className="font-bold text-text-black">{s.name}</span>
              <span className="text-text-light ml-1.5">{s.group}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Trait bars */}
      <section className="px-5 pt-10">
        <h2 className="text-[18px] font-extrabold text-text-black">
          {t({
            ko: '당신의 피부 트레잇',
            en: 'Your skin traits',
            th: 'คุณสมบัติผิวของคุณ',
          })}
        </h2>
        <p className="text-[12px] text-text-gray mt-1">
          {editing
            ? t({
                ko: '바를 드래그해서 직접 조정해보세요',
                en: 'Drag the bars to fine-tune',
                th: 'ลากแถบเพื่อปรับเอง',
              })
            : t({
                ko: '4가지 축으로 본 당신의 피부 프로필',
                en: 'Your skin profile across four axes',
                th: 'โปรไฟล์ผิวของคุณใน 4 มิติ',
              })}
        </p>

        <div className="mt-5 space-y-5">
          {profile.traits.map((trait) => (
            <TraitBar
              key={trait.key}
              trait={trait}
              editing={editing}
              onChange={(v) => updateTrait(trait.key, v)}
            />
          ))}
        </div>
      </section>

      {/* Keywords */}
      <section className="px-5 pt-10">
        <h2 className="text-[18px] font-extrabold text-text-black">
          {t({
            ko: '나를 설명하는 키워드',
            en: 'Keywords that describe you',
            th: 'คำที่บรรยายคุณ',
          })}
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {profile.keywords.map((k) => (
            <span
              key={k}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-brand-mintBg text-brand-mint text-[12px] font-bold"
            >
              {k}
              {editing && (
                <button
                  onClick={() => removeKeyword(k)}
                  className="w-4 h-4 rounded-full bg-brand-mint text-white flex items-center justify-center"
                >
                  <X size={10} strokeWidth={3} />
                </button>
              )}
            </span>
          ))}
          {editing && (
            <div className="inline-flex items-center bg-white border border-dashed border-brand-mint rounded-full pl-2 pr-1 py-1">
              <input
                value={newKeyword}
                placeholder={t({
                  ko: '키워드 추가',
                  en: 'Add keyword',
                  th: 'เพิ่มคำ',
                })}
                onChange={(e) => setNewKeyword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addKeyword()}
                className="text-[12px] outline-none w-20 placeholder:text-text-light"
              />
              <button
                onClick={addKeyword}
                className="w-5 h-5 rounded-full bg-brand-mint text-white flex items-center justify-center"
              >
                <Plus size={12} strokeWidth={3} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Description */}
      <section className="px-5 pt-10">
        <h2 className="text-[18px] font-extrabold text-text-black">
          {t({
            ko: '타입 설명',
            en: 'About this type',
            th: 'เกี่ยวกับประเภทนี้',
          })}
        </h2>
        {editing ? (
          <textarea
            value={profile.description}
            onChange={(e) =>
              setProfile((p) => ({ ...p, description: e.target.value }))
            }
            rows={6}
            className="mt-3 w-full text-[14px] text-text-black bg-surface-gray rounded-2xl p-4 outline-none focus:ring-2 focus:ring-brand-mint resize-none leading-relaxed"
          />
        ) : (
          <p className="mt-3 text-[14px] text-text-black leading-relaxed bg-surface-gray rounded-2xl p-4">
            {profile.description}
          </p>
        )}

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-surface-line p-4">
            <p className="text-[11px] font-extrabold text-brand-mint">
              {t({ ko: '강점', en: 'Strengths', th: 'จุดแข็ง' })}
            </p>
            <ul className="mt-2 space-y-1.5">
              {profile.strengths.map((s) => (
                <li
                  key={s}
                  className="text-[12px] text-text-black leading-snug"
                >
                  • {tk(s)}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-surface-line p-4">
            <p className="text-[11px] font-extrabold text-brand-coral">
              {t({ ko: '주의', en: 'Watch out', th: 'ข้อควรระวัง' })}
            </p>
            <ul className="mt-2 space-y-1.5">
              {profile.cautions.map((s) => (
                <li
                  key={s}
                  className="text-[12px] text-text-black leading-snug"
                >
                  • {tk(s)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Categories preview */}
      <section className="px-5 pt-10">
        <h2 className="text-[18px] font-extrabold text-text-black">
          {t({
            ko: '이런 카테고리가 잘 맞아요',
            en: 'Categories that fit you',
            th: 'หมวดหมู่ที่เหมาะกับคุณ',
          })}
        </h2>
        <p className="text-[12px] text-text-gray mt-1">
          {t({
            ko: '분석 결과를 바탕으로 매칭된 제품 카테고리예요',
            en: 'Product categories matched to your analysis',
            th: 'หมวดหมู่สินค้าที่ตรงกับผลวิเคราะห์ของคุณ',
          })}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3">
          {profile.goodCategories.map((c) => (
            <button
              key={c.id}
              className="rounded-2xl border border-surface-line p-4 text-left hover:border-brand-mint transition-colors"
            >
              <div className="text-[28px]">{c.emoji}</div>
              <p className="text-[14px] font-bold text-text-black mt-1">
                {tk(c.label)}
              </p>
              <p className="text-[10px] text-text-light mt-0.5">
                {t({ ko: '추천 보러가기 →', en: 'See picks →', th: 'ดูคำแนะนำ →' })}
              </p>
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-2xl bg-surface-gray p-4">
          <p className="text-[11px] font-extrabold text-text-gray">
            {t({
              ko: '피해야 할 카테고리',
              en: 'Categories to avoid',
              th: 'หมวดหมู่ที่ควรเลี่ยง',
            })}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {profile.avoidCategories.map((c) => (
              <span
                key={c.id}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white text-text-gray text-[12px] font-semibold border border-surface-line"
              >
                <span>{c.emoji}</span>
                {tk(c.label)}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Matched creators preview */}
      <section className="px-5 pt-10">
        <h2 className="text-[18px] font-extrabold text-text-black">
          {t({
            ko: '닮은 크리에이터',
            en: 'Creators like you',
            th: 'ครีเอเตอร์ที่คล้ายคุณ',
          })}
        </h2>
        <p className="text-[12px] text-text-gray mt-1">
          {t({
            ko: '같은 타입을 가진 크리에이터들의 루틴을 따라해보세요',
            en: 'Try routines from creators with your skin type',
            th: 'ลองรูทีนจากครีเอเตอร์ผิวประเภทเดียวกับคุณ',
          })}
        </p>

        <div className="mt-4 space-y-2">
          {matchedCreators.map((c) => (
            <button
              key={c.id}
              onClick={() => router.push(`/creator/${c.id}`)}
              className="w-full flex items-center gap-3 p-3 rounded-2xl border border-surface-line hover:border-brand-mint transition-colors text-left"
            >
              <div
                className="w-12 h-12 rounded-full bg-cover bg-center flex-shrink-0"
                style={{ backgroundImage: `url(${c.profileImage})` }}
              />
              <div className="flex-1 min-w-0">
                <p className="text-[14px] font-bold text-text-black">
                  {c.name}
                </p>
                <p className="text-[11px] text-text-gray">
                  {c.handle} ·{' '}
                  {SKIN_TYPE_NAME[c.skinType]
                    ? t(SKIN_TYPE_NAME[c.skinType])
                    : c.skinType}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[16px] font-extrabold text-brand-mint">
                  {c.score}%
                </p>
                <p className="text-[9px] text-text-light">
                  {t({ ko: '매칭률', en: 'Match', th: 'ตรงกัน' })}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <AnimatePresence>
        {!editing && (
          <motion.div
            initial={{ y: 100, opacity: 0, x: '-50%' }}
            animate={{ y: 0, opacity: 1, x: '-50%' }}
            exit={{ y: 100, opacity: 0, x: '-50%' }}
            className="fixed bottom-0 left-1/2 w-full max-w-[480px] px-5 pb-5 pt-3 bg-gradient-to-t from-white via-white to-white/0"
          >
            <button
              onClick={() => router.push('/creators')}
              className="w-full h-14 rounded-2xl bg-text-black text-white flex items-center justify-center gap-2 font-extrabold text-[15px] active:scale-[0.98] transition-transform"
            >
              {t({
                ko: '내 타입 크리에이터 전체 보기',
                en: 'See all creators with my type',
                th: 'ดูครีเอเตอร์ทั้งหมดที่ผิวเหมือนฉัน',
              })}
              <ArrowRight size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </MobileFrame>
  );
}

function TraitBar({
  trait,
  editing,
  onChange,
}: {
  trait: Trait;
  editing: boolean;
  onChange: (v: number) => void;
}) {
  const tk = useTKo();
  return (
    <div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[16px]">{trait.emoji}</span>
          <span className="text-[13px] font-bold text-text-black">
            {tk(trait.label)}
          </span>
        </div>
        <span className="text-[12px] font-extrabold text-text-black tabular-nums">
          {trait.value}
        </span>
      </div>

      {editing ? (
        <input
          type="range"
          min={0}
          max={100}
          value={trait.value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="mt-2 w-full accent-brand-mint"
        />
      ) : (
        <div className="mt-2 h-2 rounded-full bg-surface-gray overflow-hidden">
          <motion.div
            className="h-full bg-brand-mint rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${trait.value}%` }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          />
        </div>
      )}
    </div>
  );
}
