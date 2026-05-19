import Image from "next/image";
import Link from "next/link";
import { restaurant, images } from "@/lib/content";

export function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      <Image
        src={images.hero}
        alt={`Wnętrze ${restaurant.name}`}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-burgundy-dark/70 via-burgundy-dark/50 to-burgundy-dark/80" />
      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center text-cream">
        <p className="text-sm uppercase tracking-[0.3em] text-gold mb-4">
          {restaurant.sloganIt}
        </p>
        <h1 className="font-display text-4xl font-bold md:text-6xl lg:text-7xl">
          {restaurant.name}
        </h1>
        <p className="mt-6 text-lg md:text-xl text-cream/90">
          {restaurant.sloganPl}
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/menu"
            className="inline-flex items-center justify-center rounded-full bg-gold px-8 py-3.5 font-semibold leading-none text-burgundy-dark hover:bg-cream transition-colors shadow-lg"
          >
            Zamów online
          </Link>
          <Link
            href="/#o-nas"
            className="inline-flex items-center justify-center rounded-full border-2 border-cream/80 px-8 py-3.5 font-semibold leading-none hover:bg-cream/10 transition-colors"
          >
            Poznaj nas
          </Link>
        </div>
      </div>
    </section>
  );
}
