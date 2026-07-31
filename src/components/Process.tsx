"use client";

import { motion } from "framer-motion";
import { FileText, Wand2, Video, CheckCircle2, ListOrdered } from "lucide-react";

export default function Process() {
  const steps = [
    {
      number: "01",
      title: "Brief & product details",
      description: "You share your product link, key selling points, and target audience goals.",
      icon: FileText,
    },
    {
      number: "02",
      title: "Script + concept",
      description: "I draft high-hook direct-response scripts and visual angles tailored to your brand.",
      icon: Wand2,
    },
    {
      number: "03",
      title: "AI UGC creation & editing",
      description: "I generate realistic AI UGC avatars, natural voiceovers, dynamic captions, and edit the final video.",
      icon: Video,
    },
    {
      number: "04",
      title: "Review & final delivery",
      description: "You review the drafts, request any quick tweaks, and receive HD ad files ready for TikTok & Meta.",
      icon: CheckCircle2,
    },
  ];

  return (
    <section id="process" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold uppercase tracking-wider">
            <ListOrdered className="w-3.5 h-3.5 text-brand-600" />
            <span>Process Timeline</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Simple 4-Step Production Process
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Streamlined collaboration designed to get high-converting video creatives into your active campaigns quickly.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const IconComp = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card rounded-3xl p-6 relative flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="text-2xl font-extrabold text-slate-300 group-hover:text-brand-300 transition-colors">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 mb-2">
                    {step.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center text-xs font-semibold text-brand-600">
                  <span>Step {step.number} of 04</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
