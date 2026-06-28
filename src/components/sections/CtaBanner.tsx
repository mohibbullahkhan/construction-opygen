"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { fadeUpProps } from "@/lib/animations";
import { ArrowUpRight } from "lucide-react";

export function CtaBanner() {
  return (
    <motion.section {...fadeUpProps} className="py-32 bg-accent text-white">
      <Container className="text-center flex flex-col items-center">
        <h2 className="text-5xl md:text-7xl lg:text-[90px] font-black uppercase tracking-tighter mb-8 leading-[0.9]">
          READY TO BUILD <br /> THE IMPOSSIBLE?
        </h2>
        <p className="text-[12px] font-bold uppercase tracking-widest max-w-lg mb-12 opacity-90">
          Partner with us to engineer structures that defy convention and stand the test of time.
        </p>
        <Link 
          href="/contact" 
          className="group flex items-center gap-4 bg-[#1a1a1a] text-white px-8 py-4 text-[11px] font-bold uppercase tracking-widest hover:bg-white hover:text-[#1a1a1a] transition-colors"
        >
          INITIATE PROJECT 
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </Link>
      </Container>
    </motion.section>
  );
}
