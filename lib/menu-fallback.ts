import { menuSeed } from "./content";
import type { MenuItemView } from "@/components/MenuCard";
import { dishImage } from "./dish-images";
import { plnToGrosze } from "./config";

/** Podgląd menu bez bazy (gdy DB niedostępna na Vercel) */
export function getSeedMenuPreview(limit = 6): MenuItemView[] {
  const flat = menuSeed.flatMap((cat) =>
    cat.items.map((item) => ({
      id: `seed-${item.slug}`,
      slug: item.slug,
      name: item.name,
      description: item.description,
      priceGrosze: plnToGrosze(item.pricePln),
      imageUrl: item.imageUrl.startsWith("/")
        ? item.imageUrl
        : dishImage(item.name),
      spicy: item.spicy ?? false,
      vegetarian: item.vegetarian ?? false,
    })),
  );
  return flat.slice(0, limit);
}
