"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring as framerUseSpring } from "framer-motion";

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [cursorVariant, setCursorVariant] = useState("default");

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth springs for the cursor
  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const cursorXSpring = framerUseSpring(cursorX, springConfig);
  const cursorYSpring = framerUseSpring(cursorY, springConfig);

  useEffect(() => {
    // Only show custom cursor on non-touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;
    
    const timeout = setTimeout(() => setIsVisible(true), 0);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Look up the DOM tree for interactive elements or data-cursor attributes
      const interactive = target.closest('a, button, [data-cursor]');
      
      if (interactive) {
        const text = interactive.getAttribute('data-cursor-text');
        if (text) {
          setCursorText(text);
          setCursorVariant("text");
        } else {
          setCursorVariant("hover");
          setCursorText("");
        }
      } else {
        setCursorVariant("default");
        setCursorText("");
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    // Hide cursor when leaving the window
    document.body.addEventListener("mouseleave", () => setIsVisible(false));
    document.body.addEventListener("mouseenter", () => setIsVisible(true));

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY]);

  if (!isVisible) return null;

  const variants = {
    default: {
      width: 16,
      height: 16,
      backgroundColor: "transparent",
      border: "1.5px solid var(--color-accent)",
      x: "-50%",
      y: "-50%",
    },
    hover: {
      width: 48,
      height: 48,
      backgroundColor: "var(--color-accent)",
      border: "0px solid transparent",
      mixBlendMode: "difference" as const,
      x: "-50%",
      y: "-50%",
    },
    text: {
      width: 80,
      height: 80,
      backgroundColor: "var(--color-accent)",
      border: "0px solid transparent",
      x: "-50%",
      y: "-50%",
    }
  };

  return (
    <>
      {/* Hide native cursor globally when this mounts */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media (pointer: fine) {
          body, a, button { cursor: none !important; }
        }
      `}} />
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[100] flex items-center justify-center text-accent-foreground font-medium text-[10px] tracking-widest uppercase"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
        variants={variants}
        animate={cursorVariant}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        {cursorVariant === "text" && (
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
          >
            {cursorText}
          </motion.span>
        )}
      </motion.div>
    </>
  );
}
