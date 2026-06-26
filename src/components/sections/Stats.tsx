"use client";

import { useEffect, useRef } from "react";
import { STATS, StatItem } from "../../data/stats";
import { Card } from "../ui/Card";
import { cn } from "../../utilities/cn";

function StatIcon({ name, className }: { name: string; className?: string }) {
  const baseClass = cn("w-5 h-5", className);
  switch (name) {
    case "users":
      return (
        <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      );
    case "activity":
      return (
        <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      );
    case "cpu":
      return (
        <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      );
    case "clock":
      return (
        <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    default:
      return null;
  }
}

function StatCard({ item }: { item: StatItem }) {
  const numberRef = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animatedRef.current) {
            animatedRef.current = true;
            animateCount();
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(el);

    const animateCount = () => {
      const startTime = performance.now();
      const duration = 1200; // ms

      const step = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const easeProgress = progress * (2 - progress); // easeOutQuad
        const val = easeProgress * item.targetValue;
        
        if (numberRef.current) {
          // Format with commas for large numbers like hours
          if (item.decimals === 0) {
            numberRef.current.textContent = Math.floor(val).toLocaleString();
          } else {
            numberRef.current.textContent = val.toFixed(item.decimals);
          }
        }

        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };

      requestAnimationFrame(step);
    };

    return () => {
      observer.disconnect();
    };
  }, [item]);

  return (
    <div ref={cardRef} className="w-full">
      <Card hoverEffect className="flex flex-col items-start gap-4 bg-white border border-zinc-150 rounded-2xl p-6 md:p-8 shadow-sm">
        <div className="h-10 w-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
          <StatIcon name={item.iconName} />
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-3xl md:text-4xl font-bold font-mono tracking-tight text-zinc-900 flex items-center">
            {item.prefix}
            <span ref={numberRef}>0</span>
            {item.suffix}
          </span>
          <span className="text-sm font-semibold text-zinc-700 font-sans tracking-wide">
            {item.label}
          </span>
          <p className="text-xs text-zinc-400 font-sans leading-relaxed">
            {item.description}
          </p>
        </div>
      </Card>
    </div>
  );
}

export function Stats() {
  return (
    <section id="stats" className="py-20 bg-white border-b border-zinc-200/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-indigo-600 font-mono mb-3">
            Scale and Trust
          </h2>
          <p className="text-3xl font-extrabold font-mono tracking-tight text-zinc-900 sm:text-4xl">
            Powering enterprise automation.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat) => (
            <StatCard key={stat.id} item={stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
export default Stats;
