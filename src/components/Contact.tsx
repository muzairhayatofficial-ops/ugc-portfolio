"use client";

import { motion } from "framer-motion";
import { Mail, Instagram, MessageCircle, Send, Sparkles } from "lucide-react";
import { USER_PROFILE } from "@/data/portfolioData";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-brand-600" />
                <span>Get In Touch</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Let’s Work Together
              </h2>

              <p className="text-slate-600 text-base leading-relaxed">
                Have a product launch or ad campaign coming up? Send a message below or connect directly via WhatsApp, Email, or Instagram.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-4">
              
              {/* WhatsApp Card */}
              <a
                href={`https://wa.me/${USER_PROFILE.whatsappRaw}?text=Hi%20Uzair,%20I'm%20interested%20in%20your%20AI%20UGC%20Ad%20services!`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 hover:bg-emerald-100/80 transition-all duration-200 group"
              >
                <div className="w-11 h-11 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase text-emerald-800 tracking-wider block">WhatsApp</span>
                  <span className="text-sm font-semibold text-slate-900">{USER_PROFILE.whatsapp}</span>
                </div>
              </a>

              {/* Email Card */}
              <a
                href={`mailto:${USER_PROFILE.email}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:bg-slate-100 transition-all duration-200 group"
              >
                <div className="w-11 h-11 rounded-full bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-sm group-hover:bg-brand-600 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="overflow-hidden">
                  <span className="text-[11px] font-bold uppercase text-slate-500 tracking-wider block">Email</span>
                  <span className="text-sm font-semibold text-slate-900 truncate block">
                    {USER_PROFILE.email}
                  </span>
                </div>
              </a>

              {/* Instagram Card */}
              <a
                href={`https://instagram.com/${USER_PROFILE.instagram}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200/80 hover:opacity-95 transition-all duration-200 group"
              >
                <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase text-purple-800 tracking-wider block">Instagram</span>
                  <span className="text-sm font-semibold text-slate-900">@{USER_PROFILE.instagram}</span>
                </div>
              </a>

            </div>
          </motion.div>

          {/* Right Column: Formspree Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="glass-card rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-lg relative overflow-hidden">
              
              <h3 className="text-xl font-bold text-slate-900 mb-6">
                Send Me a Project Inquiry
              </h3>

              <form
                action="https://formspree.io/f/maqrzzee"
                method="POST"
                className="space-y-5"
              >
                {/* Formspree Subject Config */}
                <input type="hidden" name="_subject" value="New message from UGC portfolio" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Sarah Khan"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="sarah@yourbrand.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                    Brand / Product (Optional)
                  </label>
                  <input
                    type="text"
                    name="brand"
                    placeholder="e.g. instagram.com/mybrand or yourstore.com"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder="Tell me about your product and main marketing goals..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all"
                  />
                </div>

                {/* Pill-Shaped Submit Button */}
                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-slate-900 hover:bg-brand-600 text-white font-semibold text-sm shadow-md flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.01]"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4" />
                </button>

                <p className="text-xs text-center text-slate-400 mt-2">
                  Powered by Formspree. Responds within 2–4 hours.
                </p>
              </form>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
