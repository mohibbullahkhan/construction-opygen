"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function ProcessTimeline() {
  const steps = [
    { title: "Consultation", description: "Initial deep dive into feasibility, site constraints, and architectural vision." },
    { title: "Engineering", description: "Rigorous structural planning, load testing simulations, and material selection." },
    { title: "Execution", description: "Precision-driven construction with transparent milestones and strict safety protocols." },
    { title: "Handover", description: "Final inspections, operational onboarding, and seamless project transfer." }
  ];

  return (
    <section className="py-24 md:py-32 bg-surface">
      <Container>
        <SectionLabel>Our Process</SectionLabel>
        
        <div className="relative mt-16">
          {/* Horizontal Line Desktop */}
          <div className="hidden md:block absolute top-[28px] left-0 w-full h-[1px] bg-line">
            <motion.div 
              className="h-full bg-accent"
              initial={{ width: "0%" }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="relative pl-8 md:pl-0"
              >
                {/* Mobile vertical line */}
                <div className="md:hidden absolute left-0 top-8 bottom-[-48px] w-[1px] bg-line last:hidden" />
                
                <div className="w-14 h-14 bg-background border border-line flex items-center justify-center font-display text-2xl text-accent mb-6 relative z-10 -ml-8 md:ml-0 md:mx-auto lg:mx-0">
                  {i + 1}
                </div>
                
                <h3 className="font-display text-2xl mb-3">{step.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
