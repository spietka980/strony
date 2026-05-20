import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "bella_admin";
export const ADMIN_MAX_AGE_SEC = 60 * 60 * 24 * 7;

function adminSecret(): string | null {
  const p = process.env.ADMIN_PASSWORD?.trim();
  return p || null;
}

export function isAdminConfigured(): boolean {
  return !!adminSecret();
}

export function verifyAdminPassword(password: string): boolean {
  const secret = adminSecret();
  if (!secret) return false;
  const expected = Buffer.from(secret, "utf8");
  const actual = Buffer.from(password, "utf8");
  if (expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

export function createAdminCookieValue(): string | null {
  const secret = adminSecret();
  if (!secret) return null;
  const exp = Date.now() + ADMIN_MAX_AGE_SEC * 1000;
  const expStr = String(exp);
  const sig = crypto.createHmac("sha256", secret).update(expStr).digest("hex");
  return `${expStr}.${sig}`;
}

export function verifyAdminCookieValue(value: string | undefined | null): boolean {
  if (!value) return false;
  const secret = adminSecret();
  if (!secret) return false;
  const [expStr, sig] = value.split(".");
  if (!expStr || !sig) return false;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < Date.now()) return false;
  const expected = crypto.createHmac("sha256", secret).update(expStr).digest("hex");
  try {
    return crypto.timingSafeEqual(Buffer.from(sig, "hex"), Buffer.from(expected, "hex"));
  } catch {
    return false;
  }
}

export async function getAdminSession(): Promise<boolean> {
  const store = await cookies();
  return verifyAdminCookieValue(store.get(ADMIN_COOKIE)?.value);
}
