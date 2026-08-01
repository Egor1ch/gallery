// Catalogue of original maritime paintings by Elara Voss.

export type Artwork = {
  slug: string;
  title: string;
  year: number;
  medium: string;
  dimensions: string;
  price: number;
  edition: string;
  sold: boolean;
  series: string;
  imageUrl: string;
  statement: string;
  featured?: boolean;
};

export const artworks: Artwork[] = [
  { slug: "first-light-over-the-north-sea", title: "First Light over the North Sea", year: 2024, medium: "Oil on linen", dimensions: "120 × 160 cm (47 × 63 in)", price: 8900, edition: "Original, 1 of 1", sold: false, series: "Dawn Coast", imageUrl: "https://v3b.fal.media/files/b/0aa49f23/VsYD9dCPi_7Jb3fi7JPrX_zkIpxltg.png", statement: "The first clear light after a night of rain, observed from the dunes above Alnmouth. The sea is almost still, but the sky has already begun to change.", featured: true },
  { slug: "weather-coming-in", title: "Weather Coming In", year: 2024, medium: "Oil on canvas", dimensions: "110 × 150 cm (43 × 59 in)", price: 8200, edition: "Original, 1 of 1", sold: false, series: "Open Water", imageUrl: "https://v3b.fal.media/files/b/0aa49f24/JACEh9zmrMZJhQrRCHtpr_8qkkDpwl.png", statement: "A study of the sea just before a squall reaches the coast: compressed light, long wave shadows, and the particular blue of distant rain.", featured: true },
  { slug: "low-tide-at-alnmouth", title: "Low Tide at Alnmouth", year: 2023, medium: "Oil on linen panel", dimensions: "90 × 120 cm (35 × 47 in)", price: 6400, edition: "Original, 1 of 1", sold: false, series: "Dawn Coast", imageUrl: "https://v3b.fal.media/files/b/0aa49f24/gg1TpBxGKA8z2ioTYc8sc_q9IuQfki.png", statement: "The shoreline at the hour when wet sand becomes a second sky. Painted en plein air over a sequence of quiet mornings.", featured: true },
  { slug: "moon-path", title: "Moon Path", year: 2022, medium: "Oil on panel", dimensions: "80 × 100 cm (31 × 39 in)", price: 5900, edition: "Original, 1 of 1", sold: false, series: "After Dusk", imageUrl: "https://v3b.fal.media/files/b/0aa49f25/k5Gsk3hMeBVEnlLPHc3op_i06MHWgk.png", statement: "A nocturne built from memory and field sketches: the narrow silver path of moonlight, a dark shore, and the sound of water beyond the frame.", featured: true },
  { slug: "northumberland-after-rain", title: "Northumberland after Rain", year: 2023, medium: "Oil on canvas", dimensions: "76 × 102 cm (30 × 40 in)", price: 4700, edition: "Original, 1 of 1", sold: false, series: "Weather Coast", imageUrl: "https://v3b.fal.media/files/b/0aa49f23/VsYD9dCPi_7Jb3fi7JPrX_zkIpxltg.png", statement: "A clear interval between showers, when the water takes on the colour of the high cloud and every distant headland appears briefly within reach." },
  { slug: "the-last-blue-hour", title: "The Last Blue Hour", year: 2024, medium: "Oil and wax on linen", dimensions: "70 × 100 cm (27 × 39 in)", price: 5200, edition: "Original, 1 of 1", sold: false, series: "After Dusk", imageUrl: "https://v3b.fal.media/files/b/0aa49f25/k5Gsk3hMeBVEnlLPHc3op_i06MHWgk.png", statement: "The final blue before night settles over the water. Thin veils of pigment hold the last reflected light along the horizon." },
  { slug: "winter-swell", title: "Winter Swell", year: 2021, medium: "Oil on linen", dimensions: "100 × 130 cm (39 × 51 in)", price: 7100, edition: "Original, 1 of 1", sold: true, series: "Open Water", imageUrl: "https://v3b.fal.media/files/b/0aa49f24/JACEh9zmrMZJhQrRCHtpr_8qkkDpwl.png", statement: "A winter sea seen from the headland: measured, heavy water moving beneath a sky that refuses to reveal its weather." },
  { slug: "quiet-bay-morning", title: "Quiet Bay, Morning", year: 2022, medium: "Oil on panel", dimensions: "60 × 80 cm (24 × 31 in)", price: 3800, edition: "Original, 1 of 1", sold: true, series: "Dawn Coast", imageUrl: "https://v3b.fal.media/files/b/0aa49f24/gg1TpBxGKA8z2ioTYc8sc_q9IuQfki.png", statement: "A small painting about stillness: pale water, a distant shore, and the low morning light that makes the familiar feel newly discovered." }
];

export const series = [
  { name: "Dawn Coast", description: "Quiet coastal mornings, low horizons, and the first changing light over the water." },
  { name: "Open Water", description: "The sea beyond the shelter of land: swell, weather, distance, and the discipline of the horizon." },
  { name: "After Dusk", description: "Blue-hour and moonlit studies made from field sketches and long observation after sunset." },
  { name: "Weather Coast", description: "Paintings of the Northumberland shore between rain, wind, and brief clear intervals." }
];

export function getArtwork(slug: string): Artwork | undefined { return artworks.find((a) => a.slug === slug); }

export function formatPrice(usd: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(usd);
}

export function getArtworkImageAlt(art: Pick<Artwork, "title">): string {
  return `${art.title} — maritime oil painting by Elara Voss`;
}
