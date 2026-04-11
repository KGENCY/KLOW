'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Sun, Moon } from 'lucide-react';
import { Routine, getProductById, Product } from '@/data/mock';
import { useAppStore } from '@/store/useAppStore';
import { useT } from '@/lib/i18n';

type Kind = 'morning' | 'evening';

export default function CompactRoutine({
  routines,
  creatorId,
}: {
  routines: Routine[];
  creatorId?: string;
}) {
  const t = useT();
  const router = useRouter();
  const addToCart = useAppStore((s) => s.addToCart);

  const morning = routines.find((r) => r.timeOfDay === 'morning');
  const evening = routines.find((r) => r.timeOfDay === 'evening');

  const available: { kind: Kind; routine: Routine }[] = [];
  if (morning) available.push({ kind: 'morning', routine: morning });
  if (evening) available.push({ kind: 'evening', routine: evening });

  const [activeKind, setActiveKind] = useState<Kind>(
    available[0]?.kind ?? 'morning',
  );

  if (available.length === 0) return null;

  const active =
    available.find((a) => a.kind === activeKind) ?? available[0];
  const routine = active.routine;
  const products: Product[] = routine.products
    .map((id) => getProductById(id))
    .filter((p): p is Product => !!p);

  return (
    <section className="px-5 pt-10">
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-[10px] font-extrabold tracking-wider text-text-gray">
            ROUTINE
          </p>
          <h3 className="text-[13px] font-extrabold text-text-black mt-0.5">
            {t({
              ko: '데일리 루틴',
              en: 'Daily routine',
              th: 'รูทีนประจำวัน',
            })}
          </h3>
        </div>

        {available.length > 1 && (
          <div className="flex items-center gap-1 p-0.5 bg-surface-gray rounded-full">
            {available.map(({ kind }) => {
              const on = kind === active.kind;
              const Icon = kind === 'morning' ? Sun : Moon;
              return (
                <button
                  key={kind}
                  onClick={() => setActiveKind(kind)}
                  className={`inline-flex items-center gap-1 px-3 h-7 rounded-full text-[11px] font-extrabold transition-colors ${
                    on
                      ? 'bg-white text-text-black shadow-sm'
                      : 'text-text-gray'
                  }`}
                >
                  <Icon
                    size={11}
                    className={
                      on
                        ? kind === 'morning'
                          ? 'text-amber-500'
                          : 'text-indigo-500'
                        : 'text-text-gray'
                    }
                  />
                  {kind === 'morning'
                    ? t({ ko: '아침', en: 'AM', th: 'เช้า' })
                    : t({ ko: '저녁', en: 'PM', th: 'เย็น' })}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <ul className="space-y-2">
        {products.map((p, i) => (
          <li key={p.id}>
            <button
              onClick={() => router.push(`/product/${p.id}`)}
              className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-surface-gray transition-colors text-left"
            >
              <span className="text-[11px] font-extrabold text-text-light w-4 flex-shrink-0">
                {i + 1}
              </span>
              <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-surface-gray flex-shrink-0">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] text-text-light font-bold truncate">
                  {p.brand}
                </p>
                <p className="text-[12px] font-semibold text-text-black truncate">
                  {p.name}
                </p>
              </div>
              <span className="text-[12px] font-extrabold text-text-black flex-shrink-0">
                ${p.salePrice.toLocaleString()}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-4 rounded-2xl bg-gradient-to-br from-brand-pink/8 via-white to-brand-purple/8 border border-brand-purple/30 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-extrabold klow-gradient-text tracking-wider">
              {t({
                ko: `${products.length}개 함께`,
                en: `${products.length} together`,
                th: `${products.length} รายการ`,
              })}
            </p>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-[20px] font-extrabold text-text-black">
                ${routine.bundlePrice.toLocaleString()}
              </span>
              <span className="text-[11px] text-text-light line-through font-semibold">
                ${routine.originalTotal.toLocaleString()}
              </span>
            </div>
          </div>
          <span className="inline-flex items-center klow-gradient rounded-full px-2.5 py-1 text-[10px] font-extrabold text-white">
            −{routine.savedPercent}%
          </span>
        </div>
        <button
          onClick={() => {
            if (products.length === 0) return;
            addToCart(products.map((p) => p.id), creatorId);
            router.push('/bag');
          }}
          className="mt-3 w-full h-11 rounded-xl bg-[#7C3AED] text-white text-[13px] font-extrabold active:scale-[0.98] transition-transform"
        >
          {t({ ko: '바로구매', en: 'Buy now', th: 'ซื้อเลย' })}
        </button>
      </div>
    </section>
  );
}
