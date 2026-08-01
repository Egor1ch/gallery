import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { Mail, Phone, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the studio of Elara Voss — enquiries, acquisitions and commissions.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-32 sm:px-8">
      <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <Reveal>
          <p className="mb-3 text-xs uppercase tracking-[0.35em] text-accent">
            Contact
          </p>
          <h1 className="font-display text-5xl font-light leading-tight sm:text-6xl">
            Speak with the studio
          </h1>
          <p className="mt-6 max-w-sm leading-relaxed text-ink-soft">
            Whether you are drawn to a particular painting, considering a
            commission, or writing about the work, Elara replies to every
            message herself.
          </p>

          <div className="mt-12 flex flex-col gap-6">
            <a
              href="mailto:studio@elaravoss.art"
              className="group flex items-start gap-4"
            >
              <Mail className="mt-0.5 h-5 w-5 text-accent" />
              <span>
                <span className="block text-xs uppercase tracking-[0.2em] text-muted">
                  Email
                </span>
                <span className="link-underline">studio@elaravoss.art</span>
              </span>
            </a>
            <a href="tel:+441915550142" className="group flex items-start gap-4">
              <Phone className="mt-0.5 h-5 w-5 text-accent" />
              <span>
                <span className="block text-xs uppercase tracking-[0.2em] text-muted">
                  Telephone
                </span>
                <span className="link-underline">+44 (0)191 555 0142</span>
              </span>
            </a>
            <div className="flex items-start gap-4">
              <MapPin className="mt-0.5 h-5 w-5 text-accent" />
              <span>
                <span className="block text-xs uppercase tracking-[0.2em] text-muted">
                  Studio
                </span>
                <span className="text-ink-soft">
                  The Old Lifeboat Station
                  <br />
                  Alnmouth, Northumberland NE66
                  <br />
                  Visits by appointment
                </span>
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <ContactForm />
        </Reveal>
      </div>
    </div>
  );
}
