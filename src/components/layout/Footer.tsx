import React from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowUp, ArrowRight } from "lucide-react";

const FOOTER_LINKS = [
  { name: "Home", href: "/" },
  { name: "About us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Works", href: "/projects" },
  { name: "Blog", href: "/blog" },
  { name: "Contact Us", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white flex flex-col">
      
      {/* Top Bar Links */}
      <div className="flex flex-wrap justify-center items-center gap-2 md:gap-4 py-8 border-b border-white/5 px-4">
        {FOOTER_LINKS.map((link, i) => (
          <Link key={i} href={link.href} className="px-4 py-1.5 rounded-full border border-white/10 text-[11px] font-medium text-slate-300 hover:text-white hover:border-white/30 transition-colors">
            {link.name}
          </Link>
        ))}
      </div>

      {/* Main Split Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 flex-grow">
        
        {/* Left Column */}
        <div className="p-8 md:p-16 lg:p-24 border-b lg:border-b-0 lg:border-r border-white/5 flex flex-col justify-center">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 mb-16">
            <div className="w-12 h-12 rounded-full border-[1.5px] border-white flex items-center justify-center relative overflow-hidden">
              <div className="w-[45%] h-full bg-accent absolute left-0" />
              <div className="w-1/2 h-full bg-[#1a1a1a] absolute right-0" />
              <div className="w-1.5 h-6 bg-white absolute right-4 rounded-full" />
            </div>
            <span className="text-3xl font-serif text-white tracking-tight">Domio</span>
          </Link>

          {/* Headline */}
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-[1.1] mb-16">
            <span className="text-white">Sign Up To Receive The<br/>Latest </span>
            <span className="text-slate-500">News And Events<br/></span>
            <span className="text-white">From Us!</span>
          </h2>

          {/* Email Form */}
          <div className="flex items-stretch w-full max-w-sm">
            <input 
              type="email" 
              placeholder="Your Email....." 
              className="bg-[#2a2a2a] text-white px-6 py-4 text-[11px] font-medium w-full outline-none placeholder:text-slate-500" 
            />
            <button className="bg-accent text-white px-5 flex items-center justify-center hover:bg-orange-600 transition-colors">
              <ArrowUpRight className="w-5 h-5 stroke-1" />
            </button>
          </div>

        </div>

        {/* Right Column */}
        <div className="p-8 md:p-16 lg:p-24 flex flex-col justify-between gap-16 lg:gap-0">
          
          {/* Services Row */}
          <div className="flex flex-col sm:flex-row justify-between items-start gap-8 sm:gap-0">
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">Services :</h3>
            <div className="flex flex-col w-full sm:w-64">
              {["Property Renovation", "Spatial Arrangement", "Architectural Planning", "Surface Installation", "Flooring Placement"].map((service, i) => (
                <div key={i} className="flex justify-between items-center py-3 border-b border-white/5 group cursor-pointer">
                  <span className={`text-[11px] ${i === 1 ? 'text-white font-bold' : 'text-slate-500 font-medium group-hover:text-white transition-colors'}`}>
                    {service}
                  </span>
                  <span className={`w-1 h-1 rounded-full ${i === 1 ? 'bg-white' : 'bg-slate-700'}`} />
                </div>
              ))}
            </div>
          </div>

          {/* Follow Row */}
          <div className="flex items-center gap-8 sm:gap-16">
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">Follow :</h3>
            <div className="flex items-center gap-6">
              <span className="text-white font-bold cursor-pointer hover:text-accent transition-colors text-lg">f</span>
              <span className="text-white font-bold cursor-pointer hover:text-accent transition-colors text-lg">X</span>
              <span className="text-white font-bold cursor-pointer hover:text-accent transition-colors text-lg">in</span>
              <span className="text-white font-bold cursor-pointer hover:text-accent transition-colors text-lg">p</span>
            </div>
          </div>

          {/* Back to Top Row */}
          <div className="flex justify-between items-center mt-auto pt-8">
            <div className="flex items-center gap-2 cursor-pointer group">
              <span className="text-xl font-bold text-white tracking-tight">Back to Top</span>
              <ArrowUp className="w-5 h-5 text-white group-hover:-translate-y-1 transition-transform stroke-1" />
            </div>
            <div className="flex items-center gap-2 text-[11px] font-bold text-white cursor-pointer group tracking-wider">
              Let's Talk <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform stroke-1" />
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 py-8 px-8 md:px-16 border-t border-white/5 text-[11px] text-slate-500 font-medium">
        <p>Copyright © 2025 All Rights Reserved</p>
        <div className="flex items-center gap-3">
          <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
          <span>|</span>
          <Link href="#" className="hover:text-white transition-colors">Term of Service</Link>
        </div>
      </div>

    </footer>
  );
}
