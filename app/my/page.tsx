'use client';

import MobileFrame from '@/components/layout/MobileFrame';
import MyDiagnosisCard from '@/components/my/MyDiagnosisCard';
import { Heart } from 'lucide-react';

export default function MyPage() {
  return (
    <MobileFrame className="pb-24">
      <header className="px-5 pt-5 pb-2">
        <h1 className="text-text-black text-[22px] font-extrabold tracking-tight">
          내 루틴
        </h1>
      </header>

      <section className="px-5 pt-3">
        <MyDiagnosisCard />
      </section>

      <div className="mt-8 mx-5 h-px bg-surface-line" />

      <div className="flex flex-col items-center justify-center px-5 py-16">
        <Heart size={48} className="text-text-light mb-4" />
        <h2 className="text-lg font-bold mb-2 text-text-black">
          아직 담은 루틴이 없어요
        </h2>
        <p className="text-sm text-text-gray text-center leading-relaxed">
          크리에이터의 루틴을 담으면
          <br />
          여기서 모아 볼 수 있어요
        </p>
      </div>
    </MobileFrame>
  );
}
