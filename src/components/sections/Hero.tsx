"use client";

import React from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="relative h-screen min-h-[700px] flex items-center pt-20 overflow-hidden bg-ink text-background">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-ink/70 z-10 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent z-10 opacity-80" />
        {/* We use a solid color fallback until an actual image is provided */}
        <div className="w-full h-full object-cover img-grade bg-surface/10" />
      </div>

      <Container className="relative z-20">
        <motion.div
          className="max-w-4xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="flex items-center gap-4 mb-6">
            <span className="text-accent uppercase tracking-[0.2em] text-xs font-bold">Structural Excellence</span>
            <div className="h-[1px] w-12 bg-accent/50" />
          </motion.div>
          
          <motion.h1 
            variants={itemVariants}
            className="font-display text-5xl sm:text-7xl lg:text-[104px] leading-[1.05] tracking-tight mb-8"
          >
            Built On <br className="hidden sm:block" /> Precision.
          </motion.h1>
          
          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-background/80 max-w-xl mb-12 leading-relaxed"
          >
            Delivering premium architectural and structural engineering solutions for the modern world. Where visionary design meets unwavering execution.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6">
            <Button variant="primary" showArrow href="/projects">
              View Projects
            </Button>
            <Button variant="secondary" className="border-background text-background hover:border-accent" href="/about">
              Our Approach
            </Button>
          </motion.div>
        </motion.div>
      </Container>

      {/* Stat Strip Overlap */}
      <div className="absolute bottom-0 right-0 w-full md:w-auto z-20 translate-y-1/2 px-6 md:px-0">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="bg-surface text-ink flex divide-x divide-line shadow-2xl md:mr-12 xl:mr-24"
        >
          <div className="p-8 sm:p-12">
            <div className="text-3xl font-display mb-1 text-accent">140+</div>
            <div className="text-xs uppercase tracking-widest font-medium text-muted">Projects</div>
          </div>
          <div className="p-8 sm:p-12">
            <div className="text-3xl font-display mb-1 text-accent">25</div>
            <div className="text-xs uppercase tracking-widest font-medium text-muted">Years</div>
          </div>
          <div className="p-8 sm:p-12 hidden sm:block">
            <div className="text-3xl font-display mb-1 text-accent">100%</div>
            <div className="text-xs uppercase tracking-widest font-medium text-muted">Precision</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
