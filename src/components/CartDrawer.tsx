"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/artworks";
import { ArtworkImage } from "./ArtworkImage";

export function CartDrawer() {
  const { items, isOpen, close, remove } = useCart();
  const total = items.reduce((s, i) => s + i.price, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[60] bg-ink/40 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-md flex-col border-l border-line bg-paper shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <div>
                <h2 className="font-display text-xl">Your Collection</h2>
                <p className="text-xs uppercase tracking-[0.25em] text-muted">
                  {items.length} {items.length === 1 ? "piece" : "pieces"}
                </p>
              </div>
              <button onClick={close} aria-label="Close cart" className="p-2">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <p className="font-display text-lg text-ink-soft">
                    Your collection is empty.
                  </p>
                  <Link
                    href="/gallery"
                    onClick={close}
                    className="link-underline text-sm text-accent"
                  >
                    Browse the gallery →
                  </Link>
                </div>
              ) : (
                <ul className="flex flex-col gap-4">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={item.slug}
                        layout
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 24, height: 0 }}
                        className="flex gap-4"
                      >
                        <div className="h-24 w-20 shrink-0 overflow-hidden bg-paper-2">
                          <ArtworkImage art={item} />
                        </div>
                        <div className="flex flex-1 flex-col justify-between py-0.5">
                          <div>
                            <Link
                              href={`/gallery/${item.slug}`}
                              onClick={close}
                              className="font-display text-base leading-tight hover:text-accent"
                            >
                              {item.title}
                            </Link>
                            <p className="text-xs uppercase tracking-wider text-muted">
                              {item.series}
                            </p>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">{formatPrice(item.price)}</span>
                            <button
                              onClick={() => remove(item.slug)}
                              aria-label={`Remove ${item.title}`}
                              className="text-muted transition-colors hover:text-accent"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-line px-6 py-5">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm uppercase tracking-[0.2em] text-muted">
                    Subtotal
                  </span>
                  <span className="font-display text-2xl">{formatPrice(total)}</span>
                </div>
                <Link
                  href="/checkout"
                  onClick={close}
                  className="block w-full bg-ink py-4 text-center text-sm uppercase tracking-[0.2em] text-paper transition-colors hover:bg-accent"
                >
                  Proceed to Acquire
                </Link>
                <p className="mt-3 text-center text-xs text-muted">
                  Insured studio delivery arranged personally
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
