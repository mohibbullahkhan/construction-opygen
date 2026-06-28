"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useGetTestimonialsQuery } from "@/redux/services/api";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function Testimonials() {
  const { data: testimonials, isLoading } = useGetTestimonialsQuery();
  const [currentIndex, setCurrentIndex] = useState(0);

  if (isLoading || !testimonials?.length) return null;

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 md:py-32 bg-background border-t border-line">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4">
            <SectionLabel>Client Voices</SectionLabel>
            <h2 className="font-display text-4xl leading-tight mb-8">
              Reputation built on execution.
            </h2>
            <div className="flex gap-4">
              <button 
                onClick={prev}
                className="w-12 h-12 border border-line flex items-center justify-center hover:bg-ink hover:text-background transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={next}
                className="w-12 h-12 border border-line flex items-center justify-center hover:bg-ink hover:text-background transition-colors"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 relative min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="bg-surface p-8 md:p-12 relative"
              >
                <div className="text-6xl font-display text-accent absolute top-6 left-8 opacity-20">"</div>
                <blockquote className="font-display italic text-2xl md:text-3xl leading-snug mb-8 relative z-10">
                  {testimonials[currentIndex].quote}
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-line overflow-hidden rounded-full shrink-0">
                    {/* Placeholder image */}
                  </div>
                  <div>
                    <div className="font-bold text-ink">{testimonials[currentIndex].name}</div>
                    <div className="text-sm text-muted">{testimonials[currentIndex].role}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
