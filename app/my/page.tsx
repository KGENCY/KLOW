import MobileFrame from '@/components/layout/MobileFrame';
import { Heart } from 'lucide-react';

export default function MyPage() {
  return (
    <MobileFrame className="pb-24">
      <div className="flex flex-col items-center justify-center min-h-[80vh] px-5">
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
