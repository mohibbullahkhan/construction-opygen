"use client";

import React from "react";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Container } from "@/components/ui/Container";
import projectsData from "../../../../public/data/projects.json";
import { BeforeAfter } from "@/components/ui/BeforeAfter";
import { fadeUpProps } from "@/lib/animations";

export default function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = React.use(params);
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen bg-white font-sans text-ink">
      <Navbar />
      <main className="flex-grow pt-40 overflow-hidden relative">
        
        {/* HEADER */}
        <motion.section 
          initial={{ opacity: 0, y: 60, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <Container>
            <div className="max-w-[1000px]">
              <div className="flex items-center gap-4 text-[10px] font-bold text-accent uppercase tracking-widest mb-8">
                <span>{project.location}</span>
                <span className="w-8 h-px bg-slate-300" />
                <span>{project.year}</span>
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-[8rem] font-black uppercase text-[#1a1a1a] tracking-tight leading-[0.9]">
                {project.title}
              </h1>
            </div>
          </Container>
        </motion.section>

        {/* HERO MEDIA */}
        <motion.section {...fadeUpProps} className="mb-32">
          <Container>
            <div className="w-full h-[60vh] md:h-[80vh] border border-slate-200 overflow-hidden relative">
               <BeforeAfter 
                beforeImage={project.gallery[0] || "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1920&auto=format&fit=crop"} 
                afterImage={project.image} 
              />
            </div>
          </Container>
        </motion.section>

        {/* DATA GRID */}
        <motion.section {...fadeUpProps} className="mb-32">
          <Container>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border border-slate-200">
              <div className="p-8 border-b md:border-b-0 md:border-r border-slate-200 hover:bg-slate-50 transition-colors">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Client</p>
                <p className="text-lg font-black uppercase text-[#1a1a1a]">{project.client}</p>
              </div>
              <div className="p-8 border-b md:border-b-0 md:border-r border-slate-200 hover:bg-slate-50 transition-colors">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Category</p>
                <p className="text-lg font-black uppercase text-[#1a1a1a]">{project.category}</p>
              </div>
              <div className="p-8 border-b md:border-b-0 md:border-r border-slate-200 hover:bg-slate-50 transition-colors">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Duration</p>
                <p className="text-lg font-black uppercase text-[#1a1a1a]">{project.duration}</p>
              </div>
              <div className="p-8 hover:bg-slate-50 transition-colors">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Completion</p>
                <p className="text-lg font-black uppercase text-[#1a1a1a]">{project.year}</p>
              </div>
            </div>
          </Container>
        </motion.section>

        {/* CONTENT */}
        <motion.section {...fadeUpProps} className="mb-32">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 border-t border-slate-200 pt-16">
              
              <div className="lg:col-span-5">
                <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-[#1a1a1a] mb-8 leading-[0.9]">
                  THE STRUCTURAL <br/><span className="text-slate-300">CHALLENGE</span>
                </h2>
                <div className="w-16 h-1 bg-accent mb-12" />
                <p className="text-[14px] font-medium text-slate-600 leading-loose text-justify">
                  The primary obstacle in realizing {project.title} was navigating the complex environmental and zoning constraints inherent to {project.location}. Our engineers were tasked with formulating a load-bearing skeleton that could endure extreme stresses without compromising the architect's aesthetic vision.
                  <br/><br/>
                  Using advanced parametric modeling, we simulated thousands of stress events to optimize material usage, reducing the carbon footprint of the superstructure by 22% compared to traditional methods.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="w-full aspect-[4/3] bg-slate-200 overflow-hidden relative group">
                  <img src={project.gallery[1] || "https://images.unsplash.com/photo-1541888086225-ee59bcbe2bd9?q=80&w=1920&auto=format&fit=crop"} alt="Construction Phase" className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000" />
                  <div className="absolute bottom-6 right-6 bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-[#1a1a1a]">
                    PHASE 2: FRAMEWORK
                  </div>
                </div>
              </div>

            </div>
          </Container>
        </motion.section>

        {/* SOLUTION */}
        <motion.section {...fadeUpProps} className="mb-32">
          <Container>
             <div className="bg-[#1a1a1a] text-white p-12 md:p-24">
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-8 leading-[0.9]">
                THE <span className="text-accent">SOLUTION</span>
              </h2>
              <div className="w-16 h-1 bg-white/20 mb-12" />
              <p className="text-[16px] md:text-[20px] font-medium text-slate-300 leading-relaxed max-w-4xl">
                {project.description}
              </p>
             </div>
          </Container>
        </motion.section>

        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
