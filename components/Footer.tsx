import Link from "next/link";
import { restaurant } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-cream-dark bg-burgundy-dark text-cream/90">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-display text-xl font-semibold text-cream">
              {restaurant.name}
            </p>
            <p className="mt-2 text-sm text-cream/70">{restaurant.sloganIt}</p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-gold">
              Kontakt
            </p>
            <p className="mt-3 text-sm">{restaurant.address.full}</p>
            <p className="mt-1 text-sm">
              <a href={restaurant.phoneHref} className="hover:text-gold">
                {restaurant.phone}
              </a>
            </p>
            <p className="mt-1 text-sm">
              <a
                href={`mailto:${restaurant.email}`}
                className="hover:text-gold"
              >
                {restaurant.email}
              </a>
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-gold">
              Informacje
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/regulamin" className="hover:text-gold">
                  Regulamin
                </Link>
              </li>
              <li>
                <Link
                  href="/polityka-prywatnosci"
                  className="hover:text-gold"
                >
                  Polityka prywatności
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-gold">
                  Zamów online
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-cream/10 pt-6 text-xs text-cream/50">
          <p>
            {restaurant.legal.companyName} · NIP {restaurant.legal.nip} · REGON{" "}
            {restaurant.legal.regon}
          </p>
          <p className="mt-2 italic">{restaurant.legal.disclaimer}</p>
          <p className="mt-2">
            © {new Date().getFullYear()} {restaurant.nameShort}. Wszelkie prawa
            zastrzeżone.
          </p>
        </div>
      </div>
    </footer>
  );
}
