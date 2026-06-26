import { PRICING_CONFIG } from "../data/pricing";
import { CurrencyKey } from "../types/pricing";

export function computePrice(
  basePriceUSD: number,
  currency: CurrencyKey,
  isAnnual: boolean
): string {
  const config = PRICING_CONFIG.currencies[currency];
  const multiplier = isAnnual ? PRICING_CONFIG.annualMultiplier : 1.00;
  const rawPrice = basePriceUSD * config.tariff * multiplier;
  
  return new Intl.NumberFormat(config.locale, {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(rawPrice);
}
