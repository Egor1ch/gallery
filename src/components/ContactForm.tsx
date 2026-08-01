"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "General enquiry",
    message: "",
  });

  const field =
    "w-full border-b border-line bg-transparent py-3 text-ink outline-none transition-colors placeholder:text-muted focus:border-accent";

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Demo submission — in production this would POST to a route handler / email service.
    setSent(true);
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-start gap-4 py-10"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-2 text-paper">
              <Check className="h-7 w-7" />
            </span>
            <h3 className="font-display text-3xl font-light">Message received</h3>
            <p className="max-w-md leading-relaxed text-ink-soft">
              Thank you, {form.name || "friend"}. The studio replies to every
              enquiry personally, usually within two working days.
            </p>
            <button
              onClick={() => {
                setSent(false);
                setForm({ name: "", email: "", subject: "General enquiry", message: "" });
              }}
              className="link-underline text-sm uppercase tracking-[0.2em] text-accent"
            >
              Send another →
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-8"
          >
            <div className="grid gap-8 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs uppercase tracking-[0.2em] text-muted">
                  Name
                </span>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={field}
                  placeholder="Your name"
                />
              </label>
              <label className="block">
                <span className="text-xs uppercase tracking-[0.2em] text-muted">
                  Email
                </span>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={field}
                  placeholder="you@example.com"
                />
              </label>
            </div>

            <label className="block">
              <span className="text-xs uppercase tracking-[0.2em] text-muted">
                Subject
              </span>
              <select
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className={field}
              >
                <option>General enquiry</option>
                <option>Acquiring a specific work</option>
                <option>Commission request</option>
                <option>Press &amp; exhibitions</option>
              </select>
            </label>

            <label className="block">
              <span className="text-xs uppercase tracking-[0.2em] text-muted">
                Message
              </span>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${field} resize-none`}
                placeholder="Tell the studio what you have in mind…"
              />
            </label>

            <motion.button
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="self-start bg-ink px-10 py-4 text-sm uppercase tracking-[0.2em] text-paper transition-colors hover:bg-accent"
            >
              Send message
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
