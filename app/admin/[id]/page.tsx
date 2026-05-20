export const dynamic = "force-dynamic";

import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AdminLogoutButton } from "@/components/admin/AdminLogoutButton";
import { getAdminSession } from "@/lib/admin-session";
import { formatOrderNumber, formatPrice } from "@/lib/format";
import { db } from "@/lib/db";

export const metadata = {
  title: "Szczegóły zamówienia",
  robots: { index: false, follow: false },
};

const statusLabel: Record<string, string> = {
  pending: "Oczekuje na płatność",
  paid: "Opłacone",
  cancelled: "Anulowane",
};

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!(await getAdminSession())) redirect("/admin");

  const { id } = await params;
  const order = await db.order.findUnique({
    where: { id },
    include: { items: true },
  });
  if (!order) notFound();

  const deliveryLabel =
    order.deliveryType === "delivery" ? "Dostawa" : "Odbiór osobisty";

  return (
    <div className="py-10 px-4 md:px-6">
      <div className="mx-auto max-w-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <Link href="/admin" className="text-sm text-burgundy hover:underline">
            ← Lista zamówień
          </Link>
          <AdminLogoutButton />
        </div>

        <div className="rounded-xl border border-cream-dark bg-white p-6 md:p-8 space-y-6">
          <div>
            <p className="text-xs uppercase tracking-wide text-stone-500">
              Zamówienie
            </p>
            <h1 className="font-display text-2xl text-burgundy">
              #{formatOrderNumber(order.id)}
            </h1>
            <p className="text-sm text-stone-600 mt-1">
              {order.createdAt.toLocaleString("pl-PL")} ·{" "}
              <span className="font-medium">
                {statusLabel[order.status] ?? order.status}
              </span>
            </p>
          </div>

          <section>
            <h2 className="font-semibold text-burgundy mb-2">Klient</h2>
            <ul className="text-sm space-y-1 text-stone-700">
              <li>{order.customerName}</li>
              <li>
                <a
                  href={`mailto:${order.customerEmail}`}
                  className="text-burgundy hover:underline"
                >
                  {order.customerEmail}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${order.customerPhone}`}
                  className="text-burgundy hover:underline"
                >
                  {order.customerPhone}
                </a>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-semibold text-burgundy mb-2">{deliveryLabel}</h2>
            {order.deliveryType === "delivery" ? (
              <p className="text-sm text-stone-700">
                {order.street}, {order.postalCode} {order.city}
              </p>
            ) : (
              <p className="text-sm text-stone-600">Odbiór w restauracji</p>
            )}
            {order.notes && (
              <p className="text-sm text-stone-600 mt-2 italic">
                Uwagi: {order.notes}
              </p>
            )}
          </section>

          <section>
            <h2 className="font-semibold text-burgundy mb-3">Pozycje</h2>
            <ul className="divide-y divide-cream-dark text-sm">
              {order.items.map((item) => (
                <li
                  key={item.id}
                  className="flex justify-between py-2 gap-4"
                >
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span className="font-medium whitespace-nowrap">
                    {formatPrice(item.unitPriceGrosze * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <div className="border-t border-cream-dark pt-4 space-y-1 text-sm">
            <p className="flex justify-between">
              <span>Produkty</span>
              <span>{formatPrice(order.subtotalGrosze)}</span>
            </p>
            {order.deliveryGrosze > 0 && (
              <p className="flex justify-between">
                <span>Dostawa</span>
                <span>{formatPrice(order.deliveryGrosze)}</span>
              </p>
            )}
            <p className="flex justify-between text-lg font-semibold text-burgundy pt-2">
              <span>Razem</span>
              <span>{formatPrice(order.totalGrosze)}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
