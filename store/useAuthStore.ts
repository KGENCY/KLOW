'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// ─────────────────────────────────────────────────────────
// Auth store
//
// Design rules:
//   1) Login is NEVER triggered by onboarding or feed.
//   2) requireAuth(reason) is the ONLY way to ask for login.
//      It returns a promise that resolves with the user, or
//      rejects when the user dismisses the sheet — so calling
//      code can safely "replay intent" right after login.
//   3) The bottom sheet UI lives entirely on top of the current
//      page (no router.push), preserving scroll/state context.
// ─────────────────────────────────────────────────────────

export type AuthProvider = 'apple' | 'google' | 'kakao';

export type AuthUser = {
  id: string;
  name: string;
  provider: AuthProvider;
};

export type AuthReason =
  | 'buy'
  | 'checkout'
  | 'save_product'
  | 'follow'
  | 'comment'
  | 'order_history';

type AuthState = {
  // persisted
  user: AuthUser | null;
  // ephemeral (sheet UI)
  sheetOpen: boolean;
  reason: AuthReason | null;
  // actions
  _openSheet: (reason: AuthReason) => void;
  _closeSheet: (cancelled: boolean) => void;
  signIn: (provider: AuthProvider) => void;
  signOut: () => void;
};

// Module-level promise hooks. Kept outside the store because
// zustand's persist middleware can't serialize functions and
// we want exactly one pending intent at any moment.
let pendingResolve: ((u: AuthUser) => void) | null = null;
let pendingReject: ((reason?: unknown) => void) | null = null;

const clearPending = () => {
  pendingResolve = null;
  pendingReject = null;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      sheetOpen: false,
      reason: null,

      _openSheet: (reason) => set({ sheetOpen: true, reason }),

      _closeSheet: (cancelled) => {
        set({ sheetOpen: false, reason: null });
        if (cancelled && pendingReject) {
          pendingReject(new Error('auth_cancelled'));
          clearPending();
        }
      },

      signIn: (provider) => {
        // Mock 1-tap social sign-in. In production swap for
        // Supabase / Firebase / Kakao SDK in popup mode.
        const user: AuthUser = {
          id: `u_${Date.now()}`,
          name: 'KLOW User',
          provider,
        };
        set({ user, sheetOpen: false, reason: null });
        if (pendingResolve) {
          pendingResolve(user);
          clearPending();
        }
      },

      signOut: () => set({ user: null }),
    }),
    {
      name: 'klow-auth',
      partialize: (s) => ({ user: s.user }),
    },
  ),
);

/**
 * The single login gate. Call this from any action that
 * truly requires an authenticated user. If a user is already
 * signed in the promise resolves immediately. Otherwise the
 * bottom sheet opens and the promise resolves once the user
 * picks a provider, or rejects if they dismiss the sheet.
 *
 * Usage:
 *   try {
 *     await requireAuth('buy');
 *     // ...continue purchase intent
 *   } catch {
 *     // user cancelled — stay where we are, do nothing
 *   }
 */
export function requireAuth(reason: AuthReason): Promise<AuthUser> {
  const { user, _openSheet } = useAuthStore.getState();
  if (user) return Promise.resolve(user);

  // Reject any older pending request — only one intent at a time.
  if (pendingReject) {
    pendingReject(new Error('auth_superseded'));
    clearPending();
  }

  return new Promise<AuthUser>((resolve, reject) => {
    pendingResolve = resolve;
    pendingReject = reject;
    _openSheet(reason);
  });
}
