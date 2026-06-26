"use client";

import { useEffect, useRef } from "react";
import { usePricingEngine } from "../../hooks/usePricingEngine";
import { CurrencyKey } from "../../types/pricing";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { cn } from "../../utilities/cn";

export function Pricing() {
  const { isAnnualRef, currencyRef, getPrice, getPeriodLabel } = usePricingEngine();

  // Price node refs
  const starterPriceRef = useRef<HTMLSpanElement>(null);
  const proPriceRef = useRef<HTMLSpanElement>(null);
  const enterprisePriceRef = useRef<HTMLSpanElement>(null);

  // Billing period label refs
  const starterPeriodRef = useRef<HTMLSpanElement>(null);
  const proPeriodRef = useRef<HTMLSpanElement>(null);
  const enterprisePeriodRef = useRef<HTMLSpanElement>(null);

  // Uncontrolled UI refs to manipulate active classes directly
  const monthlyBtnRef = useRef<HTMLButtonElement>(null);
  const annualBtnRef = useRef<HTMLButtonElement>(null);
  const currencySelectRef = useRef<HTMLSelectElement>(null);

  // Helper to update the displayed prices in the DOM
  const updatePricesDOM = () => {
    const starterVal = getPrice("starter");
    const proVal = getPrice("pro");
    const enterpriseVal = getPrice("enterprise");

    if (starterPriceRef.current) starterPriceRef.current.textContent = starterVal;
    if (proPriceRef.current) proPriceRef.current.textContent = proVal;
    if (enterprisePriceRef.current) enterprisePriceRef.current.textContent = enterpriseVal;

    const periodText = getPeriodLabel();
    if (starterPeriodRef.current) starterPeriodRef.current.textContent = periodText;
    if (proPeriodRef.current) proPeriodRef.current.textContent = periodText;
    if (enterprisePeriodRef.current) enterprisePeriodRef.current.textContent = periodText;
  };

  useEffect(() => {
    // Initial DOM write
    updatePricesDOM();

    // Attach native DOM event listener for Currency Select
    const selectEl = currencySelectRef.current;
    const handleCurrencyChange = (e: Event) => {
      const target = e.target as HTMLSelectElement;
      currencyRef.current = target.value as CurrencyKey;
      updatePricesDOM();
    };

    if (selectEl) {
      selectEl.addEventListener("change", handleCurrencyChange);
    }

    // Attach native DOM event listeners for Billing Buttons
    const mBtn = monthlyBtnRef.current;
    const aBtn = annualBtnRef.current;

    const setBillingState = (annual: boolean) => {
      isAnnualRef.current = annual;

      if (annual) {
        mBtn?.classList.remove("bg-white", "text-zinc-900", "shadow-sm");
        mBtn?.classList.add("text-zinc-500", "hover:text-zinc-800");

        aBtn?.classList.add("bg-white", "text-zinc-900", "shadow-sm");
        aBtn?.classList.remove("text-zinc-500", "hover:text-zinc-800");
      } else {
        mBtn?.classList.add("bg-white", "text-zinc-900", "shadow-sm");
        mBtn?.classList.remove("text-zinc-500", "hover:text-zinc-800");

        aBtn?.classList.remove("bg-white", "text-zinc-900", "shadow-sm");
        aBtn?.classList.add("text-zinc-500", "hover:text-zinc-800");
      }

      updatePricesDOM();
    };

    const handleMClick = () => setBillingState(false);
    const handleAClick = () => setBillingState(true);

    if (mBtn && aBtn) {
      mBtn.addEventListener("click", handleMClick);
      aBtn.addEventListener("click", handleAClick);
    }

    return () => {
      if (selectEl) selectEl.removeEventListener("change", handleCurrencyChange);
      if (mBtn) mBtn.removeEventListener("click", handleMClick);
      if (aBtn) aBtn.removeEventListener("click", handleAClick);
    };
  }, []);

  const features = {
    starter: [
      "Up to 2,000 monthly runs",
      "Standard document extraction",
      "Notion & Slack integrations",
      "24-hour support SLA",
    ],
    pro: [
      "Up to 15,000 monthly runs",
      "Deep semantic database mapping",
      "Salesforce & HubSpot relays",
      "Exception Human-in-the-loop fallback",
      "SOC2 compliance log audit",
      "4-hour support SLA",
    ],
    enterprise: [
      "Unlimited workflow runs",
      "Self-hosted VPC database relays",
      "Custom fine-tuned LLM schemas",
      "Dedicated account engineer",
      "SLA backing with penalty clauses",
      "15-minute response SLA",
    ],
  };

  return (
    <section id="pricing" className="py-24 bg-zinc-50 border-b border-zinc-200/50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge className="mb-4 bg-indigo-50 border-indigo-100 text-indigo-700">Simple Pricing</Badge>
          <h2 className="text-3xl font-extrabold font-mono tracking-tight text-zinc-900 sm:text-4xl">
            Flexible Plan Configurator.
          </h2>
          <p className="mt-4 text-zinc-500 font-sans text-sm md:text-base leading-relaxed">
            Select your target currency and billing frequency. Updates reflect instantly with zero layout reflow.
          </p>
        </div>

        {/* Controls: Billing Toggle & Currency Select (Zero State Parent Rendering) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          {/* Uncontrolled Billing Toggle */}
          <div className="inline-flex items-center gap-3 bg-zinc-150 p-1 rounded-xl border border-zinc-200/50 shadow-inner">
            <button
              ref={monthlyBtnRef}
              type="button"
              className="px-4 py-2 text-xs md:text-sm font-semibold rounded-lg transition-all duration-200 cursor-pointer select-none bg-white text-zinc-900 shadow-sm"
            >
              Monthly
            </button>
            <button
              ref={annualBtnRef}
              type="button"
              className="relative px-4 py-2 text-xs md:text-sm font-semibold rounded-lg transition-all duration-200 cursor-pointer select-none text-zinc-500 hover:text-zinc-800 flex items-center gap-1.5"
            >
              <span>Annual</span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-700 border border-indigo-200/30">
                -20%
              </span>
            </button>
          </div>

          {/* Uncontrolled Currency Selection */}
          <div className="relative">
            <select
              ref={currencySelectRef}
              defaultValue="USD"
              aria-label="Select currency"
              className="appearance-none pl-4 pr-10 py-2 bg-white border border-zinc-200 rounded-xl text-xs md:text-sm font-semibold text-zinc-700 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 cursor-pointer"
            >
              <option value="USD">USD ($)</option>
              <option value="INR">INR (₹)</option>
              <option value="EUR">EUR (€)</option>
            </select>
            {/* Custom chevron indicator */}
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-zinc-400">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          
          {/* Starter Plan */}
          <Card className="flex flex-col justify-between bg-white border border-zinc-150 rounded-2xl p-8">
            <div>
              <h3 className="text-lg font-bold text-zinc-900 font-sans tracking-tight mb-2">Starter</h3>
              <p className="text-xs text-zinc-400 font-sans leading-relaxed mb-6">
                For solo operations teams and growing startups.
              </p>
              <div className="flex items-baseline gap-1 mb-8">
                <span ref={starterPriceRef} className="text-4xl font-extrabold font-mono tracking-tight text-zinc-900">
                  {/* Initial DOM write placeholder */}
                </span>
                <span ref={starterPeriodRef} className="text-xs font-semibold text-zinc-400">
                  /mo
                </span>
              </div>
              <ul className="space-y-4 mb-8">
                {features.starter.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-zinc-600 font-sans">
                    <svg className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Button variant="outline" fullWidth size="md">
              Start Starter Trial
            </Button>
          </Card>

          {/* Pro Plan (Highlighted Card) */}
          <Card className="relative flex flex-col justify-between bg-white border-2 border-indigo-600 rounded-2xl p-8 shadow-[0_12px_40px_rgba(99,102,241,0.06)]">
            <div className="absolute -top-3.5 right-6">
              <Badge className="bg-indigo-600 text-white border-indigo-600 shadow-sm text-[10px] uppercase font-mono font-bold">
                Most Popular
              </Badge>
            </div>
            <div>
              <h3 className="text-lg font-bold text-zinc-900 font-sans tracking-tight mb-2">Professional</h3>
              <p className="text-xs text-zinc-400 font-sans leading-relaxed mb-6">
                Our recommended tier for scaled workflows and safety logic.
              </p>
              <div className="flex items-baseline gap-1 mb-8">
                <span ref={proPriceRef} className="text-4xl font-extrabold font-mono tracking-tight text-zinc-900">
                  {/* Initial DOM write placeholder */}
                </span>
                <span ref={proPeriodRef} className="text-xs font-semibold text-zinc-400">
                  /mo
                </span>
              </div>
              <ul className="space-y-4 mb-8">
                {features.pro.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-zinc-600 font-sans">
                    <svg className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Button variant="primary" fullWidth size="md">
              Get Professional Now
            </Button>
          </Card>

          {/* Enterprise Plan */}
          <Card className="flex flex-col justify-between bg-white border border-zinc-150 rounded-2xl p-8">
            <div>
              <h3 className="text-lg font-bold text-zinc-900 font-sans tracking-tight mb-2">Enterprise</h3>
              <p className="text-xs text-zinc-400 font-sans leading-relaxed mb-6">
                Custom VPC relays and dedicated SLAs for large scale.
              </p>
              <div className="flex items-baseline gap-1 mb-8">
                <span ref={enterprisePriceRef} className="text-4xl font-extrabold font-mono tracking-tight text-zinc-900">
                  {/* Initial DOM write placeholder */}
                </span>
                <span ref={enterprisePeriodRef} className="text-xs font-semibold text-zinc-400">
                  /mo
                </span>
              </div>
              <ul className="space-y-4 mb-8">
                {features.enterprise.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-zinc-600 font-sans">
                    <svg className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Button variant="secondary" fullWidth size="md">
              Contact Sales
            </Button>
          </Card>

        </div>
      </div>
    </section>
  );
}
export default Pricing;
