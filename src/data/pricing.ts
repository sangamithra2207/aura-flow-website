import { PricingConfig } from "../types/pricing";

export const PRICING_CONFIG: PricingConfig = {
  basePrices: {
    starter: 29,
    pro: 79,
    enterprise: 199,
  },
  currencies: {
    USD: { symbol: "$", tariff: 1.00, locale: "en-US" },
    INR: { symbol: "₹", tariff: 83.50, locale: "en-IN" },
    EUR: { symbol: "€", tariff: 0.92, locale: "de-DE" },
  },
  annualMultiplier: 0.80,
};
