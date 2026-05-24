"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Phone, Sparkles } from "lucide-react";

export function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-primary via-primary to-secondary py-24">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -top-40 -left-40 h-80 w-80 rounded-full bg-white blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-accent blur-3xl" />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-10" 
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }} 
      />

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="mx-auto mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm">
            <Sparkles className="h-8 w-8 text-accent" />
          </div>
          
          <h2 className="mb-4 text-3xl font-bold text-white lg:text-5xl">
            Ready to do business?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-white/80">
            Get in touch with us today for a free consultation. Our team is ready
            to help you find the right products for your needs.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/inquiry"
              className="group relative inline-flex items-center gap-3 rounded-2xl bg-white px-8 py-4 text-base font-semibold text-primary shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-3xl"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="tel:+8801711699978"
              className="group relative inline-flex items-center gap-3 rounded-2xl border-2 border-white/30 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-white/20"
            >
              <Phone className="h-5 w-5" />
              Call Us Now
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}