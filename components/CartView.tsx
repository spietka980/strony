"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/store/cart";
import { formatPrice } from "@/lib/format";
import { deliveryConfig } from "@/lib/config";

export function CartView({ showCheckout = true }: { showCheckout?: boolean }) {
  const { lines, setQuantity, removeItem, subtotalGrosze, clear } = useCart();
  const subtotal = subtotalGrosze();

  if (lines.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-stone-600 text-lg">Twój koszyk jest pusty.</p>
        <Link
          href="/menu"
          className="mt-6 inline-block rounded-full bg-burgundy px-6 py-3 text-cream font-medium"
        >
          Przejdź do menu
        </Link>
      </div>
    );
  }

  const belowMin = subtotal < deliveryConfig.minOrderPln * 100;

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <ul className="lg:col-span-2 space-y-4">
        {lines.map((line) => (
          <li
            key={line.menuItemId}
            className="flex gap-4 rounded-xl border border-cream-dark bg-cream p-4"
          >
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg">
              <Image
                src={line.imageUrl}
                alt={line.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-burgundy">{line.name}</h3>
              <p className="text-sm text-stone-500">
                {formatPrice(line.priceGrosze)} / szt.
              </p>
              <div className="mt-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setQuantity(line.menuItemId, line.quantity - 1)
                  }
                  className="h-8 w-8 rounded-full border border-stone-300 text-stone-600 hover:bg-cream-dark"
                >
                  −
                </button>
                <span className="w-8 text-center font-medium">
                  {line.quantity}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity(line.menuItemId, line.quantity + 1)
                  }
                  className="h-8 w-8 rounded-full border border-stone-300 text-stone-600 hover:bg-cream-dark"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => removeItem(line.menuItemId)}
                  className="ml-auto text-sm text-stone-500 hover:text-burgundy"
                >
                  Usuń
                </button>
              </div>
            </div>
            <p className="font-semibold text-burgundy shrink-0">
              {formatPrice(line.priceGrosze * line.quantity)}
            </p>
          </li>
        ))}
      </ul>
      <div className="rounded-2xl border border-cream-dark bg-cream p-6 h-fit sticky top-24">
        <h2 className="font-display text-xl text-burgundy mb-4">Podsumowanie</h2>
        <p className="flex justify-between text-stone-700">
          <span>Suma</span>
          <span className="font-semibold">{formatPrice(subtotal)}</span>
        </p>
        {belowMin && (
          <p className="mt-2 text-sm text-amber-800 bg-amber-50 rounded-lg p-2">
            Minimalne zamówienie: {deliveryConfig.minOrderPln} PLN
          </p>
        )}
        {showCheckout && (
          <Link
            href={belowMin ? "#" : "/zamowienie"}
            aria-disabled={belowMin}
            className={`mt-6 block w-full rounded-full py-3 text-center font-semibold transition-colors ${
              belowMin
                ? "bg-stone-300 text-stone-500 pointer-events-none"
                : "bg-burgundy text-cream hover:bg-burgundy-dark"
            }`}
          >
            Przejdź do zamówienia
          </Link>
        )}
        <button
          type="button"
          onClick={clear}
          className="mt-3 w-full text-sm text-stone-500 hover:text-burgundy"
        >
          Wyczyść koszyk
        </button>
      </div>
    </div>
  );
}
