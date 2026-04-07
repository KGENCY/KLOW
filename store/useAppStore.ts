'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type CartItem = {
  productId: string;
  quantity: number;
  fromCreatorId?: string;
};

type AppState = {
  skinType: string | null;
  testAnswers: string[];
  cart: CartItem[];
  selectedProducts: Record<string, boolean>;
  wishlist: string[];
  setSkinType: (t: string) => void;
  setAnswers: (a: string[]) => void;
  addToCart: (productIds: string[], creatorId?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, q: number) => void;
  clearCart: () => void;
  toggleProduct: (productId: string) => void;
  resetSelection: (productIds: string[]) => void;
  toggleWishlist: (productId: string) => void;
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      skinType: null,
      testAnswers: [],
      cart: [],
      selectedProducts: {},
      wishlist: [],
      setSkinType: (t) => set({ skinType: t }),
      setAnswers: (a) => set({ testAnswers: a }),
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
    }),
    { name: 'klow-store' },
  ),
);
