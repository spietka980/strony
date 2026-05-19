import { Resend } from "resend";
import { restaurant } from "./content";
import { formatOrderNumber, formatPrice } from "./format";

export type OrderEmailPayload = {
  orderId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryType: string;
  address?: string;
  notes?: string;
  items: { name: string; quantity: number; lineTotalGrosze: number }[];
  totalGrosze: number;
};

function getResendClient(): Resend | null {
  const key = process.env.RESEND_API_KEY;
  if (!key?.trim()) return null;
  return new Resend(key);
}

function emailFrom(): string {
  return (
    process.env.RESEND_FROM ??
    "Bella Notte <onboarding@resend.dev>"
  );
}

function restaurantInbox(): string {
  return process.env.RESTAURANT_EMAIL ?? restaurant.email;
}

function buildOrderBody(payload: OrderEmailPayload, forCustomer: boolean): string {
  const lines = payload.items
    .map(
      (i) =>
        `  • ${i.name} × ${i.quantity} — ${formatPrice(i.lineTotalGrosze)}`,
    )
    .join("\n");

  const orderNo = formatOrderNumber(payload.orderId);

  if (forCustomer) {
    return `
Ciao ${payload.customerName}!

Dziękujemy za zamówienie w ${restaurant.name}.
Numer zamówienia: ${orderNo}

${payload.deliveryType === "delivery" ? "Dostawa pod adres:" : "Odbiór osobisty:"}
${payload.deliveryType === "delivery" && payload.address ? payload.address : "ul. Warszawska 42, Mińsk Mazowiecki"}

Twoje pozycje:
${lines}

Razem: ${formatPrice(payload.totalGrosze)}

W razie pytań: ${restaurant.phone} lub ${restaurant.email}

Grazie mille!
${restaurant.name}
`.trim();
  }

  return `
Nowe opłacone zamówienie — #${orderNo}

Klient: ${payload.customerName}
E-mail: ${payload.customerEmail}
Telefon: ${payload.customerPhone}
Typ: ${payload.deliveryType === "delivery" ? "Dostawa" : "Odbiór osobisty"}
${payload.address ? `Adres: ${payload.address}` : ""}
${payload.notes ? `Uwagi: ${payload.notes}` : ""}

Pozycje:
${lines}

Razem: ${formatPrice(payload.totalGrosze)}
`.trim();
}

async function sendEmail(params: {
  to: string | string[];
  subject: string;
  text: string;
}): Promise<{ id?: string }> {
  const resend = getResendClient();
  if (!resend) {
    console.log("[email:brak RESEND_API_KEY]", {
      to: params.to,
      subject: params.subject,
      preview: params.text.slice(0, 200),
    });
    throw new Error(
      "Brak RESEND_API_KEY w .env — dodaj klucz z resend.com (patrz README)",
    );
  }

  const { data, error } = await resend.emails.send({
    from: emailFrom(),
    to: Array.isArray(params.to) ? params.to : [params.to],
    subject: params.subject,
    text: params.text,
  });

  if (error) {
    console.error("[email:error]", { to: params.to, error });
    throw new Error(error.message ?? "Nie udało się wysłać e-maila");
  }

  console.log("[email:sent]", { to: params.to, id: data?.id });
  return { id: data?.id };
}

export async function sendOrderNotification(
  payload: OrderEmailPayload,
): Promise<void> {
  const orderNo = formatOrderNumber(payload.orderId);
  const toRestaurant = restaurantInbox();
  const customerBody = buildOrderBody(payload, true);

  await sendEmail({
    to: toRestaurant,
    subject: `[Bella Notte] Nowe zamówienie #${orderNo}`,
    text: buildOrderBody(payload, false),
  });

  try {
    await sendEmail({
      to: payload.customerEmail,
      subject: `${restaurant.name} — potwierdzenie zamówienia #${orderNo}`,
      text: customerBody,
    });
  } catch (customerErr) {
    console.error(
      `[email] Potwierdzenie NIE wysłane do klienta (${payload.customerEmail}):`,
      customerErr,
    );

    // Darmowy Resend (onboarding@resend.dev) — tylko na adres konta. Kopia do restauracji.
    await sendEmail({
      to: toRestaurant,
      subject: `[Bella Notte] Potwierdzenie dla klienta #${orderNo} (kopia — Resend demo)`,
      text: `Nie udało się dostarczyć maila na: ${payload.customerEmail}
(prawdopodobnie limit darmowego Resend — dozwolony jest głównie Twój adres konta).

--- Treść potwierdzenia dla klienta ---

${customerBody}`,
    });
  }
}

/** Test wysyłki — używane przez /api/email/test */
export async function sendTestEmail(to?: string): Promise<{ id?: string }> {
  const recipient = to ?? restaurantInbox();
  return sendEmail({
    to: recipient,
    subject: "[Bella Notte] Test powiadomień e-mail",
    text: `To jest testowa wiadomość z ${restaurant.name}.

Jeśli ją widzisz, Resend działa poprawnie.
Czas: ${new Date().toLocaleString("pl-PL")}`,
  });
}
