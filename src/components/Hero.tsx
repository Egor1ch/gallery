"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { EASE } from "@/lib/motion";
import { ArtworkImage } from "./ArtworkImage";
import type { Artwork } from "@/lib/artworks";

export function Hero({ featured }: { featured: Artwork[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 70]);

  return (
    <section ref={ref} className="relative overflow-hidden border-b border-line bg-paper pt-16">
      <div className="absolute inset-x-0 top-16 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-20">
        <motion.div style={{ y: copyY }} className="relative z-10 max-w-xl">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 1.2 }} className="mb-7 text-xs uppercase tracking-[0.38em] text-accent">
            Maritime Realism · Northumberland
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 1.25, ease: EASE }} className="font-display text-6xl font-medium leading-[0.88] tracking-tight text-ink sm:text-7xl lg:text-[6.5rem]">
            The sea,<br /><em className="font-normal text-accent">observed.</em>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 1.1, ease: EASE }} className="mt-9 max-w-md text-lg leading-relaxed text-ink-soft">
            Realistic marine paintings shaped by northern light, changing weather, and a lifetime spent looking closely at the water.
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.15, duration: 1 }} className="mt-10 flex flex-wrap items-center gap-5">
            <Link href="/gallery" className="bg-ink px-8 py-4 text-sm uppercase tracking-[0.2em] text-paper transition-colors hover:bg-accent">Enter the gallery</Link>
            <Link href="/artist" className="link-underline text-sm uppercase tracking-[0.2em] text-ink-soft">About the artist</Link>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: imageY }} initial={{ opacity: 0, scale: 1.035 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25, duration: 1.5, ease: EASE }} className="relative">
          <div className="absolute -inset-3 border border-accent/35" />
          <div className="relative aspect-[4/5] overflow-hidden bg-paper-2 shadow-2xl lg:aspect-[5/6]">
            {featured[0] && <ArtworkImage art={featured[0]} priority />}
          </div>
          <div className="mt-4 flex items-start justify-between text-xs uppercase tracking-[0.18em] text-muted">
            <span>{featured[0]?.title}</span><span>{featured[0]?.year}</span>
          </div>
        </motion.div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-5 pb-7 text-[10px] uppercase tracking-[0.28em] text-muted sm:px-8"><span className="h-px w-12 bg-accent" /> Oil on linen · Original works · Studio acquisitions</div>
    </section>
  );
}
