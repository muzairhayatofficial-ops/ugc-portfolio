"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles } from "lucide-react";

export default function Hero() {
  const heroThumbnails = [
    { folder: "project1", title: "Project 1" },
    { folder: "project2", title: "Project 2" },
    { folder: "project3", title: "Project 3" },
  ];

  return (
    <section id="hero" className="relative pt-36 pb-20 md:pt-44 md:pb-28 overflow-hidden bg-slate-50">
      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[380px] bg-gradient-to-tr from-brand-200/30 via-indigo-100/40 to-slate-200/30 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline & Pill CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 border border-brand-200/60 text-brand-700 text-xs font-semibold tracking-wide shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-600 animate-pulse" />
              <span>AI-Powered UGC Ads for E-Commerce</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12]"
            >
              AI-Powered UGC Ads That Feel Real. Convert Better.
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0"
            >
              I help Shopify, Daraz, and Instagram brands sell more with short, native-style UGC ads for TikTok, Reels, and Meta.
            </motion.p>

            {/* Pill CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.22 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <a
                href="#work"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-brand-600 hover:bg-brand-500 text-white font-semibold text-sm shadow-md transition-all duration-200 flex items-center justify-center gap-2 group hover:scale-105"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white border border-slate-200 text-slate-800 font-semibold text-sm hover:bg-slate-50 hover:border-slate-300 transition-all duration-200 shadow-sm flex items-center justify-center gap-2 hover:scale-105"
              >
                <span>Contact Me</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Clean Preview Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="relative p-3.5 rounded-3xl bg-white/80 border border-slate-200 shadow-xl backdrop-blur-sm">
              <div className="grid grid-cols-3 gap-3">
                {heroThumbnails.map((item, idx) => (
                  <a
                    key={item.folder}
                    href={`/assets/${item.folder}/video.mp4`}
                    target="_blank"
                    rel="noreferrer"
                    className="relative aspect-[9/14] rounded-2xl overflow-hidden bg-slate-900 group cursor-pointer border border-slate-200/80 shadow-sm"
                    aria-label={`Watch ${item.title} video`}
                  >
                    <Image
                      src={`/assets/${item.folder}/thumb.jpg`}
                      alt={`${item.title} preview`}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 768px) 33vw, 20vw"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        if (target.src.endsWith("thumb.jpg")) target.src = `/assets/${item.folder}/thumb.png`;
                      }}
                      className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    />
                    <div className="absolute inset-0 bg-slate-950/30 group-hover:bg-slate-950/10 transition-colors flex items-center justify-center">
                      <div className="w-9 h-9 rounded-full bg-brand-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <Play className="w-4 h-4 fill-white translate-x-0.5" />
                      </div>
                    </div>
                  </a>
                ))}
              </div>
              
              <div className="mt-3 px-3 py-2 flex items-center justify-between text-xs text-slate-500 border-t border-slate-100">
                <span className="font-semibold text-slate-700">Native TikTok & Reels Formats (9:16)</span>
                <span className="text-brand-600 font-bold">HD AI UGC</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
