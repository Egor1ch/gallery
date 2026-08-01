"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { artworks, series } from "@/lib/artworks";
import { ArtworkCard } from "@/components/ArtworkCard";
import { cn } from "@/lib/utils";

export function GalleryGrid({ initialSeries }: { initialSeries?: string }) {
  const [active, setActive] = useState<string>(
    initialSeries && series.some((s) => s.name === initialSeries)
      ? initialSeries
      : "All"
  );

  const filters = ["All", ...series.map((s) => s.name)];
  const shown =
    active === "All" ? artworks : artworks.filter((a) => a.series === active);

  return (
    <>
      <div className="mb-12 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={cn(
              "relative rounded-full px-5 py-2 text-sm transition-colors",
              active === f ? "text-paper" : "text-ink-soft hover:text-ink"
            )}
          >
            {active === f && (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 rounded-full bg-ink"
                transition={{ type: "spring", damping: 30, stiffness: 350 }}
              />
            )}
            <span className="relative z-10">{f}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((art, i) => (
            <motion.div
              key={art.slug}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
            >
              <ArtworkCard art={art} index={i} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {shown.length === 0 && (
        <p className="py-20 text-center text-muted">No works in this series yet.</p>
      )}
    </>
  );
}
