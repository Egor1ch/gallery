import type { Artwork } from "./artworks";

/** Returns the selected artwork image URL. */
export function getArtworkImage(art: Pick<Artwork, "imageUrl">): string {
  return art.imageUrl;
}
