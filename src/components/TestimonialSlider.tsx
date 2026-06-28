"use client";

import React, { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";

const fadeUpProps = {
  initial: { opacity: 0, y: 60, filter: "blur(4px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const }
};

const testimonials = [
  {
    quote: "A wonderful modern urban area for my family!",
    text: "\"We specialize in delivering innovative and reliabe on conation solutions. With years of expertise wprovide end to end services for residential, commercial, and industrial projts Our commitment to qual.\"",
    name: "Desmond Eagle",
    role: "Site Engineer",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
  },
  {
    quote: "Exceptional quality and timely delivery!",
    text: "\"Their dedication to sustainable architecture and precision in execution completely transformed our commercial plaza. The team was professional, responsive, and went above and beyond.\"",
    name: "Sarah Jenkins",
    role: "Project Manager",
    img: "https://i.pravatar.cc/150?img=32"
  },
  {
    quote: "The best construction partner we've had.",
    text: "\"From the initial blueprints to the final touches, the entire process was seamless. They understood our vision perfectly and delivered a masterpiece that exceeded all our expectations.\"",
    name: "Marcus Cole",
    role: "Lead Architect",
    img: "https://i.pravatar.cc/150?img=11"
  }
];

export function TestimonialSlider() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.section {...fadeUpProps} className="mb-32">
      <Container>
        {/* Headline */}
        <div className="text-center mb-16">
          <h2 className="text-[3.5rem] md:text-[5rem] lg:text-[7rem] font-black uppercase tracking-tight leading-[0.9]">
            <span className="text-[#1a1a1a]">CLIENT'S </span>
            <span className="text-slate-200">TESTIMONIALS.</span>
          </h2>
        </div>
        
        {/* Slider Content */}
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          
          {/* Left Arrow */}
          <button onClick={prev} className="w-14 h-14 md:w-16 md:h-16 rounded-full border border-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-50 transition-colors shrink-0 cursor-pointer">
            <ArrowLeft className="w-6 h-6 stroke-1" />
          </button>
          
          {/* Quote Block */}
          <div className="flex-grow px-4 md:px-12 text-center flex flex-col items-center min-h-[250px] justify-center">
            <h3 className="text-lg md:text-xl font-bold text-[#333] mb-8 tracking-tight">
              {testimonials[current].quote}
            </h3>
            <p className="text-[13px] md:text-sm text-slate-500 leading-relaxed mb-12 max-w-3xl font-medium">
              {testimonials[current].text}
            </p>
            
            {/* Author Info */}
            <div className="flex items-center gap-4">
              {/* Avatar with Quote Icon */}
              <div className="relative">
                <div className="w-16 h-16 rounded-full overflow-hidden">
                  <img src={testimonials[current].img} className="w-full h-full object-cover" alt={testimonials[current].name} />
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-[#1a1a1a] rounded-full flex items-center justify-center text-white border-2 border-white">
                  <span className="text-[10px] font-serif leading-none mt-1">"</span>
                </div>
              </div>
              
              {/* Name & Role */}
              <div className="flex flex-col items-start">
                <h4 className="font-black text-[#1a1a1a] text-[13px] tracking-tight mb-1">{testimonials[current].name}</h4>
                <p className="text-[11px] text-slate-500 font-medium">{testimonials[current].role}</p>
              </div>
            </div>
          </div>

          {/* Right Arrow */}
          <button onClick={next} className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#1a1a1a] flex items-center justify-center text-white hover:bg-slate-800 transition-colors shrink-0 cursor-pointer">
            <ArrowRight className="w-6 h-6 stroke-1" />
          </button>
          
        </div>
      </Container>
    </motion.section>
  );
}
