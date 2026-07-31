"use client";

import { motion } from "framer-motion";
import { User, Zap, Smartphone, Clock, Sparkles } from "lucide-react";
import { USER_PROFILE } from "@/data/portfolioData";

export default function About() {
  const pillBadges = [
    { label: "AI-Accelerated UGC Production", icon: Zap },
    { label: "Native Ads for TikTok & Reels", icon: Smartphone },
    { label: "Fast Turnaround for Busy Founders", icon: Clock },
  ];

  return (
    <section id="about" className="py-20 bg-white relative border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold uppercase tracking-wider">
              <User className="w-3.5 h-3.5 text-brand-600" />
              <span>About Me</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Crafting Native AI UGC Ads Designed for Direct-Response E-Commerce Growth
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              I am {USER_PROFILE.name}, an AI UGC Ad Creator based in {USER_PROFILE.city}, {USER_PROFILE.country}. By combining modern AI video synthesis tools with proven direct-response marketing principles, I craft authentic, high-converting short-form video ads. I specialize in working with Pakistani (Shopify, Daraz, Instagram) and international e-commerce brands looking to scale their ad campaigns cost-effectively on TikTok, Instagram Reels, and Meta.
            </p>
          </motion.div>

          {/* 3 Pill-Shaped Badges/Chips */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-4"
          >
            <div className="space-y-3">
              {pillBadges.map((badge) => {
                const IconComp = badge.icon;
                return (
                  <div
                    key={badge.label}
                    className="p-4 rounded-full bg-slate-50 border border-slate-200/90 hover:border-brand-300 hover:bg-brand-50/40 transition-all duration-200 flex items-center gap-3.5 shadow-sm"
                  >
                    <div className="w-9 h-9 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center shrink-0">
                      <IconComp className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-slate-900 text-sm sm:text-base">
                      {badge.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
