'use client';

import { useEffect, useState } from 'react';
import { useUiStore } from '@/store/useUiStore';
import OnboardingModal from './OnboardingModal';

/**
 * Mounted globally (in app/layout.tsx).
 *
 * Behavior (intentional for experimentation):
 *   - Modal pops up on EVERY refresh / cold load.
 *   - Survives tab navigation within the app (dismiss flag is in-memory zustand).
 *   - Closing once → stays closed for the rest of the session.
 *   - Selections still write through to the persisted store, so the shop
 *     hero updates immediately and reflects whatever was just picked.
 */
export default function OnboardingMount() {
  const dismissed = useUiStore((s) => s.onboardingDismissed);
  const dismiss = useUiStore((s) => s.dismissOnboarding);
  const [mounted, setMounted] = useState(false);

  // Avoid SSR/hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;
  if (dismissed) return null;

  return <OnboardingModal onClose={dismiss} />;
}
