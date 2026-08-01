import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-5 text-center">
      <p className="font-display text-8xl font-light text-accent">404</p>
      <h1 className="mt-4 font-display text-3xl font-light">
        This wall is bare
      </h1>
      <p className="mt-3 text-ink-soft">
        The work you&rsquo;re looking for isn&rsquo;t hanging here.
      </p>
      <Link
        href="/gallery"
        className="mt-8 bg-ink px-8 py-4 text-sm uppercase tracking-[0.2em] text-paper transition-colors hover:bg-accent"
      >
        Return to the gallery
      </Link>
    </div>
  );
}
