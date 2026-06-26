"use client";

import { useState, useEffect, useRef } from "react";
import { useScrollSpy } from "../hooks/useScrollSpy";
import { Button } from "../components/ui/Button";
import { cn } from "../utilities/cn";

interface NavItem {
  label: string;
  href: string;
  id: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Pipeline", href: "#showcase", id: "showcase" },
  { label: "Features", href: "#features", id: "features" },
  { label: "Pricing", href: "#pricing", id: "pricing" },
  { label: "Reviews", href: "#reviews", id: "reviews" },
  { label: "FAQ", href: "#faq", id: "faq" },
];

export function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // Scroll Spy to highlight active link
  const activeSectionId = useScrollSpy(NAV_ITEMS.map((item) => item.id));

  // Detect scroll to trigger glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Handle keyboard interaction (Close on Escape)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMenuOpen) {
        setIsMenuOpen(false);
        hamburgerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const navHeight = 72; // height of navbar
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - navHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        isScrolled
          ? "bg-white/80 backdrop-blur-md border-zinc-200/50 py-3 shadow-[0_2px_20px_rgba(0,0,0,0.02)]"
          : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, "#hero")}
          className="flex items-center gap-2 group focus-visible:outline-2 focus-visible:outline-indigo-600 focus-visible:outline-offset-4 rounded-md"
        >
          <span className="h-9 w-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-mono font-bold text-lg shadow-sm shadow-indigo-200 group-hover:scale-105 transition-transform duration-200">
            A
          </span>
          <span className="font-sans font-bold text-lg tracking-tight text-zinc-900 group-hover:text-indigo-600 transition-colors duration-200">
            Aura<span className="text-indigo-600 font-mono font-medium">Flow</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center gap-1 bg-zinc-100/60 border border-zinc-200/30 px-2 py-1 rounded-full backdrop-blur-sm">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSectionId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-indigo-600",
                      isActive
                        ? "bg-white text-indigo-600 shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
                        : "text-zinc-600 hover:text-zinc-950"
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden md:block">
          <Button href="#cta" variant="primary" size="sm">
            Get Started
          </Button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          ref={hamburgerRef}
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label="Toggle main menu"
          className="md:hidden flex items-center justify-center p-2 rounded-lg text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-indigo-600"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            {isMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      <div
        id="mobile-menu"
        ref={mobileMenuRef}
        className={cn(
          "fixed inset-x-0 top-[60px] bottom-0 bg-white/95 backdrop-blur-md z-40 md:hidden flex flex-col px-8 py-12 transition-transform duration-350 ease-out origin-top border-t border-zinc-100",
          isMenuOpen ? "transform scale-y-100 opacity-100" : "transform scale-y-0 opacity-0 pointer-events-none"
        )}
      >
        <nav aria-label="Mobile main navigation" className="flex-1">
          <ul className="flex flex-col gap-6">
            {NAV_ITEMS.map((item, index) => {
              const isActive = activeSectionId === item.id;
              return (
                <li
                  key={item.id}
                  style={{
                    transitionDelay: isMenuOpen ? `${index * 50}ms` : "0ms",
                  }}
                  className={cn(
                    "transition-all duration-300 transform",
                    isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                  )}
                >
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "text-xl font-bold tracking-tight py-2 block border-b border-transparent focus-visible:outline-2 focus-visible:outline-indigo-600",
                      isActive ? "text-indigo-600 border-indigo-100" : "text-zinc-800"
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <div
          className={cn(
            "mt-auto pt-8 border-t border-zinc-100 transition-all duration-300 delay-250 transform",
            isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          )}
        >
          <a href="#cta" onClick={(e) => handleLinkClick(e, "#cta")}>
            <Button variant="primary" fullWidth size="lg">
              Start Free Trial
            </Button>
          </a>
        </div>
      </div>
    </header>
  );
}
export default NavBar;
