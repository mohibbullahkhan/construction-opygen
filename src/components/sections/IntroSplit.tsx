"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Check } from "lucide-react";

export function IntroSplit() {
  return (
    <section className="py-24 md:py-32 bg-background">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column - Image */}
          <motion.div 
            className="lg:col-span-7 relative h-[600px] w-full bg-surface"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="absolute inset-0 img-grade bg-ink/10" />
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-ink hidden md:block border-8 border-background" />
          </motion.div>

          {/* Right Column - Content */}
          <motion.div 
            className="lg:col-span-5"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <SectionLabel>Our Philosophy</SectionLabel>
            <h2 className="font-display text-4xl md:text-5xl mb-8 leading-tight">
              Designing for the next century.
            </h2>
            <p className="text-muted mb-10 text-lg leading-relaxed">
              We approach every project with a simple conviction: if it's worth building, it's worth building to last. We combine rigorous engineering standards with uncompromising architectural vision.
            </p>
            
            <ul className="space-y-4 mb-12">
              {[
                "Unwavering structural integrity",
                "Sustainable and resilient materials",
                "Transparent project management",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-ink font-medium">
                  <div className="w-6 h-6 rounded-full bg-surface flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-accent stroke-[3]" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>

            <Link href="/about" className="inline-flex items-center text-ink font-medium group relative overflow-hidden pb-1">
              <span>Read Our Story</span>
              <span className="absolute left-0 bottom-0 w-full h-[2px] bg-accent -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
            </Link>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}
