"use client";

import type { Artwork } from "@/lib/artworks";
import { cn } from "@/lib/utils";

export function ArtworkImage({
  art,
  className,
  priority,
}: {
  art: Pick<Artwork, "imageUrl" | "title">;
  className?: string;
  priority?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={art.imageUrl}
      alt={`${art.title} — maritime oil painting by Elara Voss`}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
