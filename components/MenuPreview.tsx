import Link from "next/link";
import { db } from "@/lib/db";
import { MenuCard } from "./MenuCard";
import { SectionHeading } from "./SectionHeading";

export async function MenuPreview() {
  const items = await db.menuItem.findMany({
    take: 6,
    orderBy: { name: "asc" },
    include: { category: true },
  });

  return (
    <section className="py-20 bg-cream">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading title="Il nostro menu" subtitle="Smaki Włoch" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <MenuCard
              key={item.id}
              item={{
                id: item.id,
                slug: item.slug,
                name: item.name,
                description: item.description,
                priceGrosze: item.priceGrosze,
                imageUrl: item.imageUrl,
                spicy: item.spicy,
                vegetarian: item.vegetarian,
              }}
            />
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
