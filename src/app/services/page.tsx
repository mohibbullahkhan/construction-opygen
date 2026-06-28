"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CtaBanner } from "@/components/sections/CtaBanner";
import servicesData from "../../../public/data/services.json";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { fadeUpProps } from "@/lib/animations";

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white font-sans text-ink">
      <Navbar />
      <main className="flex-grow pt-40 pb-0 overflow-hidden relative">
        
        {/* HERO SECTION */}
        <motion.section 
          initial={{ opacity: 0, y: 60, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden mb-32"
        >
          <Container className="relative z-10">
            <div className="flex flex-col items-center justify-center text-center max-w-[1200px] mx-auto mb-16">
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 leading-[0.8]">
                <span className="text-[10vw] md:text-[5rem] lg:text-[7.5rem] font-black uppercase text-[#1a1a1a] tracking-tight">
                  ENGINEERING
                </span>
                
                {/* Pill Image */}
                <div className="w-[14vw] md:w-[9rem] lg:w-[11rem] h-[5vw] md:h-[3.5rem] lg:h-[4.5rem] rounded-full overflow-hidden shrink-0 mt-2">
                  <img 
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1080&auto=format&fit=crop" 
                    alt="Structure" 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <span className="text-[10vw] md:text-[5rem] lg:text-[7.5rem] font-black uppercase text-slate-300 tracking-tight">
                  SOLUTIONS
                </span>
              </div>
              
              <p className="mt-12 text-[13px] font-bold text-slate-500 uppercase tracking-widest max-w-xl mx-auto leading-relaxed">
                From conceptual design to final handover, we provide end-to-end structural services for commercial, industrial, and civic projects.
              </p>
            </div>
          </Container>
        </motion.section>

        {/* SERVICES LIST */}
        <motion.section {...fadeUpProps} className="mb-32">
          <Container>
            <div className="flex flex-col gap-0 px-4 md:px-12">
              {servicesData.map((service, i) => (
                <Link 
                  key={service.id} 
                  href={`/services/${service.slug}`}
                  className="group flex flex-col md:flex-row bg-white border border-slate-200 -mt-px hover:bg-[#1a1a1a] hover:text-white transition-colors duration-500"
                >
                  {/* Left Side: Image */}
                  <div className="md:w-[40%] shrink-0 p-8 border-b md:border-b-0 md:border-r border-slate-200 group-hover:border-white/10 transition-colors">
                    <div className="aspect-[4/3] overflow-hidden bg-slate-200 relative grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700">
                      <img src={service.image} alt={service.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000" />
                    </div>
                  </div>
                  
                  {/* Right Side: Content */}
                  <div className="flex flex-col justify-center flex-grow p-8 md:p-12 relative">
                    <div className="flex items-center justify-between mb-8">
                      <span className="text-4xl md:text-5xl font-black text-accent tracking-tighter">0{i+1}</span>
                      <div className="w-10 h-10 rounded-full border border-slate-200 group-hover:border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <ArrowUpRight className="w-4 h-4 group-hover:text-white" />
                      </div>
                    </div>
                    
                    <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-[#1a1a1a] group-hover:text-white mb-6 transition-colors">
                      {service.title}
                    </h2>
                    
                    <p className="text-[13px] font-medium text-slate-500 group-hover:text-slate-400 leading-relaxed mb-10 max-w-xl transition-colors">
                      {service.shortDescription}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-10">
                      {service.features.map(feat => (
                        <span key={feat} className="text-[10px] font-bold tracking-widest uppercase text-slate-600 bg-slate-100 px-4 py-2 group-hover:bg-white/10 group-hover:text-slate-300 transition-colors">
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </motion.section>

        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
