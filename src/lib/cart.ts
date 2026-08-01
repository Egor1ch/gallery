"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Artwork } from "./artworks";

export type CartItem = {
  slug: string;
  title: string;
  price: number;
  series: string;
  imageUrl: Artwork["imageUrl"];
};

type CartState = {
  items: CartItem[];
  isOpen: boolean;
  add: (item: CartItem) => void;
  remove: (slug: string) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
  toggle: () => void;
  has: (slug: string) => boolean;
  total: () => number;
  count: () => number;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      add: (item) =>
        set((s) =>
          s.items.some((i) => i.slug === item.slug)
            ? { isOpen: true }
            : { items: [...s.items, item], isOpen: true }
        ),
      remove: (slug) => set((s) => ({ items: s.items.filter((i) => i.slug !== slug) })),
      clear: () => set({ items: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((s) => ({ isOpen: !s.isOpen })),
      has: (slug) => get().items.some((i) => i.slug === slug),
      total: () => get().items.reduce((sum, i) => sum + i.price, 0),
      count: () => get().items.length,
    }),
    { name: "elara-voss-cart" }
  )
);
