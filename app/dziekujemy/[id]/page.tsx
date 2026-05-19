export const dynamic = "force-dynamic";

import { ThankYouClient } from "./ThankYouClient";
import { db } from "@/lib/db";
import { notFound } from "next/navigation";

export const metadata = { title: "Dziękujemy" };

export default async function DziekujemyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await db.order.findUnique({ where: { id } });
  if (!order) notFound();

  return (
    <div className="py-16">
      <ThankYouClient
        orderId={order.id}
        initialStatus={order.status}
        customerName={order.customerName}
      />
    </div>
  );
}
