'use client';

import { useRouter } from 'next/navigation';
import MobileFrame from '@/components/layout/MobileFrame';
import IntroStage from './_components/IntroStage';
import { RESULT_COPY } from './explore-results';
import type { ResultTypeKey } from './explore-data';

const EXPLORE_RESULT_KEY = 'klow-explore-result';

export default function DiscoverPage() {
  const router = useRouter();

  const handleStart = () => {
    router.push('/discover/quiz');
  };

  const handleSkip = () => {
    try {
      const saved = localStorage.getItem(EXPLORE_RESULT_KEY) as ResultTypeKey | null;
      if (saved && RESULT_COPY[saved]) {
        router.push('/discover/quiz?skipped=1');
        return;
      }
    } catch {
      /* noop */
    }
    router.push('/discover/quiz');
  };

  return (
    <MobileFrame className="pb-28">
      <IntroStage onStart={handleStart} onSkip={handleSkip} />
    </MobileFrame>
  );
}
