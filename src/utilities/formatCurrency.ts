import { CurrencyKey } from "../types/pricing";
import { PRICING_CONFIG } from "../data/pricing";

export function formatCurrency(value: number, currency: CurrencyKey): string {
  const config = PRICING_CONFIG.currencies[currency];
  return new Intl.NumberFormat(config.locale, {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value);
}
