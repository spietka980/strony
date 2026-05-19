"use client";

import Image from "next/image";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/store/cart";

export type MenuItemView = {
  id: string;
  slug: string;
  name: string;
  description: string;
  priceGrosze: number;
  imageUrl: string;
  spicy: boolean;
  vegetarian: boolean;
};

export function MenuCard({ item }: { item: MenuItemView }) {
  const addItem = useCart((s) => s.addItem);

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-cream border border-cream-dark shadow-sm hover:shadow-md transition-shadow">
      <div className="relative aspect-[4/3]">
        <Image
          src={item.imageUrl}
          alt={item.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute top-2 left-2 flex gap-1">
          {item.vegetarian && (
            <span className="rounded-full bg-olive/90 px-2 py-0.5 text-[10px] font-medium text-cream uppercase">
              Wege
            </span>
          )}
          {item.spicy && (
            <span className="rounded-full bg-burgundy/90 px-2 py-0.5 text-[10px] font-medium text-cream uppercase">
              Piccante
            </span>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-lg font-semibold text-burgundy">
          {item.name}
        </h3>
        <p className="mt-1 flex-1 text-sm text-stone-600 line-clamp-2">
          {item.description}
        </p>
        <div className="mt-4 flex items-center justify-between gap-2">
          <span className="text-lg font-semibold text-burgundy">
            {formatPrice(item.priceGrosze)}
          </span>
          <button
            type="button"
            onClick={() =>
              addItem({
                menuItemId: item.id,
                slug: item.slug,
                name: item.name,
                priceGrosze: item.priceGrosze,
                imageUrl: item.imageUrl,
              })
            }
            className="rounded-full bg-burgundy px-4 py-2 text-sm font-medium text-cream hover:bg-burgundy-dark transition-colors"
          >
            Dodaj
          </button>
        </div>
      </div>
    </article>
  );
}
