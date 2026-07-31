"use client";

import { motion } from "framer-motion";
import { Check, Package, ArrowRight, Sparkles, Video, TrendingUp, Rocket } from "lucide-react";
import { SERVICES } from "@/data/portfolioData";

export default function Services() {
  const planIcons = [Video, TrendingUp, Rocket];

  return (
    <section id="services" className="py-20 sm:py-24 bg-white relative border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold uppercase tracking-wider">
            <Package className="w-3.5 h-3.5 text-brand-600" />
            <span>Services & Plans</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Simple UGC Plans
          </h2>

          <p className="text-slate-600 text-sm sm:text-base">
            Choose the video pack that fits your brand goals. Clear deliverables and fast turnaround.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {SERVICES.map((service, idx) => {
            const IconComp = planIcons[idx % planIcons.length];
            const isPopular = service.popular;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                  isPopular
                    ? "bg-slate-900 text-white shadow-xl ring-2 ring-brand-500"
                    : "bg-slate-50/80 text-slate-900 border border-slate-200/80 hover:border-brand-200 hover:shadow-lg hover:bg-white"
                }`}
              >
                {/* Popular Badge */}
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-brand-600 text-white text-[11px] font-bold uppercase tracking-wider shadow-sm flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    <span>Most Popular</span>
                  </div>
                )}

                <div>
                  {/* Top Premium Minimal Icon */}
                  <div className="mb-6">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                      isPopular ? "bg-brand-600 text-white" : "bg-brand-50 text-brand-600 border border-brand-100"
                    }`}>
                      <IconComp className="w-6 h-6 stroke-[1.75]" />
                    </div>
                  </div>

                  {/* Heading */}
                  <div className="mb-6">
                    <h3 className={`text-xl sm:text-2xl font-bold tracking-tight ${isPopular ? "text-white" : "text-slate-900"}`}>
                      {service.title}
                    </h3>
                  </div>

                  {/* Short text lines (2-3 lines max) */}
                  <ul className="space-y-3.5 mb-8">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-xs sm:text-sm font-medium">
                        <div className={`p-1 rounded-full shrink-0 mt-0.5 ${
                          isPopular ? "bg-brand-500/20 text-brand-300" : "bg-brand-100 text-brand-700"
                        }`}>
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span className={`leading-snug ${isPopular ? "text-slate-200" : "text-slate-600"}`}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Button */}
                <div className="pt-2">
                  <a
                    href="#contact"
                    className={`w-full py-3 px-5 rounded-full font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all duration-200 ${
                      isPopular
                        ? "bg-brand-600 hover:bg-brand-500 text-white shadow-md hover:shadow-brand-500/25"
                        : "bg-slate-900 hover:bg-brand-600 text-white shadow-sm"
                    }`}
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

