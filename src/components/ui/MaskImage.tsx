"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface MaskImageProps {
  src: string;
  alt: string;
  className?: string;
  delay?: number;
}

export function MaskImage({ src, alt, className, delay = 0 }: MaskImageProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div
        className="absolute inset-0 z-10 bg-surface origin-right"
        initial={{ scaleX: 1 }}
        animate={isInView ? { scaleX: 0 } : { scaleX: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay }}
      />
      <motion.img
        src={src}
        alt={alt}
        className="w-full h-full object-cover img-grade"
        initial={{ scale: 1.1 }}
        animate={isInView ? { scale: 1 } : { scale: 1.1 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: delay + 0.1 }}
      />
    </div>
  );
}
