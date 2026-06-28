"use client";

import React, { useEffect, useState } from "react";
import { motion, useSpring, useInView } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { useGetStatsQuery } from "@/redux/services/api";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const spring = useSpring(0, { duration: 2000, bounce: 0 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    }
  }, [isInView, value, spring]);

  useEffect(() => {
    return spring.on("change", (latest) => {
      setDisplay(Math.round(latest));
    });
  }, [spring]);

  return (
    <span ref={ref}>
      {display}{suffix}
    </span>
  );
}

export function AnimatedStats() {
  const { data: stats, isLoading } = useGetStatsQuery();

  if (isLoading || !stats) return null;

  return (
    <section className="py-24 bg-ink text-background border-t border-line/10">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 text-center divide-y sm:divide-y-0 sm:divide-x divide-line/20">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="pt-12 sm:pt-0 first:pt-0 flex flex-col items-center justify-center"
            >
              <div className="font-display text-5xl md:text-7xl text-accent mb-4">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm uppercase tracking-[0.2em] font-medium text-muted-on-dark">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
