"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { fadeUpProps } from "@/lib/animations";
import { ArrowUpRight } from "lucide-react";
import teamData from "../../../public/data/team.json";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white font-sans text-ink">
      <Navbar />
      <main className="flex-grow pt-40 pb-20 overflow-hidden relative">
        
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
                  BUILDING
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
                  TOMORROW
                </span>
              </div>
              
              <p className="mt-12 text-[13px] font-bold text-slate-500 uppercase tracking-widest max-w-xl mx-auto leading-relaxed">
                We are a collective of engineers, architects, and visionaries dedicated to advancing the built environment with uncompromising precision.
              </p>
            </div>
          </Container>
        </motion.section>

        {/* IMAGE BREAK */}
        <motion.section {...fadeUpProps} className="w-full h-[50vh] md:h-[70vh] bg-[#1a1a1a] relative overflow-hidden mb-32 group">
          <img 
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1920&auto=format&fit=crop" 
            className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000" 
            alt="Construction structural framework" 
          />
        </motion.section>

        {/* CORE VALUES */}
        <motion.section {...fadeUpProps} className="mb-32">
          <Container>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8 px-4 md:px-12">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#1a1a1a] uppercase tracking-tight leading-[0.9]">
                CORE<br/>PRINCIPLES
              </h2>
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest max-w-xs leading-relaxed">
                The strict guidelines that dictate our engineering process.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 px-4 md:px-12">
              {[
                { title: "PRECISION", desc: "Tolerances measured in millimeters. We leave absolutely no room for structural error." },
                { title: "SUSTAINABILITY", desc: "Building for the long-term requires ecologically responsible materials and practices." },
                { title: "INNOVATION", desc: "Constantly pushing the boundaries of material science and urban architecture." }
              ].map((val, i) => (
                <div key={i} className="bg-white p-8 md:p-12 border border-slate-200 -mt-px -ml-px group hover:bg-[#1a1a1a] hover:text-white transition-colors duration-500">
                  <div className="flex justify-between items-start mb-16">
                    <span className="text-[10px] font-black uppercase tracking-widest text-accent">0{i+1}</span>
                    <div className="w-8 h-8 rounded-full border border-slate-200 group-hover:border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowUpRight className="w-3 h-3 group-hover:text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-4 group-hover:text-white">{val.title}</h3>
                  <div className="w-12 h-px bg-slate-200 mb-6 group-hover:bg-white/20 transition-colors" />
                  <p className="text-[12px] font-medium text-slate-500 group-hover:text-slate-400 leading-relaxed">{val.desc}</p>
                </div>
              ))}
            </div>
          </Container>
        </motion.section>

        {/* SUSTAINABILITY (BRUTALIST REDESIGN) */}
        <motion.section {...fadeUpProps} className="py-32 bg-[#1a1a1a] text-white">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-white/10 px-4 md:px-12 mx-4 md:mx-12">
              
              {/* Left Box */}
              <div className="p-8 md:p-16 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 border border-accent/30 text-accent text-[10px] font-bold uppercase tracking-widest mb-12">
                    <span>ENVIRONMENTAL STEWARDSHIP</span>
                  </div>
                  <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight leading-[0.9] mb-8">
                    BUILDING FOR<br/>THE <span className="text-slate-500">NEXT CENTURY</span>.
                  </h2>
                </div>
                
                <p className="text-[13px] font-medium text-slate-400 leading-relaxed max-w-sm">
                  The construction industry accounts for 39% of global carbon emissions. We are actively fighting to reduce that number by pioneering sustainable engineering practices across all our projects.
                </p>
              </div>

              {/* Right Box Image */}
              <div className="relative h-[400px] lg:h-auto overflow-hidden group">
                <img 
                  src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=1080&auto=format&fit=crop" 
                  alt="Sustainable Green Building" 
                  className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                />
                
                {/* Stats Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-[#1a1a1a]/90 backdrop-blur-md border-t border-white/10 p-8 flex justify-between">
                  <div>
                    <span className="block text-[10px] font-bold text-accent uppercase tracking-widest mb-1">LEED CERTIFIED</span>
                    <span className="text-2xl font-black">80%</span>
                  </div>
                  <div className="w-px h-12 bg-white/10" />
                  <div>
                    <span className="block text-[10px] font-bold text-accent uppercase tracking-widest mb-1">CO2 REDUCTION</span>
                    <span className="text-2xl font-black">40%</span>
                  </div>
                </div>
              </div>
              
            </div>
          </Container>
        </motion.section>

        {/* TEAM */}
        <motion.section {...fadeUpProps} className="py-32">
          <Container>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6 px-4 md:px-12">
              <div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase text-[#1a1a1a] tracking-tight leading-[0.9] mb-4">
                  LEADERSHIP
                </h2>
                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest max-w-xs leading-relaxed">
                  Meet the experts guiding our most complex infrastructure developments.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 px-4 md:px-12">
              {teamData.map((member) => (
                <div key={member.id} className="group relative border border-slate-200 -mt-px -ml-px bg-white overflow-hidden p-8 hover:bg-[#1a1a1a] transition-colors duration-500">
                  <div className="aspect-square overflow-hidden bg-slate-200 mb-8 grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000" />
                  </div>
                  
                  <h3 className="text-2xl font-black uppercase text-[#1a1a1a] group-hover:text-white mb-2 transition-colors">
                    {member.name}
                  </h3>
                  <div className="w-8 h-px bg-slate-300 group-hover:bg-white/20 mb-4 transition-colors" />
                  <p className="text-[10px] font-bold uppercase tracking-widest text-accent mb-6">
                    {member.role}
                  </p>
                  
                  <p className="text-[12px] font-medium text-slate-500 group-hover:text-slate-400 leading-relaxed transition-colors">
                    {member.bio}
                  </p>
                  
                  {/* Plus Icon decoration */}
                  <div className="absolute top-8 right-8 w-4 h-4 text-slate-300 group-hover:text-white/20 transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg>
                  </div>
                </div>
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
