"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Search, Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Works", href: "/projects" },
  { name: "Blog", href: "/blog" },
  { name: "Contact Us", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)]">
      {/* MAIN NAVBAR ROW */}
      <Container>
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border-2 border-ink flex items-center justify-center relative overflow-hidden">
              <div className="w-1/2 h-full bg-accent absolute left-0" />
              <div className="w-1/2 h-full bg-ink absolute right-0" />
              <div className="w-6 h-6 bg-white rounded-full z-10 flex items-center justify-center">
                <div className="w-1 h-3 bg-ink rounded-full" />
              </div>
            </div>
            <span className="text-3xl font-serif tracking-tight text-ink">Domio</span>
          </Link>
          
          {/* Center Individual Pill Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link 
                  key={link.name} 
                  href={link.href}
                  className={cn(
                    "text-[12px] font-bold transition-colors px-5 py-2 rounded-full border",
                    isActive 
                      ? "bg-[#1a1a1a] text-white border-[#1a1a1a]" 
                      : "text-[#1a1a1a] border-slate-200 hover:bg-slate-50 hover:text-accent"
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
          
          {/* Right Utilities */}
          <div className="hidden md:flex items-center gap-3">
            <button className="flex items-center gap-1 text-[12px] font-bold text-[#1a1a1a] border border-slate-200 rounded-full px-4 py-2 hover:bg-slate-50 transition-colors">
              En <ChevronDown className="w-3 h-3 ml-1" />
            </button>
            <button className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-[#1a1a1a] hover:bg-slate-50 transition-colors">
              <Search className="w-4 h-4" />
            </button>
            <button className="w-9 h-9 rounded-full border border-slate-200 flex flex-col items-center justify-center gap-[3px] text-[#1a1a1a] hover:bg-slate-50 transition-colors group">
              <span className="w-3.5 h-[1.5px] bg-[#1a1a1a] group-hover:bg-accent transition-colors" />
              <span className="w-3.5 h-[1.5px] bg-[#1a1a1a] group-hover:bg-accent transition-colors" />
            </button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden p-2 text-ink hover:text-accent transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </Container>

      {/* TOP INFO BAR ROW */}
      <div className="hidden md:block bg-slate-100">
        <Container>
          <div className="flex items-stretch justify-between h-[3.5rem]">
            <div className="flex items-center gap-6 text-[11px] font-medium text-slate-500 tracking-wide">
              <span>+8922-380-2025</span>
              <span className="w-12 h-px bg-slate-300" />
              <span>codexshaper@gmail.com</span>
              <span className="w-12 h-px bg-slate-300" />
              <span>House- 09, Road: C, Opposite side of Halima Mansion.</span>
            </div>
            
            <Link 
              href="/get-a-quote" 
              className="bg-[#1a1a1a] hover:bg-slate-800 text-white text-[11px] uppercase tracking-wider font-bold px-8 h-full flex items-center transition-colors"
            >
              Get Consulting
            </Link>
          </div>
        </Container>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-line overflow-hidden"
          >
            <div className="flex flex-col py-4 px-6">
              {NAV_LINKS.map((link) => (
                <Link 
                  key={link.name}
                  href={link.href}
                  className="text-lg font-semibold text-ink py-3 border-b border-line/50"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="mt-6 flex flex-col gap-4 text-sm text-slate-600">
                <p>+8922-380-2025</p>
                <p>codexshaper@gmail.com</p>
                <Link href="/get-a-quote" className="bg-ink text-white text-center py-3 rounded-lg font-semibold mt-4">
                  Get Consulting
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
