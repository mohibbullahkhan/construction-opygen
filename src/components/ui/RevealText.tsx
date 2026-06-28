"use client";

import React, { useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";
import { cn } from "@/lib/utils";

interface RevealTextProps {
  children: string;
  className?: string;
  delay?: number;
  as?: React.ElementType;
}

export function RevealText({ children, className, delay = 0, as: Component = "div" }: RevealTextProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  // Split text into words, then words into characters for finer control if needed, 
  // but word-by-word is usually cleaner for headlines.
  const words = children.split(" ");

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: delay,
      },
    },
  };

  const wordVariants: Variants = {
    hidden: { opacity: 0, y: "100%", rotate: 5 },
    visible: {
      opacity: 1,
      y: 0,
      rotate: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const MotionComponent = motion(Component);

  return (
    <MotionComponent
      ref={ref}
      className={cn("flex flex-wrap overflow-hidden", className)}
      variants={container}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      {words.map((word, index) => (
        <span key={index} className="overflow-hidden inline-block pb-2 mr-[0.25em]">
          <motion.span variants={wordVariants} className="inline-block origin-bottom-left">
            {word}
          </motion.span>
        </span>
      ))}
    </MotionComponent>
  );
}
