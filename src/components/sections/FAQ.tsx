"use client";

import { useState } from "react";
import { FAQS } from "../../data/faqs";
import { Badge } from "../ui/Badge";
import { cn } from "../../utilities/cn";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="py-24 bg-zinc-50 border-b border-zinc-200/50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <Badge className="mb-4 bg-indigo-50 border-indigo-100 text-indigo-700">FAQ</Badge>
          <h2 className="text-3xl font-extrabold font-mono tracking-tight text-zinc-900 sm:text-4xl">
            Frequently Asked Questions.
          </h2>
          <p className="mt-4 text-zinc-500 font-sans text-sm md:text-base leading-relaxed">
            Have questions about integrations, enterprise security compliance, or tariffs? Find your answers here.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="max-w-2xl mx-auto space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.id}
                className={cn(
                  "border rounded-xl bg-white transition-all duration-300",
                  isOpen ? "border-indigo-500 shadow-sm" : "border-zinc-200"
                )}
              >
                {/* Accordion Trigger */}
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.id}`}
                  className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer focus:outline-none rounded-xl"
                >
                  <span className="font-bold text-zinc-800 text-sm md:text-base font-sans tracking-tight">
                    {faq.question}
                  </span>
                  <svg
                    className={cn(
                      "w-5 h-5 text-zinc-400 shrink-0 transition-transform duration-300 ml-4",
                      isOpen && "transform rotate-180 text-indigo-500"
                    )}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Collapsible Content */}
                <div
                  id={`faq-answer-${faq.id}`}
                  role="region"
                  style={{
                    maxHeight: isOpen ? "200px" : "0px",
                  }}
                  className="transition-all duration-[350ms] ease-in-out overflow-hidden"
                >
                  <div className="px-6 pb-6 pt-1 text-xs md:text-sm text-zinc-500 leading-relaxed font-sans border-t border-zinc-50">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
export default FAQ;
