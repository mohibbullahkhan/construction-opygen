"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useGetFeaturedProjectsQuery } from "@/redux/services/api";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function FeaturedProjects() {
  const { data: projects, isLoading } = useGetFeaturedProjectsQuery();

  if (isLoading) return <div className="py-24 bg-background text-center">Loading...</div>;

  return (
    <section className="py-24 md:py-32 bg-background">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <SectionLabel>Portfolio</SectionLabel>
            <h2 className="font-display text-4xl md:text-5xl leading-tight">
              Selected Works
            </h2>
          </div>
          <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors pb-2">
            View All Projects <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {projects?.slice(0, 3).map((project, index) => {
            // Asymmetric layout: first project takes 8 cols, others take 4
            const isLarge = index === 0;
            
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={cn(
                  "group relative block overflow-hidden border border-line",
                  isLarge ? "md:col-span-8 h-[500px] md:h-[700px]" : "md:col-span-4 h-[400px] md:h-[334px]"
                )}
              >
                <Link href={`/projects/${project.slug}`} className="absolute inset-0 z-20" />
                
                <div className="absolute inset-0 img-grade bg-surface transition-transform duration-1000 group-hover:scale-105" />
                <div className="absolute inset-0 bg-ink/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                
                <div className="absolute inset-0 p-8 flex flex-col justify-end z-10 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="text-accent text-xs font-bold uppercase tracking-widest mb-2">
                    {project.category} &mdash; {project.location}
                  </div>
                  <h3 className="font-display text-3xl text-background">
                    {project.title}
                  </h3>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
