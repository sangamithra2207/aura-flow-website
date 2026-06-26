"use client";

import { useEffect, useRef, useState } from "react";
import { FEATURES } from "../../data/features";
import { useBreakpoint } from "../../hooks/useBreakpoint";
import { Badge } from "../ui/Badge";
import { cn } from "../../utilities/cn";

function FeatureIcon({ name, className }: { name: string; className?: string }) {
  const baseClass = cn("w-6 h-6", className);
  switch (name) {
    case "database":
      return (
        <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
        </svg>
      );
    case "git-branch":
      return (
        <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7a3 3 0 100-6 3 3 0 000 6zM8 7v7a4 4 0 004 4h4a3 3 0 100-6 3 3 0 000 6zM8 11h4" />
        </svg>
      );
    case "cpu":
      return (
        <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      );
    case "users":
      return (
        <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      );
    case "refresh-cw":
      return (
        <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 8H17" />
        </svg>
      );
    case "shield":
      return (
        <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      );
    default:
      return null;
  }
}

export function Features() {
  const { isMobile } = useBreakpoint();
  const activeRef = useRef<number>(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // State for Mobile Accordion, initialized with current active index in ref
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number>(0);

  // Sync index from activeRef when switching from desktop -> mobile
  useEffect(() => {
    setMobileOpenIndex(activeRef.current);
    
    // If layout is desktop, manually re-apply active classes on the DOM node to match the ref
    if (!isMobile) {
      FEATURES.forEach((_, idx) => {
        const el = cardRefs.current[idx];
        if (!el) return;
        if (idx === activeRef.current) {
          el.classList.remove("border-zinc-200/80");
          el.classList.add("border-indigo-500", "scale-[1.02]", "shadow-[0_4px_20px_rgba(99,102,241,0.06)]", "bg-indigo-50/5");
        } else {
          el.classList.add("border-zinc-200/80");
          el.classList.remove("border-indigo-500", "scale-[1.02]", "shadow-[0_4px_20px_rgba(99,102,241,0.06)]", "bg-indigo-50/5");
        }
      });
    }
  }, [isMobile]);

  // Desktop Hover Handler using Direct DOM manipulation to avoid state re-renders
  const handleDesktopHover = (index: number) => {
    if (activeRef.current === index) return;

    const oldIndex = activeRef.current;
    activeRef.current = index;

    // Reset previous active card styles
    const prevEl = cardRefs.current[oldIndex];
    if (prevEl) {
      prevEl.classList.add("border-zinc-200/80");
      prevEl.classList.remove("border-indigo-500", "scale-[1.02]", "shadow-[0_4px_20px_rgba(99,102,241,0.06)]", "bg-indigo-50/5");
    }

    // Apply styles to newly active card
    const nextEl = cardRefs.current[index];
    if (nextEl) {
      nextEl.classList.remove("border-zinc-200/80");
      nextEl.classList.add("border-indigo-500", "scale-[1.02]", "shadow-[0_4px_20px_rgba(99,102,241,0.06)]", "bg-indigo-50/5");
    }
  };

  const handleAccordionHeaderClick = (index: number) => {
    setMobileOpenIndex(index);
    activeRef.current = index; // also sync back to ref in case they rotate/resize to desktop
  };

  return (
    <section id="features" className="py-24 bg-white border-b border-zinc-200/50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <Badge className="mb-4 bg-indigo-50 border-indigo-100 text-indigo-700">Platform Features</Badge>
          <h2 className="text-3xl font-extrabold font-mono tracking-tight text-zinc-900 sm:text-4xl">
            Intelligent Bento Engine.
          </h2>
          <p className="mt-4 text-zinc-500 font-sans text-sm md:text-base leading-relaxed">
            Discover how AuraFlow parses semantic datasets, builds visual pipelines, and automates processes.
          </p>
        </div>

        {/* Conditional Layouts based on isMobile */}
        {isMobile ? (
          /* Mobile Layout: Accordion */
          <div className="space-y-3 max-w-xl mx-auto">
            {FEATURES.map((feature, index) => {
              const isOpen = mobileOpenIndex === index;
              return (
                <div
                  key={feature.id}
                  className={cn(
                    "border rounded-xl transition-all duration-300 overflow-hidden bg-white",
                    isOpen ? "border-indigo-500 shadow-sm" : "border-zinc-200"
                  )}
                >
                  {/* Header Button */}
                  <button
                    onClick={() => handleAccordionHeaderClick(index)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 flex items-center justify-between text-left focus:outline-none"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "w-9 h-9 rounded-lg flex items-center justify-center transition-colors",
                          isOpen ? "bg-indigo-50 text-indigo-600 border border-indigo-100" : "bg-zinc-100 text-zinc-500"
                        )}
                      >
                        <FeatureIcon name={feature.iconName} />
                      </div>
                      <span className="font-bold text-zinc-800 text-sm font-sans">
                        {feature.title}
                      </span>
                    </div>
                    <svg
                      className={cn(
                        "w-5 h-5 text-zinc-400 transition-transform duration-300",
                        isOpen && "transform rotate-180 text-indigo-500"
                      )}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {/* Body Wrapper with CSS max-height transition */}
                  <div
                    style={{
                      maxHeight: isOpen ? "200px" : "0px",
                    }}
                    className="transition-all duration-[350ms] ease-in-out overflow-hidden"
                  >
                    <div className="px-5 pb-5 pt-1 text-xs text-zinc-500 leading-relaxed font-sans border-t border-zinc-50">
                      {feature.longDescription}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Desktop Layout: Asymmetric Bento Grid */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto min-h-[480px]">
            {FEATURES.map((feature, index) => {
              const isInitiallyActive = index === activeRef.current;
              return (
                <div
                  key={feature.id}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  onMouseEnter={() => handleDesktopHover(index)}
                  className={cn(
                    "border rounded-2xl p-8 bg-white flex flex-col justify-between transition-all duration-300 cursor-default select-none",
                    feature.desktopGridSpan,
                    isInitiallyActive
                      ? "border-indigo-500 scale-[1.02] shadow-[0_4px_20px_rgba(99,102,241,0.06)] bg-indigo-50/5"
                      : "border-zinc-200/80"
                  )}
                >
                  <div className="flex flex-col gap-5">
                    {/* Icon */}
                    <div
                      className={cn(
                        "w-11 h-11 rounded-xl flex items-center justify-center transition-colors shadow-sm",
                        isInitiallyActive
                          ? "bg-indigo-600 text-white"
                          : "bg-indigo-50 text-indigo-600 border border-indigo-100"
                      )}
                    >
                      <FeatureIcon name={feature.iconName} />
                    </div>
                    {/* Typography */}
                    <div className="flex flex-col gap-2">
                      <h3 className="text-base font-bold text-zinc-900 font-sans tracking-tight">
                        {feature.title}
                      </h3>
                      <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>

                  {/* Expanded Detail Panel */}
                  <div className="mt-8 pt-4 border-t border-zinc-100 text-xs text-zinc-500 leading-relaxed font-sans">
                    {feature.longDescription}
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
}
export default Features;
