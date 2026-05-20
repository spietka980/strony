import Link from "next/link";
import { db } from "@/lib/db";
import { getSeedMenuPreview } from "@/lib/menu-fallback";
import { MenuCard } from "./MenuCard";
import { SectionHeading } from "./SectionHeading";

export async function MenuPreview() {
  let items = getSeedMenuPreview(6);
  let dbOk = false;

  try {
    if (process.env.DATABASE_URL) {
      const fromDb = await db.menuItem.findMany({
        take: 6,
        orderBy: { name: "asc" },
      });
      if (fromDb.length > 0) {
        items = fromDb.map((item) => ({
          id: item.id,
          slug: item.slug,
          name: item.name,
          description: item.description,
          priceGrosze: item.priceGrosze,
          imageUrl: item.imageUrl,
          spicy: item.spicy,
          vegetarian: item.vegetarian,
        }));
        dbOk = true;
      }
    }
  } catch (e) {
    console.error("[MenuPreview] Baza niedostępna, używam danych z seed:", e);
  }

  return (
    <section id="menu-preview" className="py-20 bg-cream">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading title="Il nostro menu" subtitle="Smaki Włoch" />
        {!dbOk && process.env.NODE_ENV === "production" && (
          <p className="mb-6 text-center text-sm text-amber-800 bg-amber-50 rounded-lg py-2 px-4">
            Podgląd offline — uzupełnij DATABASE_URL na Vercel i uruchom seed na
            Neon.
          </p>
        )}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/menu"
            className="inline-flex rounded-full border-2 border-burgundy px-8 py-3 font-semibold text-burgundy hover:bg-burgundy hover:text-cream transition-colors"
          >
            Zobacz pełne menu
          </Link>
        </div>
      </div>
    </section>
  );
}
