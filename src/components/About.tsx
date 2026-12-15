'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Film } from 'lucide-react';
import { useSectionReveal } from '../lib/motion';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const tvGlowRef = useRef<HTMLDivElement>(null);

  useSectionReveal(sectionRef);

  useEffect(() => {
    const tvGlow = tvGlowRef.current;
    if (!tvGlow) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          tvGlow,
          { yPercent: 18 },
          {
            yPercent: -18,
            ease: 'none',
            scrollTrigger: {
              trigger: tvGlow,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-16 sm:py-24 lg:py-28 border-t border-[rgba(36,210,230,0.16)] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Two-Column Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 lg:items-end">
          <div className="lg:col-span-7 space-y-4">
            <div data-reveal="eyebrow" className="flex items-center space-x-2 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-[#24D2E6] shadow-[0_0_8px_rgba(36,210,230,0.65)]" />
              <span className="uppercase tracking-widest text-[#24D2E6]">ABOUT ME // PHILOSOPHY &amp; BACKGROUND</span>
            </div>

            <div className="overflow-hidden">
              <h2
                data-reveal="mask"
                className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#F1F6FA]"
              >
                More than pixels. Understanding people, stories and experiences.
              </h2>
            </div>
          </div>

          <div data-reveal="item" className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#8EA4B8] leading-relaxed">
              I&apos;m a UI/UX Designer with a background in multimedia, animation, and unscripted broadcast storytelling&mdash;turning complex user friction into clear, intuitive product flows.
            </p>
          </div>
        </div>

        {/* Horizontal Editorial Divider */}
        <div className="my-8 lg:my-10 border-t border-white/10" />

        {/* Balanced Two-Column Content Grid (Equal Height Columns) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Column: Featured Storyteller Card */}
          <div className="lg:col-span-7 min-w-0">
            <div
              data-reveal="item"
              className="relative h-full overflow-hidden p-6 sm:p-8 rounded-2xl border border-[#24D2E6]/35 bg-gradient-to-br from-[#0F1929] to-[#0B1626] backdrop-blur-md shadow-[0_18px_45px_rgba(3,7,18,0.55)] flex flex-col justify-between gap-6 font-sans"
            >
              {/* Glowing Aqua Splash Left Accent Bar */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#24D2E6] via-[#19B5C8] to-[#2563EB] shadow-[0_0_14px_rgba(36,210,230,0.45)]"
              />

              {/* Subtle Scrubbed Ambient Glow Inside Card */}
              <div
                ref={tvGlowRef}
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-10 w-52 h-52 rounded-full bg-[#24D2E6]/10 blur-3xl will-change-transform"
              />

              <div className="relative z-10 space-y-5">
                <div className="flex items-center space-x-3 text-xs font-mono font-semibold">
                  <div className="w-9 h-9 rounded-lg bg-[#24D2E6]/12 border border-[#24D2E6]/35 flex items-center justify-center shrink-0">
                    <Film className="w-4 h-4 text-[#24D2E6]" />
                  </div>
                  <span className="text-[#24D2E6] tracking-wider leading-snug">
                    THE STORYTELLER&apos;S ADVANTAGE IN DIGITAL PRODUCT DESIGN
                  </span>
                </div>

                <p className="text-sm sm:text-[15px] lg:text-base leading-relaxed text-[#CBD5E1]">
                  Before focusing exclusively on UI/UX, I worked as a Story Editor in unscripted television (Endemol Shine India / Vijay Television&apos;s Bigg Boss Tamil). Observing real human behavior, reading micro-reactions, and shaping raw footage into seamless narrative arcs trained the exact instincts I now apply to user research, onboarding pacing, and friction-free product flows.
                </p>
              </div>

              {/* Bottom 3-Pill Storyteller Highlight Strip */}
              <div className="relative z-10 pt-5 border-t border-white/10 flex flex-wrap gap-2.5">
                {['Human Observation', 'Narrative Pacing', 'Frictionless Flows'].map((pill) => (
                  <span
                    key={pill}
                    className="px-3 py-1.5 rounded-full bg-[#16243B]/80 border border-[#24D2E6]/25 text-[11px] font-mono text-[#24D2E6]"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Core Pillars + Quick Facts Stack */}
          <div className="lg:col-span-5 min-w-0 flex flex-col justify-between gap-6 h-full">
            <div data-reveal="item" className="p-6 rounded-2xl bg-[rgba(15,25,41,0.76)] backdrop-blur-md border border-[rgba(36,210,230,0.16)] space-y-4 flex-1">
              <span className="text-xs font-mono uppercase text-[#24D2E6] font-bold block">
                CORE PILLARS OF MY APPROACH
              </span>

              <div className="space-y-4 divide-y divide-[rgba(36,210,230,0.14)] text-xs">
                <div className="pt-3 first:pt-0 space-y-1">
                  <h4 className="font-bold text-[#F1F6FA] flex items-center space-x-2">
                    <span className="text-[#24D2E6]">01.</span>
                    <span>Observation-Driven UX</span>
                  </h4>
                  <p className="text-[#8EA4B8]">
                    Watching what users actually do rather than just what they say they do.
                  </p>
                </div>

                <div className="pt-3 space-y-1">
                  <h4 className="font-bold text-[#F1F6FA] flex items-center space-x-2">
                    <span className="text-[#24D2E6]">02.</span>
                    <span>Narrative Continuity</span>
                  </h4>
                  <p className="text-[#8EA4B8]">
                    Every screen is a scene; every interaction is a seamless cut without jarring friction.
                  </p>
                </div>

                <div className="pt-3 space-y-1">
                  <h4 className="font-bold text-[#F1F6FA] flex items-center space-x-2">
                    <span className="text-[#24D2E6]">03.</span>
                    <span>AI-Accelerated Craft</span>
                  </h4>
                  <p className="text-[#8EA4B8]">
                    Using AI as a research amplifier to test edge cases and iterate rapidly.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Facts Card */}
            <div data-reveal="item" className="p-6 rounded-2xl bg-[rgba(15,25,41,0.76)] backdrop-blur-md border border-[rgba(36,210,230,0.18)] space-y-3 text-xs font-mono">
              <div className="flex justify-between items-center text-[#8EA4B8]">
                <span>LOCATION</span>
                <span className="text-[#F1F6FA]">Tamil Nadu, India</span>
              </div>
              <div className="flex justify-between items-center text-[#8EA4B8]">
                <span>TIMEZONE</span>
                <span className="text-[#F1F6FA]">IST (UTC+5:30)</span>
              </div>
              <div className="flex justify-between items-center text-[#8EA4B8]">
                <span>CORE DISCIPLINE</span>
                <span className="text-[#24D2E6]">UI/UX &amp; Product Design</span>
              </div>
              <div className="flex justify-between items-center text-[#8EA4B8]">
                <span>AVAILABILITY</span>
                <span className="px-2 py-0.5 rounded-full bg-[#2563EB]/20 border border-[#3B82F6]/45 text-[#F1F6FA]">
                  Open to Opportunities
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
