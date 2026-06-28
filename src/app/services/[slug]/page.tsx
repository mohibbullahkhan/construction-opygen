"use client";

import React from "react";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Container } from "@/components/ui/Container";
import { CheckCircle2, ArrowRight } from "lucide-react";
import servicesData from "../../../../public/data/services.json";
import { fadeUpProps } from "@/lib/animations";

export default function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = React.use(params);
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen bg-white font-sans text-ink">
      <Navbar />
      <main className="flex-grow pt-40 overflow-hidden relative">
        
        {/* HERO */}
        <motion.section 
          initial={{ opacity: 0, y: 60, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <Container>
            <div className="max-w-[1000px]">
              <div className="text-[10px] font-bold text-accent uppercase tracking-widest mb-8">
                SERVICE ARCHITECTURE
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-[8rem] font-black uppercase text-[#1a1a1a] tracking-tight leading-[0.9]">
                {service.title}
              </h1>
            </div>
          </Container>
        </motion.section>

        {/* IMAGE */}
        <motion.section {...fadeUpProps} className="mb-24">
          <Container>
            <div className="w-full h-[50vh] md:h-[70vh] border border-slate-200 overflow-hidden bg-[#1a1a1a] relative group">
              <img src={service.image} alt={service.title} className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000" />
            </div>
          </Container>
        </motion.section>

        {/* OVERVIEW & SPECS */}
        <motion.section {...fadeUpProps} className="mb-32">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-slate-200">
              <div className="lg:col-span-8 p-8 md:p-16 border-b lg:border-b-0 lg:border-r border-slate-200">
                <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-[#1a1a1a] mb-8 leading-[0.9]">
                  OVERVIEW
                </h2>
                <div className="w-16 h-1 bg-accent mb-12" />
                <p className="text-[14px] font-medium text-slate-600 leading-loose text-justify">
                  {service.fullDescription} 
                  <br/><br/>
                  We approach every challenge with meticulous attention to detail, combining state-of-the-art computational modeling with decades of hands-on structural expertise. Our methodology ensures that not only do we meet local compliance and zoning requirements, but we set new benchmarks for structural resilience and architectural integration.
                </p>
              </div>
              
              <div className="lg:col-span-4 bg-[#1a1a1a] text-white p-8 md:p-12">
                <h3 className="text-xl font-black uppercase tracking-tight text-white mb-12">
                  KEY SPECIFICATIONS
                </h3>
                <ul className="space-y-6">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex gap-4 items-start">
                      <div className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="w-3 h-3 text-accent" />
                      </div>
                      <span className="text-[12px] font-bold uppercase tracking-widest text-slate-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </motion.section>

        {/* PROCESS TIMELINE */}
        <motion.section {...fadeUpProps} className="mb-32">
          <Container>
            <div className="mb-16">
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-[#1a1a1a] leading-[0.9]">
                EXECUTION<br/>METHODOLOGY
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-0 border border-slate-200">
              {[
                { step: "01", title: "ANALYSIS", desc: "Rigorous site assessment and computational load modeling." },
                { step: "02", title: "PROTOTYPE", desc: "Virtual wind-tunnel testing and material stress simulations." },
                { step: "03", title: "ENGINEERING", desc: "Drafting precision blueprints with millimeter tolerances." },
                { step: "04", title: "DEPLOYMENT", desc: "On-site structural execution overseen by senior architects." }
              ].map((phase, i) => (
                <div key={i} className="p-8 border-b md:border-b-0 md:border-r border-slate-200 last:border-r-0 hover:bg-[#1a1a1a] hover:text-white transition-colors duration-500 group">
                  <span className="text-4xl font-black text-slate-200 group-hover:text-white/20 block mb-12 transition-colors">
                    {phase.step}
                  </span>
                  <h3 className="text-xl font-black uppercase tracking-tight mb-4">{phase.title}</h3>
                  <p className="text-[11px] font-medium text-slate-500 group-hover:text-slate-400 uppercase tracking-widest leading-relaxed">
                    {phase.desc}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </motion.section>

        {/* BOTTOM CTA */}
        <motion.section {...fadeUpProps} className="mb-32">
          <Container>
            <div className="bg-accent p-12 md:p-24 flex flex-col items-center text-center">
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white mb-8">
                READY TO INITIATE <br/> {service.title}?
              </h2>
              <a href="/contact" className="inline-flex items-center gap-4 bg-[#1a1a1a] text-white px-8 py-4 text-[11px] font-bold uppercase tracking-widest hover:bg-white hover:text-[#1a1a1a] transition-colors group">
                CONTACT ENGINEERING TEAM
                <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </a>
            </div>
          </Container>
        </motion.section>

      </main>
      <Footer />
    </div>
  );
}
