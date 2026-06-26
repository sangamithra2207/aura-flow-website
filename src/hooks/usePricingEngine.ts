"use client";

import { useRef } from "react";
import { CurrencyKey } from "../types/pricing";
import { computePrice } from "../utilities/pricing";
import { PRICING_CONFIG } from "../data/pricing";

export function usePricingEngine() {
  const isAnnualRef = useRef<boolean>(false);
  const currencyRef = useRef<CurrencyKey>("USD");

  const getPrice = (plan: "starter" | "pro" | "enterprise") => {
    const basePriceUSD = PRICING_CONFIG.basePrices[plan];
    return computePrice(basePriceUSD, currencyRef.current, isAnnualRef.current);
  };

  const getPeriodLabel = () => {
    return isAnnualRef.current ? "/mo, billed annually" : "/mo";
  };

  return {
    isAnnualRef,
    currencyRef,
    getPrice,
    getPeriodLabel,
  };
}
export default usePricingEngine;
