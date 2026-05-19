import { NextResponse } from "next/server";
import { sendTestEmail } from "@/lib/email";

export async function POST(request: Request) {
  if (process.env.NODE_ENV === "production" && !process.env.ALLOW_EMAIL_TEST) {
    return NextResponse.json({ error: "Niedostępne" }, { status: 403 });
  }

  try {
    let to: string | undefined;
    const contentType = request.headers.get("content-type") ?? "";
    if (contentType.includes("application/json")) {
      const body = (await request.json()) as { to?: string };
      to = body.to;
    }

    const result = await sendTestEmail(to);
    return NextResponse.json({
      ok: true,
      messageId: result.id,
      hint: "Sprawdź skrzynkę (i folder spam). Na darmowym Resend odbiorca musi być adresem konta Resend.",
    });
  } catch (e) {
    return NextResponse.json(
      {
        ok: false,
        error: e instanceof Error ? e.message : "Błąd wysyłki",
      },
      { status: 500 },
    );
  }
}

export async function GET() {
  return NextResponse.json({
    usage: "POST /api/email/test z opcjonalnym body { \"to\": \"twoj@email.pl\" }",
    configured: Boolean(process.env.RESEND_API_KEY),
    restaurantEmail: process.env.RESTAURANT_EMAIL ?? "(domyślny z content.ts)",
  });
}
