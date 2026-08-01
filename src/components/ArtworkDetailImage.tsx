"use client";

import { motion } from "framer-motion";
import { ArtworkImage } from "./ArtworkImage";
import type { Artwork } from "@/lib/artworks";
import { EASE } from "@/lib/motion";

export function ArtworkDetailImage({ art }: { art: Artwork }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: EASE }}
      className="group relative aspect-[4/5] overflow-hidden bg-paper-2 shadow-2xl"
    >
      <motion.div
        className="h-full w-full"
        whileHover={{ scale: 1.06 }}
        transition={{ duration: 1.1, ease: EASE }}
      >
        <ArtworkImage art={art} priority />
      </motion.div>
    </motion.div>
  );
}
