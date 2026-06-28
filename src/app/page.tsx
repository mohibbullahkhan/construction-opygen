"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { WorkStagesSlider } from "@/components/WorkStagesSlider";
import { ArrowRight, ArrowLeft, ArrowUpRight, ArrowDown, MapPin, Phone, Clock } from "lucide-react";
const fadeUpProps = {
  initial: { opacity: 0, y: 60, filter: "blur(4px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const }
};

export default function Home() {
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
          {/* Faint Blueprint Background */}
          <div 
            className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
            style={{ 
              backgroundImage: 'url("https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1920&auto=format&fit=crop")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'grayscale(100%)'
            }}
          />

          <Container className="relative z-10">
            {/* Highly Refined Headline Layout */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex flex-col items-center justify-center text-center max-w-[1200px] mx-auto mb-16"
            >
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 leading-[0.8]">
                <span className="text-[10vw] md:text-[5rem] lg:text-[7.5rem] font-black uppercase text-[#1a1a1a] tracking-tight">
                  SUSTAINABLE
                </span>
                
                {/* Pill Image 1 */}
                <div className="w-[14vw] md:w-[9rem] lg:w-[11rem] h-[5vw] md:h-[3.5rem] lg:h-[4.5rem] rounded-full overflow-hidden shrink-0 mt-2">
                  <img 
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop" 
                    alt="City skyline" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 leading-[0.8] mt-4">
                <span className="text-[10vw] md:text-[5rem] lg:text-[7.5rem] font-black uppercase text-slate-300 tracking-tight">
                  DESIGN
                </span>

                {/* Pill Image 2 */}
                <div className="w-[12vw] md:w-[7rem] lg:w-[9rem] h-[5vw] md:h-[3.5rem] lg:h-[4.5rem] rounded-full overflow-hidden shrink-0 mt-2">
                  <img 
                    src="https://images.unsplash.com/photo-1555255707-c07966088b7b?q=80&w=800&auto=format&fit=crop" 
                    alt="Abstract ceiling" 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <span className="text-[10vw] md:text-[5rem] lg:text-[7.5rem] font-black uppercase text-[#1a1a1a] tracking-tight">
                  APPROACHES.
                </span>
              </div>
            </motion.div>

            {/* Wide Hero Image Below */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="w-full relative h-[40vh] md:h-[60vh] lg:h-[75vh] overflow-hidden rounded-sm"
            >
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1920&auto=format&fit=crop" 
                alt="Curved architecture" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </Container>
        </motion.section>

        {/* ABOUT / GROUNDBREAKING SOLUTIONS */}
        <motion.section {...fadeUpProps} className="mb-32">
          <Container>
            
            {/* Top Row: Intersecting Badges, Headline, Icon */}
            <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-12 mb-20">
              
              {/* Intersecting Badges */}
              <div className="flex items-center shrink-0 pl-4">
                <div className="w-24 h-24 rounded-full bg-[#1a1a1a] flex flex-col items-center justify-center relative z-20 text-center shadow-lg">
                  <span className="text-[10px] text-slate-300 mb-0.5">Since</span>
                  <span className="text-xl font-bold text-white leading-none">1946</span>
                </div>
                <div className="w-24 h-24 rounded-full bg-slate-100 flex flex-col items-center justify-center relative z-10 -ml-8 text-center border border-slate-200 shadow-sm">
                  <span className="text-[10px] text-slate-500 mb-0.5 pl-4">Projects</span>
                  <span className="text-xl font-bold text-[#1a1a1a] leading-none pl-4">520+</span>
                </div>
              </div>

              {/* Headline */}
              <h2 className="text-3xl md:text-[2.5rem] lg:text-[3.2rem] font-black uppercase leading-[1.05] tracking-tight flex-grow max-w-4xl">
                <span className="text-[#1a1a1a]">GROUNDBREAKING SOLUTIONS<br/></span>
                <span className="text-slate-300">FOR SIGNIFICANT CONSTRUCTION<br/></span>
                <span className="text-[#1a1a1a]">PROJECTS</span>
              </h2>

              {/* Brand Icon */}
              <div className="hidden xl:flex w-12 h-12 relative shrink-0">
                <div className="w-1/2 h-full bg-[#1a1a1a] absolute left-0 rounded-l-full" />
                <div className="w-[45%] h-full bg-accent absolute right-0 rounded-r-full" />
              </div>

            </div>

            {/* Bottom Row: 3-Column Collage */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mt-12">
              
              {/* Column 1: Avatars & Rotated Metrics */}
              <div className="lg:col-span-3 flex flex-col items-start gap-12">
                
                <div className="flex -space-x-4 pl-4">
                  {[1,2,3].map((i) => (
                    <div key={i} className="w-14 h-14 rounded-full border-2 border-white overflow-hidden bg-slate-200 shrink-0 shadow-sm relative z-[3] first:z-[1] last:z-[2]">
                      <img src={`https://i.pravatar.cc/150?img=${i+11}`} alt="avatar" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 h-32 ml-2">
                  <div className="h-full flex items-center justify-center -rotate-90 origin-center text-2xl font-black text-[#1a1a1a] tracking-tight min-w-max">
                    39K+
                  </div>
                  <div className="text-[11px] font-medium text-slate-500 uppercase tracking-widest leading-relaxed">
                    Happy<br/>
                    Clients of<br/>
                    Our Services
                  </div>
                </div>

              </div>

              {/* Column 2: Vertical Image & Serif '41' */}
              <div className="lg:col-span-5 relative flex justify-center lg:justify-start">
                
                {/* Vertical Skyscraper Image (Fixed Visibility) */}
                <div className="w-full max-w-[320px] h-[350px] md:h-[450px] bg-slate-100 overflow-hidden shrink-0 shadow-sm relative z-0">
                  <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover" alt="Skyscraper construction" />
                </div>

                {/* Overlapping Serif '41' Layout */}
                <div className="absolute -bottom-12 -right-8 md:-right-4 flex items-start z-20 bg-white p-8 shadow-sm">
                  <span className="text-[10rem] md:text-[14rem] font-serif text-[#1a1a1a] leading-none tracking-tighter">
                    4
                  </span>
                  <div className="relative flex items-start">
                    {/* Yellow Background Circle */}
                    <div className="absolute top-8 md:top-12 -left-6 w-16 md:w-20 h-16 md:h-20 bg-[#ffbc42] rounded-full z-0" />
                    
                    <span className="text-[10rem] md:text-[14rem] font-serif text-[#1a1a1a] leading-none tracking-tighter relative z-10 -ml-4">
                      1
                    </span>
                    
                    <div className="text-[11px] font-bold text-slate-600 mt-16 md:mt-24 ml-2 relative z-10 leading-tight">
                      Years<br/>Experience
                    </div>
                  </div>
                </div>

              </div>

              {/* Column 3: Horizontal Image, Text, Button */}
              <div className="lg:col-span-4 flex flex-col items-start gap-8 mt-24 lg:mt-0 pl-0 md:pl-12 lg:pl-0">
                
                {/* Horizontal Office Image (Fixed Visibility) */}
                <div className="w-full h-[250px] md:h-[300px] bg-slate-100 overflow-hidden shadow-sm">
                  <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover" alt="Suburban office" />
                </div>
                
                <p className="text-[13px] text-slate-500 leading-relaxed font-medium">
                  We specialize in delivering innovative and reliable construction solutions. With years of expertise, we provide end services for residential, and industrial projects.
                </p>
                
                <button className="bg-[#1a1a1a] text-white px-8 py-4 text-[12px] font-bold transition-colors hover:bg-slate-800 shrink-0">
                  See More About Us
                </button>

              </div>

            </div>
          </Container>
        </motion.section>

        {/* OUR WORK SHOWCASE DEAL! */}
        <motion.section {...fadeUpProps} className="mb-24">
          <Container>
            
            {/* Centered Headline */}
            <div className="flex flex-col items-center justify-center text-center leading-[0.9] mb-16">
              <div className="flex items-center justify-center gap-x-4">
                <span className="text-[3.5rem] md:text-[5rem] lg:text-[7rem] font-black uppercase text-[#1a1a1a] tracking-tight">OUR</span>
                <div className="w-48 h-12 md:w-64 md:h-16 rounded-full overflow-hidden shrink-0 hidden md:block">
                  <img src="https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover" alt="work" />
                </div>
                <span className="text-[3.5rem] md:text-[5rem] lg:text-[7rem] font-black uppercase text-[#1a1a1a] tracking-tight">WORK</span>
              </div>
              <div className="flex items-center justify-center gap-x-6 mt-2">
                <span className="text-[3.5rem] md:text-[5rem] lg:text-[7rem] font-black uppercase text-slate-300 tracking-tight">SHOWCASE DEAL!</span>
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 shrink-0">
                  <ArrowDown className="w-8 h-8 font-light" />
                </div>
              </div>
            </div>

            {/* Grid Layout with Borders */}
            <div className="grid grid-cols-1 lg:grid-cols-12 border-t border-b border-slate-100 relative">
              
              {/* Vertical border lines for desktop */}
              <div className="hidden lg:block absolute top-0 bottom-0 left-[41.666%] w-px bg-slate-100" />
              <div className="hidden lg:block absolute top-0 bottom-0 left-[70.833%] w-px bg-slate-100" />

              {/* Column 1: Intro */}
              <div className="lg:col-span-5 p-8 lg:p-12 lg:pl-0 flex flex-col h-full border-b lg:border-b-0 border-slate-100">
                <h3 className="text-3xl md:text-4xl font-black uppercase leading-[1.05] tracking-tight mb-8">
                  <span className="text-[#1a1a1a]">EXCLUSIVE SOLUTIONS<br/></span>
                  <span className="text-slate-300">WE PROVIDE</span>
                </h3>
                <p className="text-[13px] text-slate-500 leading-relaxed font-medium mb-12 max-w-sm">
                  We specialize in delivering innovative and reliable construction solutions. With years of expertise, we provide services for residential, commercial, and industrial projects. Our commitment to quality, safety.
                </p>
                <div className="mt-auto self-center lg:self-center">
                  <div className="w-32 h-32 rounded-full border border-slate-200 flex flex-col items-center justify-center text-slate-400 hover:bg-slate-50 transition-colors cursor-pointer group">
                    <span className="text-[10px] font-bold text-[#1a1a1a] uppercase text-center leading-tight mb-1">Our<br/>Solutions</span>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#1a1a1a] transition-colors" />
                  </div>
                </div>
              </div>

              {/* Column 2: Card 1 */}
              <div className="lg:col-span-4 p-8 lg:p-12 flex flex-col h-full border-b lg:border-b-0 border-slate-100 relative group">
                <div className="flex gap-2 mb-8">
                  <span className="text-[10px] font-bold text-slate-500 border border-slate-200 px-3 py-1 rounded-sm uppercase tracking-wider">Civil</span>
                  <span className="text-[10px] font-bold text-slate-500 border border-slate-200 px-3 py-1 rounded-sm uppercase tracking-wider">Architecture</span>
                </div>
                <h4 className="text-2xl font-black uppercase leading-[1.05] tracking-tight mb-6">
                  <span className="text-[#1a1a1a]">Classy Family Living<br/></span>
                  <span className="text-slate-300">Space</span>
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed font-medium mb-10 max-w-[250px]">
                  We specialize in delivering innovative and reliable construction solutions. With years.
                </p>
                <button className="bg-[#1a1a1a] text-white px-8 py-4 text-[11px] font-bold transition-colors w-max shrink-0 mb-12">
                  Read More
                </button>
                  <div className="w-full h-64 md:h-80 bg-slate-200 mt-8 overflow-hidden rounded-sm relative">
                    <img src="https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Civil architecture" />
                  </div>
              </div>

              {/* Column 3: Card 2 */}
              <div className="lg:col-span-3 p-8 lg:p-12 flex flex-col h-full relative group">
                <div className="flex gap-2 mb-8">
                  <span className="text-[10px] font-bold text-slate-500 border border-slate-200 px-3 py-1 rounded-sm uppercase tracking-wider">Building</span>
                </div>
                <h4 className="text-2xl font-black uppercase leading-[1.05] tracking-tight mb-6">
                  <span className="text-[#1a1a1a]">Production & Storage<br/></span>
                  <span className="text-slate-300">Building</span>
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed font-medium mb-10">
                  We specialize in delivering innovative and reliable construction solutions. With years.
                </p>
                <button className="bg-transparent border border-slate-200 text-[#1a1a1a] px-8 py-4 text-[11px] font-bold transition-colors w-max shrink-0 hover:bg-slate-50 mb-12">
                  Read More
                </button>
                  <div className="w-full h-56 md:h-72 bg-slate-200 mt-8 overflow-hidden rounded-sm relative">
                    <img src="https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Storage building" />
                  </div>
              </div>

            </div>
          </Container>
        </motion.section>

        {/* CIRCULAR STATS */}
        <motion.section {...fadeUpProps} className="mb-32">
          <Container>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-4 md:px-12">
              <div className="aspect-square rounded-full border border-slate-200 flex flex-col items-center justify-center text-center p-6">
                <div className="text-4xl md:text-5xl font-black text-[#1a1a1a] mb-2">99%</div>
                <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Target Achieved</div>
              </div>
              <div className="aspect-square rounded-full border border-dashed border-slate-300 flex items-center justify-center text-center p-6 bg-slate-50/50">
                <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                  We proudly maintain an industry-leading completion rate, ensuring deadlines are met flawlessly.
                </p>
              </div>
              <div className="aspect-square rounded-full border border-slate-200 flex flex-col items-center justify-center text-center p-6">
                <div className="text-4xl md:text-5xl font-black text-[#1a1a1a] mb-2">45</div>
                <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Active Sites</div>
              </div>
              <div className="aspect-square rounded-full border border-slate-200 flex flex-col items-center justify-center text-center p-6">
                <div className="text-4xl md:text-5xl font-black text-[#1a1a1a] mb-2">2054+</div>
                <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Tons of Steel</div>
              </div>
            </div>
          </Container>
        </motion.section>

        {/* THE CORE TEAM (Dark) */}
        <motion.section {...fadeUpProps} className="bg-[#1a1a1a] text-white py-24 mb-32">
          <Container>
            <div className="text-center mb-16">
              <h2 className="text-[3rem] md:text-[4rem] lg:text-[5.5rem] font-black uppercase tracking-tight mb-6 leading-none">THE CORE TEAM</h2>
              <p className="text-[13px] text-slate-400 max-w-2xl mx-auto leading-relaxed font-medium">
                We specialize in delivering innovative and reliable construction solutions. With years<br/>
                we provide end-to-end services for residential, commercial.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 px-4 md:px-12 mb-12">
              
              {/* Member 1 */}
              <div className="aspect-square bg-slate-800 overflow-hidden relative group">
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover grayscale opacity-80 group-hover:opacity-40 transition-opacity" alt="Team member" />
                <div className="absolute inset-4 md:inset-8 bg-white flex flex-col items-center justify-center p-4 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h4 className="font-black text-xl md:text-2xl text-[#1a1a1a] tracking-tight mb-1">Robert King</h4>
                  <p className="text-[12px] text-slate-500 font-medium mb-6">Project Manager</p>
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer">
                       <span className="text-[10px] font-bold">in</span>
                     </div>
                     <div className="px-4 py-1.5 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 text-[10px] font-bold hover:bg-slate-50 cursor-pointer">
                       LinkedIn
                     </div>
                  </div>
                </div>
              </div>

              {/* Member 2 (Active/Hover State) */}
              <div className="aspect-square bg-slate-800 overflow-hidden relative group">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover grayscale opacity-80 group-hover:opacity-40 transition-opacity" alt="Desmond Eagle" />
                
                {/* Active Info Card */}
                <div className="absolute inset-4 md:inset-8 bg-white flex flex-col items-center justify-center p-4 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h4 className="font-black text-xl md:text-2xl text-[#1a1a1a] tracking-tight mb-1">Desmond Eagle</h4>
                  <p className="text-[12px] text-slate-500 font-medium mb-6">Site Engineer</p>
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer">
                       <span className="text-[10px] font-bold">in</span>
                     </div>
                     <div className="px-4 py-1.5 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 text-[10px] font-bold hover:bg-slate-50 cursor-pointer">
                       LinkedIn
                     </div>
                  </div>
                </div>
              </div>

              {/* Member 3 */}
              <div className="aspect-square bg-slate-800 overflow-hidden relative group">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover grayscale opacity-80 group-hover:opacity-40 transition-opacity" alt="Team member" />
                <div className="absolute inset-4 md:inset-8 bg-white flex flex-col items-center justify-center p-4 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h4 className="font-black text-xl md:text-2xl text-[#1a1a1a] tracking-tight mb-1">Sarah Jenkins</h4>
                  <p className="text-[12px] text-slate-500 font-medium mb-6">Lead Architect</p>
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer">
                       <span className="text-[10px] font-bold">in</span>
                     </div>
                     <div className="px-4 py-1.5 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 text-[10px] font-bold hover:bg-slate-50 cursor-pointer">
                       LinkedIn
                     </div>
                  </div>
                </div>
              </div>

            </div>

            <div className="flex items-center justify-between px-4 md:px-12 text-[11px] font-bold tracking-wider">
               <div className="flex items-center gap-2 cursor-pointer hover:text-slate-300 transition-colors">
                  View All Team Members <ArrowRight className="w-4 h-4" />
               </div>
               <div className="flex items-center gap-2 cursor-pointer hover:text-slate-300 transition-colors">
                  Join The Teams <ArrowRight className="w-4 h-4" />
               </div>
            </div>
          </Container>
        </motion.section>

        {/* OUR WORK STAGES DEAL */}
        <motion.section {...fadeUpProps} className="mb-32">
          <Container>
            
            {/* Headline */}
            <div className="flex flex-col items-start justify-start leading-[0.9] mb-16 px-4 xl:px-12">
              <span className="text-[4rem] md:text-[5rem] lg:text-[7rem] font-black uppercase text-[#1a1a1a] tracking-tight">OUR WORK</span>
              <div className="flex items-center justify-start gap-x-4 mt-2">
                <span className="text-[4rem] md:text-[5rem] lg:text-[7rem] font-black uppercase text-slate-300 tracking-tight">STAGES</span>
                <div className="w-[6rem] md:w-[9rem] lg:w-[12rem] h-[3rem] md:h-[4rem] lg:h-[5rem] rounded-full overflow-hidden shrink-0 mt-2">
                  <img src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover" alt="work stage" />
                </div>
                <span className="text-[4rem] md:text-[5rem] lg:text-[7rem] font-black uppercase text-[#1a1a1a] tracking-tight">DEAL!</span>
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 shrink-0 ml-2">
                  <ArrowDown className="w-8 h-8 font-light" />
                </div>
              </div>
            </div>

            {/* Slider Layout */}
            <WorkStagesSlider />
          </Container>
        </motion.section>

        {/* CLIENT'S TESTIMONIALS (Client-side Carousel) */}
        <TestimonialSlider />

        {/* LATEST NEWS & ARTICLES */}
        <motion.section {...fadeUpProps} className="mb-32">
          <Container>
            <div className="flex items-start gap-4 mb-16 px-4 md:px-12">
              <h2 className="text-[3rem] md:text-[4rem] lg:text-[5rem] font-black uppercase tracking-tight leading-[0.9]">
                <span className="text-[#1a1a1a]">LATEST</span><br/>
                <span className="text-[#1a1a1a]">NEWS & </span><span className="text-slate-300">ARTICLES.</span>
              </h2>
              <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mt-auto shrink-0 mb-2">
                <ArrowDown className="w-6 h-6" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 px-4 md:px-12 items-stretch">
              
              <div className="md:col-span-6 flex flex-col gap-8">
                {[
                  { img: "https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?q=80&w=400&auto=format&fit=crop", title: "The Future of Sustainable Concrete in High-Rise Construction", date: "Oct 12, 2026" },
                  { img: "https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?q=80&w=400&auto=format&fit=crop", title: "Engineering Seismic Resilience in Urban Centers", date: "Sep 28, 2026" }
                ].map((post, i) => (
                  <div key={i} className="flex gap-6 items-center group cursor-pointer border-b border-line pb-8 last:border-0 last:pb-0">
                    <div className="w-32 h-24 shrink-0 bg-surface rounded-sm overflow-hidden shadow-sm">
                      <img src={post.img} alt="thumb" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-[#1a1a1a] mb-3 group-hover:text-accent transition-colors leading-snug">{post.title}</h4>
                      <div className="flex items-center gap-3 text-[10px] uppercase font-bold tracking-wider">
                         <span className="text-[#1a1a1a]">Materials</span>
                         <span className="w-1 h-1 bg-slate-300 rounded-full" />
                         <span className="text-slate-400">{post.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
                
                <div className="mt-auto pt-6 flex justify-end">
                  <div className="w-12 h-12 bg-[#1a1a1a] rounded-full flex items-center justify-center text-white hover:bg-slate-800 cursor-pointer transition-colors">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </div>

              <div className="md:col-span-6 h-full">
                <div className="relative w-full h-full min-h-[400px] bg-surface rounded-sm overflow-hidden group cursor-pointer shadow-lg">
                  <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="featured news" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/90 via-[#1a1a1a]/20 to-transparent flex flex-col justify-end p-8 md:p-12">
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight">Mastering Urban Logistics in Mega-Projects</h3>
                    <div className="flex items-center gap-3 text-[10px] uppercase font-bold tracking-wider text-slate-300">
                       <span className="text-accent">Strategy</span>
                       <span className="w-1 h-1 bg-slate-500 rounded-full" />
                       <span>Nov 04, 2026</span>
                    </div>
                  </div>
                </div>
              </div>
              
            </div>
          </Container>
        </motion.section>

        {/* CONTACT WITH US! */}
        <motion.section {...fadeUpProps} className="bg-[#fafafa]">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Left Image */}
            <div className="w-full h-[500px] lg:h-auto bg-slate-200 overflow-hidden relative">
              <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover grayscale" alt="Office worker" />
            </div>

            {/* Right Content */}
            <div className="p-8 md:p-16 lg:p-24 flex flex-col justify-center">
              
              <h2 className="text-[3.5rem] md:text-[4.5rem] font-black uppercase tracking-tight leading-none mb-16">
                <span className="text-[#1a1a1a]">CONTACT </span>
                <span className="text-slate-300">WITH US!</span>
              </h2>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-16">
                
                {/* Info Blocks */}
                <div className="flex flex-col gap-10">
                  
                  {/* Block 1 */}
                  <div className="flex items-start gap-6">
                    <div className="w-14 h-14 rounded-full border border-slate-200 flex items-center justify-center text-[#1a1a1a] shrink-0 bg-white shadow-sm">
                      <MapPin className="w-6 h-6 stroke-1" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#1a1a1a] mb-2 text-sm tracking-tight">Address Studio</h4>
                      <p className="text-[11px] text-slate-500 font-medium leading-relaxed max-w-[200px]">House - 09, Road, C. Opposite side of Halima Mansion, 4</p>
                    </div>
                  </div>

                  {/* Block 2 */}
                  <div className="flex items-start gap-6">
                    <div className="w-14 h-14 rounded-full border border-slate-200 flex items-center justify-center text-[#1a1a1a] shrink-0 bg-white shadow-sm">
                      <Phone className="w-6 h-6 stroke-1" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#1a1a1a] mb-2 text-sm tracking-tight">Phone & Mail Support 24/7</h4>
                      <p className="text-[11px] text-slate-500 font-medium mb-1">Email: office@Domio.com</p>
                      <p className="text-[11px] text-slate-500 font-medium">Number: +8120-360-4027</p>
                    </div>
                  </div>

                  {/* Block 3 */}
                  <div className="flex items-start gap-6">
                    <div className="w-14 h-14 rounded-full border border-slate-200 flex items-center justify-center text-[#1a1a1a] shrink-0 bg-white shadow-sm">
                      <Clock className="w-6 h-6 stroke-1" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#1a1a1a] mb-2 text-sm tracking-tight">Working Time</h4>
                      <p className="text-[11px] text-slate-500 font-medium mb-1">Monday - Friday: 8.00am - 6.00pm</p>
                      <p className="text-[11px] text-slate-500 font-medium">Holiday: Closed</p>
                    </div>
                  </div>

                </div>

                {/* Form Block */}
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-[#1a1a1a] mb-8 tracking-tight">Reach Us</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <input type="text" placeholder="Your Name....." className="w-full bg-white border border-slate-100 px-4 py-4 text-[11px] font-medium text-slate-500 outline-none focus:border-slate-300 transition-colors shadow-sm" />
                    <input type="text" placeholder="Your Address....." className="w-full bg-white border border-slate-100 px-4 py-4 text-[11px] font-medium text-slate-500 outline-none focus:border-slate-300 transition-colors shadow-sm" />
                    <input type="email" placeholder="Your Email....." className="w-full bg-white border border-slate-100 px-4 py-4 text-[11px] font-medium text-slate-500 outline-none focus:border-slate-300 transition-colors shadow-sm" />
                    
                    <div className="relative shadow-sm">
                      <select className="w-full bg-white border border-slate-100 px-4 py-4 text-[11px] font-medium text-slate-500 outline-none focus:border-slate-300 transition-colors appearance-none cursor-pointer">
                        <option>What Are You Need.....</option>
                        <option>Architecture</option>
                        <option>Construction</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                        <ArrowDown className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                  
                  <textarea placeholder="Write a Message....." className="w-full bg-white border border-slate-100 px-4 py-4 text-[11px] font-medium text-slate-500 outline-none focus:border-slate-300 transition-colors h-32 resize-none mb-6 shadow-sm" />
                  
                  <button className="bg-[#1a1a1a] text-white px-8 py-4 text-[11px] font-bold transition-colors hover:bg-slate-800 w-full sm:w-auto">
                    Get Consulting Today
                  </button>

                </div>

              </div>

            </div>
          </div>
        </motion.section>

      </main>
      <Footer />
    </div>
  );
}
