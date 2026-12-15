"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { USER_PROFILE } from "@/data/portfolioData";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 20;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Work", href: "#work" },
    { name: "Services", href: "#services" },
    { name: "Process", href: "#process" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-3 sm:pt-4 pointer-events-none">
      <div className="max-w-5xl mx-auto pointer-events-auto">
        {/* Floating Pill Container */}
        <div
          className={`rounded-full transition-all duration-300 px-5 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between border shadow-lg ${
            scrolled
              ? "bg-white/90 backdrop-blur-md border-slate-200/90 shadow-slate-900/5"
              : "bg-white/75 backdrop-blur-sm border-slate-200/60 shadow-slate-900/5"
          }`}
        >
          {/* Brand Logo / Name */}
          <a href="#hero" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs shadow-sm group-hover:bg-brand-600 transition-colors">
              UH
            </div>
            <div>
              <span className="font-bold text-slate-900 text-sm tracking-tight block leading-none">
                {USER_PROFILE.name}
              </span>
              <span className="text-[10px] text-brand-600 font-semibold tracking-wider uppercase block mt-0.5">
                AI UGC Creator
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs sm:text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors py-1"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Pill CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#contact"
              className="px-4.5 py-2 rounded-full bg-slate-900 hover:bg-brand-600 text-white font-medium text-xs sm:text-sm transition-all duration-200 shadow-sm flex items-center gap-1.5 hover:scale-105"
            >
              <span>Hire Me</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 rounded-full text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 rounded-3xl bg-white/95 backdrop-blur-md border border-slate-200/90 p-5 space-y-3 shadow-xl animate-in slide-in-from-top-2">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-medium text-slate-800 hover:text-brand-600 py-2 border-b border-slate-100 px-2"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 rounded-full bg-slate-900 text-white font-medium text-xs text-center flex items-center justify-center gap-1.5 shadow-md"
            >
              <span>Hire Me</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
