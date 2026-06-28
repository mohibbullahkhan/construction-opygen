"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";

const JOBS = [
  { id: 1, title: "Senior Structural Engineer", department: "Engineering", location: "New York, USA" },
  { id: 2, title: "BIM Coordinator", department: "Technology", location: "London, UK" },
  { id: 3, title: "Materials Scientist", department: "Research", location: "Berlin, DE" },
];

export default function CareersPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-grow pt-32 pb-32">
        
        <Container className="mb-20 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-ink mb-6">
              Build your career on a <span className="text-accent">strong foundation</span>.
            </h1>
            <p className="text-lg text-muted mb-10 max-w-2xl">
              We are always looking for driven professionals who want to push the boundaries of structural engineering and modern architecture.
            </p>
          </motion.div>
        </Container>

        <section className="py-24 bg-surface border-t border-line">
          <Container>
            <h2 className="text-3xl font-bold text-ink mb-12">Open Positions</h2>
            
            <div className="flex flex-col gap-4">
              {JOBS.map((job) => (
                <div key={job.id} className="flex flex-col md:flex-row md:items-center justify-between p-8 bg-white rounded-2xl border border-line hover:shadow-md transition-shadow group">
                  <div className="mb-6 md:mb-0">
                    <h3 className="text-2xl font-bold text-ink group-hover:text-accent transition-colors mb-2">
                      {job.title}
                    </h3>
                    <div className="flex items-center gap-2 text-sm font-semibold text-muted uppercase tracking-wider">
                      <span>{job.department}</span>
                      <span>•</span>
                      <span>{job.location}</span>
                    </div>
                  </div>
                  
                  <div className="shrink-0">
                    <Button variant="primary" showArrow>Apply Now</Button>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

      </main>
      <Footer />
    </div>
  );
}
