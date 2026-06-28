"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function GetAQuotePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-grow pt-32 pb-32">
        <Container className="max-w-4xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-ink mb-4">
              Start Your Project
            </h1>
            <p className="text-lg text-muted">Provide us with the details of your upcoming development, and our engineering team will get back to you with a preliminary consultation.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-line"
          >
            <form onSubmit={e => e.preventDefault()} className="flex flex-col gap-10">
              
              <div>
                <h2 className="text-xl font-bold text-ink mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center text-sm">1</span> 
                  Project Category
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {["Commercial", "Residential", "Industrial", "Infrastructure", "Civic", "Other"].map(type => (
                    <label key={type} className="border border-line rounded-lg p-4 cursor-pointer hover:border-accent hover:bg-surface transition-colors flex items-center gap-3">
                      <input type="radio" name="type" className="w-4 h-4 text-accent accent-accent" />
                      <span className="font-semibold text-slate-700 text-sm">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="h-px bg-line w-full" />

              <div>
                <h2 className="text-xl font-bold text-ink mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center text-sm">2</span> 
                  Scope & Budget
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-600 mb-2">Location (City, Country)</label>
                    <input type="text" className="w-full bg-surface border border-line rounded-lg px-4 py-3 outline-none text-ink focus:border-accent focus:ring-1 focus:ring-accent transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-600 mb-2">Estimated Budget</label>
                    <select className="w-full bg-surface border border-line rounded-lg px-4 py-3 outline-none text-ink focus:border-accent focus:ring-1 focus:ring-accent transition-all cursor-pointer">
                      <option value="">Select a range</option>
                      <option value="1M">Under $1M</option>
                      <option value="5M">$1M - $5M</option>
                      <option value="10M">$5M - $10M</option>
                      <option value="10M+">$10M+</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="h-px bg-line w-full" />

              <div>
                <h2 className="text-xl font-bold text-ink mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center text-sm">3</span> 
                  Your Details
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-600 mb-2">Full Name</label>
                    <input type="text" className="w-full bg-surface border border-line rounded-lg px-4 py-3 outline-none text-ink focus:border-accent focus:ring-1 focus:ring-accent transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-600 mb-2">Email Address</label>
                    <input type="email" className="w-full bg-surface border border-line rounded-lg px-4 py-3 outline-none text-ink focus:border-accent focus:ring-1 focus:ring-accent transition-all" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-600 mb-2">Project Description</label>
                  <textarea className="w-full bg-surface border border-line rounded-lg px-4 py-3 outline-none text-ink focus:border-accent focus:ring-1 focus:ring-accent transition-all resize-none h-32" />
                </div>
              </div>

              <div className="pt-6">
                <Button variant="primary" showArrow type="submit" className="w-full md:w-auto px-12 py-4 text-base">
                  Submit Project Details
                </Button>
              </div>

            </form>
          </motion.div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
