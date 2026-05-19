export const dynamic = "force-dynamic";

import { db } from "@/lib/db";
import { MenuCard } from "@/components/MenuCard";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata = {
  title: "Menu",
};

export default async function MenuPage() {
  const categories = await db.menuCategory.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      items: {
        where: { available: true },
        orderBy: { name: "asc" },
      },
    },
  });

  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          title="Il nostro menu"
          subtitle="Zamów z dostawą lub odbiorem"
        />
        <div className="space-y-16">
          {categories.map((cat) => (
            <section key={cat.id} id={cat.slug}>
              <h2 className="font-display text-2xl text-burgundy mb-1">
                {cat.name}
              </h2>
              <p className="text-olive italic mb-6">{cat.nameIt}</p>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {cat.items.map((item) => (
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
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
