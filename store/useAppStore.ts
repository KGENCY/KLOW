'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { Locale } from '@/lib/i18n';
import type { ProductCategoryKey } from '@/data/mock';

export type CartItem = {
  productId: string;
  quantity: number;
  fromCreatorId?: string;
};

export type RoutineSlot = 'cleanse' | 'toner' | 'serum' | 'cream' | 'spf';

export type TraySlotItem = {
  slot: RoutineSlot;
  productId: string;
};

export const ROUTINE_SLOTS: RoutineSlot[] = [
  'cleanse',
  'toner',
  'serum',
  'cream',
  'spf',
];

const CATEGORY_TO_SLOT: Record<string, RoutineSlot> = {
  cleanser: 'cleanse',
  toner: 'toner',
  serum: 'serum',
  mist: 'serum',
  cream: 'cream',
  suncream: 'spf',
};

export function categoryKeyToSlot(
  key: ProductCategoryKey | undefined,
): RoutineSlot | null {
  if (!key) return null;
  return CATEGORY_TO_SLOT[key] ?? null;
}

type AppState = {
  skinType: string | null;
  testAnswers: string[];
  country: string | null;
  concern: string | null;
  locale: Locale;
  onboardedAt: number | null;
  cart: CartItem[];
  selectedProducts: Record<string, boolean>;
  wishlist: string[];
  likedVideos: string[];
  watchedVideos: string[];
  followedCreators: string[];
  setSkinType: (t: string) => void;
  setAnswers: (a: string[]) => void;
  setLocale: (l: Locale) => void;
  setOnboarding: (data: { country: string; skinType: string; concern: string }) => void;
  addToCart: (productIds: string[], creatorId?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, q: number) => void;
  clearCart: () => void;
  toggleProduct: (productId: string) => void;
  resetSelection: (productIds: string[]) => void;
  toggleWishlist: (productId: string) => void;
  toggleLikeVideo: (videoId: string) => void;
  markWatched: (videoId: string) => void;
  toggleFollowCreator: (creatorId: string) => void;
  routineTray: TraySlotItem[];
  setTraySlot: (slot: RoutineSlot, productId: string) => void;
  removeTraySlot: (slot: RoutineSlot) => void;
  setTrayBundle: (items: TraySlotItem[]) => void;
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      skinType: null,
      testAnswers: [],
      country: null,
      concern: null,
      locale: 'ko' as Locale,
      onboardedAt: null,
      cart: [],
      selectedProducts: {},
      wishlist: [],
      likedVideos: [],
      watchedVideos: [],
      followedCreators: [],
      setSkinType: (t) => set({ skinType: t }),
      setAnswers: (a) => set({ testAnswers: a }),
      setLocale: (l) => set({ locale: l }),
      setOnboarding: ({ country, skinType, concern }) =>
        set({ country, skinType, concern, onboardedAt: Date.now() }),
      addToCart: (productIds, creatorId) =>
        set((state) => {
          const next = [...state.cart];
          productIds.forEach((pid) => {
            const existing = next.find((c) => c.productId === pid);
            if (existing) existing.quantity += 1;
            else
              next.push({
                productId: pid,
                quantity: 1,
                fromCreatorId: creatorId,
              });
          });
          return { cart: next };
        }),
      removeFromCart: (productId) =>
        set((state) => ({
          cart: state.cart.filter((c) => c.productId !== productId),
        })),
      updateQuantity: (productId, q) =>
        set((state) => ({
          cart: state.cart.map((c) =>
            c.productId === productId ? { ...c, quantity: Math.max(1, q) } : c,
          ),
        })),
      clearCart: () => set({ cart: [] }),
      toggleProduct: (productId) =>
        set((state) => ({
          selectedProducts: {
            ...state.selectedProducts,
            [productId]: !(state.selectedProducts[productId] ?? true),
          },
        })),
      resetSelection: (productIds) =>
        set(() => ({
          selectedProducts: productIds.reduce(
            (acc, id) => ({ ...acc, [id]: true }),
            {} as Record<string, boolean>,
          ),
        })),
      toggleWishlist: (productId) =>
        set((state) => ({
          wishlist: state.wishlist.includes(productId)
            ? state.wishlist.filter((id) => id !== productId)
            : [...state.wishlist, productId],
        })),
      toggleLikeVideo: (videoId) =>
        set((state) => ({
          likedVideos: state.likedVideos.includes(videoId)
            ? state.likedVideos.filter((id) => id !== videoId)
            : [...state.likedVideos, videoId],
        })),
      markWatched: (videoId) =>
        set((state) =>
          state.watchedVideos.includes(videoId)
            ? state
            : { watchedVideos: [...state.watchedVideos, videoId] },
        ),
      toggleFollowCreator: (creatorId) =>
        set((state) => ({
          followedCreators: state.followedCreators.includes(creatorId)
            ? state.followedCreators.filter((id) => id !== creatorId)
            : [...state.followedCreators, creatorId],
        })),
      routineTray: [],
      setTraySlot: (slot, productId) =>
        set((state) => ({
          routineTray: [
            ...state.routineTray.filter((it) => it.slot !== slot),
            { slot, productId },
          ],
        })),
      removeTraySlot: (slot) =>
        set((state) => ({
          routineTray: state.routineTray.filter((it) => it.slot !== slot),
        })),
      setTrayBundle: (items) =>
        set((state) => {
          const next = [...state.routineTray];
          items.forEach(({ slot, productId }) => {
            const idx = next.findIndex((it) => it.slot === slot);
            if (idx >= 0) next[idx] = { slot, productId };
            else next.push({ slot, productId });
          });
          return { routineTray: next };
        }),
    }),
    { name: 'klow-store' },
  ),
);
