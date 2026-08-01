"use client";

const words = ["Marine Art", "Oil on Linen", "Seascapes", "Classical Realism", "North Sea", "Light & Weather"];

export function Marquee() {
  const doubled = [...words, ...words];
  return (
    <div className="relative flex overflow-hidden border-y border-line bg-paper-2 py-5">
      <div className="animate-marquee flex shrink-0 items-center gap-10 pr-10">
        {doubled.map((word, i) => <span key={i} className="flex items-center gap-10"><span className="font-display text-2xl font-medium text-ink-soft sm:text-3xl">{word}</span><span className="text-accent">◆</span></span>)}
      </div>
      <div className="animate-marquee flex shrink-0 items-center gap-10 pr-10" aria-hidden>
        {doubled.map((word, i) => <span key={i} className="flex items-center gap-10"><span className="font-display text-2xl font-medium text-ink-soft sm:text-3xl">{word}</span><span className="text-accent">◆</span></span>)}
      </div>
    </div>
  );
}
