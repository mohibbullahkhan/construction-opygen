"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface BeforeAfterProps {
  beforeImage: string;
  afterImage: string;
}

export function BeforeAfter({ beforeImage, afterImage }: BeforeAfterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const position = useMotionValue(50); // percentage

  const handleDrag = (e: MouseEvent | TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    position.set((x / rect.width) * 100);
  };

  const handlePointerDown = () => setIsDragging(true);
  const handlePointerUp = () => setIsDragging(false);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleDrag);
      window.addEventListener("mouseup", handlePointerUp);
      window.addEventListener("touchmove", handleDrag);
      window.addEventListener("touchend", handlePointerUp);
    } else {
      window.removeEventListener("mousemove", handleDrag);
      window.removeEventListener("mouseup", handlePointerUp);
      window.removeEventListener("touchmove", handleDrag);
      window.removeEventListener("touchend", handlePointerUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleDrag);
      window.removeEventListener("mouseup", handlePointerUp);
      window.removeEventListener("touchmove", handleDrag);
      window.removeEventListener("touchend", handlePointerUp);
    };
  }, [isDragging]);

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full cursor-ew-resize select-none overflow-hidden"
      onMouseDown={handlePointerDown}
      onTouchStart={handlePointerDown}
    >
      {/* After Image (Background) */}
      <img src={afterImage} alt="After" className="absolute inset-0 w-full h-full object-cover img-grade" draggable={false} />
      
      {/* Before Image (Foreground Masked via clip-path) */}
      <motion.img 
        src={beforeImage} 
        alt="Before" 
        className="absolute inset-0 w-full h-full object-cover grayscale img-grade" 
        draggable={false} 
        style={{ 
          clipPath: useTransform(position, v => `polygon(0 0, ${v}% 0, ${v}% 100%, 0 100%)`) 
        }} 
      />

      {/* Slider Handle */}
      <motion.div 
        className="absolute top-0 bottom-0 w-[2px] bg-accent z-20 flex items-center justify-center pointer-events-none"
        style={{ left: useTransform(position, v => `${v}%`), x: "-50%" }}
      >
        <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center shadow-lg text-background">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 18 6-6-6-6"/>
            <path d="m15 18-6-6 6-6"/>
          </svg>
        </div>
      </motion.div>
    </div>
  );
}
