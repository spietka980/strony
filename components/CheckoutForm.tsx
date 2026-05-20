"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/store/cart";
import { formatPrice } from "@/lib/format";
import {
  calcDeliveryFee,
  deliveryConfig,
  isPostalCodeAllowed,
} from "@/lib/config";
import { resolvePaymentRedirectHref } from "@/lib/payment-redirect";

export function CheckoutForm() {
  const router = useRouter();
  const { lines, subtotalGrosze, clear } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deliveryType, setDeliveryType] = useState<"delivery" | "pickup">(
    "delivery",
  );

  const subtotal = subtotalGrosze();
  const deliveryPln =
    deliveryType === "delivery" ? calcDeliveryFee(subtotal / 100) : 0;
  const deliveryGrosze = deliveryPln * 100;
  const total = subtotal + deliveryGrosze;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const form = new FormData(e.currentTarget);
    const postalCode = String(form.get("postalCode") ?? "");

    if (deliveryType === "delivery" && !isPostalCodeAllowed(postalCode)) {
      setError(
        `Dostawa tylko na terenie kodów: ${deliveryConfig.allowedPostalCodes.join(", ")}`,
      );
      setLoading(false);
      return;
    }

    const body = {
      customerName: form.get("name"),
      customerEmail: form.get("email"),
      customerPhone: form.get("phone"),
      deliveryType,
      street: deliveryType === "delivery" ? form.get("street") : null,
      city: deliveryType === "delivery" ? form.get("city") : null,
      postalCode: deliveryType === "delivery" ? postalCode : null,
      notes: form.get("notes") || null,
      items: lines.map((l) => ({
        menuItemId: l.menuItemId,
        quantity: l.quantity,
      })),
    };

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await res.json()) as {
        redirectUrl?: string;
        error?: string;
      };
      if (!res.ok) throw new Error(data.error ?? "Błąd zamówienia");
      if (data.redirectUrl) {
        clear();
        window.location.href = resolvePaymentRedirectHref(data.redirectUrl);
      } else {
        router.push("/koszyk");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Wystąpił błąd");
    } finally {
      setLoading(false);
    }
  }

  if (lines.length === 0) {
    return (
      <p className="text-center text-stone-600">
        Koszyk jest pusty.{" "}
        <a href="/menu" className="text-burgundy underline">
          Wróć do menu
        </a>
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-10 lg:grid-cols-2">
      <div className="space-y-4">
        <h2 className="font-display text-xl text-burgundy">Dane kontaktowe</h2>
        <input
          required
          name="name"
          placeholder="Imię i nazwisko"
          className="w-full rounded-lg border border-stone-300 bg-cream px-4 py-2"
        />
        <input
          required
          type="email"
          name="email"
          placeholder="E-mail"
          className="w-full rounded-lg border border-stone-300 bg-cream px-4 py-2"
        />
        <input
          required
          name="phone"
          placeholder="Telefon"
          pattern="[\d\s+()-]{9,}"
          className="w-full rounded-lg border border-stone-300 bg-cream px-4 py-2"
        />

        <h2 className="font-display text-xl text-burgundy pt-4">
          Sposób odbioru
        </h2>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              checked={deliveryType === "delivery"}
              onChange={() => setDeliveryType("delivery")}
            />
            Dostawa
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              checked={deliveryType === "pickup"}
              onChange={() => setDeliveryType("pickup")}
            />
            Odbiór osobisty
          </label>
        </div>

        {deliveryType === "delivery" && (
          <>
            <input
              required
              name="street"
              placeholder="Ulica i numer"
              className="w-full rounded-lg border border-stone-300 bg-cream px-4 py-2"
            />
            <div className="grid grid-cols-2 gap-4">
              <input
                required
                name="postalCode"
                placeholder="Kod pocztowy (np. 05-300)"
                className="w-full rounded-lg border border-stone-300 bg-cream px-4 py-2"
              />
              <input
                required
                name="city"
                placeholder="Miasto"
                defaultValue="Mińsk Mazowiecki"
                className="w-full rounded-lg border border-stone-300 bg-cream px-4 py-2"
              />
            </div>
          </>
        )}

        <textarea
          name="notes"
          placeholder="Uwagi do zamówienia (opcjonalnie)"
          rows={3}
          className="w-full rounded-lg border border-stone-300 bg-cream px-4 py-2"
        />
      </div>

      <div className="rounded-2xl border border-cream-dark bg-cream p-6 h-fit">
        <h2 className="font-display text-xl text-burgundy mb-4">Płatność</h2>
        <ul className="space-y-2 text-sm text-stone-600 mb-4">
          {lines.map((l) => (
            <li key={l.menuItemId} className="flex justify-between">
              <span>
                {l.name} × {l.quantity}
              </span>
              <span>{formatPrice(l.priceGrosze * l.quantity)}</span>
            </li>
          ))}
        </ul>
        <p className="flex justify-between border-t border-cream-dark pt-2">
          <span>Produkty</span>
          <span>{formatPrice(subtotal)}</span>
        </p>
        {deliveryType === "delivery" && (
          <p className="flex justify-between mt-1">
            <span>Dostawa</span>
            <span>
              {deliveryGrosze === 0
                ? "Gratis"
                : formatPrice(deliveryGrosze)}
            </span>
          </p>
        )}
        <p className="flex justify-between mt-4 text-lg font-semibold text-burgundy">
          <span>Razem</span>
          <span>{formatPrice(total)}</span>
        </p>
        <p className="mt-2 text-xs text-stone-500">
          Płatność przez Przelewy24. Czas dostawy: ok.{" "}
          {deliveryConfig.estimatedMinutes} min.
        </p>
        {error && (
          <p className="mt-4 text-sm text-red-700 bg-red-50 rounded-lg p-2">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={loading || subtotal < deliveryConfig.minOrderPln * 100}
          className="mt-6 w-full rounded-full bg-burgundy py-3 font-semibold text-cream hover:bg-burgundy-dark disabled:opacity-50 transition-colors"
        >
          {loading ? "Przekierowanie…" : "Zapłać przez Przelewy24"}
        </button>
      </div>
    </form>
  );
}
