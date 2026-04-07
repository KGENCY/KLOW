'use client';

import { create } from 'zustand';

/**
 * Ephemeral UI state — NOT persisted. Reset on every refresh.
 * Used so onboarding modal re-appears on refresh until completed.
 */
type UiState = {
  onboardingDismissed: boolean;
  dismissOnboarding: () => void;
  openOnboarding: () => void;
};

export const useUiStore = create<UiState>((set) => ({
  onboardingDismissed: false,
  dismissOnboarding: () => set({ onboardingDismissed: true }),
  openOnboarding: () => set({ onboardingDismissed: false }),
}));
