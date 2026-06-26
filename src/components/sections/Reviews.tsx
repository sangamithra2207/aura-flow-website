"use client";

import { REVIEWS } from "../../data/reviews";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { cn } from "../../utilities/cn";

export function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-white border-b border-zinc-200/50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <Badge className="mb-4 bg-indigo-50 border-indigo-100 text-indigo-700">Success Stories</Badge>
          <h2 className="text-3xl font-extrabold font-mono tracking-tight text-zinc-900 sm:text-4xl">
            Loved by operations teams.
          </h2>
          <p className="mt-4 text-zinc-500 font-sans text-sm md:text-base leading-relaxed">
            See how scaling operations build and verify their automation pipelines with AuraFlow.
          </p>
        </div>

        {/* Reviews Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {REVIEWS.map((review) => (
            <Card
              key={review.id}
              hoverEffect
              className="flex flex-col justify-between bg-zinc-50/50 border border-zinc-150 rounded-2xl p-6 md:p-8"
            >
              <div className="flex flex-col gap-6">
                {/* Rating Stars */}
                <div className="flex gap-1 text-amber-400">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Testimonial text */}
                <p className="text-zinc-600 text-xs md:text-sm font-sans leading-relaxed italic">
                  &ldquo;{review.content}&rdquo;
                </p>
              </div>

              {/* Reviewer Meta */}
              <div className="flex items-center gap-3.5 mt-8 pt-6 border-t border-zinc-200/50">
                {/* Clean initials avatar */}
                <div
                  className={cn(
                    "w-9 h-9 rounded-full bg-gradient-to-br flex items-center justify-center text-white font-mono text-xs font-bold shadow-sm shrink-0",
                    review.avatarBg
                  )}
                >
                  {review.avatarInitials}
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-zinc-800 font-sans tracking-tight leading-none mb-1">
                    {review.name}
                  </span>
                  <span className="text-[10px] text-zinc-400 font-sans font-medium">
                    {review.role}, <span className="text-indigo-600 font-bold">{review.company}</span>
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Reviews;
