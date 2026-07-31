"use client";

import { motion } from "framer-motion";
import { Check, Package, Clock, ArrowRight, Sparkles, Video, Layers, Image as ImageIcon } from "lucide-react";
import { SERVICES } from "@/data/portfolioData";

export default function Services() {
  const serviceIcons = [Video, Layers, ImageIcon];

  return (
    <section id="services" className="py-24 bg-white relative border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold uppercase tracking-wider">
            <Package className="w-3.5 h-3.5 text-brand-600" />
            <span>Services & Packages</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Tailored UGC Packages for E-Commerce Brands
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Choose the package that fits your marketing budget. Straightforward deliverables with fast turnaround times.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {SERVICES.map((service, idx) => {
            const IconComp = serviceIcons[idx % serviceIcons.length];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                  service.popular
                    ? "bg-slate-900 text-white shadow-xl ring-2 ring-brand-500 scale-[1.02]"
                    : "bg-slate-50 text-slate-900 border border-slate-200 hover:border-slate-300 hover:shadow-md"
                }`}
              >
                {/* Popular Badge */}
                {service.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-brand-600 text-white text-[11px] font-bold uppercase tracking-wider shadow-sm flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    <span>Most Popular</span>
                  </div>
                )}

                <div>
                  {/* Top Icon & Timeline Chip */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      service.popular ? "bg-brand-600 text-white" : "bg-brand-50 text-brand-600"
                    }`}>
                      <IconComp className="w-6 h-6" />
                    </div>

                    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                      service.popular ? "bg-slate-800 text-brand-300" : "bg-slate-200/80 text-slate-700"
                    }`}>
                      <Clock className="w-3 h-3" />
                      <span>{service.timeline}</span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className={`text-2xl font-bold ${service.popular ? "text-white" : "text-slate-900"}`}>
                      {service.title}
                    </h3>

                    <p className={`text-xs mt-2 leading-relaxed ${service.popular ? "text-slate-300" : "text-slate-500"}`}>
                      {service.description}
                    </p>

                    {/* Pill Tags */}
                    {service.tags && service.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`px-3 py-0.5 rounded-full text-[11px] font-semibold border ${
                              service.popular
                                ? "bg-slate-800 border-slate-700 text-brand-200"
                                : "bg-white border-slate-200 text-slate-700"
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Deliverables List */}
                  <ul className="space-y-3 mb-8">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm font-medium">
                        <div className={`p-1 rounded-full shrink-0 mt-0.5 ${
                          service.popular ? "bg-brand-500/20 text-brand-300" : "bg-brand-100 text-brand-700"
                        }`}>
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span className={service.popular ? "text-slate-200" : "text-slate-700"}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pill Action Button */}
                <div>
                  <a
                    href="#contact"
                    className={`w-full py-3 px-4 rounded-full font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all duration-200 hover:scale-105 ${
                      service.popular
                        ? "bg-brand-600 hover:bg-brand-500 text-white shadow-md"
                        : "bg-slate-900 hover:bg-brand-600 text-white shadow-sm"
                    }`}
                  >
                    <span>Inquire for Details</span>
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
