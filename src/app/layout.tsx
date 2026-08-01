import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Elara Voss — Maritime Realism",
    template: "%s · Elara Voss",
  },
  description:
    "Original maritime paintings by Elara Voss. Explore realistic seascapes, the artist's story, and works available directly from the studio.",
  keywords: [
    "art gallery",
    "maritime painting",
    "seascape art",
    "classical realism",
    "buy original art",
    "Elara Voss",
  ],
  openGraph: {
    title: "Elara Voss — Maritime Realism",
    description:
      "Original realistic seascapes, available directly from the studio.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="relative min-h-screen">
        <Nav />
        <CartDrawer />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
