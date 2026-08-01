"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Trash2, Lock } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/artworks";
import { ArtworkImage } from "@/components/ArtworkImage";

export function Checkout() {
  const { items, remove, clear } = useCart();
  const [placed, setPlaced] = useState(false);
  const total = items.reduce((s, i) => s + i.price, 0);

  const field =
    "w-full border border-line bg-paper px-4 py-3 text-sm outline-none transition-colors focus:border-accent";

  function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    setPlaced(true);
    clear();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (placed) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-xl py-16 text-center"
      >
        <span className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent-2 text-paper">
          <Check className="h-8 w-8" />
        </span>
        <h1 className="font-display text-4xl font-light">Thank you</h1>
        <p className="mx-auto mt-4 max-w-md leading-relaxed text-ink-soft">
          Your order is confirmed. The studio will be in touch within one working
          day to arrange white-glove delivery and to send your certificates of
          authenticity.
        </p>
        <Link
          href="/gallery"
          className="mt-10 inline-block bg-ink px-8 py-4 text-sm uppercase tracking-[0.2em] text-paper transition-colors hover:bg-accent"
        >
          Continue exploring
        </Link>
      </motion.div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl py-16 text-center">
        <h1 className="font-display text-4xl font-light">Your collection is empty</h1>
        <p className="mt-4 text-ink-soft">
          Add a work from the gallery to begin an acquisition.
        </p>
        <Link
          href="/gallery"
          className="mt-10 inline-block bg-ink px-8 py-4 text-sm uppercase tracking-[0.2em] text-paper transition-colors hover:bg-accent"
        >
          Browse the gallery
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
      {/* Details form */}
      <form onSubmit={placeOrder} className="order-2 lg:order-1">
        <h2 className="mb-6 font-display text-2xl font-light">Delivery details</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <input required placeholder="First name" className={field} />
          <input required placeholder="Last name" className={field} />
          <input required type="email" placeholder="Email" className={`${field} sm:col-span-2`} />
          <input required placeholder="Address" className={`${field} sm:col-span-2`} />
          <input required placeholder="City" className={field} />
          <input required placeholder="Postal code" className={field} />
          <input required placeholder="Country" className={`${field} sm:col-span-2`} />
        </div>

        <h2 className="mb-6 mt-12 font-display text-2xl font-light">Payment</h2>
        <div className="grid gap-4">
          <input required placeholder="Card number" className={field} inputMode="numeric" />
          <div className="grid grid-cols-2 gap-4">
            <input required placeholder="MM / YY" className={field} />
            <input required placeholder="CVC" className={field} inputMode="numeric" />
          </div>
        </div>

        <p className="mt-4 flex items-center gap-2 text-xs text-muted">
          <Lock className="h-3.5 w-3.5" /> Demo checkout — no real payment is
          processed. Wire to Stripe for production.
        </p>

        <motion.button
          whileTap={{ scale: 0.99 }}
          type="submit"
          className="mt-8 w-full bg-ink py-5 text-sm uppercase tracking-[0.2em] text-paper transition-colors hover:bg-accent"
        >
          Confirm acquisition — {formatPrice(total)}
        </motion.button>
      </form>

      {/* Order summary */}
      <div className="order-1 lg:order-2">
        <div className="border border-line bg-paper-2 p-6 lg:sticky lg:top-24">
          <h2 className="mb-6 font-display text-2xl font-light">Your order</h2>
          <ul className="flex flex-col gap-5">
            <AnimatePresence initial={false}>
              {items.map((item) => (
                <motion.li
                  key={item.slug}
                  layout
                  exit={{ opacity: 0, height: 0 }}
                  className="flex gap-4"
                >
                  <div className="h-24 w-20 shrink-0 overflow-hidden bg-paper">
                    <ArtworkImage art={item} />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <p className="font-display text-base leading-tight">
                        {item.title}
                      </p>
                      <p className="text-xs uppercase tracking-wider text-muted">
                        {item.series}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">{formatPrice(item.price)}</span>
                      <button
                        type="button"
                        onClick={() => remove(item.slug)}
                        className="text-muted hover:text-accent"
                        aria-label={`Remove ${item.title}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          <div className="mt-6 space-y-2 border-t border-line pt-6 text-sm">
            <div className="flex justify-between text-ink-soft">
              <span>Subtotal</span>
              <span>{formatPrice(total)}</span>
            </div>
            <div className="flex justify-between text-ink-soft">
              <span>Shipping &amp; insurance</span>
              <span className="text-accent-2">Complimentary</span>
            </div>
            <div className="flex justify-between border-t border-line pt-3 font-display text-xl">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
