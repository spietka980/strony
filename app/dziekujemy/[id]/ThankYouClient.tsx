"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { formatOrderNumber } from "@/lib/format";

export function ThankYouClient({
  orderId,
  initialStatus,
  customerName,
}: {
  orderId: string;
  initialStatus: string;
  customerName: string;
}) {
  const [status, setStatus] = useState(initialStatus);

  useEffect(() => {
    if (status === "paid") return;
    const interval = setInterval(async () => {
      const res = await fetch(`/api/orders/${orderId}/status`);
      if (res.ok) {
        const data = (await res.json()) as { status: string };
        setStatus(data.status);
        if (data.status === "paid") clearInterval(interval);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [orderId, status]);

  const paid = status === "paid";

  return (
    <div className="mx-auto max-w-lg px-4 text-center">
      <div
        className={`mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full ${
          paid ? "bg-olive text-cream" : "bg-gold/30 text-burgundy"
        }`}
      >
        {paid ? "✓" : "…"}
      </div>
      <h1 className="font-display text-3xl text-burgundy">
        {paid ? "Grazie mille!" : "Oczekiwanie na płatność…"}
      </h1>
      <p className="mt-4 text-stone-600">
        {paid
          ? `${customerName}, Twoje zamówienie zostało opłacone.`
          : "Potwierdzamy płatność — odświeżamy status automatycznie."}
      </p>
      <p className="mt-2 text-sm text-stone-500">
        Numer zamówienia:{" "}
        <strong className="text-burgundy">{formatOrderNumber(orderId)}</strong>
      </p>
      {paid && (
        <p className="mt-6 text-stone-600">
          Wkrótce zadzwonimy lub wyślemy potwierdzenie e-mailem. Smacznego!
        </p>
      )}
      <Link
        href="/"
        className="mt-10 inline-block rounded-full bg-burgundy px-8 py-3 text-cream font-medium"
      >
        Wróć na stronę główną
      </Link>
    </div>
  );
}
