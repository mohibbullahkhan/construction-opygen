"use client";

import React, { useRef, useState } from "react";
import { motion, useSpring } from "framer-motion";

interface MagneticProps {
  children: React.ReactElement;
  pull?: number; // Strength of the magnetic pull
}

export function Magnetic({ children, pull = 20 }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    
    // Calculate distance and apply pull
    x.set(middleX * (pull / 100));
    y.set(middleY * (pull / 100));
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      style={{ x, y }}
      className="inline-block relative"
    >
      {children}
    </motion.div>
  );
}
