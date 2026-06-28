"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ArrowUpRight } from "lucide-react";
import { fadeUpProps } from "@/lib/animations";

const BLOG_POSTS = [
  {
    slug: "future-of-sustainable-concrete",
    title: "THE FUTURE OF SUSTAINABLE CONCRETE IN HIGH-RISE CONSTRUCTION",
    category: "Materials Science",
    date: "Oct 12, 2026",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1080&auto=format&fit=crop"
  },
  {
    slug: "engineering-seismic-resilience",
    title: "ENGINEERING SEISMIC RESILIENCE IN URBAN CENTERS",
    category: "Structural Engineering",
    date: "Sep 28, 2026",
    image: "https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?q=80&w=1080&auto=format&fit=crop"
  }
];

export default function BlogPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white font-sans text-ink">
      <Navbar />
      <main className="flex-grow pt-40 pb-20 overflow-hidden relative">
        
        {/* HERO SECTION */}
        <motion.section 
          initial={{ opacity: 0, y: 60, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden mb-24"
        >
          <Container className="relative z-10">
            <div className="flex flex-col items-center justify-center text-center max-w-[1200px] mx-auto mb-16">
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 leading-[0.8]">
                <span className="text-[10vw] md:text-[5rem] lg:text-[7.5rem] font-black uppercase text-[#1a1a1a] tracking-tight">
                  JOURNAL
                </span>
                <span className="text-[10vw] md:text-[5rem] lg:text-[7.5rem] font-black uppercase text-accent tracking-tight">
                  &
                </span>
                <span className="text-[10vw] md:text-[5rem] lg:text-[7.5rem] font-black uppercase text-slate-300 tracking-tight">
                  INSIGHTS
                </span>
              </div>
              
              <p className="mt-12 text-[13px] font-bold text-slate-500 uppercase tracking-widest max-w-xl mx-auto leading-relaxed">
                Deep dives into structural engineering, sustainable materials, and the future of urban infrastructure.
              </p>
            </div>
          </Container>
        </motion.section>

        {/* POSTS GRID */}
        <motion.section {...fadeUpProps} className="mb-32">
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 px-4 md:px-12">
              {BLOG_POSTS.map((post) => (
                <Link 
                  key={post.slug} 
                  href={`/blog/${post.slug}`}
                  className="group block bg-white border border-slate-200 -mt-px -ml-px hover:bg-[#1a1a1a] transition-colors duration-500 overflow-hidden"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden relative bg-slate-200 grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000" />
                  </div>
                  <div className="p-8 md:p-12 flex flex-col h-[300px]">
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-6">
                      <span className="text-accent">{post.category}</span>
                      <span className="text-slate-300">—</span>
                      <span className="group-hover:text-slate-400 transition-colors">{post.date}</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-black text-[#1a1a1a] group-hover:text-white transition-colors leading-[1.1]">
                      {post.title}
                    </h2>
                    
                    <div className="mt-auto flex items-center justify-between">
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest group-hover:text-white transition-colors">
                        Read Article
                      </span>
                      <div className="w-10 h-10 rounded-full border border-slate-200 group-hover:border-white/20 flex items-center justify-center text-slate-300 group-hover:text-white transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </motion.section>
      </main>
      <Footer />
    </div>
  );
}
