import React from "react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function TrustStrip() {
  const logos = [
    "Apex Holdings",
    "Metropolis Council",
    "Thorne Design",
    "Lumina Tech",
    "Nova Build",
  ];

  return (
    <section className="py-24 bg-background border-b border-line mt-12 sm:mt-0">
      <Container>
        <SectionLabel>Trusted By</SectionLabel>
        <div className="flex flex-wrap items-center justify-between gap-8 sm:gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {logos.map((logo, i) => (
            <div key={i} className="font-display text-xl sm:text-2xl text-ink font-semibold tracking-tight">
              {logo}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
