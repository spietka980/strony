import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { sendOrderNotification } from "@/lib/email";

export async function GET(request: Request) {
  const sessionId = new URL(request.url).searchParams.get("sessionId");
  if (!sessionId) {
    return NextResponse.redirect(new URL("/menu", request.url));
  }

  const order = await db.order.findFirst({
    where: { p24SessionId: sessionId },
    include: { items: true },
  });

  if (!order) {
    return NextResponse.redirect(new URL("/menu", request.url));
  }

  if (order.status !== "paid") {
    await db.order.update({
      where: { id: order.id },
      data: { status: "paid", p24OrderId: 0 },
    });

    try {
      await sendOrderNotification({
        orderId: order.id,
        customerName: order.customerName,
        customerEmail: order.customerEmail,
        customerPhone: order.customerPhone,
        deliveryType: order.deliveryType,
        address:
          order.deliveryType === "delivery"
            ? `${order.street}, ${order.postalCode} ${order.city}`
            : undefined,
        notes: order.notes ?? undefined,
        items: order.items.map((i) => ({
          name: i.name,
          quantity: i.quantity,
          lineTotalGrosze: i.unitPriceGrosze * i.quantity,
        })),
        totalGrosze: order.totalGrosze,
      });
    } catch (emailErr) {
      console.error("[email] Po mock płatności:", emailErr);
    }
  }

  const base = process.env.NEXT_PUBLIC_APP_URL ?? new URL(request.url).origin;
  return NextResponse.redirect(`${base}/dziekujemy/${order.id}`);
}
