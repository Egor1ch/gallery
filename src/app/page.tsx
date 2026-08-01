import Link from "next/link";
import { artworks, series } from "@/lib/artworks";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { ArtworkCard } from "@/components/ArtworkCard";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { ArtworkImage } from "@/components/ArtworkImage";

export default function Home() {
  const featured = artworks.filter((a) => a.featured);
  const gridWorks = artworks.slice(0, 6);
  const bioArt = artworks[7];

  return (
    <>
      <Hero featured={featured} />

      <Marquee />

      {/* Featured works */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Reveal className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.35em] text-accent">
              Selected Seascapes
            </p>
            <h2 className="max-w-xl font-display text-4xl font-light leading-tight sm:text-5xl">
              Recent paintings from the North Sea
            </h2>
          </div>
          <Link
            href="/gallery"
            className="link-underline shrink-0 text-sm uppercase tracking-[0.2em] text-ink-soft"
          >
            View all works →
          </Link>
        </Reveal>

        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3">
          {gridWorks.map((art, i) => (
            <ArtworkCard key={art.slug} art={art} index={i} />
          ))}
        </div>
      </section>

      {/* Full-bleed statement */}
      <section className="relative overflow-hidden border-y border-line">
        <div className="mx-auto max-w-4xl px-5 py-28 text-center sm:px-8">
          <Reveal>
            <p className="mb-6 text-xs uppercase tracking-[0.35em] text-accent">
              Working Method
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <blockquote className="font-display text-3xl font-light leading-snug text-balance sm:text-4xl md:text-5xl">
              &ldquo;The sea is never the same twice. My task is to remain still
              long enough to see what the light is doing.&rdquo;
            </blockquote>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 text-sm uppercase tracking-[0.25em] text-muted">
              — Elara Voss
            </p>
          </Reveal>
        </div>
      </section>

      {/* Series */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Reveal className="mb-14">
          <p className="mb-3 text-xs uppercase tracking-[0.35em] text-accent">
            The Collection
          </p>
          <h2 className="font-display text-4xl font-light sm:text-5xl">
            Four studies of the coast
          </h2>
        </Reveal>

        <Stagger className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
          {series.map((s) => (
            <StaggerItem key={s.name} className="bg-paper">
              <Link
                href={`/gallery?series=${encodeURIComponent(s.name)}`}
                className="group flex h-full flex-col justify-between gap-8 p-8 transition-colors hover:bg-paper-2 sm:p-12"
              >
                <div className="flex items-start justify-between">
                  <h3 className="font-display text-3xl font-light group-hover:text-accent">
                    {s.name}
                  </h3>
                  <span className="text-2xl text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent">
                    →
                  </span>
                </div>
                <p className="max-w-sm leading-relaxed text-ink-soft">
                  {s.description}
                </p>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Biography teaser */}
      <section className="border-t border-line bg-paper-2">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2">
          <Reveal className="order-2 lg:order-1">
            <p className="mb-3 text-xs uppercase tracking-[0.35em] text-accent">
              The Artist
            </p>
            <h2 className="font-display text-4xl font-light leading-tight sm:text-5xl">
              A studio at the edge of the North Sea
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-ink-soft">
              Elara Voss (b. 1981) trained at the Slade before returning north to
              a converted lifeboat station in Alnmouth. Her practice is devoted
              to the North Sea — its changing light, measured horizons, and the
              weather that gives the coast its character.
            </p>
            <Link
              href="/artist"
              className="mt-8 inline-block bg-ink px-8 py-4 text-sm uppercase tracking-[0.2em] text-paper transition-colors hover:bg-accent"
            >
              Read her story
            </Link>
          </Reveal>

          <Reveal delay={0.15} className="order-1 lg:order-2">
            <div className="aspect-[4/5] max-w-md overflow-hidden bg-paper shadow-xl lg:ml-auto">
              {bioArt && <ArtworkImage art={bioArt} />}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-5 py-28 text-center sm:px-8">
        <Reveal>
          <h2 className="font-display text-4xl font-light leading-tight sm:text-5xl">
Bring the coast home
          </h2>
          <p className="mx-auto mt-5 max-w-lg leading-relaxed text-ink-soft">
            Every work is an original, sold directly from the studio with a
            signed certificate of authenticity and complimentary worldwide
            shipping.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/gallery"
              className="bg-ink px-8 py-4 text-sm uppercase tracking-[0.2em] text-paper transition-colors hover:bg-accent"
            >
              Browse the Gallery
            </Link>
            <Link
              href="/contact"
              className="border border-ink/20 px-8 py-4 text-sm uppercase tracking-[0.2em] transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            >
              Commission a Work
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
