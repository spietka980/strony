import { appConfig } from "./config";

export function formatPrice(grosze: number): string {
  return new Intl.NumberFormat(appConfig.locale, {
    style: "currency",
    currency: appConfig.currency,
  }).format(grosze / 100);
}

export function formatOrderNumber(id: string): string {
  return id.slice(-8).toUpperCase();
}
