'use client';

import React, { useRef, useState } from 'react';
import { useSectionReveal } from '../lib/motion';

export default function Philosophy() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useSectionReveal(sectionRef);

  const principles = [
    {
      number: '01',
      title: 'Understand Before Designing',
      desc: 'Good design starts with understanding users, their problems and their context.',
      detail:
        'Jumping straight to high-fidelity mocks without understanding user friction produces decorative mistakes. Thorough problem scoping, competitor benchmarking, and user listening are non-negotiable foundations.',
      accent: 'Research First'
    },
    {
      number: '02',
      title: 'Simplicity With Purpose',
      desc: 'Every element should serve a clear purpose and improve the experience.',
      detail:
        'Simplicity is not the absence of clutter; it is the presence of intentionality. If a button, label, or animation doesn\'t clarify the user\'s intent or reduce mental friction, it gets removed.',
      accent: 'Zero Clutter'
    },
    {
      number: '03',
      title: 'Function Meets Visual Clarity',
      desc: 'An interface should be visually engaging while remaining intuitive and usable.',
      detail:
        'Aesthetics and usability are not opposing forces. Polished visual hierarchy, intentional contrast tokens, and typographic scale elevate usability into an experience users genuinely enjoy operating.',
      accent: 'Craft & Usability'
    },
    {
      number: '04',
      title: 'Explore, Experiment, Improve',
      desc: 'I believe in continuous exploration, iteration and learning through design.',
      detail:
        'Design is never static. Embracing AI-accelerated ideation, rapid paper-to-Figma prototyping, and honest testing feedback loops ensures digital products evolve alongside changing user needs.',
      accent: 'Iterative Mindset'
    }
  ];

  return (
    <section id="philosophy" ref={sectionRef} className="py-16 sm:py-24 lg:py-28 border-t border-[rgba(36,210,230,0.16)] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8">
          <div className="space-y-3">
            <div data-reveal="eyebrow" className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-[#24D2E6]" />
              <span className="text-xs font-mono uppercase tracking-widest text-[#24D2E6]">
                DESIGN PHILOSOPHY // 4 GUIDING PRINCIPLES
              </span>
            </div>
            <div className="overflow-hidden">
              <h2
                data-reveal="mask"
                className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F1F6FA]"
              >
                How I Approach Every Problem
              </h2>
            </div>
          </div>

          <p data-reveal="item" className="text-sm sm:text-base text-[#8EA4B8] max-w-md leading-relaxed">
            Four foundational convictions that guide my decisions across user research, interface systems, and product delivery.
          </p>
          <span data-reveal="divider" aria-hidden="true" className="absolute bottom-0 left-0 right-0 h-px bg-[rgba(36,210,230,0.16)]" />
        </div>

        {/* 4 Architectural Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {principles.map((principle, index) => {
            const isHovered = hoveredIndex === index;

            return (
              <div key={principle.number} data-reveal="item" className="h-full">
                <div
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={`relative h-full p-6 sm:p-8 rounded-3xl backdrop-blur-md border transition-all duration-300 flex flex-col justify-between space-y-6 ${
                    isHovered
                      ? 'bg-[#16243B]/90 border-[#24D2E6] shadow-xl shadow-[#19B5C8]/12 -translate-y-1'
                      : 'bg-[rgba(15,25,41,0.76)] border-[rgba(36,210,230,0.16)]'
                  }`}
                >
                  {/* Number & Accent Tag */}
                  <div className="flex items-center justify-between">
                    <span className="text-2xl sm:text-3xl font-mono font-black text-[#24D2E6]">
                      {principle.number}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#F1F6FA] px-2.5 py-1 rounded-full bg-[#2563EB]/20 border border-[#3B82F6]/45">
                      {principle.accent}
                    </span>
                  </div>

                  {/* Principle Title & Description */}
                  <div className="space-y-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-[#F1F6FA] leading-snug">
                      {principle.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#C9D7E4] font-medium leading-relaxed">
                      {principle.desc}
                    </p>
                  </div>

                  {/* Deeper Context */}
                  <div className="pt-4 border-t border-[rgba(36,210,230,0.14)] text-xs text-[#8EA4B8] leading-relaxed">
                    {principle.detail}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
