export type CurrencyKey = "USD" | "INR" | "EUR";
export type PlanKey = "starter" | "pro" | "enterprise";

export interface CurrencyConfig {
  symbol: string;
  tariff: number;
  locale: string;
}

export interface PricingConfig {
  basePrices: Record<PlanKey, number>;
  currencies: Record<CurrencyKey, CurrencyConfig>;
  annualMultiplier: number;
}
