import Link from "next/link";

export function Footer() {
  return (
    <footer className="relative z-10 mt-24 border-t border-line bg-paper-2">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl">Elara Voss</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-soft">
            Realistic maritime painting from a studio on the Northumberland
            coast. Original seascapes held in private collections across Europe,
            North America and Japan.
          </p>
        </div>
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-muted">
            Explore
          </p>
          <ul className="flex flex-col gap-2 text-sm">
            <li><Link href="/gallery" className="link-underline">Gallery</Link></li>
            <li><Link href="/artist" className="link-underline">The Artist</Link></li>
            <li><Link href="/contact" className="link-underline">Contact</Link></li>
            <li><Link href="/checkout" className="link-underline">Acquire</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-muted">
            Studio
          </p>
          <ul className="flex flex-col gap-2 text-sm text-ink-soft">
            <li>studio@elaravoss.art</li>
            <li>+44 (0)191 555 0142</li>
            <li>Alnmouth, Northumberland</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-muted sm:flex-row sm:px-8">
          <span>© {new Date().getFullYear()} Elara Voss Studio. All works reproduced with permission.</span>
          <span>Built with Next.js · A demonstration gallery</span>
        </div>
      </div>
    </footer>
  );
}
