"use client";

import React from "react";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Container } from "@/components/ui/Container";
import { fadeUpProps } from "@/lib/animations";

const BLOG_POSTS = [
  {
    slug: "future-of-sustainable-concrete",
    title: "THE FUTURE OF SUSTAINABLE CONCRETE IN HIGH-RISE CONSTRUCTION",
    category: "Materials Science",
    date: "Oct 12, 2026",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1080&auto=format&fit=crop",
    content: `The architectural landscape is undergoing a radical transformation as the industry shifts towards net-zero carbon targets. One of the most significant breakthroughs in recent years is the development of next-generation sustainable concrete.

Traditional concrete production accounts for roughly 8% of global carbon dioxide emissions. The challenge has always been to reduce this footprint without compromising the compressive strength required for mega-structures and high-rises. 

By integrating engineered geopolymers and captured atmospheric CO2 during the curing process, our materials science teams have successfully deployed concrete variants that are structurally identical to Portland cement but carry a 40% lower carbon footprint. This article explores the testing methodologies and deployment of these materials in our latest 45-story commercial developments.`,
    author: "Dr. Elena Rostova",
    readTime: "8 MIN READ"
  },
  {
    slug: "engineering-seismic-resilience",
    title: "ENGINEERING SEISMIC RESILIENCE IN URBAN CENTERS",
    category: "Structural Engineering",
    date: "Sep 28, 2026",
    image: "https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?q=80&w=1080&auto=format&fit=crop",
    content: `Urban density in active tectonic zones presents a unique engineering challenge: how do we build taller and more efficiently while drastically improving survivability against severe seismic events?

The answer lies in active structural dampening and decoupled foundation systems. In our recent civic pavilion project, we deployed an advanced base-isolation system utilizing high-damping rubber bearings. This allows the entire superstructure to move independently of ground acceleration, reducing shear forces by up to 70%.

This shift from rigid, brute-force structural framing to dynamic, energy-dissipating systems marks a new era in structural safety. We examine the computational load modeling and real-world performance metrics of these systems under simulated Category 9 seismic events.`,
    author: "Marcus Chen",
    readTime: "12 MIN READ"
  }
];

export default function BlogDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = React.use(params);
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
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
                <span>{post.category}</span>
                <span className="w-8 h-px bg-slate-300" />
                <span>{post.date}</span>
                <span className="w-8 h-px bg-slate-300" />
                <span>{post.readTime}</span>
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase text-[#1a1a1a] tracking-tight leading-[0.9]">
                {post.title}
              </h1>
            </div>
          </Container>
        </motion.section>

        {/* HERO MEDIA */}
        <motion.section {...fadeUpProps} className="mb-24">
          <Container>
            <div className="w-full h-[50vh] md:h-[70vh] border border-slate-200 overflow-hidden bg-[#1a1a1a] relative group">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000" 
              />
            </div>
          </Container>
        </motion.section>

        {/* CONTENT */}
        <motion.section {...fadeUpProps} className="mb-32">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-slate-200">
              <div className="lg:col-span-8 p-8 md:p-16 border-b lg:border-b-0 lg:border-r border-slate-200">
                <div className="prose prose-lg max-w-none prose-headings:font-black prose-headings:uppercase prose-headings:text-[#1a1a1a] prose-p:text-slate-600 prose-p:font-medium prose-p:leading-loose">
                  {post.content.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="text-[15px] font-medium text-slate-600 leading-loose text-justify mb-8">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
              
              <div className="lg:col-span-4 bg-slate-50 p-8 md:p-12">
                <div className="sticky top-32">
                  <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">
                    Written By
                  </h3>
                  <p className="text-2xl font-black uppercase tracking-tight text-[#1a1a1a] mb-12">
                    {post.author}
                  </p>
                  <div className="w-16 h-1 bg-accent mb-12" />
                  <p className="text-[12px] font-bold text-slate-500 uppercase tracking-widest leading-loose">
                    Share this article
                  </p>
                  <div className="flex gap-4 mt-4">
                    <button className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center text-slate-400 hover:border-[#1a1a1a] hover:text-[#1a1a1a] hover:bg-slate-100 transition-colors">
                      in
                    </button>
                    <button className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center text-slate-400 hover:border-[#1a1a1a] hover:text-[#1a1a1a] hover:bg-slate-100 transition-colors">
                      tw
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </motion.section>

        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
