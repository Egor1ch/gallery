"use client";

import { motion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import { useCart } from "@/lib/cart";
import type { Artwork } from "@/lib/artworks";
import { formatPrice } from "@/lib/artworks";
import { cn } from "@/lib/utils";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function AddToCart({ art, large }: { art: Artwork; large?: boolean }) {
  const add = useCart((s) => s.add);
  const items = useCart((s) => s.items);
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const inCart = mounted && items.some((i) => i.slug === art.slug);

  if (art.sold) {
    return (
      <div className={cn("inline-flex items-center justify-center border border-line bg-paper-2 text-muted", large ? "px-8 py-4 text-sm uppercase tracking-[0.2em]" : "px-4 py-2 text-xs uppercase tracking-wider")}>
        Sold — in a private collection
      </div>
    );
  }

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      onClick={() => add({ slug: art.slug, title: art.title, price: art.price, series: art.series, imageUrl: art.imageUrl })}
      className={cn("group inline-flex items-center justify-center gap-2 transition-colors", large ? "bg-ink px-8 py-4 text-sm uppercase tracking-[0.2em] text-paper hover:bg-accent" : "border border-ink/20 px-5 py-2.5 text-xs uppercase tracking-wider hover:border-ink hover:bg-ink hover:text-paper")}
    >
      {inCart ? <><Check className="h-4 w-4" /> In your collection</> : <><Plus className="h-4 w-4" /> {large ? `Acquire — ${formatPrice(art.price)}` : "Add to collection"}</>}
    </motion.button>
  );
}
