"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/motion";

const links = [
  { href: "/gallery", label: "Gallery" },
  { href: "/artist", label: "The Artist" },
  { href: "/contact", label: "Contact" },
];

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function Nav() {
  const pathname = usePathname();
  const count = useCart((s) => s.items.length);
  const openCart = useCart((s) => s.open);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease: EASE }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        scrolled
          ? "border-b border-line bg-paper/85 backdrop-blur-md"
          : "border-b border-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="group flex flex-col leading-none">
          <span className="font-display text-lg font-semibold tracking-tight">
            Elara Voss
          </span>
          <span className="text-[10px] uppercase tracking-[0.32em] text-muted">
            Maritime Realism
          </span>
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "link-underline text-sm tracking-wide text-ink-soft transition-colors hover:text-ink",
                pathname.startsWith(l.href) && "text-ink"
              )}
            >
              {l.label}
            </Link>
          ))}
          <button
            onClick={openCart}
            aria-label="Open cart"
            className="relative flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-sm transition-colors hover:border-ink/40 hover:bg-ink hover:text-paper"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Collection</span>
            {mounted && count > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[11px] font-medium text-paper">
                {count}
              </span>
            )}
          </button>
        </div>

        <button
          className="md:hidden"
          aria-label="Menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="overflow-hidden border-t border-line bg-paper/95 backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="py-3 text-lg font-display"
                >
                  {l.label}
                </Link>
              ))}
              <button
                onClick={() => {
                  setMobileOpen(false);
                  openCart();
                }}
                className="mt-2 flex items-center gap-2 py-3 text-lg font-display"
              >
                <ShoppingBag className="h-5 w-5" /> Collection ({mounted ? count : 0})
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
