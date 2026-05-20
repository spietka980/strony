export const dynamic = "force-dynamic";

import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import {
  AdminOrdersTable,
  type AdminOrderRow,
} from "@/components/admin/AdminOrdersTable";
import { getAdminSession, isAdminConfigured } from "@/lib/admin-session";
import { db } from "@/lib/db";

export const metadata = {
  title: "Panel zamówień",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  if (!isAdminConfigured()) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="max-w-md text-center">
          <h1 className="font-display text-2xl text-burgundy mb-3">
            Panel nieaktywny
          </h1>
          <p className="text-stone-600 text-sm">
            Ustaw zmienną <code className="bg-cream-dark px-1 rounded">ADMIN_PASSWORD</code>{" "}
            na Vercel (Production), zrób redeploy i wróć tutaj.
          </p>
        </div>
      </div>
    );
  }

  const session = await getAdminSession();
  if (!session) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4 py-12">
        <AdminLoginForm />
      </div>
    );
  }

  const rows = await db.order.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
    include: { _count: { select: { items: true } } },
  });

  const orders: AdminOrderRow[] = rows.map((o) => ({
    id: o.id,
    createdAt: o.createdAt.toISOString(),
    status: o.status,
    customerName: o.customerName,
    customerEmail: o.customerEmail,
    customerPhone: o.customerPhone,
    deliveryType: o.deliveryType,
    totalGrosze: o.totalGrosze,
    itemCount: o._count.items,
  }));

  return (
    <div className="py-10 px-4 md:px-6">
      <div className="mx-auto max-w-6xl">
        <AdminOrdersTable orders={orders} />
      </div>
    </div>
  );
}
