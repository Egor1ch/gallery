import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Browse original realistic seascapes by Elara Voss, available to acquire.",
};

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ series?: string }>;
}) {
  const { series } = await searchParams;

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-32 sm:px-8">
      <Reveal className="mb-16 max-w-2xl">
        <p className="mb-3 text-xs uppercase tracking-[0.35em] text-accent">
          The Collection
        </p>
        <h1 className="font-display text-5xl font-light leading-tight sm:text-6xl">
          Gallery
        </h1>
        <p className="mt-6 leading-relaxed text-ink-soft">
          Eight original works across four coastal series. Each is a one-of-one painting,
          sold directly from the studio with a signed certificate of
          authenticity.
        </p>
      </Reveal>

      <GalleryGrid initialSeries={series} />
    </div>
  );
}
