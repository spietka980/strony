import Link from "next/link";
import { formatOrderNumber, formatPrice } from "@/lib/format";
import { AdminLogoutButton } from "@/components/admin/AdminLogoutButton";

export type AdminOrderRow = {
  id: string;
  createdAt: string;
  status: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryType: string;
  totalGrosze: number;
  itemCount: number;
};

const statusLabel: Record<string, string> = {
  pending: "Oczekuje",
  paid: "Opłacone",
  cancelled: "Anulowane",
};

function statusClass(status: string): string {
  if (status === "paid") return "bg-olive/15 text-olive";
  if (status === "cancelled") return "bg-stone-200 text-stone-600";
  return "bg-gold/25 text-burgundy";
}

export function AdminOrdersTable({ orders }: { orders: AdminOrderRow[] }) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-2xl text-burgundy">Zamówienia</h1>
          <p className="text-sm text-stone-600 mt-1">
            Ostatnie {orders.length} zamówień
          </p>
        </div>
        <AdminLogoutButton />
      </div>

      {orders.length === 0 ? (
        <p className="text-center text-stone-600 py-12 bg-white rounded-xl border border-cream-dark">
          Brak zamówień w bazie.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-cream-dark bg-white">
          <table className="w-full text-sm text-left">
            <thead className="bg-cream-dark/60 text-stone-600">
              <tr>
                <th className="px-4 py-3 font-medium">Nr</th>
                <th className="px-4 py-3 font-medium">Data</th>
                <th className="px-4 py-3 font-medium">Klient</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium text-right">Suma</th>
                <th className="px-4 py-3 font-medium text-right">Poz.</th>
                <th className="px-4 py-3 font-medium" />
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-dark">
              {orders.map((o) => (
                <tr key={o.id} className="hover:bg-cream/50">
                  <td className="px-4 py-3 font-mono text-xs">
                    {formatOrderNumber(o.id)}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {new Date(o.createdAt).toLocaleString("pl-PL", {
                      dateStyle: "short",
                      timeStyle: "short",
                    })}
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium">{o.customerName}</div>
                    <div className="text-xs text-stone-500">{o.customerPhone}</div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${statusClass(o.status)}`}
                    >
                      {statusLabel[o.status] ?? o.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-medium">
                    {formatPrice(o.totalGrosze)}
                  </td>
                  <td className="px-4 py-3 text-right text-stone-600">
                    {o.itemCount}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/${o.id}`}
                      className="text-burgundy hover:underline font-medium"
                    >
                      Szczegóły
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
