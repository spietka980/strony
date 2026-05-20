import { NextResponse } from "next/server";
import { createOrderSchema, createOrderFromPayload } from "@/lib/orders";
import { registerTransaction } from "@/lib/p24";
import { db } from "@/lib/db";
import { restaurant } from "@/lib/content";
import { getPublicOrigin } from "@/lib/request-origin";

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = createOrderSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Nieprawidłowe dane zamówienia" },
        { status: 400 },
      );
    }

    const order = await createOrderFromPayload(parsed.data);
    const sessionId = order.p24SessionId!;
    const appUrl = getPublicOrigin(request);

    const tx = await registerTransaction({
      sessionId,
      amountGrosze: order.totalGrosze,
      description: `Zamówienie ${restaurant.nameShort} #${order.id.slice(-6)}`,
      email: order.customerEmail,
      client: order.customerName,
      returnUrl: `${appUrl}/dziekujemy/${order.id}`,
      statusUrl: `${appUrl}/api/webhooks/p24`,
    });

    // Zawsze względny mock — ignoruje złe NEXT_PUBLIC_* w buildzie / stary bundle
    let { redirectUrl } = tx;
    if (process.env.P24_MOCK === "true") {
      redirectUrl = `/api/payments/mock?sessionId=${encodeURIComponent(sessionId)}`;
    }

    return NextResponse.json({ orderId: order.id, redirectUrl });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Błąd serwera" },
      { status: 500 },
    );
  }
}

export async function GET() {
  const categories = await db.menuCategory.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      items: { where: { available: true }, orderBy: { name: "asc" } },
    },
  });
  return NextResponse.json(categories);
}
