import type { Metadata } from "next";
import { headers } from "next/headers";
import { Playfair_Display, Source_Sans_3 } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { restaurant, images } from "@/lib/content";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  variable: "--font-playfair",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin", "latin-ext"],
  variable: "--font-source",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${restaurant.name} | Włoska restauracja Mińsk Mazowiecki`,
    template: `%s | ${restaurant.nameShort}`,
  },
  description: restaurant.sloganPl,
  openGraph: {
    title: restaurant.name,
    description: restaurant.sloganPl,
    locale: "pl_PL",
    type: "website",
    images: [{ url: images.og, width: 1200, height: 630, alt: restaurant.name }],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const h = await headers();
  const isAdmin = h.get("x-admin-route") === "1";

  return (
    <html lang="pl" className={`${playfair.variable} ${sourceSans.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        {!isAdmin && <JsonLd />}
        {!isAdmin && <Header />}
        <main className="flex-1">{children}</main>
        {!isAdmin && <Footer />}
      </body>
    </html>
  );
}
