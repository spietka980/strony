import crypto from "crypto";

const SANDBOX_URL = "https://sandbox.przelewy24.pl";
const PROD_URL = "https://secure.przelewy24.pl";

function baseUrl(): string {
  return process.env.P24_SANDBOX === "true" ? SANDBOX_URL : PROD_URL;
}

function crcKey(): string {
  return process.env.P24_CRC ?? "";
}

export function signRegister(params: {
  sessionId: string;
  merchantId: number;
  amount: number;
  currency: string;
  crc: string;
}): string {
  const payload = JSON.stringify({
    sessionId: params.sessionId,
    merchantId: params.merchantId,
    amount: params.amount,
    currency: params.currency,
    crc: params.crc,
  });
  return crypto.createHash("sha384").update(payload).digest("hex");
}

export function signVerify(params: {
  sessionId: string;
  orderId: number;
  amount: number;
  currency: string;
  crc: string;
}): string {
  const payload = JSON.stringify({
    sessionId: params.sessionId,
    orderId: params.orderId,
    amount: params.amount,
    currency: params.currency,
    crc: params.crc,
  });
  return crypto.createHash("sha384").update(payload).digest("hex");
}

export type RegisterTransactionResult = {
  token: string;
  redirectUrl: string;
};

export async function registerTransaction(input: {
  sessionId: string;
  amountGrosze: number;
  description: string;
  email: string;
  client: string;
  returnUrl: string;
  statusUrl: string;
}): Promise<RegisterTransactionResult> {
  if (process.env.P24_MOCK === "true") {
    // Względny URL — przeglądarka zostaje na tym samym hoście co strona kasy
    // (unikamy literówek w NEXT_PUBLIC_APP_URL i różnic host / nagłówków).
    return {
      token: "mock",
      redirectUrl: `/api/payments/mock?sessionId=${encodeURIComponent(input.sessionId)}`,
    };
  }

  const merchantId = Number(process.env.P24_MERCHANT_ID);
  const posId = Number(process.env.P24_POS_ID ?? process.env.P24_MERCHANT_ID);
  const apiKey = process.env.P24_API_KEY ?? "";
  const crc = crcKey();

  if (!merchantId || !crc || !apiKey) {
    throw new Error("Brak konfiguracji Przelewy24 (P24_MERCHANT_ID, P24_CRC, P24_API_KEY)");
  }

  const sign = signRegister({
    sessionId: input.sessionId,
    merchantId,
    amount: input.amountGrosze,
    currency: "PLN",
    crc,
  });

  const body = {
    merchantId,
    posId,
    sessionId: input.sessionId,
    amount: input.amountGrosze,
    currency: "PLN",
    description: input.description,
    email: input.email,
    client: input.client,
    country: "PL",
    language: "pl",
    urlReturn: input.returnUrl,
    urlStatus: input.statusUrl,
    sign,
  };

  const auth = Buffer.from(`${posId}:${apiKey}`).toString("base64");
  const res = await fetch(`${baseUrl()}/api/v1/transaction/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Basic ${auth}`,
    },
    body: JSON.stringify(body),
  });

  const data = (await res.json()) as {
    data?: { token?: string };
    error?: string;
  };

  if (!res.ok || !data.data?.token) {
    throw new Error(data.error ?? "Nie udało się zarejestrować płatności P24");
  }

  return {
    token: data.data.token,
    redirectUrl: `${baseUrl()}/trnRequest/${data.data.token}`,
  };
}

export async function verifyTransaction(input: {
  sessionId: string;
  orderId: number;
  amountGrosze: number;
}): Promise<boolean> {
  if (process.env.P24_MOCK === "true") return true;

  const merchantId = Number(process.env.P24_MERCHANT_ID);
  const posId = Number(process.env.P24_POS_ID ?? process.env.P24_MERCHANT_ID);
  const apiKey = process.env.P24_API_KEY ?? "";
  const crc = crcKey();

  const sign = signVerify({
    sessionId: input.sessionId,
    orderId: input.orderId,
    amount: input.amountGrosze,
    currency: "PLN",
    crc,
  });

  const body = {
    merchantId,
    posId,
    sessionId: input.sessionId,
    amount: input.amountGrosze,
    currency: "PLN",
    orderId: input.orderId,
    sign,
  };

  const auth = Buffer.from(`${posId}:${apiKey}`).toString("base64");
  const res = await fetch(`${baseUrl()}/api/v1/transaction/verify`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Basic ${auth}`,
    },
    body: JSON.stringify(body),
  });

  const data = (await res.json()) as { data?: { status?: string } };
  return res.ok && data.data?.status === "success";
}
