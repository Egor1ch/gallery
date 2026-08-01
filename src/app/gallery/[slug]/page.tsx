import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { artworks, getArtwork, formatPrice } from "@/lib/artworks";
import { AddToCart } from "@/components/AddToCart";
import { ArtworkCard } from "@/components/ArtworkCard";
import { ArtworkDetailImage } from "@/components/ArtworkDetailImage";
import { Reveal } from "@/components/Reveal";

export function generateStaticParams() {
  return artworks.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const art = getArtwork(slug);
  if (!art) return { title: "Work not found" };
  return {
    title: art.title,
    description: `${art.title} (${art.year}) — ${art.medium}. ${art.statement}`,
  };
}

export default async function ArtworkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const art = getArtwork(slug);
  if (!art) notFound();

  const related = artworks
    .filter((a) => a.series === art.series && a.slug !== art.slug)
    .slice(0, 3);

  const details: [string, string][] = [
    ["Year", String(art.year)],
    ["Medium", art.medium],
    ["Dimensions", art.dimensions],
    ["Series", art.series],
    ["Edition", art.edition],
  ];

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-28 sm:px-8">
      <Link
        href="/gallery"
        className="link-underline mb-10 inline-block text-sm uppercase tracking-[0.2em] text-ink-soft"
      >
        ← Back to gallery
      </Link>

      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <ArtworkDetailImage art={art} />

        <Reveal className="lg:pt-6" y={16}>
          <p className="mb-3 text-xs uppercase tracking-[0.35em] text-accent">
            {art.series} · {art.year}
          </p>
          <h1 className="font-display text-5xl font-light leading-none sm:text-6xl">
            {art.title}
          </h1>

          <p className="mt-8 max-w-md leading-relaxed text-ink-soft">
            {art.statement}
          </p>

          <div className="mt-10 flex items-baseline gap-4">
            <span className="font-display text-3xl">
              {art.sold ? "Sold" : formatPrice(art.price)}
            </span>
            {!art.sold && (
              <span className="text-xs uppercase tracking-[0.2em] text-muted">
                incl. shipping & insurance
              </span>
            )}
          </div>

          <div className="mt-6">
            <AddToCart art={art} large />
          </div>

          <dl className="mt-12 divide-y divide-line border-y border-line">
            {details.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 py-4">
                <dt className="text-xs uppercase tracking-[0.2em] text-muted">
                  {k}
                </dt>
                <dd className="text-right text-sm text-ink">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-col gap-2 text-sm text-ink-soft">
            <p>✓ Signed certificate of authenticity</p>
            <p>✓ Complimentary worldwide shipping & insurance</p>
            <p>✓ 14-day return guarantee</p>
          </div>
        </Reveal>
      </div>

      {related.length > 0 && (
        <section className="mt-28">
          <h2 className="mb-10 font-display text-3xl font-light">
            More from <span className="text-accent">{art.series}</span>
          </h2>
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3">
            {related.map((r, i) => (
              <ArtworkCard key={r.slug} art={r} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
