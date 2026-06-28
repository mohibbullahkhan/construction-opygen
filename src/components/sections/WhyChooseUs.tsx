"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function WhyChooseUs() {
  const reasons = [
    {
      title: "Precision Engineering",
      description: "Our structural approaches push boundaries while strictly adhering to safety and longevity standards."
    },
    {
      title: "Architectural Synergy",
      description: "We don't just build; we translate visionary design into physical reality with exact fidelity."
    },
    {
      title: "Sustainable Practices",
      description: "Material efficiency and sustainable methods are integrated into the core of our operations."
    },
    {
      title: "Uncompromising Quality",
      description: "From material selection to final finish, quality control is continuous and rigorous."
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-ink text-background">
      <Container>
        <SectionLabel className="text-accent/80">The Halvern Standard</SectionLabel>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mt-16">
          {reasons.map((reason, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col"
            >
              <div className="font-display text-5xl text-accent mb-6">
                0{index + 1}
              </div>
              <h3 className="text-xl font-medium mb-4">{reason.title}</h3>
              <p className="text-muted-on-dark text-sm leading-relaxed">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
