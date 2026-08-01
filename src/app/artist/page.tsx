import type { Metadata } from "next";
import Link from "next/link";
import { artworks } from "@/lib/artworks";
import { Reveal } from "@/components/Reveal";
import { ArtworkImage } from "@/components/ArtworkImage";

export const metadata: Metadata = {
  title: "The Artist",
  description:
    "The life and working method of Elara Voss, maritime realist painter based on the Northumberland coast.",
};

const timeline: { year: string; text: string }[] = [
  { year: "1981", text: "Born in Berwick-upon-Tweed, the northernmost town in England." },
  { year: "2003", text: "Graduates in Fine Art from the Slade School, London." },
  { year: "2006", text: "First solo exhibition, 'Salt Ground', at a converted warehouse in Newcastle." },
  { year: "2011", text: "Returns north and converts a disused lifeboat station in Alnmouth into a studio." },
  { year: "2016", text: "Begins a daily practice of plein-air studies along the Northumberland coast." },
  { year: "2020", text: "Work enters the permanent collection of the Laing Art Gallery." },
  { year: "2024", text: "Completes 'First Light over the North Sea', her largest seascape to date." },
];

export default function ArtistPage() {
  const portrait = artworks[0];
  const strip = artworks.slice(3, 6);

  return (
    <div className="pt-28">
      {/* Intro */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="mb-3 text-xs uppercase tracking-[0.35em] text-accent">
            The Artist
          </p>
          <h1 className="font-display text-5xl font-light leading-[1.05] sm:text-6xl">
            Elara Voss
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">
            For more than twenty years, Elara Voss has devoted her practice to the
            North Sea: its changing light, measured horizons, and the weather
            that gives the coast its character.
          </p>
          <p className="mt-4 leading-relaxed text-ink-soft">
            Her paintings begin with field sketches and are completed in the studio,
            where oil is worked in controlled layers to describe the movement of
            water, the weight of cloud, and the exact temperature of northern
            light.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="aspect-[4/5] max-w-md overflow-hidden bg-paper-2 shadow-xl lg:ml-auto">
            {portrait && <ArtworkImage art={portrait} priority />}
          </div>
        </Reveal>
      </section>

      {/* Pull quote */}
      <section className="my-24 border-y border-line bg-paper-2">
        <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8">
          <Reveal>
            <blockquote className="font-display text-3xl font-light leading-snug text-balance sm:text-4xl">
              &ldquo;A painting is finished when it stops being about the sea and
              starts being about the looking.&rdquo;
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal className="mb-14">
          <p className="mb-3 text-xs uppercase tracking-[0.35em] text-accent">
            A Life in Brief
          </p>
          <h2 className="font-display text-4xl font-light sm:text-5xl">
            Selected chronology
          </h2>
        </Reveal>

        <ol className="relative border-l border-line">
          {timeline.map((t, i) => (
            <Reveal key={t.year} delay={i * 0.05} className="relative pb-10 pl-8 last:pb-0">
              <span className="absolute -left-[6px] top-1.5 h-3 w-3 rounded-full border border-accent bg-paper" />
              <p className="font-display text-2xl text-accent">{t.year}</p>
              <p className="mt-1 max-w-xl leading-relaxed text-ink-soft">
                {t.text}
              </p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Work strip */}
      <section className="mx-auto mt-28 max-w-7xl px-5 sm:px-8">
        <Reveal className="mb-10">
          <h2 className="font-display text-3xl font-light">From the studio</h2>
        </Reveal>
        <div className="grid grid-cols-3 gap-4 sm:gap-6">
          {strip.map((art, i) => (
            <Reveal key={art.slug} delay={i * 0.1}>
              <Link href={`/gallery/${art.slug}`}>
                <div className="aspect-[4/5] overflow-hidden bg-paper-2 transition-transform hover:scale-[1.02]">
                  <ArtworkImage art={art} />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-5 py-28 text-center sm:px-8">
        <Reveal>
          <h2 className="font-display text-4xl font-light sm:text-5xl">
            Own a piece of the coast
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/gallery"
              className="bg-ink px-8 py-4 text-sm uppercase tracking-[0.2em] text-paper transition-colors hover:bg-accent"
            >
              View the Collection
            </Link>
            <Link
              href="/contact"
              className="border border-ink/20 px-8 py-4 text-sm uppercase tracking-[0.2em] transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            >
              Get in Touch
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
