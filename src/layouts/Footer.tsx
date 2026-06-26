"use client";

import { Button } from "../components/ui/Button";

export function Footer() {
  const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Thank you for subscribing!");
  };

  return (
    <footer className="bg-zinc-50 border-t border-zinc-200/60 py-16 md:py-24 font-sans text-zinc-600">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
        
        {/* Logo and Tagline */}
        <div className="lg:col-span-2 flex flex-col gap-5">
          <a href="#hero" className="flex items-center gap-2 self-start rounded-md">
            <span className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-mono font-bold text-base shadow-sm">
              A
            </span>
            <span className="font-sans font-bold text-base tracking-tight text-zinc-900">
              Aura<span className="text-indigo-600 font-mono font-medium">Flow</span>
            </span>
          </a>
          <p className="text-sm max-w-sm leading-relaxed text-zinc-500">
            AuraFlow is the enterprise-grade AI data automation canvas that connects and automates business pipelines with zero friction. Built for modern ops, compliance, and product teams.
          </p>
          <div className="flex gap-4 text-zinc-400 mt-2">
            {/* Social icons can go here */}
          </div>
        </div>

        {/* Links Column 1: Product */}
        <div>
          <h3 className="text-zinc-900 font-semibold text-sm tracking-wider uppercase mb-4 font-mono">Product</h3>
          <ul className="flex flex-col gap-3 text-sm">
            <li><a href="#showcase" className="hover:text-indigo-600 transition-colors">Pipeline Design</a></li>
            <li><a href="#features" className="hover:text-indigo-600 transition-colors">Bento Features</a></li>
            <li><a href="#pricing" className="hover:text-indigo-600 transition-colors">Pricing Plans</a></li>
            <li><a href="#reviews" className="hover:text-indigo-600 transition-colors">Success Stories</a></li>
          </ul>
        </div>

        {/* Links Column 2: Resources */}
        <div>
          <h3 className="text-zinc-900 font-semibold text-sm tracking-wider uppercase mb-4 font-mono">Resources</h3>
          <ul className="flex flex-col gap-3 text-sm">
            <li><a href="#faq" className="hover:text-indigo-600 transition-colors">FAQs</a></li>
            <li><a href="https://nextjs.org/docs" className="hover:text-indigo-600 transition-colors" target="_blank" rel="noreferrer">Developer Docs</a></li>
            <li><a href="#" className="hover:text-indigo-600 transition-colors">System Status</a></li>
            <li><a href="#" className="hover:text-indigo-600 transition-colors">API Reference</a></li>
          </ul>
        </div>

        {/* Links Column 3: Newsletter */}
        <div>
          <h3 className="text-zinc-900 font-semibold text-sm tracking-wider uppercase mb-4 font-mono">Updates</h3>
          <p className="text-xs text-zinc-500 mb-3 leading-relaxed">
            Subscribe to our bi-weekly product changelog. No spam.
          </p>
          <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-2">
            <input
              type="email"
              placeholder="you@company.com"
              required
              aria-label="Email address for newsletter"
              className="px-3.5 py-2 rounded-lg border border-zinc-200 bg-white text-zinc-900 text-xs shadow-sm transition-all duration-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-200"
            />
            <Button type="submit" variant="secondary" size="sm" className="w-full text-xs">
              Subscribe
            </Button>
          </form>
        </div>

      </div>

      {/* Bottom Legal bar */}
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-zinc-200/50 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
        <div>
          &copy; {new Date().getFullYear()} AuraFlow Inc. All rights reserved. Made for timed hackathon submission.
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-zinc-600 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-zinc-600 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-zinc-600 transition-colors">Security Policy</a>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
