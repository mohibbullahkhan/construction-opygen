"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChevronDown } from "lucide-react";

const FAQS = [
  { q: "Do you handle both architectural design and structural engineering?", a: "Yes. Halvern & Co. is vertically integrated. We believe that architecture and engineering cannot be decoupled without compromising the final product. We handle both in-house." },
  { q: "What is your typical project scale?", a: "We specialize in mid-to-large scale commercial, industrial, and high-end residential infrastructure. We typically engage with projects exceeding $5M in structural budget." },
  { q: "How long does the initial feasibility study take?", a: "Depending on the scale and location, a comprehensive feasibility and geological analysis typically takes between 4 to 8 weeks." },
  { q: "How do you reduce the carbon footprint of concrete?", a: "We heavily utilize Ultra-High-Performance Concrete (UHPC) and geopolymers that replace traditional Portland cement with industrial byproducts, reducing emissions by up to 40%." },
];

function Accordion({ q, a }: { q: string; a: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-line bg-white rounded-2xl mb-4 overflow-hidden shadow-sm">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
      >
        <h3 className="text-lg font-bold text-ink pr-8">{q}</h3>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} className="shrink-0 text-muted">
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <p className="px-6 pb-6 text-muted leading-relaxed border-t border-line/50 pt-4 mt-2">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-grow pt-32">
        <Container className="mb-16 max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-ink mb-6">
              Frequently Asked <span className="text-accent">Questions</span>
            </h1>
            <p className="text-lg text-muted">
              Find answers to common inquiries about our engineering process, sustainability practices, and project engagement.
            </p>
          </motion.div>
        </Container>

        <section className="pb-32">
          <Container className="max-w-3xl">
            <div>
              {FAQS.map((item, i) => (
                <Accordion key={i} q={item.q} a={item.a} />
              ))}
            </div>
          </Container>
        </section>

        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
