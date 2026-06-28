"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { fadeUpProps } from "@/lib/animations";
import { ArrowUpRight } from "lucide-react";

export default function ContactPage() {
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
                  GLOBAL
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
                  OFFICES
                </span>
              </div>
              
              <p className="mt-12 text-[13px] font-bold text-slate-500 uppercase tracking-widest max-w-xl mx-auto leading-relaxed">
                Our engineering and design teams are ready to bring your vision to reality. Reach out to our global headquarters.
              </p>
            </div>
          </Container>
        </motion.section>

        {/* CONTENT */}
        <motion.section {...fadeUpProps} className="mb-32">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-slate-200 px-4 md:px-12 mx-4 md:mx-12">
              
              {/* Left Side: Info */}
              <div className="p-8 md:p-16 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col justify-between">
                <div>
                  <h2 className="text-4xl md:text-5xl font-black uppercase text-[#1a1a1a] tracking-tight leading-[0.9] mb-12">
                    INITIATE <span className="text-slate-300">INQUIRY</span>
                  </h2>
                  
                  <div className="space-y-12">
                    <div>
                      <h3 className="text-[10px] font-bold uppercase tracking-widest text-accent mb-4">GLOBAL HEADQUARTERS</h3>
                      <p className="text-[13px] font-medium text-slate-500 leading-relaxed uppercase">
                        100 ARCHITECT'S WAY<br/>METROPOLIS, NY 10001<br/>UNITED STATES
                      </p>
                    </div>
                    <div>
                      <h3 className="text-[10px] font-bold uppercase tracking-widest text-accent mb-4">DIRECT COMMUNICATIONS</h3>
                      <p className="text-[13px] font-medium text-slate-500 leading-relaxed uppercase">
                        HELLO@HALVERN.CO<br/>PROJECTS@HALVERN.CO
                      </p>
                    </div>
                    <div>
                      <h3 className="text-[10px] font-bold uppercase tracking-widest text-accent mb-4">TELEPHONE</h3>
                      <p className="text-[13px] font-medium text-[#1a1a1a] font-bold leading-relaxed">
                        +1 (555) 019-2834
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side: Form */}
              <div className="bg-slate-50 p-8 md:p-16">
                <form className="flex flex-col h-full justify-between gap-12" onSubmit={e => e.preventDefault()}>
                  <div className="space-y-8">
                    <div className="relative">
                      <input 
                        type="text" 
                        placeholder="FULL NAME"
                        className="w-full bg-transparent border-b-2 border-slate-200 pb-4 outline-none text-[#1a1a1a] font-bold text-[11px] tracking-widest uppercase placeholder:text-slate-400 focus:border-accent transition-colors" 
                      />
                    </div>
                    <div className="relative">
                      <input 
                        type="email" 
                        placeholder="EMAIL ADDRESS"
                        className="w-full bg-transparent border-b-2 border-slate-200 pb-4 outline-none text-[#1a1a1a] font-bold text-[11px] tracking-widest uppercase placeholder:text-slate-400 focus:border-accent transition-colors" 
                      />
                    </div>
                    <div className="relative">
                      <textarea 
                        placeholder="PROJECT DETAILS"
                        className="w-full bg-transparent border-b-2 border-slate-200 pb-4 outline-none text-[#1a1a1a] font-bold text-[11px] tracking-widest uppercase placeholder:text-slate-400 focus:border-accent transition-colors resize-none h-24" 
                      />
                    </div>
                  </div>
                  
                  <button type="submit" className="group flex items-center justify-between w-full bg-[#1a1a1a] text-white p-6 hover:bg-accent transition-colors">
                    <span className="text-[11px] font-bold uppercase tracking-widest">SUBMIT INQUIRY</span>
                    <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </form>
              </div>

            </div>
          </Container>
        </motion.section>
      </main>
      <Footer />
    </div>
  );
}
