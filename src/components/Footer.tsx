"use client";

import { Sparkles, ArrowUp, Instagram, Mail, MessageCircle } from "lucide-react";
import { USER_PROFILE } from "@/data/portfolioData";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 text-white pt-14 pb-10 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-10 border-b border-slate-800">
          
          {/* Brand & Tagline */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
              UH
            </div>
            <div>
              <span className="font-bold text-white text-base tracking-tight block leading-none">
                {USER_PROFILE.name}
              </span>
              <span className="text-xs text-slate-400 font-medium block mt-1">
                AI UGC Ads for TikTok, Reels & Meta
              </span>
            </div>
          </div>

          {/* Social Links & Back to top */}
          <div className="flex items-center gap-3">
            <a
              href={`https://wa.me/${USER_PROFILE.whatsappRaw}`}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${USER_PROFILE.email}`}
              className="p-2.5 rounded-xl bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>

            <a
              href={`https://instagram.com/${USER_PROFILE.instagram}`}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-brand-600 text-white hover:bg-brand-500 transition-colors ml-2"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom Copyright & Tagline */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3">
          <p>© {new Date().getFullYear()} {USER_PROFILE.name}. All rights reserved.</p>
          <p className="text-slate-400 flex items-center gap-1.5 font-medium">
            <span>Made with AI + human touch</span>
            <Sparkles className="w-3.5 h-3.5 text-brand-400" />
          </p>
        </div>

      </div>
    </footer>
  );
}
