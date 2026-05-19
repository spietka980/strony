import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyTransaction } from "@/lib/p24";
import { sendOrderNotification } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const sessionId = String(body.sessionId ?? "");
    const orderId = Number(body.orderId ?? 0);
    const amount = Number(body.amount ?? 0);

    if (!sessionId || !orderId) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const order = await db.order.findFirst({
      where: { p24SessionId: sessionId },
      include: { items: true },
    });

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    if (order.status === "paid") {
      return NextResponse.json({ ok: true });
    }

    const verified = await verifyTransaction({
      sessionId,
      orderId,
      amountGrosze: amount || order.totalGrosze,
    });

    if (!verified) {
      return NextResponse.json({ error: "Verification failed" }, { status: 400 });
    }

    await db.order.update({
      where: { id: order.id },
      data: { status: "paid", p24OrderId: orderId },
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
      console.error("[email] Po opłaceniu zamówienia:", emailErr);
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[p24 webhook]", e);
    return NextResponse.json({ error: "Webhook error" }, { status: 500 });
  }
}
