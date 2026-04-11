'use client';

import { useCallback, useEffect, useState } from 'react';

// ─────────────────────────────────────────────────────────
// klow_user_state — diagnosis flow state
//
// Stored as a single localStorage key. Kept intentionally separate
// from the legacy zustand `klow-store`, because the diagnosis quiz
// is a brand-new flow with its own lifecycle:
//
//   STATE A: quizCompleted=false              → invite to take quiz
//   STATE B: quizCompleted=true, !isLoggedIn  → invite to log in
//   STATE C: isLoggedIn=true                  → full result card
//
// Cross-component sync: writes dispatch a `klow-state-change`
// CustomEvent so subscribers in the same tab update instantly
// (the native `storage` event only fires across tabs).
// ─────────────────────────────────────────────────────────

export type AgeGroup = 'teen' | 'twenties' | 'thirties' | 'forties';

export interface KlowState {
  quizCompleted: boolean;
  isLoggedIn: boolean;
  skinType: string | null;
  careNeed: string | null;
  country: string | null;
  ageGroup: AgeGroup | null;
}

export const KLOW_STATE_KEY = 'klow_user_state';
export const KLOW_BANNER_DISMISSED_KEY = 'klow_banner_dismissed';
const STATE_CHANGE_EVENT = 'klow-state-change';

export const DEFAULT_KLOW_STATE: KlowState = {
  quizCompleted: false,
  isLoggedIn: false,
  skinType: null,
  careNeed: null,
  country: null,
  ageGroup: null,
};

export function readKlowState(): KlowState {
  if (typeof window === 'undefined') return DEFAULT_KLOW_STATE;
  try {
    const raw = window.localStorage.getItem(KLOW_STATE_KEY);
    if (!raw) return DEFAULT_KLOW_STATE;
    const parsed = JSON.parse(raw) as Partial<KlowState>;
    return { ...DEFAULT_KLOW_STATE, ...parsed };
  } catch {
    return DEFAULT_KLOW_STATE;
  }
}

export function writeKlowState(patch: Partial<KlowState>): KlowState {
  const current = readKlowState();
  const next: KlowState = { ...current, ...patch };
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(KLOW_STATE_KEY, JSON.stringify(next));
    window.dispatchEvent(
      new CustomEvent<KlowState>(STATE_CHANGE_EVENT, { detail: next }),
    );
  }
  return next;
}

export function readBannerDismissed(): boolean {
  if (typeof window === 'undefined') return false;
  return window.localStorage.getItem(KLOW_BANNER_DISMISSED_KEY) === 'true';
}

export function setBannerDismissed(dismissed: boolean) {
  if (typeof window === 'undefined') return;
  if (dismissed) {
    window.localStorage.setItem(KLOW_BANNER_DISMISSED_KEY, 'true');
  } else {
    window.localStorage.removeItem(KLOW_BANNER_DISMISSED_KEY);
  }
  window.dispatchEvent(new CustomEvent('klow-banner-dismissed-change'));
}

/**
 * React hook — returns [state, update, hydrated].
 * `hydrated` flips true once we've read localStorage on mount;
 * use it to gate any UI that would otherwise mismatch on SSR.
 */
export function useKlowState(): [
  KlowState,
  (patch: Partial<KlowState>) => void,
  boolean,
] {
  const [state, setState] = useState<KlowState>(DEFAULT_KLOW_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(readKlowState());
    setHydrated(true);

    const handler = (e: Event) => {
      const detail = (e as CustomEvent<KlowState>).detail;
      if (detail) setState(detail);
      else setState(readKlowState());
    };
    window.addEventListener(STATE_CHANGE_EVENT, handler);
    // Also react to cross-tab storage changes
    const storageHandler = (e: StorageEvent) => {
      if (e.key === KLOW_STATE_KEY) setState(readKlowState());
    };
    window.addEventListener('storage', storageHandler);
    return () => {
      window.removeEventListener(STATE_CHANGE_EVENT, handler);
      window.removeEventListener('storage', storageHandler);
    };
  }, []);

  const update = useCallback((patch: Partial<KlowState>) => {
    const next = writeKlowState(patch);
    setState(next);
  }, []);

  return [state, update, hydrated];
}

/**
 * Hook for the dismiss flag — separate from main state because
 * dismiss is a UI preference, not part of the diagnosis result.
 */
export function useBannerDismissed(): [boolean, (next: boolean) => void] {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    setDismissed(readBannerDismissed());
    const handler = () => setDismissed(readBannerDismissed());
    window.addEventListener('klow-banner-dismissed-change', handler);
    return () =>
      window.removeEventListener('klow-banner-dismissed-change', handler);
  }, []);

  const update = useCallback((next: boolean) => {
    setBannerDismissed(next);
    setDismissed(next);
  }, []);

  return [dismissed, update];
}
