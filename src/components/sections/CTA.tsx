"use client";

import { useState } from "react";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";

export function CTA() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setEmail("");
    }, 1000);
  };

  return (
    <section id="cta" className="py-24 bg-white relative overflow-hidden">
      {/* Background soft blur orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-indigo-50/40 blur-3xl opacity-60"></div>
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <Card className="bg-gradient-to-tr from-white to-zinc-50 border border-zinc-200/80 p-8 md:p-16 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.02)] text-center flex flex-col items-center">
          
          <Badge className="mb-6 bg-indigo-50 border-indigo-100 text-indigo-700">Get Started</Badge>
          
          <h2 className="text-3xl md:text-5xl font-extrabold font-mono tracking-tight text-zinc-900 leading-tight mb-4 max-w-2xl">
            Orchestrate your data flows today.
          </h2>
          
          <p className="text-sm md:text-base text-zinc-500 font-sans leading-relaxed mb-10 max-w-xl">
            Join thousands of teams automating their pipelines. Get 2,000 monthly execution runs free. No credit card required.
          </p>

          {success ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center max-w-md w-full animate-fade-in">
              <svg className="w-8 h-8 text-emerald-600 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-sm font-bold text-zinc-900 font-sans tracking-tight mb-1">
                Account initialization email sent!
              </h3>
              <p className="text-xs text-zinc-500 leading-relaxed font-sans">
                Please check your inbox to complete your workspace setup.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3 w-full max-w-md"
            >
              <div className="flex-1 text-left">
                <Input
                  type="email"
                  placeholder="name@company.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  label="Work Email Address"
                  disabled={loading}
                />
              </div>
              <Button type="submit" variant="primary" size="lg" disabled={loading} className="shrink-0">
                {loading ? "Initializing..." : "Create Free Workspace"}
              </Button>
            </form>
          )}

          <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-zinc-400 font-sans">
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              No credit card required
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              14-day fully featured trial
            </span>
          </div>

        </Card>
      </div>
    </section>
  );
}
export default CTA;
