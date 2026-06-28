"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useGetProjectsQuery } from "@/redux/services/api";
import { cn } from "@/lib/utils";
import { fadeUpProps } from "@/lib/animations";
import { ArrowUpRight } from "lucide-react";

export default function ProjectsPage() {
  const { data: projects, isLoading } = useGetProjectsQuery();
  const [activeFilter, setActiveFilter] = useState("All");

  if (isLoading || !projects) return null;

  const categories = ["All", ...Array.from(new Set(projects.map(p => p.category)))];
  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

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
                  OUR
                </span>
                
                {/* Pill Image */}
                <div className="w-[14vw] md:w-[9rem] lg:w-[11rem] h-[5vw] md:h-[3.5rem] lg:h-[4.5rem] rounded-full overflow-hidden shrink-0 mt-2">
                  <img 
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1080&auto=format&fit=crop" 
                    alt="City skyline" 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <span className="text-[10vw] md:text-[5rem] lg:text-[7.5rem] font-black uppercase text-slate-300 tracking-tight">
                  PORTFOLIO
                </span>
              </div>
            </div>
          </Container>
        </motion.section>

        {/* FILTERS */}
        <motion.section {...fadeUpProps} className="mb-24">
          <Container>
            <div className="flex flex-wrap justify-center gap-4 px-4 md:px-12">
              {categories.map((cat) => (
                <button 
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={cn(
                    "px-6 py-3 text-[11px] font-bold uppercase tracking-wider transition-colors border",
                    activeFilter === cat 
                      ? "bg-[#1a1a1a] text-white border-[#1a1a1a]" 
                      : "bg-transparent text-slate-500 border-slate-200 hover:bg-slate-50 hover:text-[#1a1a1a]"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Container>
        </motion.section>

        {/* GRID */}
        <motion.section {...fadeUpProps} className="mb-32">
          <Container>
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 px-4 md:px-12">
              <AnimatePresence>
                {filteredProjects.map((project) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5 }}
                    key={project.id}
                  >
                    <Link href={`/projects/${project.slug}`} className="group block relative border border-slate-100 -ml-px -mt-px overflow-hidden">
                      <div className="w-full aspect-square bg-slate-200 relative overflow-hidden">
                        <img 
                          src={project.image} 
                          alt={project.title} 
                          className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" 
                        />
                        
                        {/* Hover Overlay Content */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/90 via-[#1a1a1a]/20 to-transparent flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                          <div className="flex items-center gap-2 mb-4">
                            <span className="text-[10px] font-bold text-white border border-white/20 px-3 py-1 rounded-sm uppercase tracking-wider bg-white/10 backdrop-blur-sm">
                              {project.category}
                            </span>
                          </div>
                          <h3 className="text-2xl font-black uppercase text-white mb-2 leading-tight">
                            {project.title}
                          </h3>
                          <div className="flex justify-between items-center mt-4">
                            <p className="text-[11px] font-bold text-slate-300 uppercase tracking-widest">{project.location}</p>
                            <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white transform translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                              <ArrowUpRight className="w-5 h-5" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </Container>
        </motion.section>

      </main>
      <Footer />
    </div>
  );
}
