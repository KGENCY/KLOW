'use client';

const TYPES = ['전체', '건성', '지성', '복합성', '수부지'];

export default function ReviewFilter({
  active,
  onChange,
}: {
  active: string;
  onChange: (t: string) => void;
}) {
  return (
    <div className="flex gap-2 overflow-x-auto -mx-5 px-5 no-scrollbar">
      {TYPES.map((t) => {
        const selected = t === active;
        return (
          <button
            key={t}
            onClick={() => onChange(t)}
            className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-[12px] font-bold whitespace-nowrap ${
              selected
                ? 'bg-text-black text-white'
                : 'bg-surface-gray text-text-gray'
            }`}
          >
            {t}
          </button>
        );
      })}
    </div>
  );
}
