export const deliveryConfig = {
  minOrderPln: 45,
  deliveryFeePln: 12,
  freeDeliveryFromPln: 120,
  allowedPostalCodes: ["05-300", "05-303", "05-304", "08-110"],
  estimatedMinutes: "45–75",
} as const;

export const appConfig = {
  currency: "PLN",
  locale: "pl-PL",
} as const;

export function isPostalCodeAllowed(code: string): boolean {
  const normalized = code.trim().replace(/\s/g, "");
  const withDash = normalized.length === 5 && !normalized.includes("-")
    ? `${normalized.slice(0, 2)}-${normalized.slice(2)}`
    : normalized;
  return deliveryConfig.allowedPostalCodes.some((c) => {
    const allowed = c.replace(/\s/g, "");
    return (
      withDash === allowed ||
      withDash.startsWith(allowed) ||
      normalized.startsWith(allowed)
    );
  });
}

export function calcDeliveryFee(subtotalPln: number): number {
  if (subtotalPln >= deliveryConfig.freeDeliveryFromPln) return 0;
  return deliveryConfig.deliveryFeePln;
}

export function plnToGrosze(pln: number): number {
  return Math.round(pln * 100);
}

export function groszeToPln(grosze: number): string {
  return (grosze / 100).toFixed(2).replace(".", ",");
}
