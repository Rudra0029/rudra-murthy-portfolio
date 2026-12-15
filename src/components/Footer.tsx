'use client';

import React from 'react';
import { ArrowUp, Heart, Sparkles, MapPin } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[rgba(36,210,230,0.16)] bg-[#070D17]/82 backdrop-blur-md text-[#8EA4B8] pt-14 pb-24 sm:py-16 text-xs font-sans">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-10 sm:space-y-12">
        {/* Top Footer Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[rgba(36,210,230,0.14)] pb-10">
          <div className="space-y-2">
            <div className="flex items-center space-x-2.5">
              <div className="w-7 h-7 rounded-lg bg-[#0F1929] border border-[rgba(36,210,230,0.24)] flex items-center justify-center font-bold text-xs text-[#24D2E6]">
                RM
              </div>
              <span className="text-base font-extrabold text-[#F1F6FA] tracking-tight">
                Rudra Murthy
              </span>
            </div>
            <p className="text-xs text-[#8EA4B8] max-w-sm">
              UI/UX Designer specializing in healthcare SaaS, mobile products, design systems and visual storytelling.
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 sm:gap-y-2 text-xs font-mono">
            <a href="#home" className="min-h-[44px] sm:min-h-0 inline-flex items-center hover:text-[#24D2E6] transition-colors">Home</a>
            <a href="#work" className="min-h-[44px] sm:min-h-0 inline-flex items-center hover:text-[#24D2E6] transition-colors">Work</a>
            <a href="#about" className="min-h-[44px] sm:min-h-0 inline-flex items-center hover:text-[#24D2E6] transition-colors">About</a>
            <a href="#philosophy" className="min-h-[44px] sm:min-h-0 inline-flex items-center hover:text-[#24D2E6] transition-colors">Philosophy</a>
            <a href="#skills" className="min-h-[44px] sm:min-h-0 inline-flex items-center hover:text-[#24D2E6] transition-colors">Skills</a>
            <a href="#experience" className="min-h-[44px] sm:min-h-0 inline-flex items-center hover:text-[#24D2E6] transition-colors">Experience</a>
            <a href="#contact" className="min-h-[44px] sm:min-h-0 inline-flex items-center hover:text-[#24D2E6] transition-colors">Contact</a>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="group min-h-[44px] self-start md:self-center px-4 py-2.5 rounded-full bg-[#0F1929] border border-[rgba(36,210,230,0.22)] text-[#8EA4B8] hover:text-[#24D2E6] hover:border-[#24D2E6] hover:-translate-y-0.5 active:scale-[0.97] transition-all flex items-center space-x-2 font-mono text-xs cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Bottom Metadata Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11px] font-mono text-[#8EA4B8]/80">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>© {new Date().getFullYear()} Rudra Murthy. All rights reserved.</span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center space-x-1">
              <MapPin className="w-3 h-3 text-[#3B82F6]" />
              <span>Tamil Nadu, India</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <div className="flex items-center space-x-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#24D2E6]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
              <span>Tokens: Midnight Cobalt, Aqua Splash &amp; Diode Blue</span>
            </div>
            <span>Built with Next.js & TypeScript</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
