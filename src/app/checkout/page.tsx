import type { Metadata } from "next";
import { Checkout } from "@/components/Checkout";

export const metadata: Metadata = {
  title: "Acquire",
  description: "Complete your acquisition from the Elara Voss studio.",
};

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-32 sm:px-8">
      <h1 className="mb-12 font-display text-4xl font-light sm:text-5xl">
        Acquire
      </h1>
      <Checkout />
    </div>
  );
}
