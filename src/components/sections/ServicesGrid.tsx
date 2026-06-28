"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useGetServicesQuery } from "@/redux/services/api";
import { ArrowRight } from "lucide-react";

export function ServicesGrid() {
  const { data: services, isLoading } = useGetServicesQuery();

  if (isLoading) return <div className="py-24 bg-surface text-center">Loading...</div>;

  return (
    <section className="py-24 md:py-32 bg-surface">
      <Container>
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <SectionLabel>Our Services</SectionLabel>
            <h2 className="font-display text-4xl md:text-5xl leading-tight max-w-2xl">
              Comprehensive solutions for complex environments.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services?.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group flex flex-col"
            >
              <div className="relative aspect-[4/3] mb-6 overflow-hidden border border-line bg-background">
                <div className="absolute inset-0 img-grade transition-transform duration-700 group-hover:scale-105" />
              </div>
              
              <h3 className="font-display text-2xl mb-3 group-hover:text-accent transition-colors">
                {service.title}
              </h3>
              
              <p className="text-muted mb-6 flex-grow">
                {service.shortDescription}
              </p>
              
              <Link
                href={`/services/${service.slug}`}
                className="inline-flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors mt-auto"
              >
                View Service <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
