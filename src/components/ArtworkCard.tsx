"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArtworkImage } from "./ArtworkImage";
import type { Artwork } from "@/lib/artworks";
import { formatPrice } from "@/lib/artworks";
import { EASE } from "@/lib/motion";

export function ArtworkCard({ art, index = 0 }: { art: Artwork; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: EASE }}
      className="group"
    >
      <Link href={`/gallery/${art.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-paper-2">
          <motion.div
            className="h-full w-full"
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <ArtworkImage art={art} />
          </motion.div>

          {art.sold && (
            <span className="absolute left-4 top-4 bg-ink px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-paper">
              Sold
            </span>
          )}

          <div className="absolute inset-x-0 bottom-0 translate-y-4 bg-gradient-to-t from-ink/70 to-transparent p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="text-xs uppercase tracking-[0.2em] text-paper">
              View work →
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-baseline justify-between gap-4">
          <div>
            <h3 className="font-display text-lg leading-tight transition-colors group-hover:text-accent">
              {art.title}
            </h3>
            <p className="text-xs uppercase tracking-wider text-muted">
              {art.series} · {art.year}
            </p>
          </div>
          <span className="shrink-0 text-sm text-ink-soft">
            {art.sold ? "—" : formatPrice(art.price)}
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
