"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const stages = [
  {
    num: "01",
    title: "INFRASTRUCTURE\nDESIGN",
    desc: "We specialize in delivering innovative and reliable construction solutions. With years of expertise, we provide end-to-end services for residential, commercial, and industrial projects. Our commitment to qual.",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop"
  },
  {
    num: "02",
    title: "BUILDING\nCONSTRUCTION",
    desc: "Our expert builders use state-of-the-art materials and techniques to ensure maximum durability and aesthetics for all structures.",
    img: "https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?q=80&w=800&auto=format&fit=crop"
  },
  {
    num: "03",
    title: "FINAL\nINSPECTION",
    desc: "We conduct rigorous quality assurance and final inspections to guarantee the safety, compliance, and perfection of every project.",
    img: "https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?q=80&w=800&auto=format&fit=crop"
  }
];

export function WorkStagesSlider() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % stages.length);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-0 px-4 xl:px-12 items-stretch overflow-hidden bg-white shadow-sm">
      
      {/* Left Image */}
      <div className="w-full h-[500px] md:h-auto bg-surface overflow-hidden relative">
        <AnimatePresence mode="wait">
          <motion.img 
            key={current}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8 }}
            src={stages[current].img} 
            className="w-full h-full object-cover absolute inset-0" 
            alt="work stage" 
          />
        </AnimatePresence>
      </div>
      
      {/* Right Content */}
      <div className="flex flex-col h-full bg-white p-8 lg:p-16 relative min-h-[500px] md:min-h-[600px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col h-full w-full absolute inset-0 p-8 lg:p-16"
          >
            <div className="flex justify-between items-start mb-6">
              {/* Schematic Icon */}
              <div className="w-16 h-16 relative shrink-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-full h-full text-[#1a1a1a]">
                  <path d="M4 10v10h16V10M4 10l8-6 8 6M10 14h4v6h-4z M7 14h1v1H7z" />
                </svg>
              </div>
              {/* Number */}
              <span className="text-[4rem] md:text-[5rem] font-black text-[#1a1a1a] leading-none tracking-tighter">{stages[current].num}</span>
            </div>
            
            <div className="w-16 h-px bg-slate-300 mb-12 shrink-0" />
            
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase text-[#1a1a1a] mb-8 tracking-tight leading-[1.05] whitespace-pre-line">
              {stages[current].title}
            </h3>
            
            <div className="w-full h-px bg-slate-100 mb-8 shrink-0" />
            
            <p className="text-[13px] text-slate-500 leading-relaxed mb-12 font-medium max-w-md">
              {stages[current].desc}
            </p>
            
            <button className="bg-[#1a1a1a] text-white px-8 py-4 text-[11px] font-bold transition-colors hover:bg-slate-800 self-start mt-auto">
              Find Out More
            </button>
          </motion.div>
        </AnimatePresence>
        
        {/* Pagination */}
        <div 
          onClick={next}
          className="absolute bottom-8 right-8 text-sm font-bold tracking-widest text-[#1a1a1a] cursor-pointer hover:opacity-70 transition-opacity z-10"
        >
          {current + 1}<span className="text-slate-400 font-medium">/{stages.length}</span>
        </div>
      </div>

    </div>
  );
}
